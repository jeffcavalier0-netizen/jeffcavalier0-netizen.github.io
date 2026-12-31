(()=>{var e=document.querySelector("[data-ask]");e.onsubmit=t=>{t.preventDefault();let n=e.n.value.trim(),o=e.q.value.trim();!n||!o||(location.href=`mailto:bluehousefarmfairview@gmail.com?subject=${encodeURIComponent("A question from "+n)}&body=${encodeURIComponent(`Hi Saskia,

${o}

Thank you,
${n}`)}`,e.querySelector("[data-done]").textContent="Your email is ready. Just press send.")};})();
