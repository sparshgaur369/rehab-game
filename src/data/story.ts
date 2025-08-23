// import { Chapter, Character } from '@/types/story';
// import castleBackground from '@/assets/castle-background.jpg';
// import characterFemale from '@/assets/character-female.png';
// import characterMale1 from '@/assets/character-male-1.png';
// import characterMale2 from '@/assets/character-male-2.png';

// export const characters: Record<string, Character> = {
//   player: {
//     id: 'player',
//     name: 'You',
//     image: characterFemale,
//     relationship: 0,
//     isLoveInterest: false,
//   },
//   adrian: {
//     id: 'adrian',
//     name: 'Prince Adrian',
//     image: characterMale1,
//     relationship: 0,
//     isLoveInterest: true,
//   },
//   damien: {
//     id: 'damien',
//     name: 'Lord Damien',
//     image: characterMale2,
//     relationship: 0,
//     isLoveInterest: true,
//   },
// };

// export const storyChapters: Record<string, Chapter> = {
//   intro: {
//     id: 'intro',
//     title: 'Welcome to the Royal Court',
//     background: castleBackground,
//     dialogue: [
//       {
//         speaker: 'Narrator',
//         text: "You arrive at the magnificent castle for the royal ball, your heart racing with anticipation. Tonight could change everything...",
//       },
//       {
//         speaker: 'Prince Adrian',
//         text: " Welcome to our humble castle. I must say, you look absolutely stunning tonight.",
//         characterImage: characterMale1,
//         emotion: 'happy',
//       },
//     ],
//     choices: [
//       {
//         id: 'choice1',
//         text: "Thank you, Your Highness. The castle is beautiful.",
//         consequences: {
//           characterId: 'adrian',
//           relationshipChange: 10,
//           nextChapter: 'ballroom',
//           storyFlags: { politeToAdrian: true },
//         },
//       },
//       {
//         id: 'choice2',
//         text: "You're quite charming yourself, Prince.",
//         consequences: {
//           characterId: 'adrian',
//           relationshipChange: 15,
//           nextChapter: 'ballroom',
//           storyFlags: { flirtedWithAdrian: true },
//         },
//       },
//       {
//         id: 'choice3',
//         text: "I'd rather explore on my own, if you don't mind.",
//         consequences: {
//           characterId: 'adrian',
//           relationshipChange: -5,
//           nextChapter: 'garden',
//           storyFlags: { independentChoice: true },
//         },
//       },
//     ],
//   },
  
//   ballroom: {
//     id: 'ballroom',
//     title: 'The Grand Ballroom',
//     background: castleBackground,
//     dialogue: [
//       {
//         speaker: 'Narrator',
//         text: "Prince Adrian leads you into the grand ballroom, where elegant music fills the air and nobles dance gracefully.",
//       },
//       {
//         speaker: 'Prince Adrian',
//         text: "Would you honor me with a dance?",
//         characterImage: characterMale1,
//         emotion: 'happy',
//       },
//       {
//         speaker: 'Lord Damien',
//         text: "I couldn't help but notice such beauty from across the room. Might I steal this dance?",
//         characterImage: characterMale2,
//         emotion: 'surprised',
//       },
//     ],
//     choices: [
//       {
//         id: 'dance_adrian',
//         text: "I'd love to dance with you, Prince Adrian.",
//         consequences: {
//           characterId: 'adrian',
//           relationshipChange: 20,
//           nextChapter: 'dance_scene',
//           storyFlags: { dancedWithAdrian: true },
//         },
//       },
//       {
//         id: 'dance_damien',
//         text: "Lord Damien, I'd be delighted.",
//         consequences: {
//           characterId: 'damien',
//           relationshipChange: 20,
//           nextChapter: 'dance_scene',
//           storyFlags: { dancedWithDamien: true },
//         },
//       },
//       {
//         id: 'no_dance',
//         text: "I think I need some fresh air first.",
//         consequences: {
//           nextChapter: 'garden',
//           storyFlags: { avoidedDancing: true },
//         },
//       },
//     ],
//   },

