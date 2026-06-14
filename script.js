const exitBtn =
document.getElementById("exit-btn");

const envelope =
document.getElementById("envelope");

const envelopeScreen =
document.getElementById("envelope-screen");

const storyScreen =
document.getElementById("story-screen");

const finalScreen =
document.getElementById("final-screen");

const memoryPhoto =
document.getElementById("memory-photo");

const memoryQuote =
document.getElementById("memory-quote");

const stars =
document.getElementById("stars");

const bgm =
document.getElementById("bgm");

const birthdayTitle =
document.getElementById("birthday-title");

const finalLetter =
document.getElementById("final-letter");

const signature =
document.getElementById("signature");

const endingMessage =
document.getElementById("ending-message");

/* ================================ */
/* EDIT YOUR QUOTES HERE */
/* ================================ */

const memories = [

{
image:"images/photo1.jpg",
quote:"Once upon a time, a little star named Vaishu entered our lives. ✨"
},

{
image:"images/photo2.jpg",
quote:"You grew up with laughter in your eyes and mischief in your heart. ❤️"
},

{
image:"images/photo3.jpg",
quote:"Some moments become memories. Some memories become treasures."
},

{
image:"images/photo4.jpg",
quote:"No matter how many years pass, some smiles never change."
},

{
image:"images/photo5.jpg",
quote:"Life keeps moving, but these little moments stay with us forever."
},

{
image:"images/photo6.jpg",
quote:"Through every laugh, every fight, and every silly argument, you've always been special."
},

{
image:"images/photo7.jpg",
quote:"Happy Birthday Vaishu ❤️"
}

];

let currentMemory = 0;
let finalStage = 0;

/* ================================ */
/* STARS */
/* ================================ */

function createStars(){


for(let i=0;i<150;i++){

    const star =
    document.createElement("div");

    star.classList.add("star");

    const size =
    Math.random()*6+2;

    star.style.width =
    size + "px";

    star.style.height =
    size + "px";

    star.style.left =
    "50%";

    star.style.top =
    "50%";

    const x =
    (Math.random()-0.5)*1200;

    const y =
    (Math.random()-0.5)*1200;

    star.style.setProperty(
    "--x",
    x + "px"
    );

    star.style.setProperty(
    "--y",
    y + "px"
    );

    stars.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },2000);

}


}

/* ================================ */
/* MEMORY SCREEN */
/* ================================ */

function showMemory(index){


memoryPhoto.src =
memories[index].image;

memoryQuote.innerHTML =
memories[index].quote;

memoryPhoto.style.animation =
"none";

void memoryPhoto.offsetWidth;

memoryPhoto.style.animation =
"photoReveal 1s forwards";


}

function startStory(){


createStars();

try{

    bgm.play();

}catch(error){}

setTimeout(()=>{

    envelopeScreen.style.display =
    "none";

    storyScreen.style.display =
    "flex";

    showMemory(0);

},1000);


}

function nextMemory(){


currentMemory++;

if(currentMemory < memories.length){

    showMemory(currentMemory);

}else{

    showFinale();

}


}

/* ================================ */
/* RANDOM COLLAGE */
/* ================================ */

function randomizePhotos(){


const photos =
document.querySelectorAll(
".collage-photo"
);

photos.forEach(photo=>{

    const top =
    Math.random()*70;

    const left =
    Math.random()*70;

    const rotate =
    (Math.random()*40)-20;

    photo.style.top =
    top + "%";

    photo.style.left =
    left + "%";

    photo.style.transform =
    `rotate(${rotate}deg)`;

    photo.style.opacity =
    "1";

});


}

/* ================================ */
/* FINALE */
/* ================================ */

function showFinale(){


storyScreen.style.display =
"none";

finalScreen.style.display =
"block";

randomizePhotos();

setTimeout(()=>{

    birthdayTitle.style.transition =
    "1.5s";

    birthdayTitle.style.opacity =
    "1";

},1000);

finalStage = 1;


}

/* ================================ */
/* FINAL TAP FLOW */
/* ================================ */

function handleFinalTap(){


if(finalStage === 1){

    birthdayTitle.style.opacity =
    "0";

    setTimeout(()=>{

        finalLetter.style.display =
        "block";

        finalLetter.style.animation =
        "paperOpen 1s forwards";

        finalLetter.style.opacity =
        "1";

    },500);

    finalStage = 2;

    return;

}

if(finalStage === 2){

    finalLetter.style.opacity =
    "0";

    setTimeout(()=>{

        finalLetter.style.display =
        "none";

        signature.style.display =
        "block";

        signature.style.animation =
        "fadeCard .8s forwards";

        signature.style.opacity =
        "1";

    },500);

    finalStage = 3;

    return;

}

if(finalStage === 3){

    signature.style.opacity =
    "0";

    setTimeout(()=>{

        signature.style.display =
        "none";

        endingMessage.style.display =
        "block";

        endingMessage.style.transition =
        "2s";

        endingMessage.style.opacity =
        "1";

        exitBtn.style.display =
        "block";

    },500);

    finalStage = 4;

    return;

}


}

/* ================================ */
/* EXIT */
/* ================================ */

exitBtn.addEventListener(
"click",
()=>{


bgm.pause();

bgm.currentTime = 0;

document.body.innerHTML = `

<div style="
height:100vh;
display:flex;
justify-content:center;
align-items:center;
font-size:2rem;
color:white;
background:#030712;
">

Nuvvu malli osthav naku thelusu...
Once again happy birthday ra Vaichoooooooo ❤️

</div>

`;


}
);

/* ================================ */
/* EVENTS */
/* ================================ */

envelope.addEventListener(
"click",
startStory
);

storyScreen.addEventListener(
"click",
nextMemory
);

finalScreen.addEventListener(
"click",
handleFinalTap
);
