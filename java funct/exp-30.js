// Step 2: Create playlist array with three favorite songs
let playlist = ["Bohemian Rhapsody - Queen", "Imagine - John Lennon", "Billie Jean - Michael Jackson"];

// Step 3: Add new song from the radio
playlist.push("Blinding Lights - The Weeknd");

// Step 4: Listen to first song
console.log("Now playing:", playlist[0]);

// Step 5: Remove first song after listening
playlist.shift();

// Step 6: Show remaining playlist
console.log("Remaining playlist:", playlist);