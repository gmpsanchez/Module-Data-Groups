let flash

function setAlarm() {
  const alarmInput = document.querySelector("#alarmSet");
// using # because we are selecting an ID called alarmSet
  let timeRemaining = Number(alarmInput.value); // this gets the value from the alarmInput in #alarmSet
// need to convert to a number because .value gets a string
// needs to be let instead of const cus it always subtracts
  const heading = document.querySelector("#timeRemaining");
// this is where we choose the heading that needs to be updated
  heading.innerText = `Time Remaining: ${timeRemaining}`;
//updates the text of the heading
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");
//pads with "0" until string reaches 2 characters

  const formattedTime = `${formattedMinutes}:${formattedSeconds}`;
  heading.innerText = `Time Remaining: ${formattedTime}`;

  const timer = setInterval(() => {
  timeRemaining--;
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");
  const formattedTime = `${formattedMinutes}:${formattedSeconds}`;
  heading.innerText = `Time Remaining: ${formattedTime}`;
  // these actions above are repeated because the display needs
  // to be computed every second as well
  if (timeRemaining===0){
  clearInterval(timer);
  playAlarm();
  document.body.style.backgroundColor = "red";
  // now to the flashing part
  flash = setInterval(() => {
    if (document.body.style.backgroundColor==="red"){
    document.body.style.backgroundColor="yellow"}
    else
    document.body.style.backgroundColor="red"
    },500)
}
}, 1000);

}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
  clearInterval(flash);
}

window.onload = setup;

//EDGE CASE TO CONSIDER:
//if Set Alarm is clicked multiple times
