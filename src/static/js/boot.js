(function(d){d.classList.add("js");try{var c=navigator.connection||{};if(sessionStorage.getItem("orvx-seen")||c.saveData||/2g|3g/.test(c.effectiveType||""))d.classList.add("quick")}catch(e){}try{if(window.CSS&&CSS.registerProperty&&(CSS.supports("mask-composite","intersect")||CSS.supports("-webkit-mask-composite","source-in")))d.classList.add("houdini")}catch(e){}})(document.documentElement);
// safety net: if the main script is delayed or blocked, reveal the page anyway
setTimeout(function(){if(document.body)document.body.classList.add("loaded")},4000);
