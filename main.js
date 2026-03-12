const stop_watch = document.querySelector('.stopwatch');
const startBtn = document.querySelector('.start-button');
const stopBtn = document.querySelector('.stop-button');
const resetBtn = document.querySelector('.reset-button');

let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let stopWatch = () => {
    milliseconds++;  
    if (milliseconds >= 10) {   
        seconds++;  
        milliseconds = 0;
    }
    if (seconds >= 60) {
        minutes++;
        seconds = 0;
    }
    if (minutes >= 60) {
        hours++;
        minutes = 0;
    }
    stop_watch.innerHTML =  ('00' + hours).slice(-2) + " : " + ('00' + minutes).slice(-2) + " : " +('00' + seconds).slice(-2) + " : " + ('00' + milliseconds).slice(-1);
}    

let intervalTimer;

startBtn.addEventListener('click', () =>{
    intervalTimer = setInterval(stopWatch, 100);
    startBtn.disabled = true;
    stopBtn.disabled = false;
    resetBtn.disabled = false;
})

stopBtn.addEventListener('click', () => {
    clearInterval(intervalTimer);
    startBtn.disabled = false;
    stopBtn.disabled = true;
    resetBtn.disabled = false;
})

resetBtn.addEventListener('click', () => {
    clearInterval(intervalTimer);
    stop_watch.innerHTML = '00 : 00 : 00 : 00';
    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    startBtn.disabled = false;
    stopBtn.disabled = true;
    resetBtn.disabled = true;
})
