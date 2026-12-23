// Phantom: The Stolen Midnight — 6-Scene Screenplay, Synchronized Subtitle Cues & Teleprompter Script
// Auto-synced to mastered multi-character voiceovers in public/audio/scene_1.mp3 .. scene_6.mp3.

export const MOVIE_TITLE = "Phantom: The Stolen Midnight";

export const CHARACTERS = {
  "narrator": {
    "id": "narrator",
    "name": "Narrator",
    "role": "Warm gothic storyteller",
    "pan": 0.0
  },
  "phantom": {
    "id": "phantom",
    "name": "Phantom",
    "role": "Agile heroic youth vigilante",
    "pan": -0.18
  },
  "scarecrow": {
    "id": "scarecrow",
    "name": "Pumpkin Scarecrow",
    "role": "Raspy theatrical Halloween trickster",
    "pan": 0.2
  },
  "mirror_queen": {
    "id": "mirror_queen",
    "name": "Mirror Queen",
    "role": "Cool regal icy monarch",
    "pan": 0.18
  },
  "shadow_king": {
    "id": "shadow_king",
    "name": "Shadow Crown King",
    "role": "Deep resonant booming villain",
    "pan": 0.16
  }
};

export const SCENES = [
  {
    "id": 1,
    "slug": "scene_1",
    "title": "1. The Stolen Bell",
    "shortTitle": "The Stolen Bell",
    "audioUrl": "./audio/scene_1.mp3",
    "durationSec": 16.848,
    "durationFallback": 16.848,
    "speaker": "Narrator",
    "subtitle": "Narrator: At the stroke of midnight, high above the sleeping town, a hooded shadow climbs the old clock tower. Shadow Thief: One last chime... and midnight belongs to me! Phantom: Hey! Drop that bell! You're not stealing midnight on my watch!",
    "teleprompter": "NARRATOR: At the stroke of midnight, high above the sleeping town, a hooded shadow climbs the old clock tower.\nSHADOW THIEF: One last chime... and midnight belongs to me!\nPHANTOM: Hey! Drop that bell! You're not stealing midnight on my watch!",
    "lines": [
      {
        "id": "s1_l1",
        "characterId": "narrator",
        "speaker": "Narrator",
        "startSec": 0.35,
        "endSec": 7.019,
        "t": 0.35,
        "text": "At the stroke of midnight, high above the sleeping town, a hooded shadow climbs the old clock tower."
      },
      {
        "id": "s1_l2",
        "characterId": "shadow_king",
        "speaker": "Shadow Thief",
        "startSec": 7.469,
        "endSec": 11.86,
        "t": 7.469,
        "text": "One last chime... and midnight belongs to me!"
      },
      {
        "id": "s1_l3",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 12.26,
        "endSec": 16.156,
        "t": 12.26,
        "text": "Hey! Drop that bell! You're not stealing midnight on my watch!"
      }
    ],
    "subCues": [
      {
        "t": 0.35,
        "startSec": 0.35,
        "endSec": 7.019,
        "characterId": "narrator",
        "speaker": "Narrator",
        "text": "At the stroke of midnight, high above the sleeping town, a hooded shadow climbs the old clock tower."
      },
      {
        "t": 7.469,
        "startSec": 7.469,
        "endSec": 11.86,
        "characterId": "shadow_king",
        "speaker": "Shadow Thief",
        "text": "One last chime... and midnight belongs to me!"
      },
      {
        "t": 12.26,
        "startSec": 12.26,
        "endSec": 16.156,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "Hey! Drop that bell! You're not stealing midnight on my watch!"
      }
    ]
  },
  {
    "id": 2,
    "slug": "scene_2",
    "title": "2. The Briar Ambush",
    "shortTitle": "The Briar Ambush",
    "audioUrl": "./audio/scene_2.mp3",
    "durationSec": 17.496,
    "durationFallback": 17.496,
    "speaker": "Narrator",
    "subtitle": "Narrator: Across the moonlit rooftops, wicked thorny vines erupt from the dark! Pumpkin Scarecrow: Heh-heh-heh! Going somewhere, little ghost? My briars love catching midnight trespassers! Phantom: Nice try, Pumpkin! You'll have to aim higher than that!",
    "teleprompter": "NARRATOR: Across the moonlit rooftops, wicked thorny vines erupt from the dark!\nPUMPKIN SCARECROW: Heh-heh-heh! Going somewhere, little ghost? My briars love catching midnight trespassers!\nPHANTOM: Nice try, Pumpkin! You'll have to aim higher than that!",
    "lines": [
      {
        "id": "s2_l1",
        "characterId": "narrator",
        "speaker": "Narrator",
        "startSec": 0.3,
        "endSec": 5.3,
        "t": 0.3,
        "text": "Across the moonlit rooftops, wicked thorny vines erupt from the dark!"
      },
      {
        "id": "s2_l2",
        "characterId": "scarecrow",
        "speaker": "Pumpkin Scarecrow",
        "startSec": 5.65,
        "endSec": 13.645,
        "t": 5.65,
        "text": "Heh-heh-heh! Going somewhere, little ghost? My briars love catching midnight trespassers!"
      },
      {
        "id": "s2_l3",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 13.995,
        "endSec": 16.811,
        "t": 13.995,
        "text": "Nice try, Pumpkin! You'll have to aim higher than that!"
      }
    ],
    "subCues": [
      {
        "t": 0.3,
        "startSec": 0.3,
        "endSec": 5.3,
        "characterId": "narrator",
        "speaker": "Narrator",
        "text": "Across the moonlit rooftops, wicked thorny vines erupt from the dark!"
      },
      {
        "t": 5.65,
        "startSec": 5.65,
        "endSec": 13.645,
        "characterId": "scarecrow",
        "speaker": "Pumpkin Scarecrow",
        "text": "Heh-heh-heh! Going somewhere, little ghost? My briars love catching midnight trespassers!"
      },
      {
        "t": 13.995,
        "startSec": 13.995,
        "endSec": 16.811,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "Nice try, Pumpkin! You'll have to aim higher than that!"
      }
    ]
  },
  {
    "id": 3,
    "slug": "scene_3",
    "title": "3. Twin Mirrors of the Queen",
    "shortTitle": "Twin Mirrors of the Queen",
    "audioUrl": "./audio/scene_3.mp3",
    "durationSec": 16.464,
    "durationFallback": 16.464,
    "speaker": "Narrator",
    "subtitle": "Narrator: Deep in the silver hall, the Mirror Queen summons twin illusions. Mirror Queen: Look closely, Phantom. Which shadow is real, and which one traps you forever? Phantom: Easy. The left glass is cracked, Your Majesty. Your trick won't hold me!",
    "teleprompter": "NARRATOR: Deep in the silver hall, the Mirror Queen summons twin illusions.\nMIRROR QUEEN: Look closely, Phantom. Which shadow is real, and which one traps you forever?\nPHANTOM: Easy. The left glass is cracked, Your Majesty. Your trick won't hold me!",
    "lines": [
      {
        "id": "s3_l1",
        "characterId": "narrator",
        "speaker": "Narrator",
        "startSec": 0.35,
        "endSec": 4.716,
        "t": 0.35,
        "text": "Deep in the silver hall, the Mirror Queen summons twin illusions."
      },
      {
        "id": "s3_l2",
        "characterId": "mirror_queen",
        "speaker": "Mirror Queen",
        "startSec": 5.116,
        "endSec": 10.942,
        "t": 5.116,
        "text": "Look closely, Phantom. Which shadow is real, and which one traps you forever?"
      },
      {
        "id": "s3_l3",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 11.392,
        "endSec": 15.788,
        "t": 11.392,
        "text": "Easy. The left glass is cracked, Your Majesty. Your trick won't hold me!"
      }
    ],
    "subCues": [
      {
        "t": 0.35,
        "startSec": 0.35,
        "endSec": 4.716,
        "characterId": "narrator",
        "speaker": "Narrator",
        "text": "Deep in the silver hall, the Mirror Queen summons twin illusions."
      },
      {
        "t": 5.116,
        "startSec": 5.116,
        "endSec": 10.942,
        "characterId": "mirror_queen",
        "speaker": "Mirror Queen",
        "text": "Look closely, Phantom. Which shadow is real, and which one traps you forever?"
      },
      {
        "t": 11.392,
        "startSec": 11.392,
        "endSec": 15.788,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "Easy. The left glass is cracked, Your Majesty. Your trick won't hold me!"
      }
    ]
  },
  {
    "id": 4,
    "slug": "scene_4",
    "title": "4. The Shadow King's Hourglass",
    "shortTitle": "The Shadow King's Hourglass",
    "audioUrl": "./audio/scene_4.mp3",
    "durationSec": 16.872,
    "durationFallback": 16.872,
    "speaker": "Narrator",
    "subtitle": "Narrator: At the summit, the Shadow Crown King lifts the stolen Midnight Hourglass. Shadow Crown King: Behold! With this glass turned, midnight freezes forever, and dawn shall never rise! Phantom: Not while I'm standing here. Hand over the hourglass, King!",
    "teleprompter": "NARRATOR: At the summit, the Shadow Crown King lifts the stolen Midnight Hourglass.\nSHADOW CROWN KING: Behold! With this glass turned, midnight freezes forever, and dawn shall never rise!\nPHANTOM: Not while I'm standing here. Hand over the hourglass, King!",
    "lines": [
      {
        "id": "s4_l1",
        "characterId": "narrator",
        "speaker": "Narrator",
        "startSec": 0.35,
        "endSec": 5.309,
        "t": 0.35,
        "text": "At the summit, the Shadow Crown King lifts the stolen Midnight Hourglass."
      },
      {
        "id": "s4_l2",
        "characterId": "shadow_king",
        "speaker": "Shadow Crown King",
        "startSec": 5.759,
        "endSec": 12.749,
        "t": 5.759,
        "text": "Behold! With this glass turned, midnight freezes forever, and dawn shall never rise!"
      },
      {
        "id": "s4_l3",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 13.199,
        "endSec": 16.178,
        "t": 13.199,
        "text": "Not while I'm standing here. Hand over the hourglass, King!"
      }
    ],
    "subCues": [
      {
        "t": 0.35,
        "startSec": 0.35,
        "endSec": 5.309,
        "characterId": "narrator",
        "speaker": "Narrator",
        "text": "At the summit, the Shadow Crown King lifts the stolen Midnight Hourglass."
      },
      {
        "t": 5.759,
        "startSec": 5.759,
        "endSec": 12.749,
        "characterId": "shadow_king",
        "speaker": "Shadow Crown King",
        "text": "Behold! With this glass turned, midnight freezes forever, and dawn shall never rise!"
      },
      {
        "t": 13.199,
        "startSec": 13.199,
        "endSec": 16.178,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "Not while I'm standing here. Hand over the hourglass, King!"
      }
    ]
  },
  {
    "id": 5,
    "slug": "scene_5",
    "title": "5. Shattering Midnight",
    "shortTitle": "Shattering Midnight",
    "audioUrl": "./audio/scene_5.mp3",
    "durationSec": 14.64,
    "durationFallback": 14.64,
    "speaker": "Phantom",
    "subtitle": "Phantom: Time's up! Break the spell! Shadow Crown King: No! Stay back from the glass! Narrator: Phantom lunges straight into the hourglass! The cursed glass shatters, and glowing sands of time burst free across the sky!",
    "teleprompter": "PHANTOM: Time's up! Break the spell!\nSHADOW CROWN KING: No! Stay back from the glass!\nNARRATOR: Phantom lunges straight into the hourglass! The cursed glass shatters, and glowing sands of time burst free across the sky!",
    "lines": [
      {
        "id": "s5_l1",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 0.25,
        "endSec": 2.047,
        "t": 0.25,
        "text": "Time's up! Break the spell!"
      },
      {
        "id": "s5_l2",
        "characterId": "shadow_king",
        "speaker": "Shadow Crown King",
        "startSec": 2.327,
        "endSec": 5.385,
        "t": 2.327,
        "text": "No! Stay back from the glass!"
      },
      {
        "id": "s5_l3",
        "characterId": "narrator",
        "speaker": "Narrator",
        "startSec": 5.735,
        "endSec": 13.964,
        "t": 5.735,
        "text": "Phantom lunges straight into the hourglass! The cursed glass shatters, and glowing sands of time burst free across the sky!"
      }
    ],
    "subCues": [
      {
        "t": 0.25,
        "startSec": 0.25,
        "endSec": 2.047,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "Time's up! Break the spell!"
      },
      {
        "t": 2.327,
        "startSec": 2.327,
        "endSec": 5.385,
        "characterId": "shadow_king",
        "speaker": "Shadow Crown King",
        "text": "No! Stay back from the glass!"
      },
      {
        "t": 5.735,
        "startSec": 5.735,
        "endSec": 13.964,
        "characterId": "narrator",
        "speaker": "Narrator",
        "text": "Phantom lunges straight into the hourglass! The cursed glass shatters, and glowing sands of time burst free across the sky!"
      }
    ]
  },
  {
    "id": 6,
    "slug": "scene_6",
    "title": "6. Dawn Over the Town",
    "shortTitle": "Dawn Over the Town",
    "audioUrl": "./audio/scene_6.mp3",
    "durationSec": 17.76,
    "durationFallback": 17.76,
    "speaker": "Narrator",
    "subtitle": "Narrator: At last, the old clock tower chimes again. Golden sunlight spills across the waking rooftops, and midnight's spell is broken. Phantom: Another night saved. See you at the next sunrise, town! Narrator: High above the morning sky, Phantom glides home victorious.",
    "teleprompter": "NARRATOR: At last, the old clock tower chimes again. Golden sunlight spills across the waking rooftops, and midnight's spell is broken.\nPHANTOM: Another night saved. See you at the next sunrise, town!\nNARRATOR: High above the morning sky, Phantom glides home victorious.",
    "lines": [
      {
        "id": "s6_l1",
        "characterId": "narrator",
        "speaker": "Narrator",
        "startSec": 0.4,
        "endSec": 8.244,
        "t": 0.4,
        "text": "At last, the old clock tower chimes again. Golden sunlight spills across the waking rooftops, and midnight's spell is broken."
      },
      {
        "id": "s6_l2",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 8.694,
        "endSec": 11.999,
        "t": 8.694,
        "text": "Another night saved. See you at the next sunrise, town!"
      },
      {
        "id": "s6_l3",
        "characterId": "narrator",
        "speaker": "Narrator",
        "startSec": 12.449,
        "endSec": 16.879,
        "t": 12.449,
        "text": "High above the morning sky, Phantom glides home victorious."
      }
    ],
    "subCues": [
      {
        "t": 0.4,
        "startSec": 0.4,
        "endSec": 8.244,
        "characterId": "narrator",
        "speaker": "Narrator",
        "text": "At last, the old clock tower chimes again. Golden sunlight spills across the waking rooftops, and midnight's spell is broken."
      },
      {
        "t": 8.694,
        "startSec": 8.694,
        "endSec": 11.999,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "Another night saved. See you at the next sunrise, town!"
      },
      {
        "t": 12.449,
        "startSec": 12.449,
        "endSec": 16.879,
        "characterId": "narrator",
        "speaker": "Narrator",
        "text": "High above the morning sky, Phantom glides home victorious."
      }
    ]
  }
];

