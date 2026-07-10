const gift = document.getElementById("gift");
const message = document.getElementById("message");
const typing = document.getElementById("typing");

const text =
"💖 Happy Birthday! 💖\n\nMay Allah bless you with happiness, success, good health, and endless smiles.\n\n🌹 Stay Happy Always 🌹";

gift.addEventListener("click", () => {

message.style.display = "block";

typing.innerHTML = "";

typeWriter();

confetti();

});

function typeWriter(){

let i = 0;

typing.innerHTML = "";

const timer = setInterval(() => {

typing.innerHTML += text.charAt(i);

i++;

if(i >= text.length){

clearInterval(timer);

}

},40);

}

function confetti(){

for(let i=0;i<80;i++){

const c=document.createElement("div");

c.innerHTML=["🎊","🎉","✨","💖","⭐"][Math.floor(Math.random()*5)];

c.style.position="fixed";
c.style.left=Math.random()*100+"vw";
c.style.top="-20px";
c.style.fontSize=(15+Math.random()*20)+"px";
c.style.animation="fall 4s linear forwards";
c.style.pointerEvents="none";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},4000);

}

}


/* ================= HEARTS ================= */

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*20)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,400);


/* ================= STARS ================= */

function createStars(){

for(let i=0;i<80;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*2+"s";

document.body.appendChild(star);

}

}

createStars();

/* ================= PETALS ================= */

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

const flowers=["🌸","🌺","🌷","🌹","💮"];

petal.innerHTML=flowers[Math.floor(Math.random()*flowers.length)];

petal.style.left=Math.random()*100+"vw";

petal.style.fontSize=(18+Math.random()*18)+"px";

document.body.appendChild(petal);

setTimeout(()=>{

petal.remove();

},10000);

}

setInterval(createPetal,900);

/* ================= MOUSE SPARKLES ================= */

document.addEventListener("mousemove",(e)=>{

const s=document.createElement("div");

s.className="sparkle";

s.innerHTML="✨";

s.style.left=e.pageX+"px";

s.style.top=e.pageY+"px";

document.body.appendChild(s);

setTimeout(()=>{

s.remove();

},1000);

});