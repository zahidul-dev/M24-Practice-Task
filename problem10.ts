// Create a function named calculateRentalFee. The function should receive a vehicle type and the rental duration in minutes, and return the calculated fee.
// TypeScript Requirement
// Create a union type so that only "scooter" | "ebike" | "moped" are accepted. This should be rejected by TypeScript: calculateRentalFee("bike", 20).
// Additional Challenge
// Consider what should happen when minutes is 0. Your function should still return a valid number based on your chosen interpretation of the pricing rules.

type VehicleType = "scooter" | "ebike" | "moped";

function calculateRentalFee(vehicle: VehicleType, minutes: number): number {
    // Pricing rules: base fee + per-minute rate
    let baseFee: number;
    let ratePerMinute: number;

    switch (vehicle) {
        case "scooter":
            baseFee = 10;
            ratePerMinute = 2;
            break;
            case "ebike":
                baseFee = 15;
                ratePerMinute = 3;
                break;
                case "moped":
                    baseFee = 25;
                    ratePerMinute  =5;
                    break;
    }
    // Always charge at least the base fee, even if minutes = 0
    return baseFee + minutes * ratePerMinute;
}

console.log(calculateRentalFee("scooter", 20));  // 50   (10 + 20×2)
console.log(calculateRentalFee("ebike", 20));    // 75   (15 + 20×3)
console.log(calculateRentalFee("moped", 20));    // 125  (25 + 20×5)
console.log(calculateRentalFee("scooter", 0));   // 10   (base fee only)