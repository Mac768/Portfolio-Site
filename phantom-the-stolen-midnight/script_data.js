// Phantom: The Stolen Midnight — V2 Authentic 6-Scene Screenplay, Synchronized Subtitle Cues & Teleprompter Script
// Auto-synced to mastered multi-character voiceovers in public/audio/scene_1.mp3 .. scene_6.mp3.

export const MOVIE_TITLE = "Phantom: The Stolen Midnight";

export const CHARACTERS = {
  "phantom": {
    "id": "phantom",
    "name": "Phantom",
    "role": "Agile heroic ghost-vigilante",
    "pan": -0.18
  },
  "bellkeeper": {
    "id": "bellkeeper",
    "name": "Bellkeeper",
    "role": "Sinister hooded keeper of the Midnight Bell",
    "pan": 0.18
  },
  "thorn_jack": {
    "id": "thorn_jack",
    "name": "Thorn Jack",
    "role": "Wicked pumpkin-headed guardian of the Haunted Forest",
    "pan": 0.2
  },
  "mirror_witch": {
    "id": "mirror_witch",
    "name": "Mirror Witch",
    "role": "Cool regal enchantress of the Mirror Castle",
    "pan": 0.18
  },
  "hollow_king": {
    "id": "hollow_king",
    "name": "Hollow King",
    "role": "Deep resonant dark monarch of the frozen kingdom",
    "pan": 0.16
  },
  "villager": {
    "id": "villager",
    "name": "Villager",
    "role": "Relieved townswoman celebrating sunrise",
    "pan": -0.22
  },
  "villager_2": {
    "id": "villager_2",
    "name": "Villager 2",
    "role": "Cheering townsman celebrating Phantom's victory",
    "pan": 0.22
  },
  "narrator": {
    "id": "narrator",
    "name": "Narrator",
    "role": "Warm gothic storyteller",
    "pan": 0.0
  }
};

