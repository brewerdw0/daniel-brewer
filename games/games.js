(function(){var n=navigator,p=((n.userAgentData&&n.userAgentData.platform)||n.platform||'')+' '+n.userAgent;
var phone=/Android|iPhone|iPad|iPod/i.test(p)||(/Mac/.test(p)&&n.maxTouchPoints>1),os=phone?'':/Win/i.test(p)?'windows':/Mac/i.test(p)?'mac':'';
document.documentElement.setAttribute('data-os-found',phone?'phone':os||'other');
if(phone)document.getElementById('phone').hidden=false;if(!os)return;
document.querySelectorAll('[data-os]').forEach(function(a){if(a.getAttribute('data-os')===os)a.parentNode.insertBefore(a,a.parentNode.firstChild);else a.classList.add('other')});
document.querySelectorAll('[data-how="'+os+'"]').forEach(function(d){d.parentNode.insertBefore(d,d.parentNode.firstChild)})})();