export const SCRIPT_DATA = {
  "title": "Phantom: The Stolen Midnight",
  "totalDurationSec": 100.08,
  "sceneCount": 6,
  "characters": {
    "narrator": {
      "id": "narrator",
      "name": "Narrator",
      "role": "Warm gothic storyteller",
      "pan": 0.0
    },
    "phantom": {
      "id": "phantom",
      "name": "Phantom",
      "role": "Agile heroic youth vigilante",
      "pan": -0.18
    },
    "scarecrow": {
      "id": "scarecrow",
      "name": "Pumpkin Scarecrow",
      "role": "Raspy theatrical Halloween trickster",
      "pan": 0.2
    },
    "mirror_queen": {
      "id": "mirror_queen",
      "name": "Mirror Queen",
      "role": "Cool regal icy monarch",
      "pan": 0.18
    },
    "shadow_king": {
      "id": "shadow_king",
      "name": "Shadow Crown King",
      "role": "Deep resonant booming villain",
      "pan": 0.16
    }
  },
  "scenes": [
    {
      "id": 1,
      "slug": "scene_1",
      "title": "1. The Stolen Bell",
      "shortTitle": "The Stolen Bell",
      "audioUrl": "./audio/scene_1.mp3",
      "durationSec": 16.848,
      "durationFallback": 16.848,
      "speaker": "Narrator",
      "subtitle": "Narrator: At the stroke of midnight, high above the sleeping town, a hooded shadow climbs the old clock tower. Shadow Thief: One last chime... and midnight belongs to me! Phantom: Hey! Drop that bell! You're not stealing midnight on my watch!",
      "teleprompter": "NARRATOR: At the stroke of midnight, high above the sleeping town, a hooded shadow climbs the old clock tower.\nSHADOW THIEF: One last chime... and midnight belongs to me!\nPHANTOM: Hey! Drop that bell! You're not stealing midnight on my watch!",
      "lines": [
        {
          "id": "s1_l1",
          "characterId": "narrator",
          "speaker": "Narrator",
          "startSec": 0.35,
          "endSec": 7.019,
          "t": 0.35,
          "text": "At the stroke of midnight, high above the sleeping town, a hooded shadow climbs the old clock tower."
        },
        {
          "id": "s1_l2",
          "characterId": "shadow_king",
          "speaker": "Shadow Thief",
          "startSec": 7.469,
          "endSec": 11.86,
          "t": 7.469,
          "text": "One last chime... and midnight belongs to me!"
        },
        {
          "id": "s1_l3",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 12.26,
          "endSec": 16.156,
          "t": 12.26,
          "text": "Hey! Drop that bell! You're not stealing midnight on my watch!"
        }
      ],
      "subCues": [
        {
          "t": 0.35,
          "startSec": 0.35,
          "endSec": 7.019,
          "characterId": "narrator",
          "speaker": "Narrator",
          "text": "At the stroke of midnight, high above the sleeping town, a hooded shadow climbs the old clock tower."
        },
        {
          "t": 7.469,
          "startSec": 7.469,
          "endSec": 11.86,
          "characterId": "shadow_king",
          "speaker": "Shadow Thief",
          "text": "One last chime... and midnight belongs to me!"
        },
        {
          "t": 12.26,
          "startSec": 12.26,
          "endSec": 16.156,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "Hey! Drop that bell! You're not stealing midnight on my watch!"
        }
      ]
    },
    {
      "id": 2,
      "slug": "scene_2",
      "title": "2. The Briar Ambush",
      "shortTitle": "The Briar Ambush",
      "audioUrl": "./audio/scene_2.mp3",
      "durationSec": 17.496,
      "durationFallback": 17.496,
      "speaker": "Narrator",
      "subtitle": "Narrator: Across the moonlit rooftops, wicked thorny vines erupt from the dark! Pumpkin Scarecrow: Heh-heh-heh! Going somewhere, little ghost? My briars love catching midnight trespassers! Phantom: Nice try, Pumpkin! You'll have to aim higher than that!",
      "teleprompter": "NARRATOR: Across the moonlit rooftops, wicked thorny vines erupt from the dark!\nPUMPKIN SCARECROW: Heh-heh-heh! Going somewhere, little ghost? My briars love catching midnight trespassers!\nPHANTOM: Nice try, Pumpkin! You'll have to aim higher than that!",
      "lines": [
        {
          "id": "s2_l1",
          "characterId": "narrator",
          "speaker": "Narrator",
          "startSec": 0.3,
          "endSec": 5.3,
          "t": 0.3,
          "text": "Across the moonlit rooftops, wicked thorny vines erupt from the dark!"
        },
        {
          "id": "s2_l2",
          "characterId": "scarecrow",
          "speaker": "Pumpkin Scarecrow",
          "startSec": 5.65,
          "endSec": 13.645,
          "t": 5.65,
          "text": "Heh-heh-heh! Going somewhere, little ghost? My briars love catching midnight trespassers!"
        },
        {
          "id": "s2_l3",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 13.995,
          "endSec": 16.811,
          "t": 13.995,
          "text": "Nice try, Pumpkin! You'll have to aim higher than that!"
        }
      ],
      "subCues": [
        {
          "t": 0.3,
          "startSec": 0.3,
          "endSec": 5.3,
          "characterId": "narrator",
          "speaker": "Narrator",
          "text": "Across the moonlit rooftops, wicked thorny vines erupt from the dark!"
        },
        {
          "t": 5.65,
          "startSec": 5.65,
          "endSec": 13.645,
          "characterId": "scarecrow",
          "speaker": "Pumpkin Scarecrow",
          "text": "Heh-heh-heh! Going somewhere, little ghost? My briars love catching midnight trespassers!"
        },
        {
          "t": 13.995,
          "startSec": 13.995,
          "endSec": 16.811,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "Nice try, Pumpkin! You'll have to aim higher than that!"
        }
      ]
    },
    {
      "id": 3,
      "slug": "scene_3",
      "title": "3. Twin Mirrors of the Queen",
      "shortTitle": "Twin Mirrors of the Queen",
      "audioUrl": "./audio/scene_3.mp3",
      "durationSec": 16.464,
      "durationFallback": 16.464,
      "speaker": "Narrator",
      "subtitle": "Narrator: Deep in the silver hall, the Mirror Queen summons twin illusions. Mirror Queen: Look closely, Phantom. Which shadow is real, and which one traps you forever? Phantom: Easy. The left glass is cracked, Your Majesty. Your trick won't hold me!",
      "teleprompter": "NARRATOR: Deep in the silver hall, the Mirror Queen summons twin illusions.\nMIRROR QUEEN: Look closely, Phantom. Which shadow is real, and which one traps you forever?\nPHANTOM: Easy. The left glass is cracked, Your Majesty. Your trick won't hold me!",
      "lines": [
        {
          "id": "s3_l1",
          "characterId": "narrator",
          "speaker": "Narrator",
          "startSec": 0.35,
          "endSec": 4.716,
          "t": 0.35,
          "text": "Deep in the silver hall, the Mirror Queen summons twin illusions."
        },
        {
          "id": "s3_l2",
          "characterId": "mirror_queen",
          "speaker": "Mirror Queen",
          "startSec": 5.116,
          "endSec": 10.942,
          "t": 5.116,
          "text": "Look closely, Phantom. Which shadow is real, and which one traps you forever?"
        },
        {
          "id": "s3_l3",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 11.392,
          "endSec": 15.788,
          "t": 11.392,
          "text": "Easy. The left glass is cracked, Your Majesty. Your trick won't hold me!"
        }
      ],
      "subCues": [
        {
          "t": 0.35,
          "startSec": 0.35,
          "endSec": 4.716,
          "characterId": "narrator",
          "speaker": "Narrator",
          "text": "Deep in the silver hall, the Mirror Queen summons twin illusions."
        },
        {
          "t": 5.116,
          "startSec": 5.116,
          "endSec": 10.942,
          "characterId": "mirror_queen",
          "speaker": "Mirror Queen",
          "text": "Look closely, Phantom. Which shadow is real, and which one traps you forever?"
        },
        {
          "t": 11.392,
          "startSec": 11.392,
          "endSec": 15.788,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "Easy. The left glass is cracked, Your Majesty. Your trick won't hold me!"
        }
      ]
    },
    {
      "id": 4,
      "slug": "scene_4",
      "title": "4. The Shadow King's Hourglass",
      "shortTitle": "The Shadow King's Hourglass",
      "audioUrl": "./audio/scene_4.mp3",
      "durationSec": 16.872,
      "durationFallback": 16.872,
      "speaker": "Narrator",
      "subtitle": "Narrator: At the summit, the Shadow Crown King lifts the stolen Midnight Hourglass. Shadow Crown King: Behold! With this glass turned, midnight freezes forever, and dawn shall never rise! Phantom: Not while I'm standing here. Hand over the hourglass, King!",
      "teleprompter": "NARRATOR: At the summit, the Shadow Crown King lifts the stolen Midnight Hourglass.\nSHADOW CROWN KING: Behold! With this glass turned, midnight freezes forever, and dawn shall never rise!\nPHANTOM: Not while I'm standing here. Hand over the hourglass, King!",
      "lines": [
        {
          "id": "s4_l1",
          "characterId": "narrator",
          "speaker": "Narrator",
          "startSec": 0.35,
          "endSec": 5.309,
          "t": 0.35,
          "text": "At the summit, the Shadow Crown King lifts the stolen Midnight Hourglass."
        },
        {
          "id": "s4_l2",
          "characterId": "shadow_king",
          "speaker": "Shadow Crown King",
          "startSec": 5.759,
          "endSec": 12.749,
          "t": 5.759,
          "text": "Behold! With this glass turned, midnight freezes forever, and dawn shall never rise!"
        },
        {
          "id": "s4_l3",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 13.199,
          "endSec": 16.178,
          "t": 13.199,
          "text": "Not while I'm standing here. Hand over the hourglass, King!"
        }
      ],
      "subCues": [
        {
          "t": 0.35,
          "startSec": 0.35,
          "endSec": 5.309,
          "characterId": "narrator",
          "speaker": "Narrator",
          "text": "At the summit, the Shadow Crown King lifts the stolen Midnight Hourglass."
        },
        {
          "t": 5.759,
          "startSec": 5.759,
          "endSec": 12.749,
          "characterId": "shadow_king",
          "speaker": "Shadow Crown King",
          "text": "Behold! With this glass turned, midnight freezes forever, and dawn shall never rise!"
        },
        {
          "t": 13.199,
          "startSec": 13.199,
          "endSec": 16.178,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "Not while I'm standing here. Hand over the hourglass, King!"
        }
      ]
    },
    {
      "id": 5,
      "slug": "scene_5",
      "title": "5. Shattering Midnight",
      "shortTitle": "Shattering Midnight",
      "audioUrl": "./audio/scene_5.mp3",
      "durationSec": 14.64,
      "durationFallback": 14.64,
      "speaker": "Phantom",
      "subtitle": "Phantom: Time's up! Break the spell! Shadow Crown King: No! Stay back from the glass! Narrator: Phantom lunges straight into the hourglass! The cursed glass shatters, and glowing sands of time burst free across the sky!",
      "teleprompter": "PHANTOM: Time's up! Break the spell!\nSHADOW CROWN KING: No! Stay back from the glass!\nNARRATOR: Phantom lunges straight into the hourglass! The cursed glass shatters, and glowing sands of time burst free across the sky!",
      "lines": [
        {
          "id": "s5_l1",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 0.25,
          "endSec": 2.047,
          "t": 0.25,
          "text": "Time's up! Break the spell!"
        },
        {
          "id": "s5_l2",
          "characterId": "shadow_king",
          "speaker": "Shadow Crown King",
          "startSec": 2.327,
          "endSec": 5.385,
          "t": 2.327,
          "text": "No! Stay back from the glass!"
        },
        {
          "id": "s5_l3",
          "characterId": "narrator",
          "speaker": "Narrator",
          "startSec": 5.735,
          "endSec": 13.964,
          "t": 5.735,
          "text": "Phantom lunges straight into the hourglass! The cursed glass shatters, and glowing sands of time burst free across the sky!"
        }
      ],
      "subCues": [
        {
          "t": 0.25,
          "startSec": 0.25,
          "endSec": 2.047,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "Time's up! Break the spell!"
        },
        {
          "t": 2.327,
          "startSec": 2.327,
          "endSec": 5.385,
          "characterId": "shadow_king",
          "speaker": "Shadow Crown King",
          "text": "No! Stay back from the glass!"
        },
        {
          "t": 5.735,
          "startSec": 5.735,
          "endSec": 13.964,
          "characterId": "narrator",
          "speaker": "Narrator",
          "text": "Phantom lunges straight into the hourglass! The cursed glass shatters, and glowing sands of time burst free across the sky!"
        }
      ]
    },
    {
      "id": 6,
      "slug": "scene_6",
      "title": "6. Dawn Over the Town",
      "shortTitle": "Dawn Over the Town",
      "audioUrl": "./audio/scene_6.mp3",
      "durationSec": 17.76,
      "durationFallback": 17.76,
      "speaker": "Narrator",
      "subtitle": "Narrator: At last, the old clock tower chimes again. Golden sunlight spills across the waking rooftops, and midnight's spell is broken. Phantom: Another night saved. See you at the next sunrise, town! Narrator: High above the morning sky, Phantom glides home victorious.",
      "teleprompter": "NARRATOR: At last, the old clock tower chimes again. Golden sunlight spills across the waking rooftops, and midnight's spell is broken.\nPHANTOM: Another night saved. See you at the next sunrise, town!\nNARRATOR: High above the morning sky, Phantom glides home victorious.",
      "lines": [
        {
          "id": "s6_l1",
          "characterId": "narrator",
          "speaker": "Narrator",
          "startSec": 0.4,
          "endSec": 8.244,
          "t": 0.4,
          "text": "At last, the old clock tower chimes again. Golden sunlight spills across the waking rooftops, and midnight's spell is broken."
        },
        {
          "id": "s6_l2",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 8.694,
          "endSec": 11.999,
          "t": 8.694,
          "text": "Another night saved. See you at the next sunrise, town!"
        },
        {
          "id": "s6_l3",
          "characterId": "narrator",
          "speaker": "Narrator",
          "startSec": 12.449,
          "endSec": 16.879,
          "t": 12.449,
          "text": "High above the morning sky, Phantom glides home victorious."
        }
      ],
      "subCues": [
        {
          "t": 0.4,
          "startSec": 0.4,
          "endSec": 8.244,
          "characterId": "narrator",
          "speaker": "Narrator",
          "text": "At last, the old clock tower chimes again. Golden sunlight spills across the waking rooftops, and midnight's spell is broken."
        },
        {
          "t": 8.694,
          "startSec": 8.694,
          "endSec": 11.999,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "Another night saved. See you at the next sunrise, town!"
        },
        {
          "t": 12.449,
          "startSec": 12.449,
          "endSec": 16.879,
          "characterId": "narrator",
          "speaker": "Narrator",
          "text": "High above the morning sky, Phantom glides home victorious."
        }
      ]
    }
  ]
};

if (typeof globalThis !== 'undefined') {
  globalThis.PHANTOM_SCRIPT_DATA = SCRIPT_DATA;
}

export default SCRIPT_DATA;
