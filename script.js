
const intro=document.getElementById('intro');
const main=document.getElementById('main');
const msg=document.getElementById('msg');
const yes=document.getElementById('yes');
const no=document.getElementById('no');
const music=document.getElementById('music');

setTimeout(()=>{intro.style.display='none';main.classList.remove('hidden');},2500);

let stage=0;
const texts=[
'Please think about it once more... 🥺',
'It might be our last chance to meet before I leave... ❤️',
'Last chance... 🥹',
'I won\'t ask again... ❤️'
];
const vols=[0.1,0.2,0.3,0.4];

function fadeTo(target){
 const i=setInterval(()=>{
  if(Math.abs(music.volume-target)<0.01){music.volume=target;clearInterval(i);return;}
  music.volume+=(music.volume<target?0.01:-0.01);
 },80);
}

function moveBtn(){
 const x=window.innerWidth-no.offsetWidth-20;
 const y=window.innerHeight-no.offsetHeight-20;
 no.style.position='fixed';
 no.style.left=Math.random()*x+'px';
 no.style.top=Math.random()*y+'px';
}

no.addEventListener('click',()=>{
 stage++;
 if(stage<=4) msg.innerHTML=texts[stage-1];

 if(stage===1){music.volume=0.1;music.play().catch(()=>{});}
 if(stage>1 && stage<=4) fadeTo(vols[stage-1]);

 if(stage>=4){
   yes.style.transform='scale('+(1+((stage-3)*0.15))+')';
 }
});

no.addEventListener('mouseenter',()=>{if(stage>=4) moveBtn();});
no.addEventListener('touchstart',()=>{if(stage>=4) moveBtn();});

yes.addEventListener('click',()=>{
 document.getElementById('card').style.display='none';
 document.getElementById('final').classList.remove('hidden');
});
