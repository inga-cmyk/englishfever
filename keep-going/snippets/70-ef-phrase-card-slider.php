add_action('wp_footer', function () {
	if (is_admin()) return; ?>
<style id="ef-phrase-card-slider">
.ef-play,.ef-mic,.ef-you{display:inline-flex !important;align-items:center;justify-content:center;width:50px !important;height:50px !important;padding:0 !important;border-radius:50% !important;font-size:0 !important;line-height:0 !important;text-decoration:none !important;cursor:pointer;box-shadow:0 2px 8px rgba(38,52,71,.12);transition:transform .15s ease,background-color .15s ease,color .15s ease,opacity .15s ease}
.ef-play::before{content:"";display:block;width:0;height:0;border-style:solid;border-width:9px 0 9px 15px;border-color:transparent transparent transparent currentColor;margin-left:4px}
.ef-play.is-playing::before{width:15px;height:17px;box-sizing:border-box;border-width:0 5px;border-color:currentColor;margin-left:0}
.ef-play:hover,.ef-mic:hover,.ef-you:not([disabled]):hover{transform:scale(1.07)}
.ef-play:focus-visible,.ef-mic:focus-visible,.ef-you:focus-visible{outline:3px solid #91CBC4;outline-offset:3px}
.ef-actions{display:flex;justify-content:center;gap:18px;margin:auto 0 12px}
.ef-actions .ef-play{margin:0 !important}
.ef-act{display:flex;flex-direction:column;align-items:center;gap:5px}
.ef-act-label{font-size:.74rem;font-weight:700;letter-spacing:.03em;color:#4A5468;font-style:normal}
.ef-mic{border:1px solid #1F2A44 !important;background:#fff !important;color:#1F2A44 !important}
.ef-mic svg,.ef-you svg{width:20px;height:20px;display:block}
.ef-mic.is-rec{background:#D92D20 !important;border-color:#D92D20 !important;color:#fff !important;animation:ef-rec-pulse 1.4s ease-in-out infinite}
.ef-you{border:1px solid #E8C883 !important;background:#FFE9A8 !important;color:#1F2A44 !important}
.ef-you[disabled]{opacity:.35;cursor:default;box-shadow:none}
.ef-you.is-playing{background:#1F2A44 !important;color:#FFE9A8 !important;border-color:#1F2A44 !important}
@keyframes ef-rec-pulse{0%,100%{box-shadow:0 0 0 0 rgba(217,45,32,.45)}50%{box-shadow:0 0 0 8px rgba(217,45,32,0)}}
@supports (animation-timeline: view()){
.ef-cards > .ef-card{animation:ef-card-focus linear both;animation-timeline:view(inline);animation-range:cover 0% cover 100%}
@keyframes ef-card-focus{0%{opacity:.45;transform:scale(.9)}42%,58%{opacity:1;transform:scale(1);border-color:currentColor;box-shadow:0 8px 24px color-mix(in srgb,currentColor 22%,transparent)}100%{opacity:.45;transform:scale(.9)}}
}
@media (prefers-reduced-motion: reduce){.ef-cards > .ef-card{animation:none}.ef-play,.ef-mic,.ef-you{transition:none}.ef-mic.is-rec{animation:none}}
</style>
<script id="ef-phrase-card-slider-js">
(function(){
	var audio = null, current = null, rec = null, recBtn = null, stream = null, recTimer = null;
	var MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
	var STOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/></svg>';
	var YOU = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
	var PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="6" width="3.5" height="12" fill="currentColor"/><rect x="13.5" y="6" width="3.5" height="12" fill="currentColor"/></svg>';

	function setIdle(b){
		if(!b) return;
		b.classList.remove('is-playing');
		b.setAttribute('aria-pressed','false');
		if (b.classList.contains('ef-you')) { b.innerHTML = YOU; b.setAttribute('aria-label','Play my recording'); return; }
		b.setAttribute('aria-label','Play');
		if (b.hasAttribute('data-ef-bg')) { b.style.backgroundColor = b.getAttribute('data-ef-bg'); b.style.color = b.getAttribute('data-ef-fg'); }
	}
	function setPlaying(b){
		b.classList.add('is-playing');
		b.setAttribute('aria-pressed','true');
		if (b.classList.contains('ef-you')) { b.innerHTML = PAUSE; b.setAttribute('aria-label','Pause'); return; }
		if (!b.hasAttribute('data-ef-bg')) { b.setAttribute('data-ef-bg', b.style.backgroundColor); b.setAttribute('data-ef-fg', b.style.color); }
		var cs = getComputedStyle(b), bgc = cs.backgroundColor, fgc = cs.color;
		b.setAttribute('aria-label','Pause');
		b.style.backgroundColor = fgc;
		b.style.color = bgc;
	}
	function play(b, src){
		if (current === b && audio && !audio.paused) { audio.pause(); return; }
		if (audio) audio.pause();
		setIdle(current);
		current = b;
		var a = audio = new Audio(src);
		a.addEventListener('ended', function(){ setIdle(b); });
		a.addEventListener('pause', function(){ setIdle(b); });
		setPlaying(b);
		var p = a.play();
		if (p && p.catch) p.catch(function(){ setIdle(b); });
	}
	function stopRec(){
		if (rec && rec.state !== 'inactive') rec.stop();
		clearTimeout(recTimer);
	}
	function startRec(btn){
		if (!navigator.mediaDevices || !window.MediaRecorder) { btn.parentNode.querySelector('.ef-act-label').textContent = 'Not supported'; return; }
		if (audio) audio.pause();
		navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
			stream = s; recBtn = btn;
			var chunks = [];
			var r = rec = new MediaRecorder(s);
			r.ondataavailable = function(e){ if (e.data && e.data.size) chunks.push(e.data); };
			r.onstop = function(){
				s.getTracks().forEach(function(t){ t.stop(); });
				btn.classList.remove('is-rec'); btn.innerHTML = MIC; btn.setAttribute('aria-label','Record yourself');
				btn.parentNode.querySelector('.ef-act-label').textContent = 'Say it';
				var you = btn.closest('.ef-actions').querySelector('.ef-you');
				if (chunks.length) {
					var old = you.getAttribute('data-src'); if (old) URL.revokeObjectURL(old);
					you.setAttribute('data-src', URL.createObjectURL(new Blob(chunks, {type: r.mimeType || 'audio/webm'})));
					you.removeAttribute('disabled');
				}
				if (rec === r) { rec = null; recBtn = null; }
			};
			r.start();
			btn.classList.add('is-rec'); btn.innerHTML = STOP; btn.setAttribute('aria-label','Stop recording');
			btn.parentNode.querySelector('.ef-act-label').textContent = 'Stop';
			recTimer = setTimeout(stopRec, 20000);
		}).catch(function(){
			btn.parentNode.querySelector('.ef-act-label').textContent = 'Mic blocked';
		});
	}
	function act(btn, label){
		var d = document.createElement('div'); d.className = 'ef-act';
		var l = document.createElement('span'); l.className = 'ef-act-label'; l.textContent = label;
		d.appendChild(btn); d.appendChild(l); return d;
	}
	function init(){
		document.querySelectorAll('a.ef-play').forEach(function(b){
			b.setAttribute('role','button');
			b.setAttribute('aria-label','Play');
			b.setAttribute('aria-pressed','false');
			b.setAttribute('title','Listen');
			var card = b.closest('.ef-card');
			if (!card || card.querySelector('.ef-actions')) return;
			var row = document.createElement('div'); row.className = 'ef-actions';
			b.parentNode.insertBefore(row, b);
			row.appendChild(act(b, 'Listen'));
			var mic = document.createElement('button'); mic.type = 'button'; mic.className = 'ef-mic'; mic.innerHTML = MIC; mic.setAttribute('aria-label','Record yourself'); mic.title = 'Record yourself';
			var you = document.createElement('button'); you.type = 'button'; you.className = 'ef-you'; you.innerHTML = YOU; you.disabled = true; you.setAttribute('aria-label','Play my recording'); you.title = 'Play my recording';
			row.appendChild(act(mic, 'Say it'));
			row.appendChild(act(you, 'You'));
		});
	}
	document.addEventListener('click', function(e){
		var t = e.target.closest ? e.target : null; if (!t) return;
		var b = t.closest('a.ef-play');
		if (b) { e.preventDefault(); if (rec) stopRec(); play(b, b.getAttribute('href')); return; }
		var m = t.closest('button.ef-mic');
		if (m) { e.preventDefault(); if (rec) { var same = recBtn === m; stopRec(); if (same) return; } startRec(m); return; }
		var y = t.closest('button.ef-you');
		if (y && !y.disabled) { e.preventDefault(); if (rec) stopRec(); play(y, y.getAttribute('data-src')); }
	});
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
</script>
<?php }, 99);
