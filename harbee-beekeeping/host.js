(()=>{var d=t=>document.querySelector(t),w=d(".hf"),r=t=>d(t).value.trim();if(w){let t=()=>{let n=d("[name=pl]:checked").value,e=d("[name=be]:checked").value==="yes",o=["Hi Patrick,","",e?`I already have bees and could use your help with them. It's ${n}${r("#tw")?" in "+r("#tw"):""}.`:`I'd like to host a hive. I have ${n}${r("#tw")?" in "+r("#tw"):""}.`,...r("#nt")?["",r("#nt")]:[],"","Could you tell me what it would cost?","",...[r("#nm"),r("#tl")].filter(Boolean)].join(`
`);d("[data-ho]").href=`mailto:Pat@HarBee.net?subject=${encodeURIComponent(e?"Help with my bees":"Host a hive")}&body=${encodeURIComponent(o)}`};w.addEventListener("input",t),w.addEventListener("submit",n=>n.preventDefault()),t()}var D=d(".days");if(D){let t=["May","June","July","August","September"],n=["p","b","y","m","l"],e=new Date,o=(i,s)=>new Date(i,s,1+(6-new Date(i,s,1).getDay())%7,10,30),a=e.getFullYear();e>new Date(o(a,8).getTime()+72e5)&&a++;let l=0,u=i=>String(i).padStart(2,"0");D.innerHTML=t.map((i,s)=>{let h=o(a,4+s),m=e>new Date(h.getTime()+72e5),y=!m&&!l&&(l=1),c=`${a}${u(5+s)}${u(h.getDate())}`;return`<li class="${n[s]}${m?" past":""}"><b>${i} ${h.getDate()}</b><span>${m?"Done":y?"Saturday, 10:30. The next one":"Saturday, 10:30"}</span>${m?"":`<a href="data:text/calendar;charset=utf-8,${encodeURIComponent(`BEGIN:VCALENDAR\r
VERSION:2.0\r
PRODID:-//HarBee//Demos//EN\r
BEGIN:VEVENT\r
UID:${c}@harbee-demo\r
DTSTAMP:${a}0101T000000Z\r
DTSTART;TZID=America/New_York:${c}T103000\r
DTEND;TZID=America/New_York:${c}T113000\r
SUMMARY:HarBee bee demo\r
LOCATION:HarBee HQ\\, 408 US Route 206\\, Andover NJ\r
DESCRIPTION:Free. Email Pat@HarBee.net before you head out\\, the weather decides.\r
END:VEVENT\r
END:VCALENDAR`)}" download="harbee-demo-${c}.ics">Add to my calendar</a>`}</li>`}).join(""),d("[data-yr]").textContent=a}var p=d("[data-op]");if(p){let t=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(window.__now||new Date),n=l=>t.find(u=>u.type===l).value,e=n("weekday"),o=+n("hour")+ +n("minute")/60,a=e==="Fri"||e==="Sat";p.textContent=a&&o>=10&&o<17?"Open now, until 5":a&&o<10?"Opens at 10 today":e==="Fri"?"Open again tomorrow at 10":e==="Thu"?"Opens tomorrow at 10":"Opens Friday at 10"}})();
