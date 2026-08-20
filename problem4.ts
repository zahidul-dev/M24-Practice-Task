// Task
// Create a function named calculateTotalListeningTime. The function should receive an array of tracks and return the total minutes listened.
// Requirements
// Properly type the track object.
// Properly type the array of tracks.
// Return the total as a number.
// An empty array should return 0.
interface Track {
    title: string;
    minutes: number;
}

function calculateTotalListeningTime(tracks: Track[]): number {
    if (tracks.length === 0) {
        return 0;
    }

    return tracks.reduce((total, track) => + track.minutes, 0);
}

const tracks = [
    { title: "Blinding Lights", minutes: 3},
    { title: "Levitating", minutes: 4},
    { title: "Peaches", minutes: 3}
];

console.log(calculateTotalListeningTime(tracks));

const tracks2 = [
    { title: "Flower", minutes: 3},
    { title: "Anti-Hero", minutes: 4}
];

console.log(calculateTotalListeningTime(tracks2));
console.log(calculateTotalListeningTime([]));