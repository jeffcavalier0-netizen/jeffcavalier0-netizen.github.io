/* The menu on phones, and the bar at the top */
(function(){
 var m=document.getElementById("mnav"),b=document.getElementById("menuBtn"),t=document.getElementById("top");
 function set(o){m.classList.toggle("open",o);b.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""}
 b.onclick=function(){set(true);document.getElementById("mclose").focus()};
 document.getElementById("mclose").onclick=function(){set(false);b.focus()};
 addEventListener("keydown",function(e){if(e.key==="Escape")set(false)});
 function sc(){t.classList.toggle("scrolled",scrollY>30)}addEventListener("scroll",sc,{passive:true});sc();
})();
