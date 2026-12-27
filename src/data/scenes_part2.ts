import { NarrativeScene } from '../game/types';

export const SCENES_PART_2: NarrativeScene[] = [
  // =========================================================================
  // CHAPTER 04 — THE AFTERIMAGE (2023–2025)
  // =========================================================================
  {
    id: 'ch4_screens_sweik',
    chapterId: 4,
    title: 'Drafts Never Sent',
    yearLabel: '2023–2024',
    locationLabel: 'Bedroom Desk · After Midnight',
    perspectiveId: 'sweik',
    perspectiveNote: 'Sweik — Outfit Variant B reflects passage of time',
    backdrop: 'afterimage_room',
    ambientAudio: 'night_hum',
    defaultVariant: 'b',
    timelineOrder: 13,
    unlockMemoryOnComplete: 'mem_online_mask',
    summary: 'Digital communication invites identity experimentation, sharper tones, and drafts written solely to rewrite an older silence.',
    lines: [
      {
        id: 'c4s1_1',
        speaker: 'narrator',
        text: 'After school splits into different streams and screens, everyone experiments with a cleaner silhouette. New bios. Sharper captions. Longer pauses before replying.',
        actors: [
          { characterId: 'sweik', expression: 'tired', variant: 'b', position: 'center', emphasis: 'active' },
        ],
      },
      {
        id: 'c4s1_2',
        speaker: 'sweik',
        expression: 'thinking',
        variant: 'b',
        speakerLabel: 'Sweik',
        text: 'Online you can delete a clumsy paragraph before anyone giggles. You start sounding decisive—almost convinced you were never the person who stood quiet at the gate.',
        actors: [
          { characterId: 'sweik', expression: 'thinking', variant: 'b', position: 'center', emphasis: 'active' },
        ],
      },
      {
        id: 'c4s1_3',
        speaker: 'narrator',
        text: 'Yet confidence typed at 1:14 AM is not a victory over weakness. It is just another coat worn over the same ordinary memory.',
        pauseMs: 380,
        actors: [
          { characterId: 'sweik', expression: 'side_profile', variant: 'b', position: 'center', emphasis: 'quiet' },
        ],
      },
    ],
    choices: [
      {
        id: 'c4s1_to_avi',
        label: 'Cut to Avi remembering the same afternoon',
        subtext: 'See how loudly remembered jokes quiet down with time.',
        nextSceneId: 'ch4_terrace_avi',
        effect: {
          relationships: { avi: 5 },
          dynamics: { clarityOfMemory: 6, independentGrowth: 4 },
          perspectiveShiftDelta: 1,
          insightDelta: 2,
        },
      },
      {
        id: 'c4s1_to_adi',
        label: 'Cut to Adi reconsidering "don’t overthink"',
        subtext: 'Notice how calm advice ages once everyone drifts apart.',
        nextSceneId: 'ch4_busstop_adi',
        effect: {
          relationships: { adi: 6 },
          dynamics: { clarityOfMemory: 7, hesitationWeight: -3 },
          perspectiveShiftDelta: 1,
          insightDelta: 3,
        },
      },
    ],
  },

  {
    id: 'ch4_terrace_avi',
    chapterId: 4,
    title: 'The Quiet Walk Back',
    yearLabel: '2024',
    locationLabel: 'Rooftop Terrace · Evening',
    perspectiveId: 'avi',
    perspectiveNote: 'Avi’s independent chapter — memory softens differently for him',
    backdrop: 'afterimage_room',
    ambientAudio: 'night_hum',
    timelineOrder: 14,
    unlockMemoryOnComplete: 'mem_walk_back_avi',
    summary: 'Avi encounters newer circles where sharp banter no longer lands the same way, altering how he recalls old corridors.',
    lines: [
      {
        id: 'c4s2_1',
        speaker: 'avi',
        expression: 'tired',
        speakerLabel: 'Avi — Viewpoint',
        text: 'New college, different table. You crack the same kind of dare once and nobody picks it up. They just wait for the subject to change.',
        actors: [
          { characterId: 'avi', expression: 'tired', position: 'center', emphasis: 'active' },
        ],
      },
      {
        id: 'c4s2_2',
        speaker: 'avi',
        expression: 'looking_down',
        text: 'Looked like a joke from where I stood. Nobody laughed on the walk back.',
        actors: [
          { characterId: 'avi', expression: 'looking_down', position: 'center', emphasis: 'active' },
        ],
      },
      {
        id: 'c4s2_3',
        speaker: 'narrator',
        text: 'He does not write an apology speech. He only stops pushing quiet people into speaking on cue.',
        pauseMs: 360,
        actors: [
          { characterId: 'avi', expression: 'side_profile', position: 'center', emphasis: 'quiet' },
        ],
      },
    ],
    nextSceneId: 'ch4_busstop_adi',
  },

  {
    id: 'ch4_busstop_adi',
    chapterId: 4,
    title: 'After the Advice Wears Off',
    yearLabel: '2024–2025',
    locationLabel: 'Evening Transit Stop',
    perspectiveId: 'adi',
    perspectiveNote: 'Adi reflects on reassurance without self-dramatizing',
    backdrop: 'afterimage_room',
    ambientAudio: 'night_hum',
    timelineOrder: 15,
    summary: 'Adi notices that telling someone not to overthink can unintentionally flatten real boundaries.',
    lines: [
      {
        id: 'c4s3_1',
        speaker: 'adi',
        expression: 'side_profile',
        speakerLabel: 'Adi — Viewpoint',
        text: 'You spend years proud of being the calm one in the group. Then one day you hear yourself saying "don’t overthink" to someone who actually needed to stop and think.',
        actors: [
          { characterId: 'adi', expression: 'side_profile', position: 'left', emphasis: 'active' },
          { characterId: 'alky', expression: 'neutral', position: 'right', emphasis: 'quiet' },
        ],
      },
      {
        id: 'c4s3_2',
        speaker: 'alky',
        text: 'We thought we were helping it end sooner.',
        actors: [
          { characterId: 'adi', expression: 'thinking', position: 'left', emphasis: 'quiet' },
          { characterId: 'alky', expression: 'neutral', position: 'right', emphasis: 'active' },
        ],
      },
      {
        id: 'c4s3_3',
        speaker: 'adi',
        expression: 'sad',
        text: 'Maybe. Funny how endings pushed early just echo longer.',
        actors: [
          { characterId: 'adi', expression: 'sad', position: 'left', emphasis: 'active' },
          { characterId: 'alky', expression: 'neutral', position: 'right', emphasis: 'quiet' },
        ],
      },
    ],
    nextSceneId: 'ch4_interlude_beyonder',
  },

  {
    id: 'ch4_interlude_beyonder',
    chapterId: 4,
    title: 'Threshold IV — Coated Mirrors',
    yearLabel: '2025',
    locationLabel: 'Between Night Screens and Morning Code',
    perspectiveId: 'beyonder',
    perspectiveNote: 'Beyonders speak exclusively with Sweik',
    backdrop: 'beyonder_threshold',
    ambientAudio: 'threshold_drone',
    isBeyonderInterlude: true,
    timelineOrder: 16,
    summary: 'The Archivist cautions Sweik against treating identity change as a simple victory narrative.',
    lines: [
      {
        id: 'c4b_1',
        speaker: 'beyonder',
        speakerLabel: 'Beyonder I — The Archivist',
        text: 'Careful, Sweik. Many people rewrite embarrassment as origin mythology. "I was quiet once, therefore I became untouchable."',
        actors: [
          { characterId: 'beyonder', expression: 'neutral', position: 'left', emphasis: 'active' },
          { characterId: 'sweik', expression: 'smirk', variant: 'b', position: 'right', emphasis: 'quiet' },
        ],
      },
      {
        id: 'c4b_2',
        speaker: 'sweik',
        expression: 'neutral',
        variant: 'b',
        speakerLabel: 'Sweik',
        text: 'I don’t want a myth. I just want to build things that make sense on their own terms.',
        actors: [
          { characterId: 'beyonder', expression: 'neutral', position: 'left', emphasis: 'quiet' },
          { characterId: 'sweik', expression: 'determined', variant: 'b', position: 'right', emphasis: 'active' },
        ],
      },
      {
        id: 'c4b_3',
        speaker: 'beyonder',
        speakerLabel: 'Beyonder I — The Archivist',
        text: 'Good. Build honestly—and remember that ambition does not purchase an old reply from her.',
        pauseMs: 420,
        actors: [
          { characterId: 'beyonder', expression: 'neutral', position: 'left', emphasis: 'active' },
          { characterId: 'sweik', expression: 'looking_down', variant: 'b', position: 'right', emphasis: 'quiet' },
        ],
      },
    ],
    nextSceneId: 'ch5_lab_sweik',
  },

  // =========================================================================
  // CHAPTER 05 — THE RECONSTRUCTION (2025–2026 — Includes KaushalLens)
  // =========================================================================
  {
    id: 'ch5_lab_sweik',
    chapterId: 5,
    title: 'KaushalLens & Clean Architecture',
    yearLabel: '2025–2026',
    locationLabel: 'Engineering Workspace · Warm Desk Lamp',
    perspectiveId: 'sweik',
    perspectiveNote: 'Computer science, AI engineering, and KaushalLens — strictly Chapter 05',
    backdrop: 'study_desk',
    ambientAudio: 'night_hum',
    defaultVariant: 'b',
    timelineOrder: 17,
    unlockMemoryOnComplete: 'mem_kaushallens',
    summary: 'Sweik pours focus into computer science, AI systems, entrepreneurship, and building KaushalLens—learning clarity without treating work as a substitute for emotional closure.',
    lines: [
      {
        id: 'c5s1_1',
        speaker: 'narrator',
        text: 'Compilers are blunt in a way teenagers never were. If an edge case breaks, the stack trace says so cleanly—no hallway whispers, no giggles from the corner.',
        actors: [
          { characterId: 'sweik', expression: 'determined', variant: 'b', position: 'center', emphasis: 'active' },
        ],
      },
      {
        id: 'c5s1_2',
        speaker: 'sweik',
        expression: 'thinking',
        variant: 'b',
        speakerLabel: 'Sweik',
        text: 'With KaushalLens, the goal is practical: turn scattered signals about real skills into clear, verifiable feedback people can actually act on.',
        actors: [
          { characterId: 'sweik', expression: 'thinking', variant: 'b', position: 'center', emphasis: 'active' },
        ],
      },
      {
        id: 'c5s1_3',
        speaker: 'sweik',
        expression: 'neutral',
        variant: 'b',
        text: 'Building something clean feels easier than explaining why a room went silent years ago. Still, code does not prove who was right in 2022.',
        actors: [
          { characterId: 'sweik', expression: 'neutral', variant: 'b', position: 'center', emphasis: 'active' },
        ],
      },
    ],
    choices: [
      {
        id: 'c5_check_friends',
        label: 'Look across at how Adi, Soum, and Alky are growing independently',
        subtext: 'Recognize that professional ambition is only one kind of adulthood.',
        nextSceneId: 'ch5_cafe_adi',
        effect: {
          relationships: { adi: 5, soum: 4, alky: 3 },
          dynamics: { independentGrowth: 10, clarityOfMemory: 6 },
          insightDelta: 4,
          perspectiveShiftDelta: 2,
          flags: { honoredEnsembleGrowth: true },
        },
      },
      {
        id: 'c5_stay_reflection',
        label: 'Pause at the desk and consider writing to Silvy plainly',
        subtext: 'Move toward the honest attempt of December 2026.',
        nextSceneId: 'ch5_interlude_beyonder',
        effect: {
          dynamics: { hesitationWeight: -4, clarityOfMemory: 4 },
          insightDelta: 2,
        },
      },
    ],
  },

  {
    id: 'ch5_cafe_adi',
    chapterId: 5,
    title: 'Separate Tables',
    yearLabel: '2026',
    locationLabel: 'Small Study Table · Rainy Evening',
    perspectiveId: 'adi',
    perspectiveNote: 'Adi, Soum, and Alky continue evolving independently',
    backdrop: 'study_desk',
    ambientAudio: 'rain_window',
    timelineOrder: 18,
    unlockMemoryOnComplete: 'mem_separate_cities',
    summary: 'Everyone builds a life of their own—proof that no character stops existing just because one storyline moves on.',
    lines: [
      {
        id: 'c5s2_1',
        speaker: 'adi',
        expression: 'happy',
        speakerLabel: 'Adi — Viewpoint',
        text: 'Funny how "don’t overthink" sounds simple until you realize you never asked what she wanted. Anyway—semester’s almost wrapped, and my own notes finally make sense.',
        actors: [
          { characterId: 'adi', expression: 'happy', position: 'left', emphasis: 'active' },
          { characterId: 'soum', expression: 'neutral', position: 'right', emphasis: 'quiet' },
        ],
      },
      {
        id: 'c5s2_2',
        speaker: 'soum',
        text: 'You remember the room like a tribunal. I remembered five minutes of awkwardness. Everybody carries a different shelf of the same year.',
        actors: [
          { characterId: 'adi', expression: 'thinking', position: 'left', emphasis: 'quiet' },
          { characterId: 'soum', expression: 'neutral', position: 'right', emphasis: 'active' },
        ],
      },
      {
        id: 'c5s2_3',
        speaker: 'alky',
        text: 'Half the group doesn’t even live on the same train line anymore. We grew into smaller rooms, that’s all.',
        actors: [
          { characterId: 'alky', expression: 'neutral', position: 'center', emphasis: 'active' },
        ],
      },
    ],
    nextSceneId: 'ch5_interlude_beyonder',
  },

  {
    id: 'ch5_interlude_beyonder',
    chapterId: 5,
    title: 'Threshold V — Before Sending a Message',
    yearLabel: 'Late 2026',
    locationLabel: 'Desk Lamp · Still Air',
    perspectiveId: 'beyonder',
    perspectiveNote: 'Beyonders speak exclusively with Sweik',
    backdrop: 'beyonder_threshold',
    ambientAudio: 'threshold_drone',
    isBeyonderInterlude: true,
    timelineOrder: 19,
    summary: 'Before December 2026, the Witness reminds Sweik that honest expression never guarantees a desired reply.',
    lines: [
      {
        id: 'c5b_1',
        speaker: 'beyonder',
        speakerLabel: 'Beyonder II — The Witness',
        text: 'You can speak plainly now, Sweik. Better than "Nothing." But speak without collecting interest on an answer you may not get.',
        actors: [
          { characterId: 'beyonder', expression: 'neutral', position: 'left', emphasis: 'active' },
          { characterId: 'sweik', expression: 'thinking', variant: 'b', position: 'right', emphasis: 'quiet' },
        ],
      },
      {
        id: 'c5b_2',
        speaker: 'sweik',
        expression: 'determined',
        variant: 'b',
        speakerLabel: 'Sweik',
        text: 'Even if she says leave it closed?',
        actors: [
          { characterId: 'beyonder', expression: 'neutral', position: 'left', emphasis: 'quiet' },
          { characterId: 'sweik', expression: 'determined', variant: 'b', position: 'right', emphasis: 'active' },
        ],
      },
      {
        id: 'c5b_3',
        speaker: 'beyonder',
        speakerLabel: 'Beyonder II — The Witness',
        text: 'Especially if she says leave it closed.',
        pauseMs: 500,
      },
    ],
    nextSceneId: 'ch6_window_sweik',
  },

  // =========================================================================
  // CHAPTER 06 — THE FINAL CONVERSATION (DECEMBER 2026 — Preserved Dialogue)
  // =========================================================================
  {
    id: 'ch6_window_sweik',
    chapterId: 6,
    title: 'December 2026',
    yearLabel: 'December 2026',
    locationLabel: 'Winter Window · Quiet Evening',
    perspectiveId: 'sweik',
    perspectiveNote: 'After years of distance, one honest attempt at plain speech',
    backdrop: 'december_window',
    ambientAudio: 'rain_window',
    defaultVariant: 'b',
    timelineOrder: 20,
    summary: 'Contrasting an earlier inability to speak with a later, restrained attempt to communicate clearly without entitlement.',
    lines: [
      {
        id: 'c6s1_1',
        speaker: 'narrator',
        text: 'December air presses softly against the window glass. No group stands behind his shoulder now. No corridor waits for a punchline.',
        pauseMs: 520,
        actors: [
          { characterId: 'sweik', expression: 'neutral', variant: 'b', position: 'center', emphasis: 'active' },
        ],
      },
      {
        id: 'c6s1_2',
        speaker: 'sweik',
        expression: 'side_profile',
        variant: 'b',
        speakerLabel: 'Sweik',
        text: 'Back then I only had one word because everyone was watching. I wanted to speak plainly at least once, without pressure or rumours around it.',
        actors: [
          { characterId: 'sweik', expression: 'side_profile', variant: 'b', position: 'center', emphasis: 'active' },
        ],
      },
      {
        id: 'c6s1_3',
        speaker: 'narrator',
        text: 'The message sends. For a short while, the room holds only the hum of the heater and the steady quiet of the street outside.',
        pauseMs: 700,
      },
    ],
    nextSceneId: 'ch6_reply_silvy',
  },

  {
    id: 'ch6_reply_silvy',
    chapterId: 6,
    title: 'The Boundary',
    yearLabel: 'December 2026',
    locationLabel: 'Written Exchange · Preserved Verbatim',
    perspectiveId: 'silvy',
    perspectiveNote: 'Silvy’s exact stated boundary — clear, calm, final',
    backdrop: 'december_window',
    ambientAudio: 'rain_window',
    timelineOrder: 21,
    unlockMemoryOnComplete: 'mem_december_boundary',
    summary: 'Preserves Silvy’s exact December 2026 reply verbatim. Her position is unmistakable: she does not want reconnection.',
    lines: [
      {
        id: 'c6s2_1',
        speaker: 'silvy',
        expression: 'neutral',
        speakerLabel: 'Silvy',
        text: 'bruh lets not drag this alright',
        isPreservedQuote: true,
        pauseMs: 750,
        actors: [
          { characterId: 'silvy', expression: 'neutral', position: 'right', emphasis: 'active' },
          { characterId: 'sweik', expression: 'looking_down', variant: 'b', position: 'left', emphasis: 'quiet' },
        ],
      },
      {
        id: 'c6s2_2',
        speaker: 'silvy',
        expression: 'determined',
        speakerLabel: 'Silvy',
        text: "This is precisely the reason i didn't want to start any conversation to begin with",
        isPreservedQuote: true,
        pauseMs: 900,
        actors: [
          { characterId: 'silvy', expression: 'determined', position: 'right', emphasis: 'active' },
          { characterId: 'sweik', expression: 'sad', variant: 'b', position: 'left', emphasis: 'quiet' },
        ],
      },
      {
        id: 'c6s2_3',
        speaker: 'silvy',
        expression: 'determined',
        speakerLabel: 'Silvy',
        text: "Let's not disturb each other's peace.",
        isPreservedQuote: true,
        pauseMs: 1100,
        actors: [
          { characterId: 'silvy', expression: 'determined', position: 'right', emphasis: 'active' },
          { characterId: 'sweik', expression: 'looking_down', variant: 'b', position: 'left', emphasis: 'quiet' },
        ],
      },
      {
        id: 'c6s2_4',
        speaker: 'narrator',
        text: 'There is no hidden code beneath the sentence. No secret wish to be chased. Only a clear door closed without cruelty and without invitation.',
        pauseMs: 650,
      },
    ],
    choices: [
      {
        id: 'c6_accept_plainly',
        label: '“Understood. I won’t disturb your peace.”',
        subtext: 'Respect the boundary completely and close the conversation cleanly.',
        nextSceneId: 'ch6_interlude_beyonder',
        effect: {
          boundaryRespectDelta: 25,
          dynamics: { mutualDistance: 20, hesitationWeight: -15, clarityOfMemory: 12 },
          insightDelta: 8,
          flags: { respectedBoundaryPlainly: true },
        },
      },
      {
        id: 'c6_close_in_silence',
        label: 'Send nothing further and lock the screen quietly',
        subtext: 'Honor her request for peace without asking for one last word.',
        nextSceneId: 'ch6_interlude_beyonder',
        effect: {
          boundaryRespectDelta: 20,
          dynamics: { mutualDistance: 22, hesitationWeight: -8, clarityOfMemory: 6 },
          insightDelta: 6,
          flags: { honoredSilence: true },
        },
      },
    ],
  },

  {
    id: 'ch6_interlude_beyonder',
    chapterId: 6,
    title: 'Threshold VI — Acceptance',
    yearLabel: 'December 2026',
    locationLabel: 'Quiet Edge of the Year',
    perspectiveId: 'beyonder',
    perspectiveNote: 'Beyonders speak exclusively with Sweik',
    backdrop: 'beyonder_threshold',
    ambientAudio: 'threshold_drone',
    isBeyonderInterlude: true,
    timelineOrder: 22,
    summary: 'The Keeper honors the reality that expression does not guarantee reconnection—and acceptance is the only truthful outcome.',
    lines: [
      {
        id: 'c6b_1',
        speaker: 'beyonder',
        speakerLabel: 'Beyonder III — The Keeper',
        text: 'In Chapter Three you said "Nothing" because you were boxed in by a crowd. Tonight you spoke honestly—and accepted "no" without arguing.',
        actors: [
          { characterId: 'beyonder', expression: 'neutral', position: 'left', emphasis: 'active' },
          { characterId: 'sweik', expression: 'sad', variant: 'b', position: 'right', emphasis: 'quiet' },
        ],
      },
      {
        id: 'c6b_2',
        speaker: 'sweik',
        expression: 'looking_down',
        variant: 'b',
        speakerLabel: 'Sweik',
        text: 'It still feels heavy not to fix the misunderstanding.',
        actors: [
          { characterId: 'beyonder', expression: 'neutral', position: 'left', emphasis: 'quiet' },
          { characterId: 'sweik', expression: 'looking_down', variant: 'b', position: 'right', emphasis: 'active' },
        ],
      },
      {
        id: 'c6b_3',
        speaker: 'beyonder',
        speakerLabel: 'Beyonder III — The Keeper',
        text: 'Respecting her peace *is* the only honest fix available. Do not mistake closure for reunion.',
        pauseMs: 560,
        actors: [
          { characterId: 'beyonder', expression: 'neutral', position: 'left', emphasis: 'active' },
          { characterId: 'sweik', expression: 'neutral', variant: 'b', position: 'right', emphasis: 'quiet' },
        ],
      },
    ],
    nextSceneId: 'ch7_ensemble_soum',
  },

  // =========================================================================
  // CHAPTER 07 — THE UNSEEN FORESIGHT (Ensemble Finale)
  // =========================================================================
  {
    id: 'ch7_ensemble_soum',
    chapterId: 7,
    title: 'Different Shelves of the Same Year',
    yearLabel: 'Afterward',
    locationLabel: 'Across Separate Rooms',
    perspectiveId: 'soum',
    perspectiveNote: 'Shifting rapidly through the ensemble’s final accounts',
    backdrop: 'ensemble_horizon',
    ambientAudio: 'horizon_warm',
    timelineOrder: 23,
    summary: 'Every member of the circle remembers a slightly different version of the past—and none needs a forced reunion to move forward.',
    lines: [
      {
        id: 'c7s1_1',
        speaker: 'soum',
        speakerLabel: 'Soum',
        text: 'If you put all six of us in a room and asked what happened that afternoon, you would get four jokes, two pauses, and one closed door. Maybe that’s what memory always is.',
        actors: [
          { characterId: 'soum', expression: 'neutral', position: 'center', emphasis: 'active' },
        ],
      },
      {
        id: 'c7s1_2',
        speaker: 'avi',
        expression: 'side_profile',
        speakerLabel: 'Avi',
        text: 'I still hear the lane sometimes when someone dares a friend to say something out loud. I usually change the subject now.',
        actors: [
          { characterId: 'avi', expression: 'side_profile', position: 'left', emphasis: 'active' },
          { characterId: 'adi', expression: 'neutral', position: 'right', emphasis: 'quiet' },
        ],
      },
      {
        id: 'c7s1_3',
        speaker: 'adi',
        expression: 'thinking',
        speakerLabel: 'Adi',
        text: 'I learned that calm words only help when they leave room for the other person to say no.',
        actors: [
          { characterId: 'avi', expression: 'neutral', position: 'left', emphasis: 'quiet' },
          { characterId: 'adi', expression: 'thinking', position: 'right', emphasis: 'active' },
        ],
      },
      {
        id: 'c7s1_4',
        speaker: 'alky',
        speakerLabel: 'Alky',
        text: 'We pushed a door open thinking it would settle everything. Turns out people settle their own doors when they’re ready—or never.',
        actors: [
          { characterId: 'alky', expression: 'neutral', position: 'center', emphasis: 'active' },
        ],
      },
      {
        id: 'c7s1_5',
        speaker: 'narrator',
        text: 'And across town, undisturbed, Silvy’s life moves strictly on her own timeline—outside the reach of everyone’s retrospectives.',
        pauseMs: 550,
        actors: [
          { characterId: 'silvy', expression: 'neutral', position: 'center', emphasis: 'quiet' },
        ],
      },
    ],
    nextSceneId: 'ch7_final_beyonder',
  },

  {
    id: 'ch7_final_beyonder',
    chapterId: 7,
    title: 'Threshold VII — The Unseen Foresight',
    yearLabel: 'Final Threshold',
    locationLabel: 'Morning Light Over the Study',
    perspectiveId: 'beyonder',
    perspectiveNote: 'Final exclusive exchange between the Beyonders and Sweik',
    backdrop: 'ensemble_horizon',
    ambientAudio: 'horizon_warm',
    defaultVariant: 'b',
    isBeyonderInterlude: true,
    timelineOrder: 24,
    unlockMemoryOnComplete: 'mem_unseen_foresight',
    triggersEnding: true,
    summary: 'The three Beyonders close the ledger with Sweik—leaving the future genuinely open, restrained, and free of illusion.',
    lines: [
      {
        id: 'c7b_1',
        speaker: 'beyonder',
        speakerLabel: 'Beyonder I — The Archivist',
        text: 'One event. Multiple perspectives. Different memories. Unseen consequences.',
        actors: [
          { characterId: 'beyonder', expression: 'neutral', position: 'left', emphasis: 'active' },
          { characterId: 'sweik', expression: 'neutral', variant: 'b', position: 'right', emphasis: 'quiet' },
        ],
      },
      {
        id: 'c7b_2',
        speaker: 'beyonder',
        speakerLabel: 'Beyonder II — The Witness',
        text: 'We stayed only in your quiet margins, Sweik. Her peace was never ours to narrate.',
        actors: [
          { characterId: 'beyonder', expression: 'neutral', position: 'left', emphasis: 'active' },
          { characterId: 'sweik', expression: 'side_profile', variant: 'b', position: 'right', emphasis: 'quiet' },
        ],
      },
      {
        id: 'c7b_3',
        speaker: 'beyonder',
        speakerLabel: 'Beyonder III — The Keeper',
        text: 'Foresight is never knowing what someone else will choose. It is recognizing where your own step ends.',
        pauseMs: 650,
        actors: [
          { characterId: 'beyonder', expression: 'neutral', position: 'left', emphasis: 'active' },
          { characterId: 'sweik', expression: 'neutral', variant: 'b', position: 'right', emphasis: 'quiet' },
        ],
      },
      {
        id: 'c7b_4',
        speaker: 'sweik',
        expression: 'determined',
        variant: 'b',
        speakerLabel: 'Sweik',
        text: 'Then I’ll let the past stay where it ended—and keep walking forward honestly.',
        pauseMs: 700,
        actors: [
          { characterId: 'beyonder', expression: 'neutral', position: 'left', emphasis: 'quiet' },
          { characterId: 'sweik', expression: 'determined', variant: 'b', position: 'right', emphasis: 'active' },
        ],
      },
    ],
  },
];
