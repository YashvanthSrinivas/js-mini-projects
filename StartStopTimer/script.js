let seconds = 0;

let timer;


// Callback Function
function updateDisplay(value) {

    document.getElementById("result").innerHTML =
        value + " Seconds";

}


// Start Timer
function startTimer() {

    clearInterval(timer);

    timer = setInterval(function () {

        seconds++;

        updateDisplay(seconds);

    }, 1000);

}


// Stop Timer
function stopTimer() {

    clearInterval(timer);

}