// --- EVENT COUNTDOWN TIMER ---
// Set the target date for the upcoming event
let eventDate = new Date("July 20, 2026 10:00:00").getTime();

// Update the countdown every 1 second
setInterval(() => {
    // Get current time
    let now = new Date().getTime();
    
    // Find the distance between now and the event date
    let distance = eventDate - now;
    
    // Calculate time calculations for days, hours, minutes, and seconds
    let days = Math.floor(distance / (1000 * 60 * 60 * 24));
    let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let secs = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Output the result in the respective HTML elements
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("mins").innerText = mins;
    document.getElementById("secs").innerText = secs;
}, 1000);


// --- FAQ ACCORDION LOGIC ---
// Select all question buttons
let questions = document.querySelectorAll(".question");

// Attach click event listeners to toggle answers
questions.forEach((q) => {
    q.addEventListener("click", () => {
        // Toggle the 'show' class on the next sibling element (the answer)
        q.nextElementSibling.classList.toggle("show");
    });
});