//   garden: {
//     id: 'garden',
//     title: 'The Royal Gardens',
//     background: castleBackground,
//     dialogue: [
//       {
//         speaker: 'Narrator',
//         text: "You step into the moonlit gardens, finding peace among the roses and fountains.",
//       },
//       {
//         speaker: 'Lord Damien',
//         text: "Escaping the crowds as well? I find these parties rather overwhelming myself.",
//         characterImage: characterMale2,
//         emotion: 'neutral',
//       },
//     ],
//     choices: [
//       {
//         id: 'agree_damien',
//         text: "Yes, it's much more peaceful here.",
//         consequences: {
//           characterId: 'damien',
//           relationshipChange: 15,
//           nextChapter: 'heart_to_heart',
//           storyFlags: { agreedWithDamien: true },
//         },
//       },
//       {
//         id: 'disagree_damien',
//         text: "I actually enjoy the excitement of a good party.",
//         consequences: {
//           characterId: 'damien',
//           relationshipChange: -5,
//           nextChapter: 'return_to_ball',
//           storyFlags: { disagreedWithDamien: true },
//         },
//       },
//     ],
//   },

//   dance_scene: {
//     id: 'dance_scene',
//     title: 'The Dance',
//     background: castleBackground,
//     dialogue: [
//       {
//         speaker: 'Narrator',
//         text: "As you dance, you feel a magical connection with your partner. The world seems to fade away...",
//       },
//     ],
//     choices: [
//       {
//         id: 'continue_story',
//         text: "Continue the evening...",
//         consequences: {
//           nextChapter: 'midnight_confession',
//         },
//       },
//     ],
//   },

//   heart_to_heart: {
//     id: 'heart_to_heart',
//     title: 'A Deeper Connection',
//     background: castleBackground,
//     dialogue: [
//       {
//         speaker: 'Lord Damien',
//         text: "You know, there's something different about you. Most people here are so... predictable.",
//         characterImage: characterMale2,
//         emotion: 'happy',
//       },
//     ],
//     choices: [
//       {
//         id: 'open_up',
//         text: "I feel the same way about you.",
//         consequences: {
//           characterId: 'damien',
//           relationshipChange: 25,
//           nextChapter: 'midnight_confession',
//           storyFlags: { openedUpToDamien: true },
//         },
//       },
//       {
//         id: 'stay_mysterious',
//         text: "Perhaps that's what makes life interesting.",
//         consequences: {
//           characterId: 'damien',
//           relationshipChange: 10,
//           nextChapter: 'midnight_confession',
//           storyFlags: { stayedMysterious: true },
//         },
//       },
//     ],
//   },

//   midnight_confession: {
//     id: 'midnight_confession',
//     title: 'The Stroke of Midnight',
//     background: castleBackground,
//     dialogue: [
//       {
//         speaker: 'Narrator',
//         text: "As the clock strikes midnight, the evening reaches its climax. Who will steal your heart?",
//       },
//     ],
//     choices: [
//       {
//         id: 'choose_adrian',
//         text: "Seek out Prince Adrian",
//         consequences: {
//           nextChapter: 'ending_adrian',
//           storyFlags: { chosenLoveInterest: 'adrian' },
//         },
//       },
//       {
//         id: 'choose_damien',
//         text: "Find Lord Damien",
//         consequences: {
//           nextChapter: 'ending_damien',
//           storyFlags: { chosenLoveInterest: 'damien' },
//         },
//       },
//       {
//         id: 'choose_independence',
//         text: "Choose your own path",
//         consequences: {
//           nextChapter: 'ending_independent',
//           storyFlags: { chosenLoveInterest: 'none' },
//         },
//       },
//     ],
//   },

