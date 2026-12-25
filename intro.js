(function(){var v=document.querySelector('.veil');if(!v)return;
try{if(sessionStorage.getItem('m')){v.remove();return}sessionStorage.setItem('m','1')}catch(e){}
v.addEventListener('animationend',function(e){if(e.target===v)v.remove()})})();
