// Three looks for the cast, for the teacher to choose (9 December)
window.STYLES = {
  // B: line drawing, one ink colour, like a sketch in a notebook
  B: {
    pickle: '<circle cx="40" cy="40" r="38" fill="#FFFFFF" stroke="#166B5D" stroke-width="2"/>' +
      '<g fill="none" stroke="#1E1E2C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M22 34q-4-16 10-18q4-8 14-4q12-2 12 10q6 6 0 14"/>' +
      '<path d="M24 36q-2 24 16 26q18-2 16-26"/>' +
      '<circle cx="32" cy="42" r="6"/><circle cx="48" cy="42" r="6"/><path d="M38 42h4"/>' +
      '<path d="M34 54q6 4 12 0"/><path d="M40 46v3"/>' +
      '<path d="M14 76q8-12 26-12t26 12"/></g>' +
      '<circle cx="32" cy="42" r="1.6" fill="#1E1E2C"/><circle cx="48" cy="42" r="1.6" fill="#1E1E2C"/>' +
      '<path d="M50 12q6-6 12 0q-2 6-6 6q-4 0-6-6z" fill="#DE3163"/>',          // a tomato on her hair
    tofu: '<circle cx="40" cy="40" r="38" fill="#FFFFFF" stroke="#166B5D" stroke-width="2"/>' +
      '<g fill="none" stroke="#1E1E2C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M18 32l4-18 12 10q6-2 12 0l12-10 4 18q6 24-22 28q-28-4-22-28z"/>' +
      '<path d="M27 42h9M44 42h9"/><path d="M38 50l2 2 2-2"/><path d="M35 56q5-3 10 0"/>' +
      '<path d="M12 46l12 2M12 52l12-1M68 46l-12 2M68 52l-12-1"/></g>',
    sam: '<circle cx="40" cy="40" r="38" fill="#FFFFFF" stroke="#166B5D" stroke-width="2"/>' +
      '<g fill="none" stroke="#1E1E2C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M24 38q-2-20 16-20q18 0 16 20q-6-8-16-8t-16 8z"/>' +
      '<path d="M24 38q0 22 16 24q16-2 16-24"/>' +
      '<path d="M31 44h4M45 44h4"/><path d="M34 54q6 3 12 0"/>' +
      '<path d="M14 76q8-12 26-12t26 12"/><path d="M40 64l-3 10M40 64l3 10"/></g>' +
      '<rect x="56" y="56" width="10" height="12" rx="2" fill="#F3EAD3" stroke="#1E1E2C" stroke-width="2"/>',
    lia: '<circle cx="40" cy="40" r="38" fill="#FFFFFF" stroke="#166B5D" stroke-width="2"/>' +
      '<g fill="none" stroke="#1E1E2C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M22 56q-6-38 18-38q24 0 18 38"/>' +
      '<path d="M26 40q0 22 14 22q14 0 14-22"/><path d="M26 36q8-10 28 0"/>' +
      '<circle cx="34" cy="44" r="1.2"/><circle cx="46" cy="44" r="1.2"/><path d="M34 52q6 5 12 0"/>' +
      '<path d="M16 76q8-10 24-10t24 10"/></g>' +
      '<circle cx="26" cy="50" r="2.5" fill="#DEC17A"/><circle cx="54" cy="50" r="2.5" fill="#DEC17A"/>',
  },
  // C: bold shapes, big heads, exaggerated (a pickle-shaped hat, a very round cat)
  C: {
    pickle: '<rect x="2" y="2" width="76" height="76" rx="22" fill="#7BA05B"/>' +
      '<ellipse cx="40" cy="14" rx="22" ry="8" fill="#4E7A35"/><circle cx="30" cy="12" r="1.6" fill="#A9C48C"/><circle cx="44" cy="10" r="1.6" fill="#A9C48C"/><circle cx="52" cy="15" r="1.6" fill="#A9C48C"/>' +
      '<rect x="18" y="18" width="44" height="50" rx="20" fill="#F6D2B6"/>' +
      '<circle cx="31" cy="40" r="9" fill="#FFFFFF" stroke="#1E1E2C" stroke-width="3"/><circle cx="49" cy="40" r="9" fill="#FFFFFF" stroke="#1E1E2C" stroke-width="3"/>' +
      '<circle cx="33" cy="40" r="3.5" fill="#1E1E2C"/><circle cx="51" cy="40" r="3.5" fill="#1E1E2C"/>' +
      '<ellipse cx="40" cy="58" rx="6" ry="4" fill="#DE3163"/>',                // "Oh!" mouth
    tofu: '<rect x="2" y="2" width="76" height="76" rx="22" fill="#DEC17A"/>' +
      '<path d="M12 34l6-24 16 14zM68 34l-6-24-16 14z" fill="#E07B2E"/>' +
      '<circle cx="40" cy="46" r="28" fill="#E07B2E"/>' +
      '<rect x="24" y="40" width="12" height="4" rx="2" fill="#1E1E2C"/><rect x="44" y="40" width="12" height="4" rx="2" fill="#1E1E2C"/>' +
      '<path d="M34 58q6-5 12 0" stroke="#1E1E2C" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="40" cy="51" r="2.5" fill="#DE3163"/>',
    sam: '<rect x="2" y="2" width="76" height="76" rx="22" fill="#5B6B8C"/>' +
      '<rect x="18" y="16" width="44" height="52" rx="20" fill="#B9835C"/>' +
      '<path d="M18 34q0-20 22-20t22 20q-8-6-22-6t-22 6z" fill="#1E1E2C"/>' +
      '<rect x="26" y="38" width="10" height="8" rx="3" fill="#1E1E2C"/><rect x="44" y="38" width="10" height="8" rx="3" fill="#1E1E2C"/><rect x="36" y="40" width="8" height="2" fill="#1E1E2C"/>' +
      '<path d="M32 56h16" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M30 76l10-10 10 10z" fill="#DEC17A"/>',
    lia: '<rect x="2" y="2" width="76" height="76" rx="22" fill="#DE3163"/>' +
      '<circle cx="40" cy="38" r="26" fill="#7A2E1F"/>' +
      '<rect x="22" y="22" width="36" height="46" rx="18" fill="#F1C9A8"/>' +
      '<path d="M22 34q18-16 36 0v-6q-18-12-36 0z" fill="#7A2E1F"/>' +
      '<circle cx="33" cy="44" r="3" fill="#1E1E2C"/><circle cx="47" cy="44" r="3" fill="#1E1E2C"/>' +
      '<path d="M32 54q8 8 16 0z" fill="#FFFFFF"/><circle cx="20" cy="50" r="4" fill="#DEC17A"/><circle cx="60" cy="50" r="4" fill="#DEC17A"/>',
  },
};
