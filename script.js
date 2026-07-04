const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

/* CONFETTI */
function Confetti(){
    this.x = Math.random()*canvas.width;
    this.y = -10;
    this.r = Math.random()*6+2;
    this.speed = Math.random()*3+2;
    this.color = `hsl(${Math.random()*360},70%,60%)`;
}

function burst(){
    for(let i=0;i<180;i++){
        particles.push(new Confetti());
    }
}

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach((p,i)=>{
        p.y += p.speed;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fill();

        if(p.y > canvas.height) particles.splice(i,1);
    });

    requestAnimationFrame(draw);
}
draw();
function birthdayFireworks(){

    let count = 0;

    const fire = setInterval(()=>{

        burst();
        emojiRain();

        count++;

        if(count >= 5){

            clearInterval(fire);

            document
            .getElementById("birthdayText")
            .classList.remove("hidden");

            setTimeout(()=>{

                document
                .getElementById("giftBtn")
                .classList.remove("hidden");

                document
                .getElementById("giftBtn")
                .classList.add("fade-in");

            },2000);

        }

    },1000);

}

/* EMOJI RAIN */
function emojiRain(){
    const emojis = ["🎉","✨","💖","🎂","🎁"];

    for(let i=0;i<35;i++){
        let e = document.createElement("div");
        e.className = "emoji";
        e.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];
        e.style.left = Math.random()*100+"vw";
        e.style.top = "-20px";
        e.style.fontSize = "20px";

        document.getElementById("rain").appendChild(e);
        setTimeout(()=>e.remove(),3000);
    }
}

/* TYPEWRITER */
function type(el,text,speed=35,cb){
    let i=0;
    el.innerHTML="";
    let t=setInterval(()=>{
        el.innerHTML += text[i];
        i++;
        if(i>=text.length){
            clearInterval(t);
            if(cb) cb();
        }
    },speed);
}

/* SCENE SWITCH */
function show(id){
    document.querySelectorAll(".scene").forEach(s=>s.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

/* START FLOW */
type(
    document.getElementById("loadingText"),
    "Loading....",
    120
);

setTimeout(()=>{

    show("intro");

    type(
        document.getElementById("text1"),
        "Today is something special...",
        100
    );

},5000);

/* EVENTS */
document.addEventListener("click",(e)=>{

if(e.target.id==="readyBtn"){

    document.getElementById("music").play();

    document.getElementById("intro")
        .classList.add("hidden");

    setTimeout(()=>{

        show("birthday");

        burst();
        emojiRain();

        document
        .getElementById("giftBtn")
        .classList.remove("hidden");
document
.getElementById("wishBtn")
.classList.add("fade-in");
    },6000);

}
if(e.target.id==="giftBtn"){

    show("gift");

}
if(e.target.id==="box"){

    show("bleh");

    type(
        document.getElementById("t1"),
        "Well, this web was ur giftt"
    );

    setTimeout(()=>{

        type(
            document.getElementById("t2"),
            "So once again, Happy Birthday 👾"
        );

    },2000);

} 
setTimeout(()=>{

    document
    .getElementById("wishBtn")
    .classList.remove("hidden");

},5000);

if(e.target.id==="wishBtn"){
    show("wish");

    type(document.getElementById("wishText"),
    "Never feel worthless because your existence matters a lot for me, maybe not for others but for me you're not just a friend. You're everything, i cant explain in words that how much grateful i am to have you in my life. And basically its totally incomplete without you. I Hope our friendship will stay forever...And we'll never be strangers... Just know ill always be there for you no matter what. So, enjoy your dayy ilyyy. ");
    
}

});