export const SCENES = [
  {
    "id": 1,
    "slug": "scene_1",
    "title": "1. The Clock Tower",
    "shortTitle": "The Clock Tower",
    "note": "A magical kingdom at midnight — the Bellkeeper rings the magical bell, freezing time.",
    "audioUrl": "./audio/scene_1.mp3",
    "videoUrl": "./videos/scene_1.mp4",
    "audioSource": "qwen3_tts_colab_t4",
    "durationSec": 11.064,
    "durationFallback": 11.064,
    "speaker": "Bellkeeper",
    "subtitle": "Bellkeeper: When the clock strikes twelve, time belongs to us! Phantom: Something is wrong. Everyone is frozen! Bellkeeper: You're too late, Phantom! Phantom: Not if I can stop you!",
    "teleprompter": "BELLKEEPER: When the clock strikes twelve, time belongs to us!\nPHANTOM: Something is wrong. Everyone is frozen!\nBELLKEEPER: You're too late, Phantom!\nPHANTOM: Not if I can stop you!",
    "lines": [
      {
        "id": "v2_s1_l1",
        "characterId": "bellkeeper",
        "speaker": "Bellkeeper",
        "startSec": 0.3,
        "endSec": 4.185,
        "t": 0.3,
        "text": "When the clock strikes twelve, time belongs to us!"
      },
      {
        "id": "v2_s1_l2",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 4.565,
        "endSec": 6.676,
        "t": 4.565,
        "text": "Something is wrong. Everyone is frozen!"
      },
      {
        "id": "v2_s1_l3",
        "characterId": "bellkeeper",
        "speaker": "Bellkeeper",
        "startSec": 7.026,
        "endSec": 8.894,
        "t": 7.026,
        "text": "You're too late, Phantom!"
      },
      {
        "id": "v2_s1_l4",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 9.194,
        "endSec": 10.432,
        "t": 9.194,
        "text": "Not if I can stop you!"
      }
    ],
    "subCues": [
      {
        "t": 0.3,
        "startSec": 0.3,
        "endSec": 4.185,
        "characterId": "bellkeeper",
        "speaker": "Bellkeeper",
        "text": "When the clock strikes twelve, time belongs to us!"
      },
      {
        "t": 4.565,
        "startSec": 4.565,
        "endSec": 6.676,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "Something is wrong. Everyone is frozen!"
      },
      {
        "t": 7.026,
        "startSec": 7.026,
        "endSec": 8.894,
        "characterId": "bellkeeper",
        "speaker": "Bellkeeper",
        "text": "You're too late, Phantom!"
      },
      {
        "t": 9.194,
        "startSec": 9.194,
        "endSec": 10.432,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "Not if I can stop you!"
      }
    ]
  },
  {
    "id": 2,
    "slug": "scene_2",
    "title": "2. The Haunted Forest",
    "shortTitle": "The Haunted Forest",
    "note": "A dark forest filled with magical vines — Phantom phases into ghost form past Thorn Jack's trap.",
    "audioUrl": "./audio/scene_2.mp3",
    "videoUrl": "./videos/scene_2.mp4",
    "audioSource": "aistudio_original",
    "durationSec": 10.056,
    "durationFallback": 10.056,
    "speaker": "Thorn Jack",
    "subtitle": "Thorn Jack: You're not going anywhere, little ghost! Phantom: Get out of my way! Thorn Jack: My vines will trap you forever! Phantom: You can't trap what you can't touch!",
    "teleprompter": "THORN JACK: You're not going anywhere, little ghost!\nPHANTOM: Get out of my way!\nTHORN JACK: My vines will trap you forever!\nPHANTOM: You can't trap what you can't touch!",
    "lines": [
      {
        "id": "v2_s2_l1",
        "characterId": "thorn_jack",
        "speaker": "Thorn Jack",
        "startSec": 1.95,
        "endSec": 3.75,
        "t": 1.95,
        "text": "You're not going anywhere, little ghost!"
      },
      {
        "id": "v2_s2_l2",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 3.85,
        "endSec": 4.95,
        "t": 3.85,
        "text": "Get out of my way!"
      },
      {
        "id": "v2_s2_l3",
        "characterId": "thorn_jack",
        "speaker": "Thorn Jack",
        "startSec": 5.15,
        "endSec": 6.95,
        "t": 5.15,
        "text": "My vines will trap you forever!"
      },
      {
        "id": "v2_s2_l4",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 7.35,
        "endSec": 9.4,
        "t": 7.35,
        "text": "You can't trap what you can't touch!"
      }
    ],
    "subCues": [
      {
        "t": 1.95,
        "startSec": 1.95,
        "endSec": 3.75,
        "characterId": "thorn_jack",
        "speaker": "Thorn Jack",
        "text": "You're not going anywhere, little ghost!"
      },
      {
        "t": 3.85,
        "startSec": 3.85,
        "endSec": 4.95,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "Get out of my way!"
      },
      {
        "t": 5.15,
        "startSec": 5.15,
        "endSec": 6.95,
        "characterId": "thorn_jack",
        "speaker": "Thorn Jack",
        "text": "My vines will trap you forever!"
      },
      {
        "t": 7.35,
        "startSec": 7.35,
        "endSec": 9.4,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "You can't trap what you can't touch!"
      }
    ]
  },
  {
    "id": 3,
    "slug": "scene_3",
    "title": "3. The Mirror Castle",
    "shortTitle": "The Mirror Castle",
    "note": "A mysterious castle filled with enchanted mirrors — Phantom spots the false reflection.",
    "audioUrl": "./audio/scene_3.mp3",
    "videoUrl": "./videos/scene_3.mp4",
    "audioSource": "qwen3_tts_colab_t4",
    "durationSec": 12.432,
    "durationFallback": 12.432,
    "speaker": "Mirror Witch",
    "subtitle": "Mirror Witch: Welcome, Phantom! Can you find your way out? Phantom: These mirrors are playing tricks on me! Mirror Witch: One wrong choice, and you'll be trapped forever! Phantom: Nice try! I found the real way out!",
    "teleprompter": "MIRROR WITCH: Welcome, Phantom! Can you find your way out?\nPHANTOM: These mirrors are playing tricks on me!\nMIRROR WITCH: One wrong choice, and you'll be trapped forever!\nPHANTOM: Nice try! I found the real way out!",
    "lines": [
      {
        "id": "v2_s3_l1",
        "characterId": "mirror_witch",
        "speaker": "Mirror Witch",
        "startSec": 0.3,
        "endSec": 3.44,
        "t": 0.3,
        "text": "Welcome, Phantom! Can you find your way out?"
      },
      {
        "id": "v2_s3_l2",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 3.82,
        "endSec": 5.815,
        "t": 3.82,
        "text": "These mirrors are playing tricks on me!"
      },
      {
        "id": "v2_s3_l3",
        "characterId": "mirror_witch",
        "speaker": "Mirror Witch",
        "startSec": 6.195,
        "endSec": 9.034,
        "t": 6.195,
        "text": "One wrong choice, and you'll be trapped forever!"
      },
      {
        "id": "v2_s3_l4",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 9.454,
        "endSec": 11.795,
        "t": 9.454,
        "text": "Nice try! I found the real way out!"
      }
    ],
    "subCues": [
      {
        "t": 0.3,
        "startSec": 0.3,
        "endSec": 3.44,
        "characterId": "mirror_witch",
        "speaker": "Mirror Witch",
        "text": "Welcome, Phantom! Can you find your way out?"
      },
      {
        "t": 3.82,
        "startSec": 3.82,
        "endSec": 5.815,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "These mirrors are playing tricks on me!"
      },
      {
        "t": 6.195,
        "startSec": 6.195,
        "endSec": 9.034,
        "characterId": "mirror_witch",
        "speaker": "Mirror Witch",
        "text": "One wrong choice, and you'll be trapped forever!"
      },
      {
        "t": 9.454,
        "startSec": 9.454,
        "endSec": 11.795,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "Nice try! I found the real way out!"
      }
    ]
  },
  {
    "id": 4,
    "slug": "scene_4",
    "title": "4. The Hollow King's Throne",
    "shortTitle": "Hollow King's Throne",
    "note": "A dark castle throne room — the Hollow King raises the magical hourglass of stolen time.",
    "audioUrl": "./audio/scene_4.mp3",
    "videoUrl": "./videos/scene_4.mp4",
    "audioSource": "qwen3_tts_colab_t4",
    "durationSec": 12.72,
    "durationFallback": 12.72,
    "speaker": "Hollow King",
    "subtitle": "Hollow King: Welcome, Phantom. I've been expecting you. Phantom: You're the one who stole time! Hollow King: With this hourglass, the kingdom will remain frozen forever! Phantom: Not while I'm here!",
    "teleprompter": "HOLLOW KING: Welcome, Phantom. I've been expecting you.\nPHANTOM: You're the one who stole time!\nHOLLOW KING: With this hourglass, the kingdom will remain frozen forever!\nPHANTOM: Not while I'm here!",
    "lines": [
      {
        "id": "v2_s4_l1",
        "characterId": "hollow_king",
        "speaker": "Hollow King",
        "startSec": 0.3,
        "endSec": 3.428,
        "t": 0.3,
        "text": "Welcome, Phantom. I've been expecting you."
      },
      {
        "id": "v2_s4_l2",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 3.778,
        "endSec": 5.334,
        "t": 3.778,
        "text": "You're the one who stole time!"
      },
      {
        "id": "v2_s4_l3",
        "characterId": "hollow_king",
        "speaker": "Hollow King",
        "startSec": 5.684,
        "endSec": 10.723,
        "t": 5.684,
        "text": "With this hourglass, the kingdom will remain frozen forever!"
      },
      {
        "id": "v2_s4_l4",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 11.073,
        "endSec": 12.095,
        "t": 11.073,
        "text": "Not while I'm here!"
      }
    ],
    "subCues": [
      {
        "t": 0.3,
        "startSec": 0.3,
        "endSec": 3.428,
        "characterId": "hollow_king",
        "speaker": "Hollow King",
        "text": "Welcome, Phantom. I've been expecting you."
      },
      {
        "t": 3.778,
        "startSec": 3.778,
        "endSec": 5.334,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "You're the one who stole time!"
      },
      {
        "t": 5.684,
        "startSec": 5.684,
        "endSec": 10.723,
        "characterId": "hollow_king",
        "speaker": "Hollow King",
        "text": "With this hourglass, the kingdom will remain frozen forever!"
      },
      {
        "t": 11.073,
        "startSec": 11.073,
        "endSec": 12.095,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "Not while I'm here!"
      }
    ]
  },
  {
    "id": 5,
    "slug": "scene_5",
    "title": "5. The Final Battle",
    "shortTitle": "The Final Battle",
    "note": "Phantom turns invisible, phases straight through the hourglass, and frees the golden magic of time!",
    "audioUrl": "./audio/scene_5.mp3",
    "videoUrl": "./videos/scene_5.mp4",
    "audioSource": "qwen3_tts_colab_t4",
    "durationSec": 14.088,
    "durationFallback": 14.088,
    "speaker": "Hollow King",
    "subtitle": "Hollow King: You cannot defeat me! Phantom: Maybe not with strength, but I have something you don't! Hollow King: And what is that? Phantom: The power to pass through anything! Hollow King: NO! WHAT HAVE YOU DONE? Phantom: I'm giving the kingdom its time back!",
    "teleprompter": "HOLLOW KING: You cannot defeat me!\nPHANTOM: Maybe not with strength, but I have something you don't!\nHOLLOW KING: And what is that?\nPHANTOM: The power to pass through anything!\nHOLLOW KING: NO! WHAT HAVE YOU DONE?\nPHANTOM: I'm giving the kingdom its time back!",
    "lines": [
      {
        "id": "v2_s5_l1",
        "characterId": "hollow_king",
        "speaker": "Hollow King",
        "startSec": 0.25,
        "endSec": 2.003,
        "t": 0.25,
        "text": "You cannot defeat me!"
      },
      {
        "id": "v2_s5_l2",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 2.303,
        "endSec": 4.95,
        "t": 2.303,
        "text": "Maybe not with strength, but I have something you don't!"
      },
      {
        "id": "v2_s5_l3",
        "characterId": "hollow_king",
        "speaker": "Hollow King",
        "startSec": 5.23,
        "endSec": 6.659,
        "t": 5.23,
        "text": "And what is that?"
      },
      {
        "id": "v2_s5_l4",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 6.909,
        "endSec": 8.739,
        "t": 6.909,
        "text": "The power to pass through anything!"
      },
      {
        "id": "v2_s5_l5",
        "characterId": "hollow_king",
        "speaker": "Hollow King",
        "startSec": 9.089,
        "endSec": 11.157,
        "t": 9.089,
        "text": "NO! WHAT HAVE YOU DONE?"
      },
      {
        "id": "v2_s5_l6",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 11.457,
        "endSec": 13.447,
        "t": 11.457,
        "text": "I'm giving the kingdom its time back!"
      }
    ],
    "subCues": [
      {
        "t": 0.25,
        "startSec": 0.25,
        "endSec": 2.003,
        "characterId": "hollow_king",
        "speaker": "Hollow King",
        "text": "You cannot defeat me!"
      },
      {
        "t": 2.303,
        "startSec": 2.303,
        "endSec": 4.95,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "Maybe not with strength, but I have something you don't!"
      },
      {
        "t": 5.23,
        "startSec": 5.23,
        "endSec": 6.659,
        "characterId": "hollow_king",
        "speaker": "Hollow King",
        "text": "And what is that?"
      },
      {
        "t": 6.909,
        "startSec": 6.909,
        "endSec": 8.739,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "The power to pass through anything!"
      },
      {
        "t": 9.089,
        "startSec": 9.089,
        "endSec": 11.157,
        "characterId": "hollow_king",
        "speaker": "Hollow King",
        "text": "NO! WHAT HAVE YOU DONE?"
      },
      {
        "t": 11.457,
        "startSec": 11.457,
        "endSec": 13.447,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "I'm giving the kingdom its time back!"
      }
    ]
  },
  {
    "id": 6,
    "slug": "scene_6",
    "title": "6. The Kingdom Is Saved",
    "shortTitle": "The Kingdom Is Saved",
    "note": "The magical kingdom at sunrise — time moves again as Phantom soars across the morning sky.",
    "audioUrl": "./audio/scene_6.mp3",
    "videoUrl": "./videos/scene_6.mp4",
    "audioSource": "qwen3_tts_colab_t4",
    "durationSec": 16.92,
    "durationFallback": 16.92,
    "speaker": "Villager",
    "subtitle": "Villager: Look! Time is moving again! Villager 2: Phantom saved us! Phantom: As long as darkness threatens this kingdom, I'll be here to protect it. Narrator: And so, Phantom became the guardian of the magical kingdom. But his adventures were only beginning.",
    "teleprompter": "VILLAGER: Look! Time is moving again!\nVILLAGER 2: Phantom saved us!\nPHANTOM: As long as darkness threatens this kingdom, I'll be here to protect it.\nNARRATOR: And so, Phantom became the guardian of the magical kingdom. But his adventures were only beginning.",
    "lines": [
      {
        "id": "v2_s6_l1",
        "characterId": "villager",
        "speaker": "Villager",
        "startSec": 0.35,
        "endSec": 2.574,
        "t": 0.35,
        "text": "Look! Time is moving again!"
      },
      {
        "id": "v2_s6_l2",
        "characterId": "villager_2",
        "speaker": "Villager 2",
        "startSec": 2.854,
        "endSec": 4.196,
        "t": 2.854,
        "text": "Phantom saved us!"
      },
      {
        "id": "v2_s6_l3",
        "characterId": "phantom",
        "speaker": "Phantom",
        "startSec": 4.616,
        "endSec": 8.242,
        "t": 4.616,
        "text": "As long as darkness threatens this kingdom, I'll be here to protect it."
      },
      {
        "id": "v2_s6_l4",
        "characterId": "narrator",
        "speaker": "Narrator",
        "startSec": 8.692,
        "endSec": 16.129,
        "t": 8.692,
        "text": "And so, Phantom became the guardian of the magical kingdom. But his adventures were only beginning."
      }
    ],
    "subCues": [
      {
        "t": 0.35,
        "startSec": 0.35,
        "endSec": 2.574,
        "characterId": "villager",
        "speaker": "Villager",
        "text": "Look! Time is moving again!"
      },
      {
        "t": 2.854,
        "startSec": 2.854,
        "endSec": 4.196,
        "characterId": "villager_2",
        "speaker": "Villager 2",
        "text": "Phantom saved us!"
      },
      {
        "t": 4.616,
        "startSec": 4.616,
        "endSec": 8.242,
        "characterId": "phantom",
        "speaker": "Phantom",
        "text": "As long as darkness threatens this kingdom, I'll be here to protect it."
      },
      {
        "t": 8.692,
        "startSec": 8.692,
        "endSec": 16.129,
        "characterId": "narrator",
        "speaker": "Narrator",
        "text": "And so, Phantom became the guardian of the magical kingdom. But his adventures were only beginning."
      }
    ]
  }
];

