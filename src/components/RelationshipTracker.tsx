import { Character } from '@/types/story';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Heart, Users } from 'lucide-react';

interface RelationshipTrackerProps {
  characters: Record<string, Character>;
  isVisible: boolean;
  onToggle: () => void;
}

export const RelationshipTracker = ({ characters, isVisible, onToggle }: RelationshipTrackerProps) => {
  const loveInterests = Object.values(characters).filter(char => char.isLoveInterest);

  if (!isVisible) {
    return (
      <button
        onClick={onToggle}
        className="fixed top-4 right-4 z-50 bg-story-surface/90 backdrop-blur-sm border border-story-primary/20 rounded-full p-3 shadow-choice hover:shadow-story transition-all duration-300"
      >
        <Heart className="w-5 h-5 text-story-primary" />
      </button>
    );
  }

  return (
    <div className="fixed top-4 right-4 z-50 animate-fade-in">
      <Card className="bg-story-surface/95 backdrop-blur-sm border-story-primary/20 shadow-story w-80">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-story-primary" />
              <h3 className="font-semibold text-story-text">Relationships</h3>
            </div>
            <button
              onClick={onToggle}
              className="text-story-muted hover:text-story-text transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="space-y-4">
            {loveInterests.map(character => {
              const relationshipPercentage = ((character.relationship + 100) / 200) * 100;
              const relationshipLevel = 
                character.relationship >= 50 ? '💕 In Love' :
                character.relationship >= 20 ? '❤️ Close' :
                character.relationship >= 0 ? '😊 Friendly' :
                character.relationship >= -20 ? '😐 Neutral' :
                '😞 Distant';

              return (
                <div key={character.id} className="space-y-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={character.image}
                      alt={character.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-story-primary/20"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-story-text">{character.name}</p>
                      <p className="text-sm text-story-muted">{relationshipLevel}</p>
                    </div>
                  </div>
                  <Progress 
                    value={relationshipPercentage} 
                    className="h-2 bg-story-surface"
                  />
                  <div className="text-xs text-story-muted text-right">
                    {character.relationship > 0 ? '+' : ''}{character.relationship}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
};