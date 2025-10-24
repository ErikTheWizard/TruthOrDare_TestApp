import { ITruthDareStrategy, Truth, Dare, Player, TRUTHS, DARES } from "@shared/schema";

/**
 * HardcodedStrategy - Returns truths and dares from the predefined lists
 * This is the original implementation that doesn't use AI
 */
export class HardcodedStrategy implements ITruthDareStrategy {
  async generateTruth(player: Player | null, usedIds: number[]): Promise<Truth> {
    const availableTruths = TRUTHS.filter((t) => !usedIds.includes(t.id));
    
    if (availableTruths.length === 0) {
      // Reset pool if all truths have been used
      return TRUTHS[Math.floor(Math.random() * TRUTHS.length)];
    }
    
    return availableTruths[Math.floor(Math.random() * availableTruths.length)];
  }

  async generateDare(player: Player | null, usedIds: number[]): Promise<Dare> {
    const availableDares = DARES.filter((d) => !usedIds.includes(d.id));
    
    if (availableDares.length === 0) {
      // Reset pool if all dares have been used
      return DARES[Math.floor(Math.random() * DARES.length)];
    }
    
    return availableDares[Math.floor(Math.random() * availableDares.length)];
  }
}
