// This app uses frontend-only state management with hardcoded data
// No backend storage is needed for the MVP

export interface IStorage {
  // Storage interface placeholder for future extensions
}

export class MemStorage implements IStorage {
  constructor() {
    // No storage needed for current implementation
  }
}

export const storage = new MemStorage();
