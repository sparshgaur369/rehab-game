import { useState, useEffect } from 'react';
import { GameState, SaveData } from '@/types/story';
import { characters } from '@/data/story';

const STORAGE_KEY = 'episode_clone_save';

const initialGameState: GameState = {
  currentChapter: 'intro',
  characters: { ...characters },
  storyFlags: {},
  playerName: 'Player',
  chaptersCompleted: [],
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadGame();
  }, []);

  const loadGame = () => {
    setIsLoading(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const saveData: SaveData = JSON.parse(saved);
        setGameState({
          currentChapter: saveData.currentChapter,
          characters: saveData.characters,
          storyFlags: saveData.storyFlags,
          playerName: saveData.playerName,
          chaptersCompleted: saveData.chaptersCompleted,
        });
      }
    } catch (error) {
      console.error('Failed to load game:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveGame = () => {
    try {
      const saveData: SaveData = {
        ...gameState,
        savedAt: new Date(),
        saveSlot: 1,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
      return true;
    } catch (error) {
      console.error('Failed to save game:', error);
      return false;
    }
  };

  const makeChoice = (choiceId: string, consequences: any) => {
    setGameState(prevState => {
      const newState = { ...prevState };
      
      // Apply relationship changes
      if (consequences.characterId && consequences.relationshipChange) {
        const character = newState.characters[consequences.characterId];
        if (character) {
          character.relationship = Math.max(-100, Math.min(100, 
            character.relationship + consequences.relationshipChange
          ));
        }
      }

      // Apply story flags
      if (consequences.storyFlags) {
        newState.storyFlags = { ...newState.storyFlags, ...consequences.storyFlags };
      }

      // Move to next chapter
      if (consequences.nextChapter) {
        newState.chaptersCompleted.push(newState.currentChapter);
        newState.currentChapter = consequences.nextChapter;
      }

      return newState;
    });
  };

  const resetGame = () => {
    setGameState(initialGameState);
    localStorage.removeItem(STORAGE_KEY);
  };

  const setPlayerName = (name: string) => {
    setGameState(prev => ({ ...prev, playerName: name }));
  };

  return {
    gameState,
    isLoading,
    makeChoice,
    saveGame,
    loadGame,
    resetGame,
    setPlayerName,
  };
};