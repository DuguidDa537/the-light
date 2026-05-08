// Find each light using getElementById() method
const lights = [
    document.getElementById('red-light'),
    document.getElementById('yellow-light'),
    document.getElementById('green-light'),
]; // Don't forget the semicolon!

// Use keyword let to define a variable named current; set its value to zero (0)
let current = 0;

// Define traditional function named cycle()
// Function will reset all lights to their default state using the `.className` property

function cycle() {
    for (let i = 0; i < lights.length; i++) {
        lights[i].className = "light";
    } // End of FOR loop

    // Now turn on the current traffic light
    lights[current].className = "light on";

    // Choose how long the current light stays on
    // Make the red light uncomfortably long (10 seconds)
    // Keep yellow/green at a shorter random duration (1-3 seconds)
    let duration;
    if (current === 0) {
        duration = 10000; // red: 10,000 ms (10s)
    } else {
        duration = Math.floor(Math.random() * 2000) + 1000; // yellow/green: 1-3s
    }

    // Move to next light, or back to first array element if we reach the last
    current++;
    if (current === lights.length) {
        current = 0;
    }

    // Schedule next cycle with the chosen duration
    setTimeout(cycle, duration);
} // End of cycle() function

// Start cycling
cycle();