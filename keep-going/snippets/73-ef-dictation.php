add_action('wp_footer', function () {
	if (is_admin()) return; ?>
<style id="ef-dictation">
.ef-dict{display:grid;gap:12px;margin:0 0 6px}
.ef-dict-item{background:#fff;border:1px solid #D9DEE7;border-radius:12px;padding:12px 14px;color:#1F2A44}
.ef-dict-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ef-dict-n{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;border-radius:999px;background:#EEF1F6;color:#1F2A44;font-weight:700;font-size:.85rem}
.ef-dict-btn{border:1px solid #1F2A44;border-radius:999px;background:#1F2A44;color:#fff;padding:6px 14px;font-weight:700;font-size:.9rem;line-height:1.2;cursor:pointer}
.ef-dict-btn.slow{background:#fff;color:#1F2A44}
.ef-dict-btn.is-playing{background:#FFE9A8;color:#1F2A44;border-color:#E8C883}
.ef-dict-btn:focus-visible,.ef-dict-input:focus-visible{outline:3px solid #91CBC4;outline-offset:2px}
.ef-dict-count{margin-left:auto;font-size:.85rem;color:#4A5468;font-variant-numeric:tabular-nums}
.ef-dict-input{display:block;width:100%;box-sizing:border-box;margin-top:10px;padding:10px 12px;border:1px solid #C9D0DC;border-radius:8px;font-size:1.05rem;font-family:Georgia,serif;color:#1F2A44;background:#fff}
.ef-dict-slots{display:flex;gap:4px;margin-top:7px;flex-wrap:wrap}
.ef-dict-slots i{display:block;width:22px;height:5px;border-radius:3px;background:#E3E7EE}
.ef-dict-slots i.on{background:#1F2A44}
.ef-dict-slots i.over{background:#C62828}
.ef-dict-res{margin-top:8px;font-family:Georgia,serif;font-size:1.02rem;line-height:1.8}
.ef-dict-res .ok{color:#2E7D32;font-weight:700}
.ef-dict-res .bad{color:#C62828;font-weight:700;border-bottom:2px dotted #C62828}
.ef-dict-res .mark{font-family:inherit;font-weight:700;margin-right:6px}
.ef-dict-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px}
.ef-dict-score{font-weight:700;color:#1F2A44}
.ef-dict-legend{font-size:.85rem;color:#4A5468;margin:8px 0 0}
.ef-dict-<script id="ef-dictation-js">
(function(){
	var audio = null, playing = null;
	function norm(w){ return w.toLowerCase().replace(/[’‘'\x60´]/g,'').replace(/[.,!?;:"“”()–—-]/g,'').trim(); }
	function toks(s){ return s.split(/\s+/).filter(function(t){ return norm(t) !== ''; }); }
	function stop(){ if (audio) { audio.pause(); } if (playing) { playing.classList.remove('is-playing'); playing = null; } }
	function play(btn, src, rate){
		if (playing === btn) { stop(); return; }
		stop();
		audio = new Audio(src); audio.playbackRate = rate; if ('preservesPitch' in audio) audio.preservesPitch = true;
		playing = btn; btn.classList.add('is-playing');
		audio.addEventListener('ended', stop);
		var p = audio.play(); if (p && p.catch) p.catch(stop);
	}
	function align(a, b){
		var m = a.length, n = b.length, d = [], i, j;
		for (i = 0; i <= m; i++) { d[i] = []; for (j = 0; j <= n; j++) d[i][j] = 0; }
		for (i = m - 1; i >= 0; i--) for (j = n - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i+1][j+1] + 1 : Math.max(d[i+1][j], d[i][j+1]);
		var pairs = [], x = 0, y = 0;
		while (x < m && y < n) { if (a[x] === b[y]) { pairs.push([x, y]); x++; y++; } else if (d[x+1][y] >= d[x][y+1]) x++; else y++; }
		return pairs;
	}
	function el(tag, cls, txt){ var e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; }
	function btn(cls, txt){ var b = el('button', 'ef-dict-btn ' + cls, txt); b.type = 'button'; return b; }
	function setup(box){
		if (box.getAttribute('data-ef-ready')) return;
		box.setAttribute('data-ef-ready','1');
		var items = [].slice.call(box.querySelectorAll('.ef-dict-item'));
		items.forEach(function(it, k){
			var text = it.getAttribute('data-text') || '', src = it.getAttribute('data-audio') || '';
			var tgtRaw = toks(text), tgt = tgtRaw.map(norm), total = tgt.length;
			it.innerHTML = '';
			var top = el('div', 'ef-dict-top');
			var b1 = btn('', '▶ Listen'), b2 = btn('slow', '▶ Slower'), cnt = el('span', 'ef-dict-count');
			b1.addEventListener('click', function(){ play(b1, src, 1); });
			b2.addEventListener('click', function(){ play(b2, src, 0.7); });
			top.appendChild(el('span', 'ef-dict-n', String(k + 1))); top.appendChild(b1); top.appendChild(b2); top.appendChild(cnt);
			var inp = el('input', 'ef-dict-input'); inp.type = 'text';
			inp.setAttribute('autocomplete','off'); inp.setAttribute('autocapitalize','off'); inp.setAttribute('spellcheck','false');
			inp.setAttribute('aria-label','Sentence ' + (k + 1) + ', ' + total + ' words');
			var slots = el('div', 'ef-dict-slots'); slots.setAttribute('aria-hidden','true');
			for (var i = 0; i < total; i++) slots.appendChild(el('i'));
			var row = el('div', 'ef-dict-row');
			var c = btn('small', 'Check'), s = btn('small slow', 'Show answer'), isc = el('span', 'ef-dict-iscore');
			row.appendChild(c); row.appendChild(s); row.appendChild(isc);
			var res = el('div', 'ef-dict-res'); res.setAttribute('aria-live','polite');
			var ans = el('div', 'ef-dict-ans');
			res.addEventListener('click', function(){ inp.focus(); });
			function clearFb(){ res.innerHTML = ''; isc.textContent = ''; }
			function upd(){
				var n = toks(inp.value).length;
				cnt.textContent = n + ' / ' + total + ' words';
				[].slice.call(slots.children).forEach(function(x, i){ x.className = i < n ? 'on' : ''; });
				if (n > total && slots.lastChild) slots.lastChild.className = 'over';
			}
			inp.addEventListener('input', function(){ upd(); clearFb(); });
			inp.addEventListener('keydown', function(e){ if (e.key === 'Enter') { e.preventDefault(); check(); } });
			function check(){
				var inRaw = toks(inp.value), inN = inRaw.map(norm), pairs = align(tgt, inN);
				res.innerHTML = '';
				var ti = 0, ii = 0, right = pairs.length;
				function gaps(nt, nw){
					for (var q = 0; q < nw; q++) { res.appendChild(el('span', 'wrong', inRaw[ii + q])); res.appendChild(document.createTextNode(' ')); }
					for (var g = nw; g < nt; g++) { res.appendChild(el('span', 'gap', '___')); res.appendChild(document.createTextNode(' ')); }
				}
				pairs.forEach(function(p){
					gaps(p[0] - ti, p[1] - ii); ii = p[1];
					res.appendChild(el('span', 'ok', inRaw[p[1]])); res.appendChild(document.createTextNode(' '));
					ti = p[0] + 1; ii = p[1] + 1;
				});
				gaps(total - ti, inRaw.length - ii);
				var good = right === total && inRaw.length === total;
				var mark = el('span', 'mark', good ? '✓' : '✗'); mark.style.color = good ? '#2E7D32' : '#C62828';
				res.insertBefore(mark, res.firstChild);
				isc.textContent = right + ' / ' + total; isc.style.color = good ? '#2E7D32' : '#C62828';
				return [right, total];
			}
			c.addEventListener('click', function(){ stop(); check(); });
			s.addEventListener('click', function(){ ans.textContent = ans.textContent ? '' : text; s.textContent = ans.textContent ? 'Hide answer' : 'Show answer'; });
			upd();
			it.appendChild(top); it.appendChild(inp); it.appendChild(slots); it.appendChild(row); it.appendChild(res); it.appendChild(ans);
			it._check = check;
			it._reset = function(){ inp.value = ''; clearFb(); ans.textContent = ''; s.textContent = 'Show answer'; upd(); };
		});
		var act = el('div', 'ef-dict-actions');
		var ca = btn('', 'Check all'), ra = btn('slow', 'Start again'), sc = el('span', 'ef-dict-score'); sc.setAttribute('aria-live','polite');
		ca.addEventListener('click', function(){ stop(); var a = 0, t = 0; items.forEach(function(it){ var x = it._check(); a += x[0]; t += x[1]; }); sc.textContent = a + ' / ' + t + ' words correct'; });
		ra.addEventListener('click', function(){ stop(); items.forEach(function(it){ it._reset(); }); sc.textContent = ''; });
		act.appendChild(ca); act.appendChild(ra); act.appendChild(sc);
		box.appendChild(act);
		box.appendChild(el('p', 'ef-dict-legend', 'Check each sentence on its own, or all at once. Green words are right, red words are wrong, ___ shows a missing word. Fix your sentence in the box and check again. Capital letters, apostrophes and punctuation don’t matter.'));
	}
	function init(){ document.querySelectorAll('.ef-dict').forEach(setup); }
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
</script>
<?php }, 99);
