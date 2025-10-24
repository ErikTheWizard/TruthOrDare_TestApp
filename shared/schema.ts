import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Player schema for database
export const players = pgTable("players", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  preferences: text("preferences").default(""),
  boundaries: text("boundaries").default(""),
  spicyLevel: integer("spicy_level").notNull().default(5), // 1-10 scale
  capabilities: text("capabilities").default(""),
  otherNotes: text("other_notes").default(""),
});

export const insertPlayerSchema = createInsertSchema(players).omit({ id: true });
export type InsertPlayer = z.infer<typeof insertPlayerSchema>;
export type Player = typeof players.$inferSelect;

// Game types
export type GameType = "truth" | "dare";
export type GenerationStrategy = "hardcoded" | "ai-generated";

export interface Truth {
  id: number;
  question: string;
}

export interface Dare {
  id: number;
  activity: string;
}

export interface GameState {
  currentType: GameType | null;
  currentItem: Truth | Dare | null;
  askedTruthIds: number[];
  askedDareIds: number[];
  roundCount: number;
  selectedPlayerId: string | null;
  generationStrategy: GenerationStrategy;
}

// Strategy interface for truth/dare generation
export interface ITruthDareStrategy {
  generateTruth(player: Player | null, usedIds: number[]): Promise<Truth>;
  generateDare(player: Player | null, usedIds: number[]): Promise<Dare>;
}

// 20 Adult Deep-Dive Connection Truth Questions (seed data for AI)
export const TRUTHS: Truth[] = [
  {
    id: 1,
    question: "What childhood dream did you give up on, and do you ever wonder what life would be like if you'd pursued it?"
  },
  {
    id: 2,
    question: "What's a belief you held strongly in the past that you've completely changed your mind about? What caused the shift?"
  },
  {
    id: 3,
    question: "When do you feel most authentically yourself, and who are you with when that happens?"
  },
  {
    id: 4,
    question: "What's something you're afraid to admit you want, even to yourself?"
  },
  {
    id: 5,
    question: "If you could have a conversation with yourself five years ago, what would you tell them about the journey ahead?"
  },
  {
    id: 6,
    question: "What's a quality you admire in others that you wish you had more of in yourself?"
  },
  {
    id: 7,
    question: "Describe a moment when you felt truly seen and understood by someone. What made it so meaningful?"
  },
  {
    id: 8,
    question: "What relationship in your life (past or present) has taught you the most about yourself?"
  },
  {
    id: 9,
    question: "What's a fear you have that most people don't know about, and how does it influence your decisions?"
  },
  {
    id: 10,
    question: "If money and judgment weren't factors, what would you be doing with your life right now?"
  },
  {
    id: 11,
    question: "What's a part of your personality that you've learned to accept, even though society might not always value it?"
  },
  {
    id: 12,
    question: "When was the last time you felt truly vulnerable with someone? How did it feel?"
  },
  {
    id: 13,
    question: "What's something you need to forgive yourself for?"
  },
  {
    id: 14,
    question: "How do you define success for yourself, and is it different from how you defined it five years ago?"
  },
  {
    id: 15,
    question: "What's a value you'll never compromise on, no matter the circumstances?"
  },
  {
    id: 16,
    question: "Describe a time when you had to choose between what was expected of you and what felt right to you. What did you choose?"
  },
  {
    id: 17,
    question: "What do you think is your greatest strength, and can you recall a specific moment when it really showed?"
  },
  {
    id: 18,
    question: "If you could change one thing about how you approach relationships, what would it be?"
  },
  {
    id: 19,
    question: "What's a lesson you had to learn the hard way, and how has it changed you?"
  },
  {
    id: 20,
    question: "What makes you feel most alive, and how often do you actually make time for it?"
  }
];

// 20 Engaging Dare Activities for Connection (seed data for AI)
export const DARES: Dare[] = [
  {
    id: 1,
    activity: "Share a voice note or video message telling someone you appreciate them and specifically why. Send it right now."
  },
  {
    id: 2,
    activity: "Show the group your camera roll and explain the story behind the last three photos you took."
  },
  {
    id: 3,
    activity: "Call or text someone you've been meaning to reach out to but haven't. Do it now while everyone watches."
  },
  {
    id: 4,
    activity: "Share a playlist of 5 songs that represent different chapters of your life, and explain what each one means to you."
  },
  {
    id: 5,
    activity: "Perform a 30-second interpretive dance that represents your week, no words allowed."
  },
  {
    id: 6,
    activity: "Share something you've created (writing, art, music, anything) that you've been too nervous to show people before."
  },
  {
    id: 7,
    activity: "Let someone in the group read your most recent text conversation (you can skip anything too private)."
  },
  {
    id: 8,
    activity: "Teach everyone a skill you have in 2 minutes or less, no matter how unusual it is."
  },
  {
    id: 9,
    activity: "Share your screen and show everyone your most-used apps, and explain why you use them so much."
  },
  {
    id: 10,
    activity: "Do your best impression of each person in the group (or at least 3 people if it's a large group)."
  },
  {
    id: 11,
    activity: "Share a screenshot of your notes app and explain the most random or interesting note in there."
  },
  {
    id: 12,
    activity: "Create and share a social media post right now about something you're grateful for today."
  },
  {
    id: 13,
    activity: "Tell a story about yourself using only questions - everyone else can only respond with more questions."
  },
  {
    id: 14,
    activity: "Show everyone your 'liked' or 'saved' posts on social media and explain what drew you to them."
  },
  {
    id: 15,
    activity: "Share your current biggest daydream or fantasy (keep it appropriate!) in vivid detail."
  },
  {
    id: 16,
    activity: "Let the group choose a topic, then give a passionate 60-second TED talk about it with no preparation."
  },
  {
    id: 17,
    activity: "Share a photo of yourself from 5+ years ago and tell the story of who you were then versus who you are now."
  },
  {
    id: 18,
    activity: "Compliment each person in the group with something specific you genuinely admire about them."
  },
  {
    id: 19,
    activity: "Share your search history from today and explain the rabbit hole you went down."
  },
  {
    id: 20,
    activity: "Describe your perfect day in detail - from the moment you wake up to when you fall asleep."
  }
];
