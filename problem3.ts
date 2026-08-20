// First define an appropriate TypeScript type or interface for the player. Then create a function named formatPlayerCard that receives a player object and returns a formatted sentence.
// Requirements
// Accept a properly typed player object.
// Return a string.
// Use the values from the object rather than hard-coding the result.


interface Player {
    username: string;
    level: number;
    region: string;
}

function formatPlayerCard(Player: Player): string {
    return `${Player.username} is a level ${Player.level} player from ${Player.region}`
}
console.log(formatPlayerCard({
    username: "ShadowByte",
    level: 42,
    region: "Asia",
})
);