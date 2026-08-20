// Create a function named updateStorageUsage. It should receive the current storage used (in MB) and an action, and return the new storage usage.
// Define action types
interface UploadAction {
  type: "upload";
  sizeMB: number;
}

interface DeleteAction {
  type: "delete";
  sizeMB: number;
}

function updateStorageUsage(currentUsageMB: number, action: UploadAction | DeleteAction): number {
  if (action.type === "upload") {
    return currentUsageMB + action.sizeMB;
  } else {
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

