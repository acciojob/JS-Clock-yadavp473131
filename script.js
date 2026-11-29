//your code here
  const hourElement = document.getElementById("hour-hand");
    const minuteElement = document.getElementById("min-hand");
    const secondElement = document.getElementById("second-hand");
    function updateClock() {
        const now = new Date();

        const seconds = now.getSeconds();
        const minutes = now.getMinutes();
        const hours = now.getHours();

        // Calculate the turn fractions
        const secondTurn = seconds / 60;
        // Adding (seconds / 60) makes the minute hand move smoothly as seconds pass
        const minuteTurn = (minutes + secondTurn) / 60;
        // Adding minuteTurn makes the hour hand move smoothly between numbers
        const hourTurn = ((hours % 12) + minuteTurn) / 12;

        // Apply the rotations using template literals (` `)
        secondElement.style.transform = `rotate(${secondTurn}turn)`;
        minuteElement.style.transform = `rotate(${minuteTurn}turn)`;
        hourElement.style.transform = `rotate(${hourTurn}turn)`;
    }
    // Run immediately so there isn't a 1-second delay when the page loads
    updateClock();

    // Update every second (1000 milliseconds)
    setInterval(updateClock, 1000);
