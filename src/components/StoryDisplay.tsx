import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Chapter, DialogueLine, Choice } from '@/types/story';
import { cn } from '@/lib/utils';

interface StoryDisplayProps {
  chapter: Chapter;
  onChoice: (choiceId: string, consequences: any) => void;
  onSave: () => void;
  playerName: string;
}

export const StoryDisplay = ({ chapter, onChoice, onSave, playerName }: StoryDisplayProps) => {
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [showChoices, setShowChoices] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const currentDialogue = chapter.dialogue[currentDialogueIndex];

  useEffect(() => {
    setCurrentDialogueIndex(0);
    setShowChoices(false);
    setDisplayedText('');
  }, [chapter.id]);

  useEffect(() => {
    if (!currentDialogue) {
      setShowChoices(true);
      return;
    }

    setIsTyping(true);
    setDisplayedText('');

    const text = currentDialogue.text.replace(/\{playerName\}/g, playerName);
    let index = 0;

    const typeText = () => {
      if (index < text.length) {
        setDisplayedText(prev => prev + text[index]);
        index++;
        setTimeout(typeText, 30);
      } else {
        setIsTyping(false);
      }
    };

    typeText();
  }, [currentDialogue, playerName]);

  const handleNext = () => {
    if (isTyping) {
      setDisplayedText(currentDialogue.text.replace(/\{playerName\}/g, playerName));
      setIsTyping(false);
      return;
    }

    if (currentDialogueIndex < chapter.dialogue.length - 1) {
      setCurrentDialogueIndex(prev => prev + 1);
    } else {
      setShowChoices(true);
    }
  };

  const handleChoice = (choice: Choice) => {
    onChoice(choice.id, choice.consequences);
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat relative flex flex-col"
      style={{ backgroundImage: `url(${chapter.background})` }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/30" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col h-screen">
        {/* Header */}
        <div className="p-4 flex justify-between items-center">
          <h1 className="text-white text-xl font-bold drop-shadow-lg animate-fade-in">
            {chapter.title}
          </h1>
          <Button
            variant="storyNav"
            size="sm"
            onClick={onSave}
            className="opacity-90 hover:opacity-100"
          >
            Save Game
          </Button>
        </div>

        {/* Character display area */}
        <div className="flex-1 flex items-end justify-center pb-8">
          {currentDialogue?.characterImage && (
            <div className="animate-fade-in">
              <img
                src={currentDialogue.characterImage}
                alt={currentDialogue.speaker}
                className="max-h-[60vh] object-contain drop-shadow-character"
              />
            </div>
          )}
        </div>

        {/* Dialogue and choices area */}
        <div className="p-6 space-y-4">
          {!showChoices && currentDialogue && (
            <Card 
              className="bg-story-surface/95 backdrop-blur-sm border-story-primary/20 animate-slide-up"
              onClick={handleNext}
            >
              <div className="p-6 cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-semibold text-story-text">
                    {currentDialogue.speaker === 'Narrator' ? '📖' : currentDialogue.speaker}
                  </h3>
                </div>
                <p className="text-story-text leading-relaxed text-lg">
                  {displayedText}
                  {isTyping && <span className="animate-pulse">|</span>}
                </p>
                {!isTyping && (
                  <p className="text-story-muted text-sm mt-4 text-right">
                    Tap to continue...
                  </p>
                )}
              </div>
            </Card>
          )}

          {showChoices && chapter.choices.length > 0 && (
            <div className="space-y-3 animate-slide-up">
              <h3 className="text-white font-semibold text-lg drop-shadow-lg mb-4">
                What do you choose?
              </h3>
              {chapter.choices.map((choice, index) => (
                <Button
                  key={choice.id}
                  variant="choice"
                  size="lg"
                  onClick={() => handleChoice(choice)}
                  className={cn(
                    "w-full text-left justify-start min-h-[60px] p-4 text-base",
                    "animate-choice-appear"
                  )}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {choice.text}
                </Button>
              ))}
            </div>
          )}

          {chapter.isEnding && showChoices && (
            <div className="text-center py-8 animate-fade-in">
              <h2 className="text-white text-2xl font-bold drop-shadow-lg mb-4">
                The End
              </h2>
              <Button
                variant="storyNav"
                onClick={() => window.location.reload()}
                className="mx-auto"
              >
                Start New Story
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};