import OpenAI from "openai";
import { ITruthDareStrategy, Truth, Dare, Player, TRUTHS, DARES } from "@shared/schema";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * AIGeneratedStrategy - Uses OpenAI to generate personalized truths and dares
 * based on player profile and the seed database of examples
 */
export class AIGeneratedStrategy implements ITruthDareStrategy {
  async generateTruth(player: Player | null, usedIds: number[]): Promise<Truth> {
    try {
      // Build context from player profile
      const playerContext = player ? `
Player Profile:
- Name: ${player.name}
- Preferences: ${player.preferences || "None specified"}
- Boundaries: ${player.boundaries || "None specified"}
- Spicy Level: ${player.spicyLevel}/10
- Capabilities: ${player.capabilities || "Standard"}
- Other Notes: ${player.otherNotes || "None"}
` : "Generic player with no specific profile.";

      // Sample a few example truths for inspiration
      const exampleTruths = TRUTHS.slice(0, 5).map(t => t.question).join("\n- ");

      const prompt = `You are creating a personalized "Truth" question for a Truth or Dare game.

${playerContext}

Here are some example truth questions for inspiration:
- ${exampleTruths}

Generate ONE unique, engaging, deep-dive connection truth question that:
1. Matches the player's spicy level (${player?.spicyLevel || 5}/10)
2. Respects their stated boundaries: ${player?.boundaries || "standard social boundaries"}
3. Aligns with their preferences: ${player?.preferences || "open to most questions"}
4. Is thoughtful, introspective, and promotes meaningful connection
5. Is a complete question ending with a question mark
6. Is similar in style and depth to the examples but completely unique

Respond with JSON in this format: { "question": "your generated question here" }`;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: "You are an expert at creating engaging, thoughtful truth questions that promote deep connection and self-reflection for adults."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        max_completion_tokens: 300,
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      
      return {
        id: Date.now(), // Use timestamp as ID for generated content
        question: result.question || "What's something you've always wanted to ask someone but never had the courage to?"
      };
    } catch (error) {
      console.error("Error generating AI truth:", error);
      // Fallback to hardcoded if AI fails
      const availableTruths = TRUTHS.filter((t) => !usedIds.includes(t.id));
      return availableTruths.length > 0 
        ? availableTruths[Math.floor(Math.random() * availableTruths.length)]
        : TRUTHS[0];
    }
  }

  async generateDare(player: Player | null, usedIds: number[]): Promise<Dare> {
    try {
      // Build context from player profile
      const playerContext = player ? `
Player Profile:
- Name: ${player.name}
- Preferences: ${player.preferences || "None specified"}
- Boundaries: ${player.boundaries || "None specified"}
- Spicy Level: ${player.spicyLevel}/10
- Capabilities: ${player.capabilities || "Standard"}
- Other Notes: ${player.otherNotes || "None"}
` : "Generic player with no specific profile.";

      // Sample a few example dares for inspiration
      const exampleDares = DARES.slice(0, 5).map(d => d.activity).join("\n- ");

      const prompt = `You are creating a personalized "Dare" activity for a Truth or Dare game.

${playerContext}

Here are some example dare activities for inspiration:
- ${exampleDares}

Generate ONE unique, engaging dare activity that:
1. Matches the player's spicy level (${player?.spicyLevel || 5}/10)
2. Respects their stated boundaries: ${player?.boundaries || "standard social boundaries"}
3. Aligns with their preferences: ${player?.preferences || "open to most activities"}
4. Takes into account their capabilities: ${player?.capabilities || "standard physical abilities"}
5. Promotes connection, fun, or meaningful interaction
6. Is clear, specific, and actionable
7. Is similar in style to the examples but completely unique

Respond with JSON in this format: { "activity": "your generated dare here" }`;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: "You are an expert at creating fun, engaging dare activities that promote connection and memorable experiences for adults."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        max_completion_tokens: 300,
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      
      return {
        id: Date.now(), // Use timestamp as ID for generated content
        activity: result.activity || "Share something you're grateful for right now and explain why it matters to you."
      };
    } catch (error) {
      console.error("Error generating AI dare:", error);
      // Fallback to hardcoded if AI fails
      const availableDares = DARES.filter((d) => !usedIds.includes(d.id));
      return availableDares.length > 0
        ? availableDares[Math.floor(Math.random() * availableDares.length)]
        : DARES[0];
    }
  }
}
