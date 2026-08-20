"use strict";
function calculateTotalListeningTime(tracks) {
    if (tracks.length === 0) {
        return 0;
    }
    return tracks.reduce((total, track) => +track.minutes, 0);
}
const tracks = [
    { title: "Blinding Lights", minutes: 3 },
    { title: "Levitating", minutes: 4 },
    { title: "Peaches", minutes: 3 }
];
console.log(calculateTotalListeningTime(tracks));
const tracks2 = [
    { title: "Flower", minutes: 3 },
    { title: "Anti-Hero", minutes: 4 }
];
console.log(calculateTotalListeningTime(tracks2));
console.log(calculateTotalListeningTime([]));
