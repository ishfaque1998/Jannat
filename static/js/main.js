const music=document.getElementById("backgroundMusic");
const musicToggle=document.getElementById("musicToggle");
musicToggle.addEventListener("click",async()=>{
 const label=document.getElementById("musicLabel");
 try{if(music.paused){await music.play();label.textContent="Pause music"}else{music.pause();label.textContent="Play music"}}
 catch(e){label.textContent="Add your song first"}
});
const openLetter=document.getElementById("openLetter"),letterCard=document.getElementById("letterCard");
openLetter.addEventListener("click",()=>{
 letterCard.classList.toggle("visible");const opened=letterCard.classList.contains("visible");
 letterCard.setAttribute("aria-hidden",String(!opened));openLetter.classList.toggle("opened",opened);
 openLetter.querySelector(".envelope-hint").textContent=opened?"tap to close":"tap to open";
 if(opened)letterCard.scrollIntoView({behavior:"smooth",block:"center"});
});
const questions=[
 {q:"Would you choose a long conversation under the stars? ✨",a:["Absolutely! 💗","Only if there are snacks! 🍓"]},
 {q:"What makes a moment special to you?",a:["The people I'm with 💕","The little unexpected things 🌷"]},
 {q:"Should we make more happy memories together?",a:["That sounds lovely! 🥰","Let's see where the story goes ✨"]}
];
let qi=0;const qText=document.getElementById("questionText"),qNum=document.getElementById("questionNumber"),options=document.getElementById("answerOptions"),feedback=document.getElementById("answerFeedback"),next=document.getElementById("nextQuestion");
function renderQuestion(){qText.textContent=questions[qi].q;qNum.textContent=`QUESTION 0${qi+1} / 0${questions.length}`;feedback.textContent="";next.hidden=true;options.innerHTML="";
 questions[qi].a.forEach(answer=>{const b=document.createElement("button");b.className="answer-btn";b.type="button";b.textContent=answer;b.addEventListener("click",()=>{feedback.textContent="Aww, that's a lovely answer. Thank you for sharing! 💗";[...options.children].forEach(x=>x.disabled=true);next.hidden=false});options.appendChild(b)});
}
next.addEventListener("click",()=>{qi=(qi+1)%questions.length;renderQuestion()});renderQuestion();
const result=document.getElementById("proposalResult");
function showResult(title,message){document.getElementById("resultTitle").textContent=title;document.getElementById("resultText").textContent=message;result.hidden=false;result.scrollIntoView({behavior:"smooth",block:"center"})}
document.getElementById("yesButton").addEventListener("click",()=>{showResult("You just made my heart smile!","Here's to kindness, laughter, and all the lovely moments still waiting for us. 💗");launchConfetti()});
document.getElementById("thinkButton").addEventListener("click",()=>showResult("Take all the time you need. 🌷","There is no rush and no pressure. Your feelings matter, and I'm grateful you took a moment to read this."));
function launchConfetti(){const symbols=["♥","♡","✦","✧","💗"];for(let i=0;i<34;i++){const bit=document.createElement("span");bit.textContent=symbols[Math.floor(Math.random()*symbols.length)];bit.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:${45+Math.random()*30}vh;z-index:20;pointer-events:none;color:#d76f98;font-size:${14+Math.random()*20}px`;document.body.appendChild(bit);bit.animate([{transform:"translateY(0)",opacity:1},{transform:`translateY(${180+Math.random()*300}px) rotate(220deg)`,opacity:0}],{duration:1600,easing:"ease-out"});setTimeout(()=>bit.remove(),1800)}}
const layer=document.querySelector(".floating-hearts");function addHeart(){const h=document.createElement("span");h.className="float-heart";h.textContent=Math.random()>.5?"♡":"♥";h.style.left=`${Math.random()*100}%`;h.style.fontSize=`${12+Math.random()*18}px`;h.style.animationDuration=`${9+Math.random()*8}s`;layer.appendChild(h);setTimeout(()=>h.remove(),18000)}setInterval(addHeart,1500);
