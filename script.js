function loadNavbar(){
const n=document.getElementById("navbar");
if(!n)return;
n.innerHTML=`<div class='nav'>
<button onclick="goHome()">Home</button>
<button onclick="goLessons()">Lessons</button>
<button onclick="goPractice()">Practice</button>
<button onclick="goLeaderboard()">Leaderboard</button>
<button onclick="goSettings()">Settings</button>
</div>`;
}

function goHome(){location="index.html"}
function goLessons(){location="lesson.html"}
function goPractice(){location="practise.html"}
function goLeaderboard(){location="leaderboard.html"}
function goSettings(){location="settings.html"}

loadNavbar();

function startLesson(l){localStorage.setItem("typingLevel",l);location="practise.html"}

let timeLimit=30;
function setTime(s){localStorage.setItem("timeMode",s);location.reload()}

function changeTheme(t){document.body.className=t}

const textDisplay=document.getElementById("textDisplay");
const textInput=document.getElementById("textInput");
const wpm=document.getElementById("wpm");
const accuracy=document.getElementById("accuracy");
const timer=document.getElementById("timer");

let level=localStorage.getItem("typingLevel")||1;
let time=localStorage.getItem("timeMode")||30;

let text="The quick brown fox jumps over the lazy dog.";
if(level==1)text="cat dog sun tree pen";
if(level==3)text="Programming requires logic and consistency.";

if(textDisplay){
text.split("").forEach(c=>{
let s=document.createElement("span");
s.innerText=c;
textDisplay.appendChild(s);
});
}

let start=null;
let correct=0;

if(textInput){
textInput.addEventListener("input",()=>{
if(!start)start=new Date();

let val=textInput.value;
let spans=textDisplay.querySelectorAll("span");
correct=0;

spans.forEach((s,i)=>{
let c=val[i];

s.classList.remove("current");
if(i==val.length)s.classList.add("current");

if(!c){
s.classList.remove("correct","wrong");
}
else if(c==s.innerText){
s.classList.add("correct");
correct++;
}
else{
s.classList.add("wrong");
}
});

let acc=Math.floor((correct/val.length)*100)||100;
accuracy.innerText=acc+"%";

let sec=(new Date()-start)/1000;
let wpmVal=Math.round((correct/5)/(sec/60))||0;
wpm.innerText=wpmVal;
});
}

window.addEventListener("keydown",e=>{
if(e.key=="Escape")location.reload();
});

const lb=document.getElementById("leaderboard");
if(lb){
let s=JSON.parse(localStorage.getItem("scores"))||[];
s.forEach(x=>{
let d=document.createElement("div");
d.innerHTML=`${x.wpm} WPM - ${x.accuracy}%`;
lb.appendChild(d);
});
}
