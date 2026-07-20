    //Function Expression
    const getCurrentTime = function(){
        //create date object
        let currentTime = new Date();
        //get hours
        let hours = currentTime.getHours();
        //get minutes
        let minutes = currentTime.getMinutes();
        //get seconds
        let seconds = currentTime.getSeconds();

        //Add 0 if needed
        if(hours < 10){
            hours = "0" + hours;
        }
        
        if(minutes < 10){
            minutes = "0" + hours;
        }

        if(seconds < 10){
            seconds = "0" + seconds;
        }

        //return formatted time
        return `${hours}:${minutes}:${seconds}`;  
    }

    //function to display clock

    function showClock(){
        document.getElementById("clock").innerHTML = getCurrentTime();
    }

    //display
    showClock();

    //update every second

    setInterval(showClock,1000);