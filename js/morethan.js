(function(){
  var html=document.documentElement;
  var saved='';
  try{saved=localStorage.getItem('morethan-theme')||'';}catch(e){}
  html.setAttribute('data-theme',saved==='light'?'light':'dark');
  var toggle=document.getElementById('mt-theme-toggle');
  if(toggle){toggle.addEventListener('click',function(){var next=html.getAttribute('data-theme')==='dark'?'light':'dark';html.setAttribute('data-theme',next);try{localStorage.setItem('morethan-theme',next);}catch(e){}});}
  var params=new URLSearchParams(window.location.search);
  var activeTag=(params.get('tag')||'').toLowerCase();
  var search=document.getElementById('mt-post-search');
  var cards=Array.prototype.slice.call(document.querySelectorAll('[data-post-card]'));
  var empty=document.getElementById('mt-empty-state');
  function filter(){var q=(search?search.value:'').trim().toLowerCase(),shown=0;cards.forEach(function(card){var title=card.getAttribute('data-title')||'',summary=card.getAttribute('data-summary')||'',tags=(card.getAttribute('data-tags')||'').split('|').map(function(x){return x.trim();});var ok=(!q||(title+' '+summary).indexOf(q)!==-1)&&(!activeTag||tags.indexOf(activeTag)!==-1);card.hidden=!ok;if(ok)shown++;});if(empty)empty.hidden=shown!==0;}
  if(search)search.addEventListener('input',filter);
  if(cards.length&&activeTag){filter();var links=document.querySelectorAll('.mt-tag-link');links.forEach(function(a){if((new URL(a.href)).searchParams.get('tag')===params.get('tag'))a.classList.add('is-active');});}
})();
