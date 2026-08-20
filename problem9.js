"use strict";
function updateStorageUsage(currentUsageMB, action) {
    if (action.type === "upload") {
        return currentUsageMB + action.sizeMB;
    }
    else {
        // delete case
        const newUsage = currentUsageMB - action.sizeMB;
        return newUsage < 0 ? 0 : newUsage; // floor at zero
    }
}
// ✅ Example usage:
console.log(updateStorageUsage(2000, { type: "upload", sizeMB: 500 }));
// 2500
console.log(updateStorageUsage(2000, { type: "delete", sizeMB: 800 }));
// 1200
console.log(updateStorageUsage(300, { type: "delete", sizeMB: 1000 }));
// 0
