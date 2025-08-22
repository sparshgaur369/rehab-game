export interface Character {
  id: string;
  name: string;
  image: string;
  relationship: number; // -100 to 100
  isLoveInterest: boolean;
}

export interface Choice {
  id: string;
  text: string;
  consequences: {
    characterId?: string;
    relationshipChange?: number;
    nextChapter?: string;
    storyFlags?: Record<string, any>;
  };
}

export interface DialogueLine {
  speaker: string;
  text: string;
  characterImage?: string;
  emotion?: 'happy' | 'sad' | 'angry' | 'surprised' | 'neutral';
}

export interface Chapter {
  id: string;
  title: string;
  background: string;
  dialogue: DialogueLine[];
  choices: Choice[];
  isEnding?: boolean;
}

export interface GameState {
  currentChapter: string;
  characters: Record<string, Character>;
  storyFlags: Record<string, any>;
  playerName: string;
  chaptersCompleted: string[];
}

export interface SaveData extends GameState {
  savedAt: Date;
  saveSlot: number;
}