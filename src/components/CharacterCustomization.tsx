import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

interface CharacterCustomizationProps {
  onComplete: (playerName: string) => void;
  defaultName: string;
}

export const CharacterCustomization = ({ onComplete, defaultName }: CharacterCustomizationProps) => {
  const [playerName, setPlayerName] = useState(defaultName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerName.trim()) {
      onComplete(playerName.trim());
    }
  };

  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-story-surface/95 backdrop-blur-sm border-story-primary/20 shadow-story animate-fade-in">
        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-story-text mb-2 bg-gradient-primary bg-clip-text text-transparent">
              Welcome to Your Story
            </h1>
            <p className="text-story-muted">
              Create your character to begin this romantic adventure
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="playerName" className="text-story-text font-medium">
                Your Name
              </Label>
              <Input
                id="playerName"
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Enter your name..."
                className="text-lg h-12 bg-background/50 border-story-primary/30 focus:border-story-primary"
                maxLength={20}
                required
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-story-text font-medium">Character Preview</h3>
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-gradient-secondary rounded-full flex items-center justify-center shadow-choice">
                  <span className="text-3xl">👤</span>
                </div>
              </div>
              <p className="text-center text-story-muted text-sm">
                Your appearance will be customized as the story progresses
              </p>
            </div>

            <Button
              type="submit"
              variant="choice"
              size="lg"
              className="w-full text-lg h-12"
              disabled={!playerName.trim()}
            >
              Begin Your Adventure
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-story-primary/20">
            <p className="text-story-muted text-sm text-center">
              Your choices will shape your destiny and determine who captures your heart...
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};