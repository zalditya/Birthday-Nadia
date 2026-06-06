const pages = document.querySelectorAll(".page");

function nextPage(pageNumber){

pages.forEach(page=>{
page.classList.remove("active");
});

document
.getElementById(`page${pageNumber}`)
.classList.add("active");

if(pageNumber !== 1){

const music =
document.getElementById("bgMusic");

music.play().catch(()=>{});

}

}

/* Gallery */

const photos = [
"photos/1.JPEG",
"photos/2.JPEG",
"photos/3.JPEG",
"photos/4.JPEG",
"photos/5.JPEG"
];

let currentPhoto = 0;

setInterval(()=>{

const slide =
document.getElementById("slide");

if(!slide) return;

currentPhoto++;

if(currentPhoto >= photos.length){
currentPhoto = 0;
}

slide.src = photos[currentPhoto];

},3000);

/* Floating Hearts */

const hearts =
document.querySelector(".hearts");

for(let i=0;i<25;i++){

const heart =
document.createElement("span");

heart.innerHTML = "🤍";

heart.style.left =
Math.random()*100+"vw";

heart.style.fontSize =
(14+Math.random()*20)+"px";

heart.style.animationDuration =
(8+Math.random()*10)+"s";

heart.style.animationDelay =
Math.random()*8+"s";

hearts.appendChild(heart);

}

/* Falling Petals */

const petals =
document.querySelector(".petals");

for(let i=0;i<20;i++){

const petal =
document.createElement("span");

petal.innerHTML = "🌸";

petal.style.left =
Math.random()*100+"vw";

petal.style.fontSize =
(14+Math.random()*20)+"px";

petal.style.animationDuration =
(10+Math.random()*10)+"s";

petal.style.animationDelay =
Math.random()*8+"s";

petals.appendChild(petal);

}