import { ITruthDareStrategy, GenerationStrategy } from "@shared/schema";
import { HardcodedStrategy } from "./hardcoded-strategy";
import { AIGeneratedStrategy } from "./ai-generated-strategy";

/**
 * Strategy Factory - Makes it super easy to switch between different generation strategies
 * 
 * To add a new strategy:
 * 1. Create a new file implementing ITruthDareStrategy
 * 2. Import it here
 * 3. Add it to the getStrategy function
 * 4. Add the strategy name to GenerationStrategy type in schema.ts
 */
export function getStrategy(strategyType: GenerationStrategy): ITruthDareStrategy {
  switch (strategyType) {
    case "hardcoded":
      return new HardcodedStrategy();
    case "ai-generated":
      return new AIGeneratedStrategy();
    default:
      // Default to hardcoded for safety
      return new HardcodedStrategy();
  }
}
