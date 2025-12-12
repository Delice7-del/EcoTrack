// Define allowed types
type WasteType = "plastic" | "paper" | "metal" | "organic";

/**
 * Calculate points based on waste type and capacity
 * @param type - type of waste
 * @param capacity - amount of waste
 * @returns points awarded
 */
export const calculatePoints = (type: WasteType, capacity: number): number => {
  let multiplier = 1;

  switch (type) {
    case "plastic":
      multiplier = 2;
      break;
    case "paper":
      multiplier = 1;
      break;
    case "metal":
      multiplier = 3;
      break;
    case "organic":
      multiplier = 1;
      break;
  }

  return capacity * multiplier;
};
