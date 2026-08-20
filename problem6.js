"use strict";
function canAccessOfflineMode(tier) {
    if (tier === "free") {
        return false;
    }
    else {
        return true;
    }
}
console.log(canAccessOfflineMode("free"));
console.log(canAccessOfflineMode("pro"));
console.log(canAccessOfflineMode("premium"));
