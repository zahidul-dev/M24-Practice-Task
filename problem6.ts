// First create a union type Tier, then create a function named canAccessOfflineMode that receives a valid Tier and returns whether that tier can use offline mode.
type Tier = "free" | "pro" | "premium";

function canAccessOfflineMode(tier: Tier): boolean {
    if (tier === "free") {
        return false;
    } else {
        return true;
    }
}

console.log(canAccessOfflineMode("free"));
console.log(canAccessOfflineMode("pro"));
console.log(canAccessOfflineMode("premium"));