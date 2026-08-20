"use strict";
function getPlayerStats(player) {
    if (player.scores.length === 0) {
        return { name: player.name, average: 0, rank: "Unranked" };
    }
    const total = player.scores.reduce((sum, score) => sum + score, 0);
    const average = total / player.scores.length;
    let rank;
    if (average >= 80) {
        rank = "MVP";
    }
    else if (average >= 50) {
        rank = "Rookie";
    }
    else {
        rank = "Beginner";
    }
    return { name: player.name, average, rank };
}
console.log(getPlayerStats({
    name: "Nova",
    scores: [90, 85, 95, 80]
}));
console.log(getPlayerStats({
    name: "Zex",
    scores: [60, 55, 70, 50]
}));
console.log(getPlayerStats({
    name: "Empty",
    scores: []
}));
