export const siteData = {
  // kicker: "Personal profile",
  name: "Steven Silva",
  role: "Robotics teacher and PhD student at Cardiff University",
  intro:
    "On the path to become an expert on robot navigation and leaving a footprint in the world.",
  photoCaption:
    "Bonding with Reachy robot 🤖",
  quickFacts: [
    "from Ecuador 🇪🇨",
    "at Cardiff University",
    "Becoming robot navigation expert",
    "Collaborating with ESPOL and Rice University",
  ],
  skillSummary:
    "Mechatronics engineer with a broad robotics profile: research, robot software, embedded systems, hardware integration, and design for real-world systems.",
  skillHighlights: [
    "Computational robotics",
    "Social robot navigation",
    "ROS1/ROS2 systems",
    "Embedded and IoT robotics",
  ],
  skillGroups: [
    {
      title: "Robotics and Autonomy",
      skills: [
        "Social robot navigation",
        "Path and motion planning",
        "Sampling-based planning",
        "Grid-based planning",
        "Kinodynamic constraints",
        "SLAM, mapping, and localization",
        "ROS1/ROS2 navigation",
        "Robot manipulation",
        "Social agents simulation",
        "Human trajectory prediction",
        "Gazebo/Isaac Sim"
      ],
    },
    {
      title: "Software and Machine Learning",
      skills: [
        "Python",
        "C++",
        "C",
        "Java",
        "MATLAB",
        "LabVIEW",
        "MicroPython",
        "VHDL",
        "PyTorch pipelines",
        "Linux",
        "Git",
      ],
    },
    {
      title: "Embedded Systems and IoT",
      skills: [
        "Microcontrollers",
        "ESP32",
        "Raspberry Pi",
        "ROS-embedded bridges",
        "Smart servo control",
        "MQTT networks",
        "AWS IoT Core",
        "Ubidots",
        "Pozyx/UWB positioning",
        "Cloud-connected sensors",
      ],
    },
    {
      title: "Mechatronics and Design",
      skills: [
        "Mechanical design",
        "3D design",
        "Autodesk Inventor",
        "Fusion 360",
        "Onshape",
        "EasyEDA",
        "CAD/CAM workflows",
        "CNC",
        "3D printing",
        "Additive manufacturing",
        "HMI systems",
        "Articulated industrial robots",
      ],
    },
  ],
  researchStrengths: [
    "Human-robot interaction studies",
    "Qualitative research and case studies",
    "Social acceptability of robots",
    "Crowded indoor navigation",
    "Learning-informed motion planning",
    "Technical writing and peer-reviewed publication",
  ],
  affiliations: [
    {
      title: "Cardiff University Computational Robotics",
      role: "Research team",
      description:
        "Part of Cardiff University's Computational Robotics team, working around robot navigation, planning, and social robotics research.",
      links: [
        {
          label: "Team page",
          href: "https://cardiffuniversitycomputationalrobotics.github.io/#/",
        },
        {
          label: "GitHub",
          href: "https://github.com/CardiffUniversityComputationalRobotics",
        },
      ],
    },
    {
      title: "FunPythonEC",
      role: "Community",
      description:
        "Member of FunPython, an Ecuadorian community for sharing robotics, programming, and embedded systems knowledge.",
      links: [
        {
          label: "GitHub",
          href: "https://github.com/FunPythonEC",
        },
      ],
    },
    {
      title: "sasilva1998",
      role: "Project portfolio",
      description:
        "Personal GitHub profile where I publish robotics, MicroPython, ROS, and teaching projects.",
      links: [
        {
          label: "GitHub",
          href: "https://github.com/sasilva1998",
        },
      ],
    },
  ],
  primaryLink: {
    label: "See latest project",
    href: "#project",
  },
  secondaryLink: {
    label: "Browse papers",
    href: "#papers",
  },
  featuredProject: {
    title: "PhD Project: Social Robot Navigation in Real-World Indoor Environments",
    status: "PhD project",
    year: "2023–2026",
    summary:
      "My PhD project studies how mobile service robots can navigate indoor public spaces while remaining socially acceptable around people, combining real-world user studies with online navigation in large crowds.",
    impact:
      "Below you will find a video of my most recent accepted paper which combines machine learning for kinodynamic planning in indoor social environments.",
    tags: [
      "Social Robot Navigation",
      "HRI",
      "Crowded Environments",
      "RA-L 2026",
      "OzCHI 2024",
      "ICRA 2023",
    ],
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/nIs93xLLCWc",
    videoTitle: "Video demonstration of the social robot navigation project",
    lastCommit: "Last commit: Nov 19, 2026",
    lastCommitDate: "2026-11-19",
    links: [
      {
        label: "Read RA-L paper",
        href: "https://ieeexplore.ieee.org/document/11543254",
      },
      {
        label: "Read OzCHI paper",
        href: "https://dl.acm.org/doi/10.1145/3726986.3727028",
      },
      {
        label: "Read ICRA paper",
        href: "https://ieeexplore.ieee.org/document/10160603",
      },
      {
        label: "Watch ICRA video",
        href: "https://www.youtube.com/watch?v=Gq149wFVj7A",
      },
      {
        label: "Kino-SMF repository",
        href: "https://github.com/CardiffUniversityComputationalRobotics/kino-smf-nav-stack",
      },
    ],
  },
  projectsIntro:
    "Selected work across autonomy and navigation software, robot integration, embedded systems and mechanical design. Closely related repositories are grouped into a single project.",
  // Projects are listed by lastCommitDate (newest first); ties keep this order.
  projects: [
    {
      title: "Real-time social navigation stacks: ESC, SMF and Kino-SMF",
      status: "Open source",
      year: "2022–2026",
      lastCommit: "Latest commit: Nov 21, 2026",
      lastCommitDate: "2026-11-21",
      summary:
        "Three generations of open-source C++ navigation stacks that let mobile robots plan in real time around moving people in indoor public spaces. I designed and built them during my PhD and took each one from simulation to a real robot.",
      highlights: [
        "Kino-SMF (IEEE RA-L 2026): an OMPL RRT* global planner avoids crowded areas using a social heatmap, while a kinodynamic SST local planner keeps the motion feasible and comfortable for people nearby. A CNN guides the local planner's sampling and runs through LibTorch/TensorRT on a desktop GPU or a Jetson.",
        "World model that fuses LiDAR and depth data into an OctoMap and a multilayer grid map of obstacles, people's comfort zones and crowd density, with a differential-drive path follower closing the loop.",
        "SMF (IEEE ICRA 2023) and ESC (IEEE CASE 2022) introduced the social heatmap, multilayer planning with feedback, social-relevance validity checking and an extended social-comfort cost, and were validated on a physical Pepper robot in large, crowded indoor spaces.",
        "Kino-SMF was tested in the real world on the Reachy robot and targets ROS 2 Jazzy; ESC and SMF were ported from ROS 1 to ROS 2.",
      ],
      impact:
        "Outperformed state-of-the-art baselines on quantitative metrics and in human-centred evaluations, leading to first-author papers at IEEE CASE 2022, ICRA 2023 and RA-L 2026.",
      videoEmbedUrl: "https://www.youtube-nocookie.com/embed/Gq149wFVj7A",
      videoTitle: "Online Social Robot Navigation in Indoor, Large and Crowded Environments (ICRA 2023)",
      tags: [
        "C++",
        "ROS 2",
        "OMPL",
        "Kinodynamic Planning",
        "OctoMap",
        "grid_map",
        "LibTorch / TensorRT",
        "Pepper",
        "Reachy",
      ],
      links: [
        {
          label: "Kino-SMF repository",
          href: "https://github.com/CardiffUniversityComputationalRobotics/kino-smf-nav-stack",
        },
        {
          label: "SMF repository",
          href: "https://github.com/CardiffUniversityComputationalRobotics/social-multi-fed-nav-stack",
        },
        {
          label: "ESC repository",
          href: "https://github.com/CardiffUniversityComputationalRobotics/esc-nav-stack",
        },
        {
          label: "RA-L 2026 paper",
          href: "https://ieeexplore.ieee.org/document/11543254",
        },
        {
          label: "ICRA 2023 paper",
          href: "https://ieeexplore.ieee.org/document/10160603",
        },
        {
          label: "CASE 2022 paper",
          href: "https://ieeexplore.ieee.org/document/9926686",
        },
      ],
    },
    {
      title: "Uncertainty-aware social navigation on a Hello Robot Stretch",
      status: "Under review",
      year: "2025–2026",
      lastCommit: "Latest commit: Nov 21, 2026",
      lastCommitDate: "2026-11-21",
      summary:
        "As a visiting researcher at Rice University's Kavraki Lab, I built a navigation system that plans around people while accounting for how uncertain their detected positions are and where they are likely to go next.",
      highlights: [
        "Planner with learned control sampling that takes people's pose uncertainty and predicted trajectories into account, using batched sampling and parallel collision checking to plan faster. Its code stays private until the paper is published.",
        "ROS 2 perception pipeline: ported a 2D-LiDAR person detector (DR-SPAAM) and a leg detector to ROS 2 and added multi-person tracking.",
        "Human motion prediction: a PyTorch LSTM node with an interaction grid that publishes future poses with 2D covariance, alongside a C++ constant-velocity baseline.",
        "Gazebo Harmonic model of the Stretch (URDF, differential-drive control, simulated RPLiDAR and a custom link-velocity plugin) to develop in simulation before running on the real robot.",
      ],
      impact:
        "Validated in real-robot experiments on a Hello Robot Stretch; results are under review at the International Journal of Robotics Research, with Prof. Lydia Kavraki.",
      tags: [
        "ROS 2",
        "Planning Under Uncertainty",
        "Human Motion Prediction",
        "PyTorch",
        "LiDAR Perception",
        "Hello Robot Stretch",
        "Gazebo",
      ],
      links: [
        {
          label: "Trajectory predictor",
          href: "https://github.com/CardiffUniversityComputationalRobotics/human_traj_predictor",
        },
        {
          label: "LiDAR person detector (ROS 2)",
          href: "https://github.com/CardiffUniversityComputationalRobotics/2D_lidar_person_detection",
        },
        {
          label: "Leg detector and tracker (ROS 2)",
          href: "https://github.com/CardiffUniversityComputationalRobotics/ros2_leg_detector",
        },
        {
          label: "Stretch simulation",
          href: "https://github.com/CardiffUniversityComputationalRobotics/stretch_ros2",
        },
        {
          label: "Kavraki Lab",
          href: "https://www.kavrakilab.org/",
        },
      ],
    },
    {
      title: "Modular ROS 2 benchmark for social robot navigation",
      status: "Under review",
      year: "2023–2026",
      lastCommit: "Latest commit: Nov 21, 2026",
      lastCommitDate: "2026-11-21",
      summary:
        "An automated, robot-agnostic test pipeline that runs repeatable navigation experiments against reactive simulated crowds and scores every run, so navigation stacks can be compared fairly before they reach a real robot.",
      highlights: [
        "One parameterised launch file brings up a Gazebo Harmonic world, PedSim pedestrians spawned as actors, the navigation stack under test and a benchmark manager that respawns the robot, sends goals, handles timeouts and logs one CSV row per run.",
        "Metrics recorder scoring social comfort (Social Individual Index, Relative Motion Index), people and object collisions counted separately, time, path length, path irregularity and smoothness.",
        "Seven scenarios (hospital, office, warehouse, bookstore, house, hallway and a prediction case) with TurtleBot3 and Stretch RE1 models, built on the lab's worlds, which I migrated to Gazebo Harmonic.",
        "Eleven navigation stacks plug in through one topic and service contract: my own stacks, Nav2 DWB, Social Force Model and Proactive Social Motion Model controllers I wrote for differential-drive robots, and my ROS 2 ports of CADRL, DRL-VO, CoHAN (HATEB) and NaviSTAR.",
      ],
      impact:
        "First-author paper under review at ACM/IEEE HRI 2027. The benchmark repository is private for now; the worlds, controllers and baseline ports linked below are public.",
      tags: [
        "ROS 2 Jazzy",
        "Gazebo Harmonic",
        "PedSim",
        "Benchmarking",
        "Test Automation",
        "Python",
        "C++",
      ],
      links: [
        {
          label: "Gazebo worlds",
          href: "https://github.com/CardiffUniversityComputationalRobotics/cucr_worlds",
        },
        {
          label: "Social Force Model controller",
          href: "https://github.com/CardiffUniversityComputationalRobotics/sfm_diff_drive",
        },
        {
          label: "Proactive Social Motion Model controller",
          href: "https://github.com/CardiffUniversityComputationalRobotics/psmm_drive",
        },
        {
          label: "CoHAN ROS 2 port",
          href: "https://github.com/CardiffUniversityComputationalRobotics/cohan_planner_multi",
        },
        {
          label: "DRL-VO ROS 2 port",
          href: "https://github.com/CardiffUniversityComputationalRobotics/drl_vo_nav",
        },
        {
          label: "NaviSTAR ROS 2 port",
          href: "https://github.com/CardiffUniversityComputationalRobotics/san_navistar_ros2",
        },
      ],
    },
    {
      title: "Robot bring-up and real-world demos: Pepper, Unitree A1, Care-O-Bot 4 and more",
      status: "Hardware integration",
      year: "2021–2026",
      lastCommit: "Latest commit: Nov 21, 2026",
      lastCommitDate: "2026-11-21",
      summary:
        "Integration work that got the lab's software running on real robots: drivers, configuration, test set-ups and live demos across humanoid, legged, mobile-manipulator and wheeled platforms.",
      highlights: [
        "Unitree A1 quadruped: a ROS driver on the Unitree legged SDK that takes velocity commands and publishes IMU, foot forces, foot velocities, pose and velocity, plus joint-state and foot-contact publishers for the CHAMP controller and walking and SLAM demo configurations.",
        "Pepper: a real-world testing framework for social navigation experiments, and live demos on the physical robot.",
        "Care-O-Bot 4, KUKA iiwa and Robotnik RB-Vogui simulation demos for mapping, localisation, navigation and MoveIt manipulation. I also built a Care-O-Bot indoor pedestrian simulation and diagnosed and solved the frozen-agent problem (navigation deadlock and recovery) in social-agent simulations.",
        "Pozyx UWB indoor positioning bridged into ROS over MQTT, and the Reachy simulation set-up.",
        "Maintained the lab's reproducible install targets (tue-env) for robots and navigation packages, with 170+ commits from 2021 to 2026.",
      ],
      impact:
        "My software has been deployed and tested on physical Pepper, Unitree A1, Care-O-Bot 4, Reachy and Stretch robots.",
      tags: [
        "Hardware Integration",
        "ROS",
        "Unitree A1",
        "Pepper",
        "Care-O-Bot 4",
        "UWB / MQTT",
        "Dev Tooling",
      ],
      links: [
        {
          label: "A1 driver",
          href: "https://github.com/CardiffUniversityComputationalRobotics/a1_driver",
        },
        {
          label: "A1 joint states and odometry",
          href: "https://github.com/CardiffUniversityComputationalRobotics/a1_pose",
        },
        {
          label: "Care-O-Bot, iiwa and Pepper demos",
          href: "https://github.com/sasilva1998/irohms_robots_tests",
        },
        {
          label: "Pozyx bridge",
          href: "https://github.com/CardiffUniversityComputationalRobotics/pozyx_bridge",
        },
        {
          label: "Lab install targets (my commits)",
          href: "https://github.com/CardiffUniversityComputationalRobotics/tue-env-targets/commits/cucr?author=sasilva1998",
        },
      ],
    },
    {
      title: "CoviBot: autonomous UV-C disinfection robot (BSc thesis)",
      status: "BSc thesis",
      year: "2019–2021",
      lastCommit: "Last commit: Sep 26, 2022",
      lastCommitDate: "2022-09-26",
      summary:
        "For my mechatronics thesis at ESPOL's CIDIS lab, I designed, built and tested a robot that disinfects indoor spaces with UV-C light on its own, navigates around people, and stops disinfecting when someone is nearby.",
      highlights: [
        "Electronics and software architecture on a Parallax Arlo base: a Jetson Nano running ROS, an ESP32 motor and I/O controller programmed in MicroPython and linked to ROS through my uPy-rosserial library, an RPLiDAR A1, and Intel RealSense D435i and T265 cameras.",
        "Mapping and localisation with Cartographer (after earlier Hector SLAM work on the ArloBot), and navigation with both DWA and an extended Social Force Model, compared for human comfort using the Social Individual Index.",
        "Safety: YOLO person detection stops disinfection when someone is present, and LiDAR leg detection feeds the social force model.",
        "Self-charging: ArUco-guided docking into a 3D-printed charging station I designed in Onshape and checked with FEA (von Mises stress and safety factor).",
        "PI motor controller tuned heuristically after Ziegler–Nichols gave a poor response, and a full Gazebo simulation with PedSim pedestrians before the hardware tests.",
      ],
      impact:
        "Mapping, localisation, navigation and docking were tested on the finished robot (41 lb, about 1 hour of runtime, four 40 W UV-C lamps). Related papers: ICAT 2020 and ICAT 2021.",
      image: "/covibot.png",
      imageAlt: "CoviBot autonomous UV-C disinfection robot",
      tags: [
        "Mechatronics",
        "ROS",
        "Jetson Nano",
        "ESP32 / MicroPython",
        "SLAM",
        "Auto-Docking",
        "FEA",
        "3D Printing",
      ],
      links: [
        {
          label: "Thesis",
          href: "https://www.dspace.espol.edu.ec/handle/123456789/52776",
        },
        {
          label: "GitLab repository",
          href: "https://gitlab.com/dpailla/amr",
        },
        {
          label: "ICAT 2021 paper (UV-C system)",
          href: "https://link.springer.com/book/10.1007/978-3-031-03884-6?page=2",
        },
        {
          label: "ICAT 2020 paper (navigation)",
          href: "https://link.springer.com/chapter/10.1007/978-3-030-71503-8_30",
        },
        {
          label: "ArloBot mapper (Jetson Nano + ESP32)",
          href: "https://github.com/sasilva1998/upy_ros_mapper",
        },
      ],
    },
    {
      title: "Automatic shrimp feeder: pellet diffuser design at Bluesensor",
      status: "Industry",
      year: "2021",
      // No repository: end of the role, used only to place the card in time.
      lastCommitDate: "2021-06-30",
      summary:
        "At Bluesensor, an Ecuadorian aquaculture-technology company, I designed the pellet diffuser of their automatic shrimp feeder from scratch.",
      highlights: [
        "Chose the motors and hardware to suit the feeder's electronics.",
        "Led FEA and field testing on working shrimp farms, iterating the design on the field results.",
        "Supported production with mechanical assembly and electronics soldering.",
      ],
      impact: "The feeder supported the company's expansion to Brazil.",
      tags: ["Mechanical Design", "FEA", "Field Testing", "Motor Selection", "Production"],
      links: [
        {
          label: "Bluesensor",
          href: "https://bluesensordata.com/",
        },
      ],
    },
    {
      title: "uPy-rosserial: connecting MicroPython microcontrollers to ROS",
      status: "Open source",
      year: "2020–2021",
      lastCommit: "Latest repo commit: Oct 7, 2021",
      lastCommitDate: "2021-10-07",
      summary:
        "A rosserial client for MicroPython, so ESP32 boards can publish and subscribe to ROS topics over UART without C++ firmware, plus tooling to generate MicroPython message classes from ROS .msg files.",
      highlights: [
        "Implements the rosserial protocol: topic negotiation, advertising, publishing and subscribing.",
        "uPy-genpy generates MicroPython message classes from ROS .msg definitions, and uPy-rosserial_msgs provides the TopicInfo messages needed for negotiation.",
        "Published on PyPI as micropython-rosserial, micropython-genpy and micropython-rosserial-msgs.",
        "Taught in community workshops, such as a MicroPython + ROS line follower at FIT 2020.",
      ],
      impact:
        "Makes low-cost MicroPython boards usable as ROS sensor and actuator nodes, from community workshops to the CoviBot thesis robot.",
      image: "/urosserial.jpeg",
      imageAlt: "Example of use of rosserial for MicroPython",
      tags: ["MicroPython", "ROS 1", "rosserial", "ESP32", "UART", "PyPI"],
      links: [
        {
          label: "uPy-rosserial",
          href: "https://github.com/FunPythonEC/uPy-rosserial",
        },
        {
          label: "uPy-genpy",
          href: "https://github.com/FunPythonEC/uPy-genpy",
        },
        {
          label: "uPy-rosserial_msgs",
          href: "https://github.com/FunPythonEC/uPy-rosserial_msgs",
        },
        {
          label: "PyPI package",
          href: "https://pypi.org/project/micropython-rosserial/",
        },
        {
          label: "FIT 2020 line-follower workshop",
          href: "https://github.com/FunPythonEC/line_follower_fit20",
        },
      ],
    },
    {
      title: "MicroPython drivers for smart servos, motor controllers and sensors",
      status: "Open source",
      year: "2019–2021",
      lastCommit: "Latest repo commit: Jul 15, 2021",
      lastCommitDate: "2021-07-15",
      summary:
        "A family of MicroPython libraries that let ESP32 and ESP8266 boards drive common robot actuators and sensors directly over UART, SPI and I²C.",
      highlights: [
        "Smart servos: Dynamixel XL-320 (protocol 2.0), Dynamixel AX-12 (protocol 1.0) and LewanSoul LX-16A, covering packet building, ID and baud-rate set-up, position and speed commands, torque control and reading back servo state.",
        "Parallax DHB-10 dual H-bridge motor controller for the Arlo platform, used on CoviBot.",
        "OV2640 camera driver adapted for the ESP32 (I²C configuration, SPI image transfer) and a LoRa class for Heltec ESP32 boards.",
      ],
      impact: "Made it quick to prototype robots end to end in MicroPython on low-cost boards.",
      tags: ["MicroPython", "ESP32", "Dynamixel", "Motor Control", "UART / SPI / I²C", "Drivers"],
      links: [
        {
          label: "XL-320",
          href: "https://github.com/FunPythonEC/xl320_upy",
        },
        {
          label: "AX-12",
          href: "https://github.com/FunPythonEC/AX12_uPy",
        },
        {
          label: "LewanSoul LX-16A",
          href: "https://github.com/FunPythonEC/uPy_Lewansoul_LX-16",
        },
        {
          label: "DHB-10 (Arlo)",
          href: "https://github.com/sasilva1998/uPyArlo",
        },
        {
          label: "OV2640 camera",
          href: "https://github.com/FunPythonEC/OV2640_uPy",
        },
        {
          label: "LoRa",
          href: "https://github.com/FunPythonEC/uPyLoRa",
        },
      ],
    },
    {
      title: "OpenPLC IIoT: ESP32-based PLC running MicroPython",
      status: "Open hardware",
      year: "2019–2020",
      lastCommit: "Latest repo commit: Mar 11, 2020",
      lastCommitDate: "2020-03-11",
      summary:
        "My own board design for the FunPython community's open-source programmable logic controller, built around an ESP32 and programmed in MicroPython for Industry 4.0 applications.",
      highlights: [
        "Schematic and PCB layout in four stages: optocoupled 24 V digital inputs (4N25), an output driver stage, a regulator stage from 24 V down to 12, 5 and 3.3 V, and the ESP32 connector with spare pins for peripherals.",
        "Input and output tests driven from MicroPython in a Jupyter notebook.",
      ],
      impact: "Hands-on embedded hardware design, from schematic to tested inputs and outputs.",
      image: "/openplc-pcb.jpeg",
      imageAlt: "PCB layout of my ESP32-based PLC board",
      tags: ["PCB Design", "EasyEDA", "ESP32", "MicroPython", "Industrial Automation", "Open Hardware"],
      links: [
        {
          label: "OpenPLC IIoT repository",
          href: "https://github.com/FunPythonEC/OpenPLC-IIOTv0.1",
        },
      ],
    },
    {
      title: "Robotics teaching: hands-on ROS 2 labs and motion planning tutorials",
      status: "Teaching",
      year: "2020–present",
      lastCommit: "Latest repo commit: Nov 5, 2022",
      lastCommitDate: "2022-11-05",
      summary:
        "I enjoy turning robotics into hands-on material. At Cardiff University I prepared, and now lead, the lab sessions of the Introduction to Computational Robotics module, and I publish tutorials along the way.",
      highlights: [
        "Lab sessions for CM3118/CMT123 on ROS 2 Jazzy and Gazebo Harmonic, including pick and place with MoveIt 2 on real OpenManipulator-X arms and py_trees behaviour trees that recover from failures.",
        "Supervised final-year robotics projects (one earned a first-class mark) and visiting students and interns from Ecuador.",
        "OMPL tutorial package (C++/ROS) that walks through both SimpleSetup and the lower-level Planner and ProblemDefinition flow, plus RRT* and PRM written from scratch in Python.",
        "A Spanish-language introductory ROS course for the FunPython community: nodes, launch files, custom messages, Gazebo plugins and exporting Onshape models to ROS.",
      ],
      impact:
        "Also a speaker at PyCon Colombia 2019 and FIT Guatemala 2020, and co-founder of the FunPython community (2017–2022).",
      tags: ["Teaching", "ROS 2", "MoveIt 2", "Behaviour Trees", "OMPL", "Mentoring"],
      links: [
        {
          label: "OMPL tutorials",
          href: "https://github.com/sasilva1998/ompl_tutorials",
        },
        {
          label: "RRT* in Python",
          href: "https://github.com/sasilva1998/rrt-python",
        },
        {
          label: "PRM in Python",
          href: "https://github.com/sasilva1998/prm-python",
        },
        {
          label: "Intro to ROS course (Spanish)",
          href: "https://github.com/FunPythonEC/curso_intro_ros",
        },
      ],
    },
  ],
  papers: [
    {
      title:
        "Social Robot Navigation Under Kinodynamic Constraints Using Learning-Informed Sampling for Indoor Environments",
      venue: "IEEE RA-L 2026",
      year: "2026",
      firstAuthor: true,
      href: "https://ieeexplore.ieee.org/document/11543254",
      description:
        "With V. Romero-Cano and J. D. Hernandez. Published in IEEE Robotics and Automation Letters, vol. 11, no. 7.",
    },
    {
      title:
        "Social Affordance Spaces as Navigation Goals in Human-Aware Robot Navigation for Gaze-Based Immersive Telepresence Robots: A Museum Use Case",
      venue: "IEEE Telepresence 2026",
      year: "2026",
      firstAuthor: false,
      description:
        "With S. Millan-Norman, D. Yan, A. Kucukyilmaz, A. Ramirez Gomez, V. Romero-Cano, and J. D. Hernandez. Accepted at the IEEE Conference on Telepresence.",
    },
    {
      title:
        "Exploring the Perceptions and Challenges of Social Robot Navigation: Two Case Studies in Different Socio-Technical Contexts",
      venue: "ACM OzCHI 2024",
      year: "2024",
      firstAuthor: true,
      href: "https://dl.acm.org/doi/10.1145/3726986.3727028",
      description:
        "With P. Oliinyk, J. Patino, D. Paillacho, J. D. Hernandez, and N. Verdezoto. Presented at the Australian Conference on Human-Computer Interaction in Brisbane, Australia.",
    },
    {
      title:
        "Online Social Robot Navigation in Indoor, Large and Crowded Environments",
      venue: "IEEE ICRA 2023",
      year: "2023",
      firstAuthor: true,
      href: "https://ieeexplore.ieee.org/document/10160603",
      description:
        "With N. Verdezoto, D. Paillacho, S. Millan-Norman, and J. D. Hernandez. IEEE International Conference on Robotics and Automation, London, United Kingdom.",
    },
    {
      title: "Towards Online Socially Acceptable Robot Navigation",
      venue: "IEEE CASE 2022",
      year: "2022",
      firstAuthor: true,
      href: "https://ieeexplore.ieee.org/document/9926686",
      description:
        "With D. Paillacho, N. Verdezoto, and J. D. Hernandez. IEEE International Conference on Automation Science and Engineering, Mexico City, Mexico.",
    },
    {
      title:
        "Implementation of an UVC Lights Desinfection System for a Differential Robot Applying Security Methods in Indoor",
      venue: "ICAT 2021 Proceedings",
      year: "2022",
      firstAuthor: false,
      href: "https://link.springer.com/book/10.1007/978-3-031-03884-6?page=2",
      description:
        "With R. Velez Burgos, A. P. Ruiz, D. Paillacho Chiluiza, and J. Paillacho Corredores. Published in Applied Technologies: Third International Conference proceedings by Springer Nature.",
    },
    {
      title:
        "Autonomous Intelligent Navigation For Mobile Robots In Closed Environments",
      venue: "ICAT 2020 Proceedings",
      year: "2021",
      firstAuthor: true,
      href: "https://link.springer.com/chapter/10.1007/978-3-030-71503-8_30",
      description:
        "With D. P. Chiluiza, D. S. Leon, M. G. Pintado, and J. P. Corredores. Published in Applied Technologies: Second International Conference proceedings by Springer Nature.",
    },
  ],
  passions: [
        {
      title: "Teaching, learning, and sharing 🤖",
      description:
        "As part of the FunPython community from Ecuador, I love to share my experiences and mentor younger enthusiast in robotics. Enjoy teaching what I know about robotics and encouraging others to try new things and collaborate.",
    },
    {
      title: "Vivid Crossfiter 🏋️",
      description:
        "Been doing crossfit for about 10 years (no serious injuries) and haven't been able to do it constantly everyday. I like running and anything related to doing sports.",
      // image: "/running.jpg",
    },
    {
      title: "Playing videogames 🎮",
      description:
        "Play videogames as a hobby, currently loving street fighter 6 and doing my best to finish the latest resident evil game while coping with my research.",
    },
  ],
  profileImage: "/profilePic.jpg",
  profileImageAlt: "Placeholder profile illustration",
};
