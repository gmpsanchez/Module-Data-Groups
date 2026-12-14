const forwardButton = document.querySelector("#forward-btn");
const backwardButton = document.querySelector("#backward-btn");
const autoForwardButton = document.querySelector("#auto-forward")
const autoBackwardButton = document.querySelector("#auto-backward")
const stopButton = document.querySelector("#stop")
const image = document.querySelector("#carousel-img")

const images = [
  "./assets/Sushi.jpeg",
  "./assets/Bailey.png",
    "./assets/Rumi.png",
  "./assets/Snickers.jpeg",
    "./assets/Bubby.jpeg", // changed images myself, but don't know how to implement in tests
];


let i = 0
function forwardImage (){
    if (i === images.length - 1) {
        i = 0;
    } else {
        i++;
    }
document.getElementById("carousel-img").src = images[i];
// can also do document.querySelector("#carousel-img")
}

function backwardImage() {
  if (i === 0) {
    i = images.length - 1; // go back to the last image
  } else {
    i--;}
document.getElementById("carousel-img").src = images[i];
}


let intervalSlideshow 



function stopSlideshow() {
  clearInterval(intervalSlideshow);
  autoForwardButton.disabled = false; // we want to reenable again so users can restart another slideshow
  //since it was disabled below in the addEventListener for the auto buttons
  autoBackwardButton.disabled = false;
}

forwardButton.addEventListener("click", () => forwardImage())
// can also do forwardButton.addEventListener("click", forwardImage);
backwardButton.addEventListener("click", () => backwardImage())
autoForwardButton.addEventListener("click", () => {
    autoForwardButton.disabled = true; // disables the auto buttons
    autoBackwardButton.disabled = true;
    clearInterval(intervalSlideshow); // makes sure there's not more than one slideshow running

    intervalSlideshow = setInterval(() => {
    forwardImage();
  }, 2000);
});
autoBackwardButton.addEventListener("click", () => {
    autoForwardButton.disabled = true; // disables the auto buttons
    autoBackwardButton.disabled = true;
    clearInterval(intervalSlideshow); // makes sure there's not more than one slideshow running

    intervalSlideshow = setInterval(() => {
    backwardImage();
  }, 2000);
});stopButton.addEventListener("click", () => stopSlideshow())
