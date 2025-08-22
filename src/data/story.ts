import { Chapter, Character } from '@/types/story';
import castleBackground from '@/assets/castle-background.jpg';
import characterFemale from '@/assets/character-female.png';
import characterMale1 from '@/assets/character-male-1.png';
import characterMale2 from '@/assets/character-male-2.png';

export const characters: Record<string, Character> = {
  player: {
    id: 'player',
    name: 'You',
    image: characterFemale,
    relationship: 0,
    isLoveInterest: false,
  },
  adrian: {
    id: 'adrian',
    name: 'Prince Adrian',
    image: characterMale1,
    relationship: 0,
    isLoveInterest: true,
  },
  damien: {
    id: 'damien',
    name: 'Lord Damien',
    image: characterMale2,
    relationship: 0,
    isLoveInterest: true,
  },
};

export const storyChapters: Record<string, Chapter> = {
  intro: {
    id: 'intro',
    title: 'Welcome to the Royal Court',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Narrator',
        text: "You arrive at the magnificent castle for the royal ball, your heart racing with anticipation. Tonight could change everything...",
      },
      {
        speaker: 'Prince Adrian',
        text: "Welcome to our humble castle. I must say, you look absolutely stunning tonight.",
        characterImage: characterMale1,
        emotion: 'happy',
      },
    ],
    choices: [
      {
        id: 'choice1',
        text: "Thank you, Your Highness. The castle is beautiful.",
        consequences: {
          characterId: 'adrian',
          relationshipChange: 10,
          nextChapter: 'ballroom',
          storyFlags: { politeToAdrian: true },
        },
      },
      {
        id: 'choice2',
        text: "You're quite charming yourself, Prince.",
        consequences: {
          characterId: 'adrian',
          relationshipChange: 15,
          nextChapter: 'ballroom',
          storyFlags: { flirtedWithAdrian: true },
        },
      },
      {
        id: 'choice3',
        text: "I'd rather explore on my own, if you don't mind.",
        consequences: {
          characterId: 'adrian',
          relationshipChange: -5,
          nextChapter: 'garden',
          storyFlags: { independentChoice: true },
        },
      },
    ],
  },
  
  ballroom: {
    id: 'ballroom',
    title: 'The Grand Ballroom',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Narrator',
        text: "Prince Adrian leads you into the grand ballroom, where elegant music fills the air and nobles dance gracefully.",
      },
      {
        speaker: 'Prince Adrian',
        text: "Would you honor me with a dance?",
        characterImage: characterMale1,
        emotion: 'happy',
      },
      {
        speaker: 'Lord Damien',
        text: "I couldn't help but notice such beauty from across the room. Might I steal this dance?",
        characterImage: characterMale2,
        emotion: 'surprised',
      },
    ],
    choices: [
      {
        id: 'dance_adrian',
        text: "I'd love to dance with you, Prince Adrian.",
        consequences: {
          characterId: 'adrian',
          relationshipChange: 20,
          nextChapter: 'dance_scene',
          storyFlags: { dancedWithAdrian: true },
        },
      },
      {
        id: 'dance_damien',
        text: "Lord Damien, I'd be delighted.",
        consequences: {
          characterId: 'damien',
          relationshipChange: 20,
          nextChapter: 'dance_scene',
          storyFlags: { dancedWithDamien: true },
        },
      },
      {
        id: 'no_dance',
        text: "I think I need some fresh air first.",
        consequences: {
          nextChapter: 'garden',
          storyFlags: { avoidedDancing: true },
        },
      },
    ],
  },

  garden: {
    id: 'garden',
    title: 'The Royal Gardens',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Narrator',
        text: "You step into the moonlit gardens, finding peace among the roses and fountains.",
      },
      {
        speaker: 'Lord Damien',
        text: "Escaping the crowds as well? I find these parties rather overwhelming myself.",
        characterImage: characterMale2,
        emotion: 'neutral',
      },
    ],
    choices: [
      {
        id: 'agree_damien',
        text: "Yes, it's much more peaceful here.",
        consequences: {
          characterId: 'damien',
          relationshipChange: 15,
          nextChapter: 'heart_to_heart',
          storyFlags: { agreedWithDamien: true },
        },
      },
      {
        id: 'disagree_damien',
        text: "I actually enjoy the excitement of a good party.",
        consequences: {
          characterId: 'damien',
          relationshipChange: -5,
          nextChapter: 'return_to_ball',
          storyFlags: { disagreedWithDamien: true },
        },
      },
    ],
  },

  dance_scene: {
    id: 'dance_scene',
    title: 'The Dance',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Narrator',
        text: "As you dance, you feel a magical connection with your partner. The world seems to fade away...",
      },
    ],
    choices: [
      {
        id: 'continue_story',
        text: "Continue the evening...",
        consequences: {
          nextChapter: 'midnight_confession',
        },
      },
    ],
  },

  heart_to_heart: {
    id: 'heart_to_heart',
    title: 'A Deeper Connection',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Lord Damien',
        text: "You know, there's something different about you. Most people here are so... predictable.",
        characterImage: characterMale2,
        emotion: 'happy',
      },
    ],
    choices: [
      {
        id: 'open_up',
        text: "I feel the same way about you.",
        consequences: {
          characterId: 'damien',
          relationshipChange: 25,
          nextChapter: 'midnight_confession',
          storyFlags: { openedUpToDamien: true },
        },
      },
      {
        id: 'stay_mysterious',
        text: "Perhaps that's what makes life interesting.",
        consequences: {
          characterId: 'damien',
          relationshipChange: 10,
          nextChapter: 'midnight_confession',
          storyFlags: { stayedMysterious: true },
        },
      },
    ],
  },

  midnight_confession: {
    id: 'midnight_confession',
    title: 'The Stroke of Midnight',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Narrator',
        text: "As the clock strikes midnight, the evening reaches its climax. Who will steal your heart?",
      },
    ],
    choices: [
      {
        id: 'choose_adrian',
        text: "Seek out Prince Adrian",
        consequences: {
          nextChapter: 'ending_adrian',
          storyFlags: { chosenLoveInterest: 'adrian' },
        },
      },
      {
        id: 'choose_damien',
        text: "Find Lord Damien",
        consequences: {
          nextChapter: 'ending_damien',
          storyFlags: { chosenLoveInterest: 'damien' },
        },
      },
      {
        id: 'choose_independence',
        text: "Choose your own path",
        consequences: {
          nextChapter: 'ending_independent',
          storyFlags: { chosenLoveInterest: 'none' },
        },
      },
    ],
  },

  ending_adrian: {
    id: 'ending_adrian',
    title: 'A Royal Romance',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Prince Adrian',
        text: "I've never felt this way about anyone before. Will you stay here with me?",
        characterImage: characterMale1,
        emotion: 'happy',
      },
      {
        speaker: 'Narrator',
        text: "And so begins your fairy tale romance with the charming Prince Adrian...",
      },
    ],
    choices: [],
    isEnding: true,
  },

  ending_damien: {
    id: 'ending_damien',
    title: 'A Mysterious Love',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Lord Damien',
        text: "You've seen past my walls, something no one else has done. Come away with me?",
        characterImage: characterMale2,
        emotion: 'happy',
      },
      {
        speaker: 'Narrator',
        text: "You choose the thrilling unknown with the enigmatic Lord Damien...",
      },
    ],
    choices: [],
    isEnding: true,
  },

  ending_independent: {
    id: 'ending_independent',
    title: 'Your Own Story',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Narrator',
        text: "You realize that your greatest love story is the one you write for yourself. The world is full of possibilities...",
      },
    ],
    choices: [],
    isEnding: true,
  },
};