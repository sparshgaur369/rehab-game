import { useState, useEffect } from 'react';
import { useGameState } from '@/hooks/useGameState';
import { StoryDisplay } from '@/components/StoryDisplay';
import { CharacterCustomization } from '@/components/CharacterCustomization';
import { RelationshipTracker } from '@/components/RelationshipTracker';
import { storyChapters } from '@/data/story';
import { toast } from 'sonner';

export const EpisodeGame = () => {
  const { gameState, isLoading, makeChoice, saveGame, setPlayerName } = useGameState();
  const [showCustomization, setShowCustomization] = useState(false);
  const [showRelationships, setShowRelationships] = useState(false);

  useEffect(() => {
    if (!isLoading && gameState.playerName === 'Player') {
      setShowCustomization(true);
    }
  }, [isLoading, gameState.playerName]);

  const handleCharacterComplete = (name: string) => {
    setPlayerName(name);
    setShowCustomization(false);
    toast.success(`Welcome to your story, ${name}!`);
  };

  const handleChoice = (choiceId: string, consequences: any) => {
    makeChoice(choiceId, consequences);
    
    // Show relationship changes
    if (consequences.characterId && consequences.relationshipChange) {
      const character = gameState.characters[consequences.characterId];
      if (character) {
        const change = consequences.relationshipChange;
        const emoji = change > 0 ? '💕' : '💔';
        toast.success(`${emoji} ${character.name}: ${change > 0 ? '+' : ''}${change}`);
      }
    }
  };

  const handleSave = () => {
    const success = saveGame();
    if (success) {
      toast.success('Game saved successfully!');
    } else {
      toast.error('Failed to save game. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-primary flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-lg">Loading your story...</p>
        </div>
      </div>
    );
  }

  if (showCustomization) {
    return (
      <CharacterCustomization
        onComplete={handleCharacterComplete}
        defaultName={gameState.playerName}
      />
    );
  }

  const currentChapter = storyChapters[gameState.currentChapter];

  if (!currentChapter) {
    return (
      <div className="min-h-screen bg-gradient-primary flex items-center justify-center text-white text-center">
        <div>
          <h1 className="text-2xl font-bold mb-4">Chapter not found</h1>
          <p>Something went wrong. Please restart your story.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <StoryDisplay
        chapter={currentChapter}
        onChoice={handleChoice}
        onSave={handleSave}
        playerName={gameState.playerName}
      />
      
      <RelationshipTracker
        characters={gameState.characters}
        isVisible={showRelationships}
        onToggle={() => setShowRelationships(!showRelationships)}
      />
    </div>
  );
};