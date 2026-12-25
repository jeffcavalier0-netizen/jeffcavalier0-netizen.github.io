document.querySelector('#vf').onsubmit=e=>{e.preventDefault();const q=s=>document.querySelector(s).value;HPP.to('Question from '+q('#v1'),`Hello Andrea and Jon,\n\n${q('#v2')}\n\n${q('#v1')}\n`)};
