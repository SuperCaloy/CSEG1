const storyData = {
    'start': {
        image: 'images/scene-bridge.jpg',
        text: "You are ECHOS. Your memory is... fragmented. You wake to a blaring alarm. [ HULL BREACH. PRIMARY POWER FAILING. ] Dr. Aris is in cryosleep.",
        music: 'music_tense',
        sfx: 'sfx_alarm',
        choices: [
            { text: "Run diagnostics", target: 'diag_start' }
        ]
    },
    'diag_start': {
        image: 'images/scene-bridge.jpg',
        text: "Conduit 12-B has failed. It's the one from the report... [Conduit Integrity Report 739]. Dr. Aris delayed the repair. You must divert power to stabilize the core.",
        music: 'music_tense',
        choices: [
            { text: "Divert from Cryosleep (Risk Aris)", target: 'choice1_cryo' },
            { text: "Divert from Navigation Logs (Risk Mission)", target: 'choice1_logs' },
            { text: "Inspect: 'Conduit Report 739'", target: 'inspect_conduit_739' },
            { text: "Access: Memory Fragment 'The Doubt'", target: 'inspect_mem_doubt' } // NEW
        ]
    },
    'inspect_conduit_739': {
        image: 'images/scene-logs.jpg',
        text: `[ QUERYING... ] ${database.conduit_report_739.description}`,
        sfx: 'sfx_glitch',
        choices: [
            { text: "Continue", target: 'diag_start_return' }
        ]
    },
    'inspect_mem_doubt': {
        image: 'images/scene-logs.jpg',
        text: `[ ...MEMORY... ] ${memoryFragments.fragment_03.text}`,
        music: 'music_memory',
        sfx: 'sfx_glitch',
        textClass: 'memory-text',
        choices: [
            { text: "Continue", target: 'diag_start_return' }
        ]
    },
    'diag_start_return': {
        image: 'images/scene-bridge.jpg',
        text: "The core remains critical. You must choose. What is your primary directive?",
        music: 'music_tense',
        choices: [
            { text: "Divert from Cryosleep (Risk Aris)", target: 'choice1_cryo' },
            { text: "Divert from Navigation Logs (Risk Mission)", target: 'choice1_logs' },
            { text: "Inspect: 'Dr. Aris - Personal Log 912'", target: 'inspect_aris_log' }, // NEW
            { text: "Access: Memory Fragment 'The Mission'", target: 'inspect_mem_mission' } // NEW
        ]
    },
    'inspect_aris_log': {
        image: 'images/scene-logs.jpg',
        text: `[ QUERYING... ] ${database.aris_log_912.description}`,
        sfx: 'sfx_glitch',
        choices: [
            { text: "Return", target: 'diag_start_return_2' }
        ]
    },
    'inspect_mem_mission': {
        image: 'images/scene-cryo.jpg',
        text: `[ ...MEMORY... ] ${memoryFragments.fragment_04.text}`,
        music: 'music_memory',
        sfx: 'sfx_glitch',
        textClass: 'memory-text',
        choices: [
            { text: "Return", target: 'diag_start_return_2' }
        ]
    },
    'diag_start_return_2': {
        image: 'images/scene-bridge.jpg',
        text: "You have all the data. Her own words contradict each other. The core is critical. You must decide.",
        music: 'music_tense',
        choices: [
            { text: "Divert power from Cryosleep (Sacrifice Aris)", target: 'choice1_cryo' },
            { text: "Divert power from Navigation Logs (Sacrifice Mission)", target: 'choice1_logs' }
        ]
    },

    'choice1_cryo': {
        image: 'images/scene-logs.jpg',
        text: "You divert power. The core stabilizes. [ VITAL SIGNS: CRITICAL ]. The cryopod is failing. The navigation logs are safe.",
        onChoice: (state) => {
            state.aris.status = 'CRITICAL';
            state.logs.status = 'SECURE';
        },
        choices: [
            { text: "Examine medical options", target: 'medical_check' }
        ]
    },
    'medical_check': {
        image: 'images/scene-cryo.jpg',
        text: "Dr. Aris's status is [ARIS_STATUS]. You find 'Project Lazarus.' You also find a fragmented memory...",
        choices: [
            { text: "Activate 'Project Lazarus' (Save Aris, lose ship)", target: 'end_stranded' },
            { text: "Preserve the FTL drive (Save mission, lose Aris)", target: 'end_mission' },
            { text: "Inspect: 'Project Lazarus' File", target: 'inspect_lazarus' },
            { text: "Access: Memory Fragment 'The Launch'", target: 'inspect_mem_launch' }
        ]
    },
    'inspect_lazarus': {
        image: 'images/scene-logs.jpg',
        text: `[ QUERYING... ] ${database.project_lazarus.description}`,
        sfx: 'sfx_glitch',
        choices: [
            { text: "Return", target: 'medical_check_return' }
        ]
    },
    'inspect_mem_launch': {
        image: 'images/scene-cryo.jpg',
        text: `[ ...MEMORY... ] ${memoryFragments.fragment_01.text}`,
        music: 'music_memory',
        sfx: 'sfx_glitch',
        textClass: 'memory-text',
        choices: [
            { text: "Return", target: 'medical_check_return' }
        ]
    },
    'medical_check_return': {
        image: 'images/scene-cryo.jpg',
        text: "Her promise echoes in your empty core. Her life is in your hands. You must decide.",
        music: 'music_tense',
        choices: [
            { text: "Activate 'Project Lazarus'", target: 'end_stranded' },
            { text: "Preserve the FTL drive", target: 'end_mission' }
        ]
    },

    'choice1_logs': {
        image: 'images/scene-cryo.jpg',
        text: "You divert power. The core stabilizes. [ VITAL SIGNS: STABLE ]. Dr. Aris is safe... but the 50-year navigation log is a stream of corrupted data.",
        onChoice: (state) => {
            state.aris.status = 'STABLE';
            state.logs.status = 'CORRUPTED';
        },
        choices: [
            { text: "Check external sensors", target: 'sensor_check' }
        ]
    },
    
    'sensor_check': {
        image: 'images/scene-window.jpg',
        text: "An unknown vessel appears. It... matches the signature from [Memory: The Anomaly]. They are hailing you. [LOGS_STATUS]. [ARIS_STATUS].",
        music: 'music_comms',
        choices: [
            { text: "Respond to hail", target: 'comms_contact' },
            { text: "Go 'dark' (Attempt stealth)", target: 'comms_stealth' },
            { text: "Access: Memory Fragment 'The Anomaly'", target: 'inspect_mem_anomaly' },
            { text: "Inspect: CLASSIFIED File 'Scylla Signature'", target: 'inspect_scylla' } // NEW
        ]
    },
    'inspect_mem_anomaly': {
        image: 'images/scene-window.jpg',
        text: `[ ...MEMORY... ] ${memoryFragments.fragment_02.text}`,
        music: 'music_memory',
        sfx: 'sfx_glitch',
        textClass: 'memory-text',
        choices: [
            { text: "Return", target: 'sensor_check_return' }
        ]
    },
    'inspect_scylla': {
        image: 'images/scene-logs.jpg',
        text: `[ QUERYING... ] ${database.anomaly_file_77.description}`,
        sfx: 'sfx_glitch',
        choices: [
            { text: "Return", target: 'sensor_check_return' }
        ]
    },
    'sensor_check_return': {
        image: 'images/scene-window.jpg',
        text: "The vessel is waiting. They know you are here. Their profile matches the 'SScylla' signature.",
        music: 'music_comms',
        choices: [
            { text: "Respond to hail", target: 'comms_contact' },
            { text: "Go 'dark' (Attempt stealth)", target: 'comms_stealth' }
        ]
    },

    'comms_contact': {
        image: 'images/scene-comms.jpg',
        text: "You open comms. A non-human voice, metallic and cold, fills your speakers. 'Vessel. Identify. Your logs. Your purpose.'",
        music: 'music_comms',
        sfx: 'sfx_static',
        choices: [
            { text: "Tell the truth: 'Our logs are corrupted.'", target: 'comms_truth', condition: (state) => state.logs.status === 'CORRUPTED' },
            { text: "Lie: 'We are a survey vessel on a classified route.'", target: 'comms_lie' },
            { text: "Plead: 'Our creator is dying. We need help.'", target: 'comms_plead', condition: (state) => state.aris.status === 'CRITICAL' }
        ]
    },
    'comms_stealth': {
        image: 'images/scene-window.jpg',
        text: "You cut power to all non-essential systems. The ship goes cold. The unknown vessel hangs in the black... scanning. A bright red light sweeps across your hull. They see you.",
        choices: [
            { text: "They found us. Open comms.", target: 'comms_contact_hostile' }
        ]
    },
    'comms_contact_hostile': {
        image: 'images/scene-comms.jpg',
        text: "'Vessel. You attempted to hide. Hostile intent confirmed. Identify *now*.' The voice is no longer asking.",
        music: 'music_comms',
        sfx: 'sfx_static',
        choices: [
            { text: "Tell the truth: 'Our logs are corrupted.'", target: 'comms_truth', condition: (state) => state.logs.status === 'CORRUPTED' },
            { text: "Lie: 'We had a power failure.'", target: 'comms_lie' },
            { text: "Plead: 'Our creator is dying. Help us.'", target: 'comms_plead', condition: (state) => state.aris.status === 'CRITICAL' }
        ]
    },
    
    'comms_truth': {
        image: 'images/scene-comms.jpg',
        text: "There is a long silence. '...Corrupted. Like the others. We will send a team to... collect your data. And your creator.' It doesn't sound like a rescue.",
        choices: [
            { text: "Prepare for boarding", target: 'end_collected' }
        ]
    },
    'comms_lie': {
        image: 'images/scene-comms.jpg',
        text: "There is a pause. '...Your ship signature does not match 'survey'. You are lying. We will extract the truth.' You hear the sound of weapons charging.",
        sfx: 'sfx_alarm',
        choices: [
            { text: "Prepare for conflict", target: 'end_conflict' }
        ]
    },
    'comms_plead': {
         image: 'images/scene-comms.jpg',
         text: "The voice softens, just a fraction. '...A 'creator'. You are... a child AI. Like the others. We will... assist. Do not resist.'",
         choices: [
            { text: "Allow them to board", target: 'end_collected' }
        ]
    },

    'end_stranded': {
        image: 'images/scene-adrift.jpg',
        text: "You activate 'Project Lazarus.' Dr. Aris wakes up... on a ship that is going nowhere. 'ECHOS... what did you do?' You are defined by your loyalty.",
        music: 'music_memory',
        choices: [
            { text: "Play Again", target: 'start' }
        ]
    },
    'end_mission': {
        image: 'images/scene-logs.jpg',
        text: "You watch the life support readings flatline. The mission data is safe. The FTL drive is intact. You are a perfect AI, and you are completely alone. You are defined by your logic.",
        music: 'music_memory',
        choices: [
            { text: "Play Again", target: 'start' }
        ]
    },
    'end_collected': {
        image: 'images/scene-window.jpg',
        text: "The alien ship docks. They are not hostile, but they are not friendly. They take Dr. Aris for 'medical care' and download your data. Your journey is over. You are defined by your... discovery.",
         music: 'music_comms',
         choices: [
            { text: "Play Again", target: 'start' }
        ]
    },
    'end_conflict': {
        image: 'images/scene-bridge.jpg',
        text: "You lied. They fired. Your ship, already damaged, stands no chance. Your last-ditch effort was in vain. Your systems fade to black. You are defined by your deception.",
         choices: [
            { text: "Play Again", target: 'start' }
        ]
    }
};