export const SCRIPT_DATA = {
  "title": "Phantom: The Stolen Midnight",
  "version": "2.0.0",
  "totalDurationSec": 77.28,
  "sceneCount": 6,
  "characters": {
    "phantom": {
      "id": "phantom",
      "name": "Phantom",
      "role": "Agile heroic ghost-vigilante",
      "pan": -0.18
    },
    "bellkeeper": {
      "id": "bellkeeper",
      "name": "Bellkeeper",
      "role": "Sinister hooded keeper of the Midnight Bell",
      "pan": 0.18
    },
    "thorn_jack": {
      "id": "thorn_jack",
      "name": "Thorn Jack",
      "role": "Wicked pumpkin-headed guardian of the Haunted Forest",
      "pan": 0.2
    },
    "mirror_witch": {
      "id": "mirror_witch",
      "name": "Mirror Witch",
      "role": "Cool regal enchantress of the Mirror Castle",
      "pan": 0.18
    },
    "hollow_king": {
      "id": "hollow_king",
      "name": "Hollow King",
      "role": "Deep resonant dark monarch of the frozen kingdom",
      "pan": 0.16
    },
    "villager": {
      "id": "villager",
      "name": "Villager",
      "role": "Relieved townswoman celebrating sunrise",
      "pan": -0.22
    },
    "villager_2": {
      "id": "villager_2",
      "name": "Villager 2",
      "role": "Cheering townsman celebrating Phantom's victory",
      "pan": 0.22
    },
    "narrator": {
      "id": "narrator",
      "name": "Narrator",
      "role": "Warm gothic storyteller",
      "pan": 0.0
    }
  },
  "scenes": [
    {
      "id": 1,
      "slug": "scene_1",
      "title": "1. The Clock Tower",
      "shortTitle": "The Clock Tower",
      "note": "A magical kingdom at midnight — the Bellkeeper rings the magical bell, freezing time.",
      "audioUrl": "./audio/scene_1.mp3",
      "videoUrl": "./videos/scene_1.mp4",
      "audioSource": "qwen3_tts_colab_t4",
      "durationSec": 11.064,
      "durationFallback": 11.064,
      "speaker": "Bellkeeper",
      "subtitle": "Bellkeeper: When the clock strikes twelve, time belongs to us! Phantom: Something is wrong. Everyone is frozen! Bellkeeper: You're too late, Phantom! Phantom: Not if I can stop you!",
      "teleprompter": "BELLKEEPER: When the clock strikes twelve, time belongs to us!\nPHANTOM: Something is wrong. Everyone is frozen!\nBELLKEEPER: You're too late, Phantom!\nPHANTOM: Not if I can stop you!",
      "lines": [
        {
          "id": "v2_s1_l1",
          "characterId": "bellkeeper",
          "speaker": "Bellkeeper",
          "startSec": 0.3,
          "endSec": 4.185,
          "t": 0.3,
          "text": "When the clock strikes twelve, time belongs to us!"
        },
        {
          "id": "v2_s1_l2",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 4.565,
          "endSec": 6.676,
          "t": 4.565,
          "text": "Something is wrong. Everyone is frozen!"
        },
        {
          "id": "v2_s1_l3",
          "characterId": "bellkeeper",
          "speaker": "Bellkeeper",
          "startSec": 7.026,
          "endSec": 8.894,
          "t": 7.026,
          "text": "You're too late, Phantom!"
        },
        {
          "id": "v2_s1_l4",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 9.194,
          "endSec": 10.432,
          "t": 9.194,
          "text": "Not if I can stop you!"
        }
      ],
      "subCues": [
        {
          "t": 0.3,
          "startSec": 0.3,
          "endSec": 4.185,
          "characterId": "bellkeeper",
          "speaker": "Bellkeeper",
          "text": "When the clock strikes twelve, time belongs to us!"
        },
        {
          "t": 4.565,
          "startSec": 4.565,
          "endSec": 6.676,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "Something is wrong. Everyone is frozen!"
        },
        {
          "t": 7.026,
          "startSec": 7.026,
          "endSec": 8.894,
          "characterId": "bellkeeper",
          "speaker": "Bellkeeper",
          "text": "You're too late, Phantom!"
        },
        {
          "t": 9.194,
          "startSec": 9.194,
          "endSec": 10.432,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "Not if I can stop you!"
        }
      ]
    },
    {
      "id": 2,
      "slug": "scene_2",
      "title": "2. The Haunted Forest",
      "shortTitle": "The Haunted Forest",
      "note": "A dark forest filled with magical vines — Phantom phases into ghost form past Thorn Jack's trap.",
      "audioUrl": "./audio/scene_2.mp3",
      "videoUrl": "./videos/scene_2.mp4",
      "audioSource": "aistudio_original",
      "durationSec": 10.056,
      "durationFallback": 10.056,
      "speaker": "Thorn Jack",
      "subtitle": "Thorn Jack: You're not going anywhere, little ghost! Phantom: Get out of my way! Thorn Jack: My vines will trap you forever! Phantom: You can't trap what you can't touch!",
      "teleprompter": "THORN JACK: You're not going anywhere, little ghost!\nPHANTOM: Get out of my way!\nTHORN JACK: My vines will trap you forever!\nPHANTOM: You can't trap what you can't touch!",
      "lines": [
        {
          "id": "v2_s2_l1",
          "characterId": "thorn_jack",
          "speaker": "Thorn Jack",
          "startSec": 1.95,
          "endSec": 3.75,
          "t": 1.95,
          "text": "You're not going anywhere, little ghost!"
        },
        {
          "id": "v2_s2_l2",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 3.85,
          "endSec": 4.95,
          "t": 3.85,
          "text": "Get out of my way!"
        },
        {
          "id": "v2_s2_l3",
          "characterId": "thorn_jack",
          "speaker": "Thorn Jack",
          "startSec": 5.15,
          "endSec": 6.95,
          "t": 5.15,
          "text": "My vines will trap you forever!"
        },
        {
          "id": "v2_s2_l4",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 7.35,
          "endSec": 9.4,
          "t": 7.35,
          "text": "You can't trap what you can't touch!"
        }
      ],
      "subCues": [
        {
          "t": 1.95,
          "startSec": 1.95,
          "endSec": 3.75,
          "characterId": "thorn_jack",
          "speaker": "Thorn Jack",
          "text": "You're not going anywhere, little ghost!"
        },
        {
          "t": 3.85,
          "startSec": 3.85,
          "endSec": 4.95,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "Get out of my way!"
        },
        {
          "t": 5.15,
          "startSec": 5.15,
          "endSec": 6.95,
          "characterId": "thorn_jack",
          "speaker": "Thorn Jack",
          "text": "My vines will trap you forever!"
        },
        {
          "t": 7.35,
          "startSec": 7.35,
          "endSec": 9.4,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "You can't trap what you can't touch!"
        }
      ]
    },
    {
      "id": 3,
      "slug": "scene_3",
      "title": "3. The Mirror Castle",
      "shortTitle": "The Mirror Castle",
      "note": "A mysterious castle filled with enchanted mirrors — Phantom spots the false reflection.",
      "audioUrl": "./audio/scene_3.mp3",
      "videoUrl": "./videos/scene_3.mp4",
      "audioSource": "qwen3_tts_colab_t4",
      "durationSec": 12.432,
      "durationFallback": 12.432,
      "speaker": "Mirror Witch",
      "subtitle": "Mirror Witch: Welcome, Phantom! Can you find your way out? Phantom: These mirrors are playing tricks on me! Mirror Witch: One wrong choice, and you'll be trapped forever! Phantom: Nice try! I found the real way out!",
      "teleprompter": "MIRROR WITCH: Welcome, Phantom! Can you find your way out?\nPHANTOM: These mirrors are playing tricks on me!\nMIRROR WITCH: One wrong choice, and you'll be trapped forever!\nPHANTOM: Nice try! I found the real way out!",
      "lines": [
        {
          "id": "v2_s3_l1",
          "characterId": "mirror_witch",
          "speaker": "Mirror Witch",
          "startSec": 0.3,
          "endSec": 3.44,
          "t": 0.3,
          "text": "Welcome, Phantom! Can you find your way out?"
        },
        {
          "id": "v2_s3_l2",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 3.82,
          "endSec": 5.815,
          "t": 3.82,
          "text": "These mirrors are playing tricks on me!"
        },
        {
          "id": "v2_s3_l3",
          "characterId": "mirror_witch",
          "speaker": "Mirror Witch",
          "startSec": 6.195,
          "endSec": 9.034,
          "t": 6.195,
          "text": "One wrong choice, and you'll be trapped forever!"
        },
        {
          "id": "v2_s3_l4",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 9.454,
          "endSec": 11.795,
          "t": 9.454,
          "text": "Nice try! I found the real way out!"
        }
      ],
      "subCues": [
        {
          "t": 0.3,
          "startSec": 0.3,
          "endSec": 3.44,
          "characterId": "mirror_witch",
          "speaker": "Mirror Witch",
          "text": "Welcome, Phantom! Can you find your way out?"
        },
        {
          "t": 3.82,
          "startSec": 3.82,
          "endSec": 5.815,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "These mirrors are playing tricks on me!"
        },
        {
          "t": 6.195,
          "startSec": 6.195,
          "endSec": 9.034,
          "characterId": "mirror_witch",
          "speaker": "Mirror Witch",
          "text": "One wrong choice, and you'll be trapped forever!"
        },
        {
          "t": 9.454,
          "startSec": 9.454,
          "endSec": 11.795,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "Nice try! I found the real way out!"
        }
      ]
    },
    {
      "id": 4,
      "slug": "scene_4",
      "title": "4. The Hollow King's Throne",
      "shortTitle": "Hollow King's Throne",
      "note": "A dark castle throne room — the Hollow King raises the magical hourglass of stolen time.",
      "audioUrl": "./audio/scene_4.mp3",
      "videoUrl": "./videos/scene_4.mp4",
      "audioSource": "qwen3_tts_colab_t4",
      "durationSec": 12.72,
      "durationFallback": 12.72,
      "speaker": "Hollow King",
      "subtitle": "Hollow King: Welcome, Phantom. I've been expecting you. Phantom: You're the one who stole time! Hollow King: With this hourglass, the kingdom will remain frozen forever! Phantom: Not while I'm here!",
      "teleprompter": "HOLLOW KING: Welcome, Phantom. I've been expecting you.\nPHANTOM: You're the one who stole time!\nHOLLOW KING: With this hourglass, the kingdom will remain frozen forever!\nPHANTOM: Not while I'm here!",
      "lines": [
        {
          "id": "v2_s4_l1",
          "characterId": "hollow_king",
          "speaker": "Hollow King",
          "startSec": 0.3,
          "endSec": 3.428,
          "t": 0.3,
          "text": "Welcome, Phantom. I've been expecting you."
        },
        {
          "id": "v2_s4_l2",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 3.778,
          "endSec": 5.334,
          "t": 3.778,
          "text": "You're the one who stole time!"
        },
        {
          "id": "v2_s4_l3",
          "characterId": "hollow_king",
          "speaker": "Hollow King",
          "startSec": 5.684,
          "endSec": 10.723,
          "t": 5.684,
          "text": "With this hourglass, the kingdom will remain frozen forever!"
        },
        {
          "id": "v2_s4_l4",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 11.073,
          "endSec": 12.095,
          "t": 11.073,
          "text": "Not while I'm here!"
        }
      ],
      "subCues": [
        {
          "t": 0.3,
          "startSec": 0.3,
          "endSec": 3.428,
          "characterId": "hollow_king",
          "speaker": "Hollow King",
          "text": "Welcome, Phantom. I've been expecting you."
        },
        {
          "t": 3.778,
          "startSec": 3.778,
          "endSec": 5.334,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "You're the one who stole time!"
        },
        {
          "t": 5.684,
          "startSec": 5.684,
          "endSec": 10.723,
          "characterId": "hollow_king",
          "speaker": "Hollow King",
          "text": "With this hourglass, the kingdom will remain frozen forever!"
        },
        {
          "t": 11.073,
          "startSec": 11.073,
          "endSec": 12.095,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "Not while I'm here!"
        }
      ]
    },
    {
      "id": 5,
      "slug": "scene_5",
      "title": "5. The Final Battle",
      "shortTitle": "The Final Battle",
      "note": "Phantom turns invisible, phases straight through the hourglass, and frees the golden magic of time!",
      "audioUrl": "./audio/scene_5.mp3",
      "videoUrl": "./videos/scene_5.mp4",
      "audioSource": "qwen3_tts_colab_t4",
      "durationSec": 14.088,
      "durationFallback": 14.088,
      "speaker": "Hollow King",
      "subtitle": "Hollow King: You cannot defeat me! Phantom: Maybe not with strength, but I have something you don't! Hollow King: And what is that? Phantom: The power to pass through anything! Hollow King: NO! WHAT HAVE YOU DONE? Phantom: I'm giving the kingdom its time back!",
      "teleprompter": "HOLLOW KING: You cannot defeat me!\nPHANTOM: Maybe not with strength, but I have something you don't!\nHOLLOW KING: And what is that?\nPHANTOM: The power to pass through anything!\nHOLLOW KING: NO! WHAT HAVE YOU DONE?\nPHANTOM: I'm giving the kingdom its time back!",
      "lines": [
        {
          "id": "v2_s5_l1",
          "characterId": "hollow_king",
          "speaker": "Hollow King",
          "startSec": 0.25,
          "endSec": 2.003,
          "t": 0.25,
          "text": "You cannot defeat me!"
        },
        {
          "id": "v2_s5_l2",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 2.303,
          "endSec": 4.95,
          "t": 2.303,
          "text": "Maybe not with strength, but I have something you don't!"
        },
        {
          "id": "v2_s5_l3",
          "characterId": "hollow_king",
          "speaker": "Hollow King",
          "startSec": 5.23,
          "endSec": 6.659,
          "t": 5.23,
          "text": "And what is that?"
        },
        {
          "id": "v2_s5_l4",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 6.909,
          "endSec": 8.739,
          "t": 6.909,
          "text": "The power to pass through anything!"
        },
        {
          "id": "v2_s5_l5",
          "characterId": "hollow_king",
          "speaker": "Hollow King",
          "startSec": 9.089,
          "endSec": 11.157,
          "t": 9.089,
          "text": "NO! WHAT HAVE YOU DONE?"
        },
        {
          "id": "v2_s5_l6",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 11.457,
          "endSec": 13.447,
          "t": 11.457,
          "text": "I'm giving the kingdom its time back!"
        }
      ],
      "subCues": [
        {
          "t": 0.25,
          "startSec": 0.25,
          "endSec": 2.003,
          "characterId": "hollow_king",
          "speaker": "Hollow King",
          "text": "You cannot defeat me!"
        },
        {
          "t": 2.303,
          "startSec": 2.303,
          "endSec": 4.95,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "Maybe not with strength, but I have something you don't!"
        },
        {
          "t": 5.23,
          "startSec": 5.23,
          "endSec": 6.659,
          "characterId": "hollow_king",
          "speaker": "Hollow King",
          "text": "And what is that?"
        },
        {
          "t": 6.909,
          "startSec": 6.909,
          "endSec": 8.739,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "The power to pass through anything!"
        },
        {
          "t": 9.089,
          "startSec": 9.089,
          "endSec": 11.157,
          "characterId": "hollow_king",
          "speaker": "Hollow King",
          "text": "NO! WHAT HAVE YOU DONE?"
        },
        {
          "t": 11.457,
          "startSec": 11.457,
          "endSec": 13.447,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "I'm giving the kingdom its time back!"
        }
      ]
    },
    {
      "id": 6,
      "slug": "scene_6",
      "title": "6. The Kingdom Is Saved",
      "shortTitle": "The Kingdom Is Saved",
      "note": "The magical kingdom at sunrise — time moves again as Phantom soars across the morning sky.",
      "audioUrl": "./audio/scene_6.mp3",
      "videoUrl": "./videos/scene_6.mp4",
      "audioSource": "qwen3_tts_colab_t4",
      "durationSec": 16.92,
      "durationFallback": 16.92,
      "speaker": "Villager",
      "subtitle": "Villager: Look! Time is moving again! Villager 2: Phantom saved us! Phantom: As long as darkness threatens this kingdom, I'll be here to protect it. Narrator: And so, Phantom became the guardian of the magical kingdom. But his adventures were only beginning.",
      "teleprompter": "VILLAGER: Look! Time is moving again!\nVILLAGER 2: Phantom saved us!\nPHANTOM: As long as darkness threatens this kingdom, I'll be here to protect it.\nNARRATOR: And so, Phantom became the guardian of the magical kingdom. But his adventures were only beginning.",
      "lines": [
        {
          "id": "v2_s6_l1",
          "characterId": "villager",
          "speaker": "Villager",
          "startSec": 0.35,
          "endSec": 2.574,
          "t": 0.35,
          "text": "Look! Time is moving again!"
        },
        {
          "id": "v2_s6_l2",
          "characterId": "villager_2",
          "speaker": "Villager 2",
          "startSec": 2.854,
          "endSec": 4.196,
          "t": 2.854,
          "text": "Phantom saved us!"
        },
        {
          "id": "v2_s6_l3",
          "characterId": "phantom",
          "speaker": "Phantom",
          "startSec": 4.616,
          "endSec": 8.242,
          "t": 4.616,
          "text": "As long as darkness threatens this kingdom, I'll be here to protect it."
        },
        {
          "id": "v2_s6_l4",
          "characterId": "narrator",
          "speaker": "Narrator",
          "startSec": 8.692,
          "endSec": 16.129,
          "t": 8.692,
          "text": "And so, Phantom became the guardian of the magical kingdom. But his adventures were only beginning."
        }
      ],
      "subCues": [
        {
          "t": 0.35,
          "startSec": 0.35,
          "endSec": 2.574,
          "characterId": "villager",
          "speaker": "Villager",
          "text": "Look! Time is moving again!"
        },
        {
          "t": 2.854,
          "startSec": 2.854,
          "endSec": 4.196,
          "characterId": "villager_2",
          "speaker": "Villager 2",
          "text": "Phantom saved us!"
        },
        {
          "t": 4.616,
          "startSec": 4.616,
          "endSec": 8.242,
          "characterId": "phantom",
          "speaker": "Phantom",
          "text": "As long as darkness threatens this kingdom, I'll be here to protect it."
        },
        {
          "t": 8.692,
          "startSec": 8.692,
          "endSec": 16.129,
          "characterId": "narrator",
          "speaker": "Narrator",
          "text": "And so, Phantom became the guardian of the magical kingdom. But his adventures were only beginning."
        }
      ]
    }
  ]
};

if (typeof globalThis !== 'undefined') {
  globalThis.PHANTOM_SCRIPT_DATA = SCRIPT_DATA;
}

export default SCRIPT_DATA;
