/* The cast of the dialogue tasks (teacher, 9 December): Mrs Pickle the nosy neighbour, Tofu her cat,
   Sam from work and Lia the friend. A character says something first; the task is the learner's reply. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var PEOPLE = {
    pickle: { name: 'Mrs Pickle', role: 'your neighbour', svg:
      '<circle cx="40" cy="40" r="38" fill="#E8F1D9"/>' +
      '<ellipse cx="40" cy="26" rx="20" ry="14" fill="#C9C3D6"/>' +            // grey-violet curls
      '<circle cx="24" cy="24" r="7" fill="#C9C3D6"/><circle cx="56" cy="24" r="7" fill="#C9C3D6"/><circle cx="40" cy="15" r="8" fill="#C9C3D6"/>' +
      '<ellipse cx="40" cy="44" rx="17" ry="19" fill="#F4D3B5"/>' +
      '<circle cx="33" cy="41" r="6" fill="none" stroke="#5B4636" stroke-width="2"/><circle cx="47" cy="41" r="6" fill="none" stroke="#5B4636" stroke-width="2"/>' +
      '<path d="M39 41h2" stroke="#5B4636" stroke-width="2"/>' +
      '<circle cx="33" cy="41" r="2" fill="#2E2A26"/><circle cx="47" cy="41" r="2" fill="#2E2A26"/>' +
      '<path d="M34 53q6 4 12 0" fill="none" stroke="#A4513F" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="27" cy="50" r="3" fill="#F2A99A" opacity=".6"/><circle cx="53" cy="50" r="3" fill="#F2A99A" opacity=".6"/>' +
      '<path d="M18 78q22-16 44 0" fill="#7BA05B"/>' },                       // a pickle-green cardigan
    tofu: { name: 'Tofu', role: "Mrs Pickle's cat", svg:
      '<circle cx="40" cy="40" r="38" fill="#FCEBD6"/>' +
      '<path d="M18 30l4-18 14 12zM62 30l-4-18-14 12z" fill="#F0A35E"/>' +
      '<ellipse cx="40" cy="44" rx="24" ry="21" fill="#F0A35E"/>' +
      '<path d="M30 30q10-6 20 0" stroke="#D9853F" stroke-width="3" fill="none"/>' +
      '<ellipse cx="31" cy="42" rx="3.5" ry="2" fill="#2E2A26"/><ellipse cx="49" cy="42" rx="3.5" ry="2" fill="#2E2A26"/>' +   // half-closed, unimpressed eyes
      '<path d="M27 39h8M45 39h8" stroke="#2E2A26" stroke-width="1.6"/>' +
      '<path d="M38 49l2 2 2-2z" fill="#C2554A"/>' +
      '<path d="M36 55q4-3 8 0" stroke="#2E2A26" stroke-width="1.6" fill="none"/>' +
      '<path d="M16 48l12 2M16 54l12-1M64 48l-12 2M64 54l-12-1" stroke="#8A5A2E" stroke-width="1.2"/>' },
    sam: { name: 'Sam', role: 'from work', svg:
      '<circle cx="40" cy="40" r="38" fill="#DCEAF5"/>' +
      '<ellipse cx="40" cy="44" rx="17" ry="19" fill="#C89770"/>' +
      '<path d="M23 38q0-18 17-18t17 18q-6-8-17-8t-17 8z" fill="#3B2A20"/>' +
      '<circle cx="33" cy="42" r="2" fill="#2E2A26"/><circle cx="47" cy="42" r="2" fill="#2E2A26"/>' +
      '<path d="M34 53q6 3 12 0" fill="none" stroke="#6E3A2A" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M18 78q22-16 44 0" fill="#4A6FA5"/><path d="M37 66l3 8 3-8z" fill="#E2B33C"/>' +              // shirt and a yellow tie
      '<rect x="52" y="54" width="9" height="11" rx="2" fill="#FFFFFF" stroke="#8C7A66"/><path d="M61 57q4 2 0 5" stroke="#8C7A66" fill="none"/>' },  // a coffee cup
    lia: { name: 'Lia', role: 'your friend', svg:
      '<circle cx="40" cy="40" r="38" fill="#F7E1E8"/>' +
      '<path d="M20 50q-2-32 20-32t20 32q-4 10-8 10V40H28v20q-4 0-8-10z" fill="#B5483F"/>' +
      '<ellipse cx="40" cy="44" rx="15" ry="17" fill="#F1C9A8"/>' +
      '<path d="M26 36q14-10 28 0" fill="#B5483F"/>' +
      '<circle cx="34" cy="43" r="2" fill="#2E2A26"/><circle cx="46" cy="43" r="2" fill="#2E2A26"/>' +
      '<path d="M34 51q6 5 12 0" fill="#FFFFFF" stroke="#9B3B4A" stroke-width="1.8"/>' +
      '<circle cx="25" cy="48" r="2.5" fill="#E2B33C"/><circle cx="55" cy="48" r="2.5" fill="#E2B33C"/>' +
      '<path d="M20 78q20-14 40 0" fill="#3E8E7E"/>' },
  };

  function face(who) {
    var p = PEOPLE[who] || PEOPLE.pickle;
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 80 80'); s.setAttribute('class', 'cast-face'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = p.svg;
    return s;
  }

  function talk(who, says) {
    var p = PEOPLE[who] || PEOPLE.pickle;
    var box = document.createElement('div'); box.className = 'cast cast-' + who;
    var name = document.createElement('div'); name.className = 'cast-name';
    var b = document.createElement('b'); b.textContent = p.name; name.appendChild(b);
    name.appendChild(document.createTextNode(' · ' + p.role));
    var bubble = document.createElement('div'); bubble.className = 'cast-bubble';
    bubble.appendChild(name);
    String(says).split('\n').forEach(function (line) { var q = document.createElement('div'); q.className = 'cast-says'; q.textContent = line; bubble.appendChild(q); });
    box.appendChild(face(who)); box.appendChild(bubble);
    return box;
  }

  window.Cast = { talk: talk, face: face, people: PEOPLE };
})();
