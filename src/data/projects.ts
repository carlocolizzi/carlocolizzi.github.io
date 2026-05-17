import type { Project } from '@/types'

export const projects: Project[] = [
  {
    slug: 'tricycle',
    year: '2025',
    category: 'DeFi & Blockchain Protocol',
    categories: ['defi', 'software'],
    title: 'WIP: Tricycle Protocol',
    status: 'wip',
    cardColor: '#382080',
    coverImage: { src: '/images/sanko-pets.png', alt: 'Tricycle Protocol' },
    metrics: [
      { value: 'Sanko!', label: 'Ecosystem used' },
      { value: '20%', label: 'Protocol fee on farming profits' },
    ],
    description:
      'A matchmaking platform connecting BUN owners and GOLD investors in the Sanko Pets ecosystem, automating farming and distributing profits via smart contracts.',
    externalUrl: 'https://tricycle-theta.vercel.app/docs',
    glance: {
      tagline:
        'Peer-to-peer DeFi protocol automating the Sanko Pets farming cycle and distributing profits proportionally between NFT owners and liquidity providers.',
      outcome: { value: '37 Days', label: 'Automated farming cycle duration' },
      stack: ['Solidity', 'Next.js', 'Ethers.js', 'Sanko Ecosystem'],
    },
    problem: [
      'BUN owners in the Sanko Pets ecosystem lack time for manual farming, while GOLD investors seek yield without owning the NFTs required to participate. Traditional farming requires constant attention — seed planting, BUN management, harvest timing — creating barriers for both groups and leaving capital underutilized.',
    ],
    solution: {
      paragraphs: [
        'Tricycle Protocol creates a peer-to-peer matchmaking layer: BUN owners stake their NFTs while GOLD investors provide farming capital. Once paired, smart contracts lock assets for 37 days and automate the entire farming cycle — purchasing seeds, managing BUN hibernation, harvesting, and distributing rewards proportionally.',
        'Dynamic APY adjusts based on relative asset values, and a 20% protocol fee is reinvested into the Sanko ecosystem through liquidity pools and community giveaways.',
      ],
      image: { src: '/images/tricycle.png', alt: 'Tricycle Protocol Interface', caption: 'Tricycle Landing Page' },
    },
    subsystems: [
      {
        icon: 'Users',
        name: 'Matchmaking Engine',
        description:
          'Connects BUN stakers and GOLD investors into farming pairs. Open contracts earn no interest and remain withdrawable until paired; once matched, assets lock for the full 37-day cycle.',
      },
      {
        icon: 'Zap',
        name: 'Automated Farming',
        description:
          'Smart contracts manage the full farming workflow — checking plot availability, BUN hibernation, seed purchasing, harvesting, and reward distribution — with no manual intervention required.',
      },
      {
        icon: 'TrendingUp',
        name: 'Dynamic APY System',
        description:
          'Reward distribution adjusts proportionally based on staked asset values. Two distribution windows reduce opportunity cost: at 17 days and at cycle end (37 days).',
      },
      {
        icon: 'RefreshCw',
        name: 'Ecosystem Reinvestment',
        description:
          'A portion of the 20% protocol fee is reinvested into Sanko GOLD liquidity pools and community giveaways, creating a positive feedback loop for the ecosystem.',
      },
    ],
    process: [
      'Stake BUN or GOLD individually; contract remains open until counterpart joins.',
      'Once paired, assets lock automatically for 37-day farming cycle with no manual steps.',
      'Receive proportional GOLD rewards at day 17 and full withdrawal at day 37.',
    ],
    keyVisual: { src: '/images/tricycle.png', alt: 'Tricycle Protocol Interface' },
    outcome: [
      'Protocol currently in active development with smart contracts deployed to Sanko testnet. The matchmaking frontend is live at tricycle-theta.vercel.app with full documentation.',
    ],
    nextProjectSlug: 'apply-ai',
  },

  {
    slug: 'apply-ai',
    year: '2025',
    category: 'AI & Career Platform',
    categories: ['ai', 'software'],
    title: 'WIP: Apply AI',
    status: 'wip',
    cardColor: '#131F2B',
    coverImage: { src: '/images/apply-ai-cover.webp', alt: 'Apply AI Platform' },
    metrics: [{ value: 'AI', label: 'Powered job application automation' }],
    description:
      'An AI platform that builds a persistent professional profile from your CV, then generates tailored cover letters and CV edits for each job automatically.',
    glance: {
      tagline:
        'Apply AI eliminates the repetitive work of tailoring job applications — building a reusable professional profile once, then generating authentic, customized materials for every role.',
      outcome: { value: 'Automated', label: 'Tailored application generation per job' },
      stack: ['Next.js', 'OpenAI API', 'TypeScript', 'PostgreSQL'],
    },
    problem: [
      'The job application process is repetitive and draining. Candidates must write unique cover letters and tailor CVs for each position, but the output is often generic. The effort is high, the differentiation is low, and tracking submissions across dozens of applications is chaotic.',
    ],
    solution: {
      paragraphs: [
        'Apply AI creates a persistent professional profile from your CV and a guided onboarding questionnaire, capturing skills, achievements, and communication style. When you paste a job link, the system parses the posting and generates a tailored cover letter and CV edits automatically.',
        'All applications are tracked in a centralized hub with positioning notes for each submission, giving candidates a clear record and consistent narrative across their job search.',
      ],
      image: { src: '/images/apply-ai-1.png', alt: 'Apply AI Dashboard', caption: 'Application Dashboard' },
    },
    subsystems: [
      {
        icon: 'User',
        name: 'Profile Creation',
        description:
          'CV upload and guided questionnaire capturing experiences, career goals, and key skills — forming a structured base reused across all applications.',
      },
      {
        icon: 'Search',
        name: 'Job Parsing',
        description:
          'Automated job posting analysis identifying requirements and key focus areas to enable targeted application customization.',
      },
      {
        icon: 'FileText',
        name: 'Content Generation',
        description:
          'AI-powered tailored cover letter and CV edit generation that preserves narrative quality while adapting tone to different industries and cultures.',
      },
      {
        icon: 'BarChart2',
        name: 'Application Tracking',
        description:
          'Centralized hub storing entire application history with positioning details per submission, creating a coherent career narrative.',
      },
    ],
    process: [
      'Upload CV and complete onboarding questionnaire to establish professional profile.',
      'Paste job link to trigger automatic posting parsing and tailored material generation.',
      'Review generated materials and track submission in the application history dashboard.',
    ],
    keyVisual: { src: '/images/apply-ai-3.png', alt: 'Apply AI Features' },
    outcome: [
      'Currently in active development. Core profile and generation features are functional, with application tracking and multi-language support in progress.',
    ],
    nextProjectSlug: 'BCI',
  },

  {
    slug: 'BCI',
    year: '2023',
    category: 'Brain-Computer Interface & Robotics',
    categories: ['robotics', 'software'],
    title: 'Mind Controlled Robotic Prosthetics',
    status: 'complete',
    cardColor: '#69081A',
    coverImage: { src: '/images/BCI-cover.jpg', alt: 'BCI Project' },
    metrics: [
      { value: '95%', label: 'Accuracy in signal classification for basic motor commands' },
      { value: '5ms', label: 'Average response time from thought to movement' },
    ],
    description:
      'EEG-based brain-controlled prosthetics that bypass muscle tissue entirely — reading brainwaves to control a 3D-printed robotic hand in real time.',
    githubUrl: 'https://github.com/carlocolizzi/BCI',
    glance: {
      tagline:
        'An EEG-based prosthetic control system enabling amputees ineligible for myoelectric devices to control a 3D-printed robotic hand by thought alone.',
      outcome: { value: '95%', label: 'Motor command classification accuracy' },
      stack: ['Python', 'OpenBCI', 'TensorFlow/RNN', 'Arduino', '3D Printing'],
    },
    problem: [
      'Current myoelectric prosthetics require intact muscle tissue and nerve signals, excluding many amputees. High costs, complex fitting, and limited availability further restrict access to advanced prosthetic technology for those who need it most.',
    ],
    solution: {
      paragraphs: [
        'The system uses an 8-channel OpenBCI Cyton board with dry electrodes at key brain regions (FP1, FP2, C3, C4, P7, P8, O1, O2) to capture brainwave data wirelessly. A recurrent neural network classifies EEG signals into three motor states: Open, Closed, or None.',
        'A 3D-printed InMoov-based robotic hand uses wire actuation — six servos for all finger movements — keeping the system lightweight and accessible. Arduino translates neural states into precise servo commands in real time.',
      ],
      image: { src: '/images/BCI-hand.jpeg', alt: 'BCI Robotic Hand', caption: 'InMoov-based 3D-printed prosthetic hand' },
    },
    subsystems: [
      {
        icon: 'Brain',
        name: 'EEG Signal Acquisition',
        description:
          '8-channel OpenBCI Cyton board with dry electrodes at key brain regions for wireless brainwave capture and real-time streaming to the processing pipeline.',
      },
      {
        icon: 'Cpu',
        name: 'Neural Decoding',
        description:
          'RNN model classifies EEG data into Open, Closed, or None states, reducing noise through machine learning pattern recognition trained on user-specific data.',
      },
      {
        icon: 'Hand',
        name: '3D-Printed Prosthetic Hand',
        description:
          'InMoov-based design with wire-driven finger actuation — paired front/back wires per finger — requiring only six servos for complete hand control with minimal weight.',
      },
      {
        icon: 'Zap',
        name: 'Motor Control System',
        description:
          'Arduino-based servo command interface translating neural states into real-time prosthetic hand movements through precise servo positioning at 5ms latency.',
      },
    ],
    keyVisual: { src: '/images/BCI-board.webp', alt: 'OpenBCI Cyton Board Setup' },
    outcome: [
      'Successfully demonstrated mind-controlled prosthetic manipulation accessible to amputees ineligible for myoelectric systems. 95% motor command classification accuracy with 5ms average response time from thought to movement.',
    ],
    nextProjectSlug: 'chess',
  },

  {
    slug: 'chess',
    year: '2023',
    category: 'Chess Engine & Robotics',
    categories: ['robotics', 'software'],
    title: 'Automatic Chess Playing Robot',
    status: 'complete',
    cardColor: '#147536',
    coverImage: { src: '/images/chess-cover.png', alt: 'Automatic Chess Robot' },
    metrics: [
      { value: '1800+', label: 'ELO rating achieved by the AI system' },
      { value: '99%', label: 'Accuracy in piece movement and position detection' },
    ],
    description:
      'A robot that plays chess against you — AI pieces move themselves via electromagnet while sensors detect your moves through a hall-effect matrix.',
    githubUrl: 'https://github.com/carlocolizzi/chess-robot',
    glance: {
      tagline:
        'A fully autonomous chess-playing robot: the AI moves pieces using an electromagnet gantry while an 8×8 hall-effect sensor matrix detects every player move.',
      outcome: { value: '1800+ ELO', label: 'Stockfish AI rating' },
      stack: ['Python', 'Arduino', 'Stockfish 14.1', 'NEMA 17', '3D Printing', 'PCB Design'],
    },
    problem: [
      'Creating an autonomous chess system that moves real pieces required solving three independent engineering problems simultaneously: reliable piece detection across an 8×8 board, precise physical piece movement, and tight integration between a chess AI and hardware — all while preserving the tactile experience of real chess.',
    ],
    solution: {
      paragraphs: [
        'A two-axis gantry with NEMA 17 stepper motors drives an electromagnet beneath the board, moving the AI\'s pieces by magnetic attraction through custom 3D-printed mounts. An 8×8 hall-effect sensor matrix with CD4051 multiplexers detects player moves by sensing the magnets embedded in each piece.',
        'Python coordinates game logic using the Chess Library and Stockfish 14.1 via UCI. The Chess Drive Class translates moves into motor commands while the MoveSensor class interprets sensor data into legal chess moves.',
      ],
      image: { src: '/images/chess-gantry-assembly.png', alt: 'Gantry System Assembly', caption: 'Two-axis gantry system assembly' },
    },
    subsystems: [
      {
        icon: 'Move',
        name: 'Mechanical Gantry',
        description:
          'Two NEMA 17 stepper motors drive M8 threaded rods through a two-axis gantry. Custom 3D-printed mounts hold the electromagnet, with unthreaded stabilizer rods and linear bearings for smooth, precise movement.',
      },
      {
        icon: 'Grid',
        name: 'Hall-Effect Sensor Matrix',
        description:
          'A3144 Hall-effect sensors at every square detect player piece moves. CD4051BE multiplexers reduce the 64 sensors to manageable serial output, read by the MoveSensor class for pickup/placement detection.',
      },
      {
        icon: 'Cpu',
        name: 'Chess AI Integration',
        description:
          'Stockfish 14.1 via UCI interface provides 1800+ ELO gameplay. Python Chess Library handles game state, move validation, and coordinates serial communication between the AI and Arduino motor controller.',
      },
      {
        icon: 'Zap',
        name: 'Motor Control',
        description:
          'CNC shield with A4988 stepper drivers manages precise motor control. Transistor-controlled electromagnet activation enables piece movement without physical grippers.',
      },
    ],
    process: [
      'Sprint 1: Proof of concept with DC motor and temporary electromagnet, LED matrix exploration.',
      'Sprint 2: First box design, 3D-printed mounts iteration, transition from 2×2 test matrix to full PCB design.',
      'Sprint 3: Final assembly, sensor matrix completion, integration of all subsystems, motor control optimization.',
    ],
    keyVisual: { src: '/images/chess-logic.png', alt: 'Chess System Logic Diagram' },
    outcome: [
      'The robot plays at 1800+ ELO, capable of defeating most club-level players. Piece movement and position detection accuracy reached 99%, with the system reliably completing full games from opening to endgame.',
    ],
    nextProjectSlug: 'rover',
  },

  {
    slug: 'rover',
    year: '2023',
    category: 'Autonomous Vehicles & Navigation',
    categories: ['robotics', 'autonomous-vehicles', 'computer-vision'],
    title: 'Self-Driving RC Car Platform',
    status: 'complete',
    cardColor: '#B85D12',
    coverImage: { src: '/images/rover-cover.jpg', alt: 'Autonomous RC Car' },
    metrics: [
      { value: '30km/h', label: 'Maximum autonomous navigation speed' },
      { value: '98%', label: 'Obstacle avoidance success rate' },
    ],
    description:
      'A fully autonomous RC car completing three missions — obstacle navigation, precision docking, and payload delivery — using sensor fusion, computer vision, and April Tag detection.',
    glance: {
      tagline:
        'Autonomous rover completing three sequential missions using IR sensor arrays, pan/tilt camera with sonar, April Tag navigation, and a custom payload delivery claw.',
      outcome: { value: '3/3 Missions', label: 'Completed autonomously' },
      stack: ['Python', 'OpenCV', 'April Tags', 'Raspberry Pi', 'IR Sensors', 'Sonar'],
    },
    problem: [
      'Building a competition-ready autonomous rover required integrating five distinct engineering challenges at once: reliable sensor fusion across IR, sonar, and vision modalities; precise indoor navigation; a mechanical payload delivery mechanism; April Tag recognition for intersection routing; and three mission-specific behavior algorithms — all without GPS or external localization.',
    ],
    solution: {
      paragraphs: [
        'Five IR sensors at 30° intervals detect walls and obstacles while a pan/tilt turret mounts a PiCam and dual sonar for environment awareness. April Tags at intersections enable path-following decisions without manual mapping.',
        'A custom interlocking-gear payload claw handles object manipulation for the delivery mission. Dual power circuits (7.2V logic and motor) with an E-Stop button ensure safe operation during testing.',
      ],
      image: { src: '/images/rover-mission.jpg', alt: 'Rover Mission Execution' },
    },
    subsystems: [
      {
        icon: 'Radio',
        name: 'Sensor Suite',
        description:
          'Five IR sensors at 30° intervals detect walls and obstacles. Pan/tilt turret mounts PiCam and sonar for April Tag detection, color masking, and distance measurement.',
      },
      {
        icon: 'Zap',
        name: 'Power Distribution',
        description:
          'Separated 7.2V logic and motor circuits with E-Stop safety, PDB, and PiHAT interface managing all drive and servo systems reliably under competition conditions.',
      },
      {
        icon: 'Package',
        name: 'Payload Mechanism',
        description:
          'Custom interlocking-gear claw for object pick-and-place, triggered by April Tag detection for autonomous payload release at target location.',
      },
      {
        icon: 'Navigation',
        name: 'Vision & Navigation',
        description:
          'Python stack using IR wall-following, April Tag intersection routing, color masking for path detection, and three mission-specific behavior algorithms.',
      },
    ],
    process: [
      'Mission 1 (Wasteland): hardcoded turns + IR/sonar wall-following for obstacle course navigation.',
      'Mission 2 (Docking): April Tag intersection routing + color masking for autonomous precision docking within 2 inches.',
      'Mission 3 (Payload Drop): combined previous algorithms + April Tag-triggered claw release for delivery.',
    ],
    keyVisual: { src: '/images/rover-diagram.jpg', alt: 'Rover System Diagram' },
    outcome: [
      'Successfully completed all three autonomous missions under competition conditions, including adapting to a steering servo failure mid-event. 98% obstacle avoidance success rate at up to 30km/h autonomous speed.',
    ],
    nextProjectSlug: 'nerf',
  },

  {
    slug: 'nerf',
    year: '2023',
    category: 'Robotics & Computer Vision',
    categories: ['robotics', 'computer-vision'],
    title: 'Sentry Nerf Gun',
    status: 'complete',
    cardColor: '#9C6737',
    coverImage: { src: '/images/nerf-cover.avif', alt: 'Sentry Nerf Gun' },
    metrics: [
      { value: '360°', label: 'Full rotation tracking capability' },
      { value: '95%', label: 'Target acquisition accuracy' },
    ],
    description:
      'An autonomous nerf turret that detects, tracks, and fires at targets using OpenCV color/face detection, PD-controlled NEMA 17 steppers, and real-time serial communication.',
    glance: {
      tagline:
        'Autonomous color and face-tracking nerf turret using OpenCV for real-time target detection and PD-controlled stepper motors for smooth pan/tilt aiming.',
      outcome: { value: '95%', label: 'Target acquisition accuracy' },
      stack: ['Python', 'OpenCV', 'Raspberry Pi', 'NEMA 17', 'Raspberry Pi Pico', 'Serial'],
    },
    problem: [
      'An autonomous targeting turret requires seamless integration of real-time computer vision, precise motor control, and mechanical aiming — all while avoiding the common failures of jitter, false positives, and tracking lag that make such systems unusable in practice.',
    ],
    solution: {
      paragraphs: [
        'OpenCV on a Raspberry Pi handles real-time color masking and face detection with size thresholding to eliminate spurious detections. PD controllers translate target position errors into smooth NEMA 17 stepper motor commands for pan/tilt control.',
        'A Raspberry Pi Pico microcontroller unifies all actuator control via USB serial communication from the Pi, keeping architecture simple while maintaining low-latency motor coordination.',
      ],
      image: { src: '/images/Nerf-cam.jpg', alt: 'Nerf Turret Camera Mount' },
    },
    subsystems: [
      {
        icon: 'Eye',
        name: 'Computer Vision',
        description:
          'OpenCV color masking and face detection in real-time video, with size thresholding to eliminate false positives and improve tracking reliability across varying conditions.',
      },
      {
        icon: 'Move',
        name: 'Pan/Tilt Mechanism',
        description:
          'Two NEMA-17 steppers with crossed-roller bearing for smooth rotation. Async I/O-based PWM coordination enables diagonal tracking without jitter.',
      },
      {
        icon: 'Target',
        name: 'Firing Control',
        description:
          'Relay-controlled flywheel motors and servo trigger mechanism, coordinated with the aiming system for accurate target engagement.',
      },
      {
        icon: 'Cpu',
        name: 'Control Architecture',
        description:
          'PD controllers for aiming precision, with serial communication between Raspberry Pi vision processing and Pico microcontroller for low-latency command execution.',
      },
    ],
    process: [
      'Evaluated OpenCV for robust detection; implemented PD controllers for smooth aiming.',
      'Consolidated ROS integration into unified direct-control codebase for simplicity.',
      'Tuned PD gains to achieve jitter-free diagonal tracking across both axes.',
    ],
    keyVisual: { src: '/images/nerf-assembly-1.jpg', alt: 'Nerf Turret Assembly' },
    outcome: [
      'Successfully tracked color and face targets at 95% acquisition accuracy with real-time aiming and firing. Full 360° pan coverage enables target engagement across the room.',
    ],
    nextProjectSlug: 'rocketry',
  },

  {
    slug: 'rocketry',
    year: '2023',
    category: 'Aerospace Engineering',
    categories: ['aerospace'],
    title: 'Olin Rocketry',
    status: 'complete',
    cardColor: '#4A3B78',
    coverImage: { src: '/images/rocketry-cover.jpg', alt: 'Olin Rocketry' },
    metrics: [
      { value: '10k+', label: 'Feet maximum altitude achieved' },
      { value: '100%', label: 'Recovery system success rate' },
    ],
    description:
      'Led the Olin Rocketry team through pandemic-era remote collaboration to launch a 7-foot rocket to 10,000ft with a 4kg payload and 100% recovery system success.',
    glance: {
      tagline:
        'Led a cross-campus team building and launching a 7-foot, 10,000ft-class rocket during the pandemic using hybrid remote collaboration and overnight design adaptation.',
      outcome: { value: '10,000 ft', label: 'Altitude achieved on May 15, 2021' },
      stack: ['Rocket Design', 'Aerotech Engines', 'Dual Parachute Recovery', 'Onboard Electronics'],
    },
    problem: [
      'Building a 10,000ft-class rocket with a 4kg payload during the pandemic required overcoming remote collaboration for a team mostly in first-year rocketry, coordinating complex manufacturing with 24-hour glue curing times, and adapting overnight when critical components failed before launch.',
    ],
    solution: {
      paragraphs: [
        'Established a hybrid collaboration model combining Zoom sessions with L3-certified mentor guidance, enabling knowledge transfer between remote and on-campus team members. Modular assembly approach accommodated 24-hour curing cycles.',
        'When the primary engine mounting failed hours before launch, the team redesigned overnight and successfully executed a double-launch day using both L875 (5,700ft) and M1350 (10,000ft) engines.',
      ],
      image: { src: '/images/rocket-launch.jpg', alt: 'Rocket Launch', caption: 'Launch day, May 15, 2021' },
    },
    subsystems: [
      {
        icon: 'ArrowUp',
        name: 'Rocket Airframe',
        description:
          '7-foot tall, 6-inch diameter structure carrying a 4kg payload. Dual Aerotech engine configuration (L875 and M1350) for staged altitude capability.',
      },
      {
        icon: 'Wind',
        name: 'Recovery System',
        description:
          'Dual-event parachute recovery ensuring 100% payload return from 10,000ft altitude with appropriate deceleration and landing dynamics.',
      },
      {
        icon: 'Radio',
        name: 'Onboard Electronics',
        description:
          'Telemetry and payload systems enabling flight data collection and remote family livestream coordination during the pandemic launch event.',
      },
      {
        icon: 'Users',
        name: 'Remote Collaboration',
        description:
          'Hybrid Zoom + in-person coordination with L3-certified mentors for inexperienced team onboarding, safety protocol adherence, and real-time problem solving.',
      },
    ],
    process: [
      'Complete guided onboarding for new team members through knowledge transfer sessions with certified mentors.',
      'Coordinate overnight design modifications after engine mount failure discovered hours before launch.',
      'Execute double-launch day: L875 to 5,700ft first, then M1350 achieving 10,000ft target altitude.',
    ],
    keyVisual: { src: '/images/rocket-launch.jpg', alt: 'Rocket Launch' },
    outcome: [
      'Successfully achieved 10,000ft altitude on May 15, 2021 with 100% recovery system success. Proved remote collaboration effectiveness for complex hardware projects under pandemic constraints.',
    ],
    nextProjectSlug: 'hacking-neato',
  },

  {
    slug: 'hacking-neato',
    year: '2023',
    category: 'Robotics & Software Engineering',
    categories: ['robotics', 'software'],
    title: 'Hacking a Neato Robot',
    status: 'complete',
    cardColor: '#0F3A62',
    coverImage: { src: '/images/neato-hack-cover.jpg', alt: 'Neato Robot' },
    metrics: [
      { value: 'ROS', label: 'Full Robot Operating System integration' },
      { value: '3D', label: 'Real-time mapping and navigation' },
    ],
    description:
      'Repurposed a Neato vacuum for autonomous behaviors: WASD teleoperation, PID wall-following, person-following, obstacle avoidance, and a coordinated finite state machine.',
    glance: {
      tagline:
        'Five autonomous behavior modes implemented on a repurposed Neato vacuum using ROS, PID control, LIDAR data, and a coordinated finite state machine.',
      outcome: { value: '5 Modes', label: 'Distinct autonomous behaviors implemented' },
      stack: ['Python', 'ROS', 'LIDAR', 'PID Control', 'FSM'],
    },
    problem: [
      'Repurposing a Neato vacuum for multi-mode autonomous operation required implementing reliable teleoperation, precise wall-following with PID tuning on noisy LIDAR data, person-following with object detection, obstacle avoidance, and a finite state machine to coordinate seamless switching between all behaviors.',
    ],
    solution: {
      paragraphs: [
        'A comprehensive controller suite: WASD keyboard teleoperation with explicit stop commands, square-driving with timed movements, and PID wall-following maintaining 1.0m distance using minimum LIDAR values from the right-side scan (elements 180–359).',
        'Person-following via object detection tracks targets in global coordinates. Obstacle avoidance combines target vectors with proximity-weighted obstacle vectors for intelligent navigation around detected barriers.',
      ],
      image: { src: '/images/neato-state-transition.png', alt: 'Finite State Machine Diagram', caption: 'FSM state transition diagram' },
    },
    subsystems: [
      {
        icon: 'Keyboard',
        name: 'Teleoperation System',
        description:
          'WASD keyboard interface with explicit stop commands. Solved the initial issue where the robot continued moving after key release by requiring explicit stop key handling.',
      },
      {
        icon: 'Crosshair',
        name: 'PID Wall-Following',
        description:
          'Proportional-derivative controller maintaining 1.0m distance from walls using minimum LIDAR values from the right-side scan, preventing oscillations around corners and protrusions.',
      },
      {
        icon: 'Users',
        name: 'Person Following',
        description:
          'Object detection and position tracking in global coordinates, maintaining follow distance below 1.1m with safety stops when the target disappears from sensor range.',
      },
      {
        icon: 'GitBranch',
        name: 'Finite State Machine',
        description:
          'Coordinated behavior switching between object-following, wall-following, and safety-stop states based on real-time sensor feedback and proximity thresholds.',
      },
    ],
    process: [
      'Implement basic teleoperation and discover/fix stop command issue requiring explicit key handling.',
      'Develop and tune PID wall-following to maintain consistent distance around corners.',
      'Implement multi-mode FSM coordinating all behaviors based on live sensor state.',
    ],
    keyVisual: { src: '/images/neato-1.jpg', alt: 'Neato Robot in Action' },
    outcome: [
      'Successfully demonstrated five distinct autonomous control modes with reliable PID tuning and sophisticated state coordination, proving core ROS robotics principles in a practical repurposed hardware context.',
    ],
    nextProjectSlug: 'neato-gestures',
  },

  {
    slug: 'neato-gestures',
    year: '2023',
    category: 'Robotics & Computer Vision',
    categories: ['robotics', 'computer-vision'],
    title: 'Neato Gesture Commands',
    status: 'complete',
    cardColor: '#2D5016',
    coverImage: { src: '/images/gestures-cover.jpg', alt: 'Neato Gestures' },
    metrics: [
      { value: '90%', label: 'Gesture recognition accuracy' },
      { value: '5+', label: 'Different gesture commands implemented' },
    ],
    description:
      'Real-time gesture recognition system enabling hand-gesture control of a Neato robot via MediaPipe landmark tracking, custom model training, and ROS2 integration.',
    glance: {
      tagline:
        'Intuitive hand-gesture robot control using MediaPipe 21-point landmark tracking, user-trained custom gesture models, and ROS2 integration for real-time command dispatch.',
      outcome: { value: '90%', label: 'Gesture recognition accuracy' },
      stack: ['Python', 'MediaPipe', 'ROS2', 'OpenCV', 'Custom ML Training'],
    },
    problem: [
      'Creating reliable real-time gesture control required building robust hand detection in varying lighting, training custom gesture recognition (not pre-trained models) to support user-defined commands, and maintaining responsive processing for seamless human-robot interaction without perceptible lag.',
    ],
    solution: {
      paragraphs: [
        'MediaPipe tracks 21 hand landmark points per frame. A custom training system lets users record their own gesture dataset, enabling personalized command vocabularies beyond the built-in set.',
        'Number-based gesture mappings provide intuitive control: 1=forward, 2=right, 3=left, 4=stop, 0=spin, open hand=square pattern, triangle gesture=triangle path, pinch=speed control. ROS2 integration dispatches commands to the Neato in real time.',
      ],
      image: { src: '/images/gestures-3.gif', alt: 'Gesture Demo', caption: 'Real-time gesture detection' },
    },
    subsystems: [
      {
        icon: 'Hand',
        name: 'Hand Detection',
        description:
          'MediaPipe real-time tracking of 21 landmark points including fingertips and knuckles, providing robust detection across varying lighting and hand orientations.',
      },
      {
        icon: 'Database',
        name: 'Custom Gesture Training',
        description:
          'User-created dataset capture system allowing individuals to define their own gesture vocabulary and train custom recognition models on personal data.',
      },
      {
        icon: 'Command',
        name: 'Number Gesture System',
        description:
          'Intuitive number-finger mapping for accessible control, plus pinch-based speed scaling that adjusts movement velocity based on thumb-index finger distance.',
      },
      {
        icon: 'Wifi',
        name: 'ROS2 Integration',
        description:
          'Real-time gesture recognition with low-latency command dispatch to robot behaviors, plus odometry-based movement for consistent patterns and precise shapes.',
      },
    ],
    process: [
      'Evaluated MediaPipe as the most robust hand detection library for varying conditions.',
      'Transitioned from arbitrary gesture assignments to intuitive number-based system for improved usability.',
      'Implemented odometry-based movement control for consistent patterns over time-based commands.',
    ],
    keyVisual: { src: '/images/gestures-2.gif', alt: 'Gesture Commands Demo' },
    outcome: [
      '90% gesture recognition accuracy across 5+ distinct command types. Custom training system enables personalized gesture vocabularies, establishing gesture control as a viable alternative to traditional robot interfaces.',
    ],
    nextProjectSlug: 'neato-particle-filter',
  },

  {
    slug: 'neato-particle-filter',
    year: '2023',
    category: 'Robotics & Localization',
    categories: ['robotics', 'software'],
    title: 'Neato Particle Filter',
    status: 'complete',
    cardColor: '#5A1A5A',
    coverImage: { src: '/images/particle-filter-cover.png', alt: 'Particle Filter' },
    metrics: [
      { value: '1000+', label: 'Particles for robust localization' },
      { value: '2cm', label: 'Average localization accuracy' },
    ],
    description:
      'A particle filter implementing probabilistic robot localization on a Neato vacuum: distributing 1000+ particles, updating via odometry, weighting by LIDAR scan alignment, and resampling for 2cm accuracy.',
    glance: {
      tagline:
        'Probabilistic robot localization using a 1000-particle filter — updating via odometry, weighting by LIDAR-map alignment, and resampling to converge on the true robot position.',
      outcome: { value: '2cm', label: 'Average localization accuracy' },
      stack: ['Python', 'ROS2', 'LIDAR', 'Particle Filter', 'RViz'],
    },
    problem: [
      'Accurate autonomous robot localization requires handling noisy LIDAR data, compensating for odometry drift over time, managing multiple coordinate frames (map/odom/baselink), and developing real-time algorithms that reliably converge a particle cloud to the true robot position without GPS or external infrastructure.',
    ],
    solution: {
      paragraphs: [
        'Particles are initialized randomly across the map (with higher density near the initial estimate). Each iteration: odometry updates move all particles according to robot motion with realistic noise; LIDAR scan simulation at each particle position assigns weights based on alignment with the actual map.',
        'Probability-weighted resampling concentrates particles in high-likelihood regions, and a weighted average of all particles yields the final pose estimate. RViz provides real-time particle cloud visualization and manual pose reset capability.',
      ],
      image: { src: '/images/particle-filter-4.png', alt: 'Particle Filter Convergence', caption: 'Particle cloud converging to true position' },
    },
    subsystems: [
      {
        icon: 'Scatter',
        name: 'Particle Initialization',
        description:
          'Random particle distribution across the map with higher concentration near the initial pose estimate, representing the full distribution of possible robot positions.',
      },
      {
        icon: 'Activity',
        name: 'Motion Update',
        description:
          'Odometry-based position updates for all particles with realistic motion noise incorporation, simulating how each hypothesis moves as the robot navigates.',
      },
      {
        icon: 'BarChart',
        name: 'Weight Assignment',
        description:
          'Simulated LIDAR scan at each particle position compared against actual sensor readings; weights reflect the likelihood that each particle matches the true robot location.',
      },
      {
        icon: 'Target',
        name: 'Resampling & Pose Estimation',
        description:
          'Probability-weighted particle selection concentrates the cloud in high-likelihood regions. Final pose computed via weighted average of all particle positions.',
      },
    ],
    keyVisual: { src: '/images/particle-filter-2.png', alt: 'Particle Filter Visualization' },
    outcome: [
      'Successfully demonstrated particle convergence to true robot position with 2cm average accuracy using 1000+ particles. Effective sensor noise handling and robust multi-frame coordinate management provide a foundation for full autonomous navigation.',
    ],
    nextProjectSlug: 'tricycle',
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getNextProject(slug: string): Project | undefined {
  const current = getProjectBySlug(slug)
  if (!current) return undefined
  return getProjectBySlug(current.nextProjectSlug)
}
