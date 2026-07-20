// IIFE (Immediately Invoked Function Expression)
(function () {

    // Offer ends after 3 days
    let totalSeconds = 3 * 24 * 60 * 60;

    // Function returns formatted time
    function getTime() {

        let days = Math.floor(totalSeconds / (24 * 60 * 60));

        let hours = Math.floor((totalSeconds % (24 * 60 * 60)) / 3600);

        let minutes = Math.floor((totalSeconds % 3600) / 60);

        let seconds = totalSeconds % 60;

        return `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;

    }

    // Function updates DOM
    function showTimer() {

        document.getElementById("timer").innerHTML = getTime();

        totalSeconds--;

        // Stop when countdown finishes
        if (totalSeconds < 0) {

            clearInterval(timer);

            document.getElementById("timer").innerHTML =
                "Offer Expired!";

        }

    }

    // Display immediately
    showTimer();

    // Update every second
    let timer = setInterval(showTimer, 1000);

})();