//   ending_adrian: {
//     id: 'ending_adrian',
//     title: 'A Royal Romance',
//     background: castleBackground,
//     dialogue: [
//       {
//         speaker: 'Prince Adrian',
//         text: "I've never felt this way about anyone before. Will you stay here with me?",
//         characterImage: characterMale1,
//         emotion: 'happy',
//       },
//       {
//         speaker: 'Narrator',
//         text: "And so begins your fairy tale romance with the charming Prince Adrian...",
//       },
//     ],
//     choices: [],
//     isEnding: true,
//   },

//   ending_damien: {
//     id: 'ending_damien',
//     title: 'A Mysterious Love',
//     background: castleBackground,
//     dialogue: [
//       {
//         speaker: 'Lord Damien',
//         text: "You've seen past my walls, something no one else has done. Come away with me?",
//         characterImage: characterMale2,
//         emotion: 'happy',
//       },
//       {
//         speaker: 'Narrator',
//         text: "You choose the thrilling unknown with the enigmatic Lord Damien...",
//       },
//     ],
//     choices: [],
//     isEnding: true,
//   },

//   ending_independent: {
//     id: 'ending_independent',
//     title: 'Your Own Story',
//     background: castleBackground,
//     dialogue: [
//       {
//         speaker: 'Narrator',
//         text: "You realize that your greatest love story is the one you write for yourself. The world is full of possibilities...",
//       },
//     ],
//     choices: [],
//     isEnding: true,
//   },
// };


