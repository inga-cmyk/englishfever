// Drag-and-drop boards: word order, matching and word-bank gaps.
// Pointer events cover mouse, touch and pen. Tapping a card (or pressing Enter on it) also moves it,
// so nothing depends on dragging. No third-party code.
(function () {
  'use strict';
  var h = UI.h;

  function targetAt(x, y) {
    var el = document.elementFromPoint(x, y); // the floating copy has pointer-events: none
    return el && el.closest ? el.closest('[data-drop]') : null;
  }

  var active = null; // the drag in progress: only one at a time

  /**
   * End any drag and remove every floating copy. Safe to call at any moment: before a new drag, when a new task is shown,
   * when the window loses focus. A copy can therefore never stay on the screen.
   */
  function clearDrag() {
    var a = active;
    active = null;
    if (a) {
      window.removeEventListener('pointermove', a.move, true);
      window.removeEventListener('pointerup', a.up, true);
      window.removeEventListener('pointercancel', a.stop, true);
      window.removeEventListener('blur', a.stop);
      window.removeEventListener('keydown', a.key, true);
      try { a.card.releasePointerCapture(a.pid); } catch (er) {}
      a.card.classList.remove('dragging');
      a.hooks.over(null);
    }
    Array.prototype.forEach.call(document.querySelectorAll('.chip.ghost'), function (g) { g.remove(); });
    document.documentElement.classList.remove('dnd-dragging');
  }
  document.addEventListener('visibilitychange', clearDrag);

  /**
   * Make a card draggable. hooks: locked(), tap(id), drop(id, target, x, y), over(target or null).
   * The listeners live on the window, not on the card: the card may be replaced while it is being dragged, and a release
   * outside the card or the window must still end the drag.
   */
  function drag(card, hooks) {
    var id = +card.getAttribute('data-id');
    card.addEventListener('dragstart', function (e) { e.preventDefault(); });
    card.addEventListener('pointerdown', function (e) {
      if (hooks.locked() || (e.pointerType === 'mouse' && e.button !== 0)) return;
      clearDrag(); // a left-over drag or copy never survives a new one
      var a = active = { card: card, hooks: hooks, pid: e.pointerId, sx: e.clientX, sy: e.clientY, moved: false, ghost: null };
      try { card.setPointerCapture(a.pid); } catch (er) {}
      a.move = function (ev) {
        if (active !== a || ev.pointerId !== a.pid) return;
        if (ev.pointerType === 'mouse' && ev.buttons === 0) return clearDrag(); // the button was let go where we did not see it
        if (!a.moved && Math.hypot(ev.clientX - a.sx, ev.clientY - a.sy) > 6) {
          a.moved = true;
          a.ghost = card.cloneNode(true); a.ghost.className = 'chip ghost'; a.ghost.style.width = card.offsetWidth + 'px';
          document.body.appendChild(a.ghost); card.classList.add('dragging');
          document.documentElement.classList.add('dnd-dragging');
        }
        if (a.moved) {
          a.ghost.style.left = (ev.clientX - a.ghost.offsetWidth / 2) + 'px'; a.ghost.style.top = (ev.clientY - a.ghost.offsetHeight / 2) + 'px';
          hooks.over(targetAt(ev.clientX, ev.clientY));
        }
      };
      a.up = function (ev) {
        if (active !== a || ev.pointerId !== a.pid) return;
        var wasMoved = a.moved, t = wasMoved ? targetAt(ev.clientX, ev.clientY) : null;
        clearDrag();
        if (!wasMoved) hooks.tap(id);
        else if (t) hooks.drop(id, t, ev.clientX, ev.clientY);
      };
      a.stop = function () { if (active === a) clearDrag(); };               // pointercancel, window blur
      a.key = function (ev) { if (ev.key === 'Escape') a.stop(); };
      window.addEventListener('pointermove', a.move, true);
      window.addEventListener('pointerup', a.up, true);
      window.addEventListener('pointercancel', a.stop, true);
      window.addEventListener('blur', a.stop);
      window.addEventListener('keydown', a.key, true);
    });
    // Enter / Space on a focused card (a click with no pointer: detail is 0)
    card.addEventListener('click', function (e) { if (e.detail === 0 && !hooks.locked()) hooks.tap(id); });
  }

  function chip(text, id) {
    return h('button', { type: 'button', class: 'chip', 'data-id': String(id) }, text);
  }

  /** Cards to put in order. Several answers can be right, the server decides. */
  function order(tokens, onChange, need) {
    var cards = tokens.map(function (t, i) { return { id: i, text: t }; });
    var line = [];
    var locked = false;
    var lineEl = h('div', { class: 'dnd-line empty', 'data-drop': 'line', role: 'group', 'aria-label': 'Your sentence' });
    var bankEl = h('div', { class: 'dnd-bank', 'data-drop': 'bank', role: 'group', 'aria-label': 'Cards' });
    var el = h('div', { class: 'dnd' }, lineEl, bankEl);

    function inLine(id) { return line.indexOf(id) >= 0; }
    function render() {
      lineEl.replaceChildren.apply(lineEl, line.map(function (id) { return mk(cards[id]); }));
      bankEl.replaceChildren.apply(bankEl, cards.filter(function (c) { return !inLine(c.id); }).map(mk));
      lineEl.classList.toggle('empty', !line.length);
      onChange();
    }
    function mk(c) {
      var b = chip(c.text, c.id);
      if (locked) b.disabled = true;
      drag(b, hooks);
      return b;
    }
    function insertIndex(x, y) {
      var kids = lineEl.querySelectorAll('.chip');
      for (var i = 0; i < kids.length; i++) {
        var r = kids[i].getBoundingClientRect();
        if (y < r.top || (y <= r.bottom && x < r.left + r.width / 2)) return i;
      }
      return kids.length;
    }
    var hooks = {
      locked: function () { return locked; },
      tap: function (id) {
        if (inLine(id)) line.splice(line.indexOf(id), 1); else line.push(id);
        render();
      },
      drop: function (id, target, x, y) {
        var was = line.indexOf(id);
        if (was >= 0) line.splice(was, 1);
        if (target.getAttribute('data-drop') === 'line') {
          var at = insertIndex(x, y);
          line.splice(Math.min(at, line.length), 0, id);
        }
        render();
      },
      over: function (target) {
        lineEl.classList.toggle('hover', !!target && target.getAttribute('data-drop') === 'line');
        bankEl.classList.toggle('hover', !!target && target.getAttribute('data-drop') === 'bank');
      },
    };
    render();
    return {
      el: el,
      answer: function () { return line.map(function (id) { return cards[id].text; }); },
      /** Put the cards in the order of a saved answer (to look back at a finished task). */
      set: function (ans) {
        var used = {}; line = [];
        (ans || []).forEach(function (t) { for (var i = 0; i < cards.length; i++) if (!used[i] && cards[i].text === t) { used[i] = true; line.push(i); break; } });
        render();
      },
      complete: function () { return need ? line.length >= Math.min(need, cards.length) : line.length === cards.length; },   // with extra cards, enough cards in the line is enough
      lock: function () { locked = true; el.classList.add('locked'); render(); },
      mark: function (ok) { lineEl.classList.add(ok ? 'ok' : 'bad'); },
    };
  }

  /** Slots that take one card each, plus the bank of cards. Used by matching and by word-bank gaps. */
  function slotBoard(count, texts, onChange) {
    var cards = texts.map(function (t, i) { return { id: i, text: t }; });
    var slotCard = []; for (var i = 0; i < count; i++) slotCard.push(null);
    var locked = false, fixed = {};   // fixed[slot]: a word already checked right stays where it is (teacher, 6 December)
    var slotEls = slotCard.map(function (_, i) { return h('span', { class: 'slot', 'data-drop': 'slot', 'data-slot': String(i), role: 'group', 'aria-label': 'Gap ' + (i + 1) }); });
    var bankEl = h('div', { class: 'dnd-bank', 'data-drop': 'bank', role: 'group', 'aria-label': 'Cards' });

    function slotOf(id) { return slotCard.indexOf(id); }
    function render() {
      slotEls.forEach(function (s, i) {
        var id = slotCard[i];
        s.classList.toggle('filled', id !== null);
        s.replaceChildren(id !== null ? mk(cards[id]) : null);
      });
      bankEl.replaceChildren.apply(bankEl, cards.filter(function (c) { return slotOf(c.id) < 0; }).map(mk));
      onChange();
    }
    function mk(c) {
      var b = chip(c.text, c.id);
      var at = slotOf(c.id);
      if (locked || (at >= 0 && fixed[at])) { b.disabled = true; return b; }
      drag(b, hooks);
      return b;
    }
    var hooks = {
      locked: function () { return locked; },
      tap: function (id) {
        var at = slotOf(id);
        if (at >= 0 && fixed[at]) return;
        if (at >= 0) { slotCard[at] = null; }
        else { var free = -1; for (var k = 0; k < slotCard.length; k++) if (slotCard[k] === null && !fixed[k]) { free = k; break; } if (free >= 0) slotCard[free] = id; }
        render();
      },
      drop: function (id, target) {
        var from = slotOf(id);
        if (from >= 0 && fixed[from]) return;
        if (target.getAttribute('data-drop') === 'slot') {
          var to = +target.getAttribute('data-slot'), occupant = slotCard[to];
          if (fixed[to]) { render(); return; }
          slotCard[to] = id;
          if (from >= 0) slotCard[from] = occupant; // swap
        } else if (from >= 0) {
          slotCard[from] = null;
        }
        render();
      },
      over: function (target) {
        slotEls.forEach(function (s) { s.classList.toggle('hover', target === s); });
        bankEl.classList.toggle('hover', !!target && target.getAttribute('data-drop') === 'bank');
      },
    };
    render();
    return {
      slots: slotEls, bank: bankEl,
      answer: function () { return slotCard.map(function (id) { return id === null ? '' : cards[id].text; }); },
      set: function (ans) {
        var used = {}; slotCard = slotCard.map(function () { return null; });
        (ans || []).forEach(function (t, k) { if (t === '' || k >= slotCard.length) return; for (var i = 0; i < cards.length; i++) if (!used[i] && cards[i].text === t) { used[i] = true; slotCard[k] = i; break; } });
        render();
      },
      complete: function () { return slotCard.indexOf(null) < 0; },
      lock: function () { locked = true; bankEl.classList.add('locked'); render(); },
      mark: function (marks) { slotEls.forEach(function (s, i) { var ok = Array.isArray(marks) ? marks[i] : marks; s.classList.add(ok ? 'ok' : 'bad'); }); },
      fix: function (marks) { marks.forEach(function (ok, i) { if (ok) fixed[i] = true; }); render(); },
      isFixed: function (i) { return !!fixed[i]; },
    };
  }

  /** Match: each left text has a slot; drag the right-hand cards into them. */
  function match(lefts, rights, onChange) {
    var board = slotBoard(lefts.length, rights, onChange);
    var rows = lefts.map(function (l, i) { return h('div', { class: 'dnd-row' }, h('div', { class: 'dnd-left' }, l), board.slots[i]); });
    var el = h('div', { class: 'dnd' }, h('div', { class: 'dnd-rows' }, rows), board.bank);
    return { el: el, answer: board.answer, set: board.set, complete: board.complete, lock: board.lock, mark: board.mark };
  }

  /** Word bank gap: the sentence has inline slots and the learner drags words into them. Returns the sentence node too. */
  function bankGap(q, bank, onChange) {
    var parts = q.split('___');
    var board = slotBoard(parts.length - 1, bank, onChange);
    var sentence = h('div', { class: 'q dnd-sentence' });
    // punctuation right after a gap stays on the same line as the gap (a comma must not wrap alone onto the next line)
    var glue = '';
    parts.forEach(function (p, i) {
      if (glue) { var m = /^[.,!?;:'")\]]+/.exec(p); if (m) { glue.appendChild(document.createTextNode(m[0])); p = p.slice(m[0].length); } glue = ''; }
      sentence.appendChild(document.createTextNode(p));
      if (i < parts.length - 1) { glue = h('span', { style: 'white-space:nowrap' }, board.slots[i]); sentence.appendChild(glue); }
    });
    return { sentence: sentence, el: h('div', { class: 'dnd' }, board.bank), answer: board.answer, set: board.set, complete: board.complete, lock: board.lock, mark: board.mark, fix: board.fix, isFixed: board.isFixed };
  }

  window.DnD = { order: order, match: match, bankGap: bankGap, clear: clearDrag };
})();
