function az(){return new Intl.DateTimeFormat('en-US',{timeZone:'America/Phoenix',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(window.NOW?new Date(window.NOW):new Date).reduce((a,x)=>(a[x.type]=+x.value,a),{})}
const D_=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],M_=['January','February','March','April','May','June','July','August','September','October','November','December'],U_=(y,m,d)=>new Date(Date.UTC(y,m-1,d)),add=(d,n)=>new Date(+d+n*864e5),wd=(y,m,w,n)=>{const f=U_(y,m,1).getUTCDay();return U_(y,m,1+(w-f+7)%7+(n-1)*7)};
function memorial(y){let d=U_(y,5,31);while(d.getUTCDay()!==1)d=add(d,-1);return d}
function hol(d){const m=d.getUTCMonth()+1,a=d.getUTCDate();return m===12&&a===25?'Christmas':m===1&&a===1?'New Year’s Day':m===7&&a===4?'the Fourth of July':+d===+wd(d.getUTCFullYear(),11,4,4)?'Thanksgiving':''}
function hrs(d){const w=d.getUTCDay(),y=d.getUTCFullYear();if(!w||hol(d))return null;return w<6?[8,17]:[10,d>=memorial(y)&&d<=wd(y,9,1,1)?15:17]}
const hm=h=>(h+11)%12+1;
function openNow(){const n=az(),t=n.hour+n.minute/60,d=U_(n.year,n.month,n.day),s=hrs(d);if(s&&t>=s[0]&&t<s[1])return'We’re open until '+hm(s[1])+' today, Arizona time.';let x=!s||t>=s[1]?add(d,1):d;while(!hrs(x))x=add(x,1);const k=(x-d)/864e5,w=hol(d);return(w?'Closed for '+w+'. ':'Closed right now. ')+'Open '+(k<1?'today':k<2?'tomorrow':D_[x.getUTCDay()])+' at '+hm(hrs(x)[0])+', Arizona time.'}
document.querySelectorAll('[data-open]').forEach(e=>e.textContent=openNow());