import { Chapter, Character } from '@/types/story';
import castleBackground from '@/assets/castle-background.jpg';
import characterFemale from '@/assets/character-female-removebg-preview.png';
import characterMale1 from '@/assets/character-male-1-removebg-preview.png';
import characterMale2 from '@/assets/character-male-2-removebg-preview.png';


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
    title: 'Arrival at the Healing Court',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Narrator',
        text: "You arrive at the magnificent castle, not just for the royal ball, but as a renowned healer specializing in physiotherapy. Your own past injury—a fall that shattered your dreams—taught you how gentle movements and targeted exercises can mend both body and soul. Tonight, amid romance and whispers, you might heal hearts as well.",
      },
      {
        speaker: 'Prince Adrian',
        text: "Welcome, healer. I've heard of your gifts. My riding accident left me with pain that no potion can cure. But seeing you... it already feels lighter.",
        characterImage: characterMale1,
        // @ts-ignore
        emotion: 'hopeful',
      },
    ],
    choices: [
      {
        id: 'choice1',
        text: "I'm honored, Your Highness. Let's discuss how physiotherapy can help restore your strength.",
        consequences: {
          characterId: 'adrian',
          relationshipChange: 10,
          nextChapter: 'ballroom',
          storyFlags: { politeToAdrian: true },
        },
      },
      {
        id: 'choice2',
        text: "Pain can be a teacher, Prince. Perhaps we can dance and forget it for a while.",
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
    title: 'The Grand Ballroom of Whispers',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Narrator',
        text: "Prince Adrian leads you into the grand ballroom, where elegant music fills the air and nobles dance gracefully. But beneath the elegance, you sense hidden pains—stiff shoulders from long rides, aching backs from courtly duties. Physiotherapy, you know, isn't just exercises; it's about listening to the body's story.",
      },
      {
        speaker: 'Prince Adrian',
        text: "Would you honor me with a dance? But gently—my shoulder still aches from the fall.",
        characterImage: characterMale1,
        // @ts-ignore
        emotion: 'vulnerable',
      },
      {
        speaker: 'Lord Damien',
        text: "I couldn't help but notice such beauty from across the room. I've studied physiotherapy myself—stretching and strengthening to rebuild what was broken. Might I steal this dance?",
        characterImage: characterMale2,
        // @ts-ignore
        emotion: 'intrigued',
      },
    ],
    choices: [
      {
        id: 'dance_adrian',
        text: "I'd love to dance with you, Prince Adrian. I'll show you a simple shoulder roll to ease the tension.",
        consequences: {
          characterId: 'adrian',
          relationshipChange: 20,
          nextChapter: 'dance_scene',
          storyFlags: { dancedWithAdrian: true },
        },
      },
      {
        id: 'dance_damien',
        text: "Lord Damien, I'd be delighted. Teach me a move that heals as we dance.",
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
    title: 'The Royal Gardens of Recovery',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Narrator',
        text: "You step into the moonlit gardens, finding peace among the roses and fountains. The scent of healing herbs reminds you of your own recovery—how consistent physiotherapy turned pain into power, teaching patience and self-love.",
      },
      {
        speaker: 'Lord Damien',
        text: "Escaping the crowds as well? My own wounds from battle taught me physiotherapy's magic: core strengthening exercises that rebuild not just muscle, but confidence. What pains you?",
        characterImage: characterMale2,
        // @ts-ignore
        emotion: 'empathetic',
      },
    ],
    choices: [
      {
        id: 'agree_damien',
        text: "Yes, it's much more peaceful here. Let me show you a gentle stretch.",
        consequences: {
          characterId: 'damien',
          relationshipChange: 15,
          nextChapter: 'heart_to_heart',
          storyFlags: { agreedWithDamien: true },
        },
      },
      {
        id: 'disagree_damien',
        text: "I actually enjoy the excitement of a good party, but pain is private.",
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
    title: 'The Dance of Healing',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Narrator',
        text: "As you dance, you feel a magical connection with your partner. You incorporate physiotherapy: 'Breathe deeply, engage your core.' The intimacy ignites a fire, blending healing with desire, making every step addictive.",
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
    title: 'A Deeper Healing Connection',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Lord Damien',
        text: "You know, there's something different about you. Physiotherapy saved me—progressive loading rebuilt my strength, but the emotional release freed my soul. Share your fire with me?",
        characterImage: characterMale2,
        // @ts-ignore
        emotion: 'vulnerable',
      },
    ],
    choices: [
      {
        id: 'open_up',
        text: "I feel the same way about you. My injury broke me, but physiotherapy rebuilt me stronger.",
        consequences: {
          characterId: 'damien',
          relationshipChange: 25,
          nextChapter: 'midnight_confession',
          storyFlags: { openedUpToDamien: true },
        },
      },
      {
        id: 'stay_mysterious',
        text: "Perhaps that's what makes life interesting. But your knowledge is captivating.",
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
    title: "Midnight's Healing Embrace",
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Narrator',
        text: "As the clock strikes midnight, the evening reaches its climax. You've woven physiotherapy into every touch, teaching that true romance blooms from healing body and heart. Who will steal your heart?",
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
    title: 'A Royal Healing Romance',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Prince Adrian',
        text: "I've never felt this way about anyone before. You've healed my body with physiotherapy and my heart with love. Will you stay here with me?",
        characterImage: characterMale1,
        // @ts-ignore
        emotion: 'joyful',
      },
      {
        speaker: 'Narrator',
        text: "And so begins your fairy tale romance with the charming Prince Adrian, where love and healing entwine forever...",
      },
    ],
    choices: [],
    isEnding: true,
  },


  ending_damien: {
    id: 'ending_damien',
    title: 'A Mysterious Healing Love',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Lord Damien',
        text: "You've seen past my walls, something no one else has done. Together, we'll master physiotherapy's arts. Come away with me?",
        characterImage: characterMale2,
        // @ts-ignore
        emotion: 'passionate',
      },
      {
        speaker: 'Narrator',
        text: "You choose the thrilling unknown with the enigmatic Lord Damien, where every exercise becomes a romantic ritual...",
      },
    ],
    choices: [],
    isEnding: true,
  },


  ending_independent: {
    id: 'ending_independent',
    title: 'Your Own Healing Story',
    background: castleBackground,
    dialogue: [
      {
        speaker: 'Narrator',
        text: "You realize that your greatest love story is the one you write for yourself, applying physiotherapy's lessons: balance, strength, flexibility. The world is full of possibilities...",
      },
    ],
    choices: [],
    isEnding: true,
  },
};
