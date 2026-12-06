/* Optional: external copy of the inline theme scripts (head init + toggle). */
(function(){
	var DEFAULT_SCHEME = 'dark'; // 'light' | 'dark' | 'system'
	var r = document.documentElement, s = null;
	try { s = localStorage.getItem('scheme'); } catch (e) {}
	if (s !== 'light' && s !== 'dark') {
		s = DEFAULT_SCHEME === 'system'
			? (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
			: DEFAULT_SCHEME;
	}
	r.setAttribute('data-theme', s);
})();

(function(d){
	var r = d.documentElement, b = d.getElementById('theme-toggle'), i = d.getElementById('theme-icon');
	function sync(){ if (i) i.textContent = r.getAttribute('data-theme') === 'light' ? '\u2600\uFE0F' : '\uD83C\uDF19'; }
	sync();
	if (b) b.addEventListener('click', function(){
		var n = r.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
		r.setAttribute('data-theme', n);
		try { localStorage.setItem('scheme', n); } catch (e) {}
		sync();
	});
	d.addEventListener('click', function(e){
		var o = d.querySelectorAll('.catsel[open]');
		for (var k = 0; k < o.length; k++) { if (!o[k].contains(e.target)) o[k].removeAttribute('open'); }
	});
})(document);
