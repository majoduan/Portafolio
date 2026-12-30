// Helper function to get translated project data
export const getProjectsData = (t) => [
  {
    slug: 'crumb-coach',
    title: t('projects.items.crumbCoach.title'),
    description: t('projects.items.crumbCoach.description'),
    summary: t('projects.items.crumbCoach.summary'),
    longDescription: t('projects.items.crumbCoach.longDescription'),
    keyFeatures: {
      'Subscriptions & Billing': t('projects.items.crumbCoach.keyFeatures.Subscriptions & Billing'),
      'Auth & Sessions': t('projects.items.crumbCoach.keyFeatures.Auth & Sessions'),
      'Mobile-to-Backend Bridge': t('projects.items.crumbCoach.keyFeatures.Mobile-to-Backend Bridge'),
      'Security Hardening': t('projects.items.crumbCoach.keyFeatures.Security Hardening'),
      'Schema-Drift Cleanup': t('projects.items.crumbCoach.keyFeatures.Schema-Drift Cleanup'),
    },
    techDescriptions: {
      React: t('projects.items.crumbCoach.techDescriptions.React'),
      TypeScript: t('projects.items.crumbCoach.techDescriptions.TypeScript'),
      Express: t('projects.items.crumbCoach.techDescriptions.Express'),
      Supabase: t('projects.items.crumbCoach.techDescriptions.Supabase'),
      'Drizzle ORM': t('projects.items.crumbCoach.techDescriptions.Drizzle ORM'),
      Stripe: t('projects.items.crumbCoach.techDescriptions.Stripe'),
      Turborepo: t('projects.items.crumbCoach.techDescriptions.Turborepo'),
    },
    techImpl: t('projects.items.crumbCoach.techImpl'),
    tech: ["React", "TypeScript", "Express", "Supabase", "Drizzle ORM", "Stripe", "Turborepo"],
    video: "/media/projects/videos/crumb-coach.mp4",
    links: {
      website: "https://crumbcoach.com/calendar-home"
    }
  },
  {
    slug: 'connect-invest',
    title: t('projects.items.connectInvest.title'),
    description: t('projects.items.connectInvest.description'),
    summary: t('projects.items.connectInvest.summary'),
    longDescription: t('projects.items.connectInvest.longDescription'),
    keyFeatures: {
      'Figma-to-Code Fidelity': t('projects.items.connectInvest.keyFeatures.Figma-to-Code Fidelity'),
      'Fully Responsive': t('projects.items.connectInvest.keyFeatures.Fully Responsive'),
      'Home & Portfolio': t('projects.items.connectInvest.keyFeatures.Home & Portfolio'),
      'Rate Limiting': t('projects.items.connectInvest.keyFeatures.Rate Limiting'),
      'Monorepo Architecture': t('projects.items.connectInvest.keyFeatures.Monorepo Architecture'),
    },
    techDescriptions: {
      'Next.js': t('projects.items.connectInvest.techDescriptions.Next.js'),
      React: t('projects.items.connectInvest.techDescriptions.React'),
      TypeScript: t('projects.items.connectInvest.techDescriptions.TypeScript'),
      'Tailwind CSS': t('projects.items.connectInvest.techDescriptions.Tailwind CSS'),
      Figma: t('projects.items.connectInvest.techDescriptions.Figma'),
      Turborepo: t('projects.items.connectInvest.techDescriptions.Turborepo'),
    },
    techImpl: t('projects.items.connectInvest.techImpl'),
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Figma", "Turborepo"],
    video: "/media/projects/videos/connect-invest-marketing.mp4",
    links: {
      website: "https://www.connectinvest.com"
    }
  },
  {
    slug: 'daily-abide',
    title: t('projects.items.dailyAbide.title'),
    description: t('projects.items.dailyAbide.description'),
    summary: t('projects.items.dailyAbide.summary'),
    longDescription: t('projects.items.dailyAbide.longDescription'),
    keyFeatures: {
      'Tab Navigation & Home Hub': t('projects.items.dailyAbide.keyFeatures.Tab Navigation & Home Hub'),
      'Gamification Layer': t('projects.items.dailyAbide.keyFeatures.Gamification Layer'),
      'Celebration Overlays': t('projects.items.dailyAbide.keyFeatures.Celebration Overlays'),
      'Security & CI/CD': t('projects.items.dailyAbide.keyFeatures.Security & CI/CD'),
      'App Store Compliance': t('projects.items.dailyAbide.keyFeatures.App Store Compliance'),
    },
    techDescriptions: {
      Expo: t('projects.items.dailyAbide.techDescriptions.Expo'),
      'React Native': t('projects.items.dailyAbide.techDescriptions.React Native'),
      TypeScript: t('projects.items.dailyAbide.techDescriptions.TypeScript'),
      Supabase: t('projects.items.dailyAbide.techDescriptions.Supabase'),
      PostgreSQL: t('projects.items.dailyAbide.techDescriptions.PostgreSQL'),
      Turborepo: t('projects.items.dailyAbide.techDescriptions.Turborepo'),
    },
    techImpl: t('projects.items.dailyAbide.techImpl'),
    tech: ["Expo", "React Native", "TypeScript", "Supabase", "PostgreSQL", "Turborepo"],
    video: "/media/projects/videos/daily-abide.mp4",
    links: {
      website: "https://thedailyabide.com"
    }
  },
  {
    slug: 'poa',
    title: t('projects.items.poa.title'),
    description: t('projects.items.poa.description'),
    summary: t('projects.items.poa.summary'),
    longDescription: t('projects.items.poa.longDescription'),
    keyFeatures: {
      RBAC: t('projects.items.poa.keyFeatures.RBAC'),
      'Budget Tracking': t('projects.items.poa.keyFeatures.Budget Tracking'),
      Reporting: t('projects.items.poa.keyFeatures.Reporting'),
      'Audit Logging': t('projects.items.poa.keyFeatures.Audit Logging'),
      'JWT Auth': t('projects.items.poa.keyFeatures.JWT Auth'),
    },
    techDescriptions: {
      React: t('projects.items.poa.techDescriptions.React'),
      TypeScript: t('projects.items.poa.techDescriptions.TypeScript'),
      FastAPI: t('projects.items.poa.techDescriptions.FastAPI'),
      PostgreSQL: t('projects.items.poa.techDescriptions.PostgreSQL'),
      Docker: t('projects.items.poa.techDescriptions.Docker'),
    },
    techImpl: t('projects.items.poa.techImpl'),
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Docker"],
    video: "/media/projects/videos/poa-management.mp4",
    links: {
      github: [
        "https://github.com/majoduan/Software_Seguro_Grupo_4_Front.git",
        "https://github.com/majoduan/Software_Seguro_Grupo_4_Back.git"
      ],
      demo: "https://software-seguro-grupo-4-front.vercel.app/login"
    }
  },
  {
    slug: 'certificates',
    title: t('projects.items.certificates.title'),
    description: t('projects.items.certificates.description'),
    summary: t('projects.items.certificates.summary'),
    longDescription: t('projects.items.certificates.longDescription'),
    keyFeatures: {
      'Batch Processing': t('projects.items.certificates.keyFeatures.Batch Processing'),
      'Web Scraping': t('projects.items.certificates.keyFeatures.Web Scraping'),
      'Data Validation': t('projects.items.certificates.keyFeatures.Data Validation'),
      'Multi-format Export': t('projects.items.certificates.keyFeatures.Multi-format Export'),
      'Jupyter Interface': t('projects.items.certificates.keyFeatures.Jupyter Interface'),
    },
    techDescriptions: {
      Python: t('projects.items.certificates.techDescriptions.Python'),
      Pandas: t('projects.items.certificates.techDescriptions.Pandas'),
      Selenium: t('projects.items.certificates.techDescriptions.Selenium'),
      Jupyter: t('projects.items.certificates.techDescriptions.Jupyter'),
    },
    techImpl: t('projects.items.certificates.techImpl'),
    tech: ["Python", "Pandas", "Selenium", "Jupyter"],
    video: "/media/projects/videos/epn-certificates.mp4",
    links: {
      github: "https://github.com/majoduan/epn-certificates-automation.git"
    }
  },
  {
    slug: 'travel',
    title: t('projects.items.travel.title'),
    description: t('projects.items.travel.description'),
    summary: t('projects.items.travel.summary'),
    longDescription: t('projects.items.travel.longDescription'),
    keyFeatures: {
      'Cost Estimation': t('projects.items.travel.keyFeatures.Cost Estimation'),
      'Multi-currency': t('projects.items.travel.keyFeatures.Multi-currency'),
      'Historical Data': t('projects.items.travel.keyFeatures.Historical Data'),
      'PDF Export': t('projects.items.travel.keyFeatures.PDF Export'),
      'Step-by-step Wizard': t('projects.items.travel.keyFeatures.Step-by-step Wizard'),
    },
    techDescriptions: {
      React: t('projects.items.travel.techDescriptions.React'),
      JavaScript: t('projects.items.travel.techDescriptions.JavaScript'),
    },
    techImpl: t('projects.items.travel.techImpl'),
    tech: ["React", "JavaScript"],
    video: "/media/projects/videos/travel-allowance.mp4",
    links: {
      demo: "https://main.d2sfix2konl7t2.amplifyapp.com/Travel",
      github: "https://github.com/FormsDi/FormsDi"
    }
  },
  {
    slug: 'storycraft',
    title: t('projects.items.storycraft.title'),
    description: t('projects.items.storycraft.description'),
    summary: t('projects.items.storycraft.summary'),
    longDescription: t('projects.items.storycraft.longDescription'),
    keyFeatures: {
      'Real-time Co-authoring': t('projects.items.storycraft.keyFeatures.Real-time Co-authoring'),
      'Version Control': t('projects.items.storycraft.keyFeatures.Version Control'),
      Microservices: t('projects.items.storycraft.keyFeatures.Microservices'),
      'Story Management': t('projects.items.storycraft.keyFeatures.Story Management'),
      Community: t('projects.items.storycraft.keyFeatures.Community'),
    },
    techDescriptions: {
      'Node.js': t('projects.items.storycraft.techDescriptions.Node.js'),
      NestJS: t('projects.items.storycraft.techDescriptions.NestJS'),
      React: t('projects.items.storycraft.techDescriptions.React'),
      'SQL Server': t('projects.items.storycraft.techDescriptions.SQL Server'),
      Docker: t('projects.items.storycraft.techDescriptions.Docker'),
    },
    techImpl: t('projects.items.storycraft.techImpl'),
    tech: ["Node.js", "NestJS", "React", "SQL Server", "Docker"],
    video: "/media/projects/videos/storycraft.mp4",
    links: {
      github: "https://github.com/majoduan/StoryCraft-Project-.git"
    }
  },
  {
    slug: 'fitness',
    title: t('projects.items.fitness.title'),
    description: t('projects.items.fitness.description'),
    summary: t('projects.items.fitness.summary'),
    longDescription: t('projects.items.fitness.longDescription'),
    keyFeatures: {
      'Workout Routines': t('projects.items.fitness.keyFeatures.Workout Routines'),
      'Progress Tracking': t('projects.items.fitness.keyFeatures.Progress Tracking'),
      'Nutrition Logging': t('projects.items.fitness.keyFeatures.Nutrition Logging'),
      'Social Sharing': t('projects.items.fitness.keyFeatures.Social Sharing'),
      'Stored Procedures': t('projects.items.fitness.keyFeatures.Stored Procedures'),
    },
    techDescriptions: {
      'ASP.NET': t('projects.items.fitness.techDescriptions.ASP.NET'),
      'N-Layer architecture': t('projects.items.fitness.techDescriptions.N-Layer architecture'),
      'SQL Server': t('projects.items.fitness.techDescriptions.SQL Server'),
    },
    techImpl: t('projects.items.fitness.techImpl'),
    tech: ["ASP.NET", "N-Layer architecture", "SQL Server"],
    video: "/media/projects/videos/fitness-tracker.mp4",
    links: {
      github: "https://github.com/majoduan/Fitness-Tracker---ASP.NET-Web-Forms-Application.git"
    }
  },
  {
    slug: 'space-invaders',
    title: t('projects.items.spaceInvaders.title'),
    description: t('projects.items.spaceInvaders.description'),
    summary: t('projects.items.spaceInvaders.summary'),
    longDescription: t('projects.items.spaceInvaders.longDescription'),
    keyFeatures: {
      '60 FPS Gameplay': t('projects.items.spaceInvaders.keyFeatures.60 FPS Gameplay'),
      'Progressive Difficulty': t('projects.items.spaceInvaders.keyFeatures.Progressive Difficulty'),
      'Power-ups': t('projects.items.spaceInvaders.keyFeatures.Power-ups'),
      'Sound & Collision': t('projects.items.spaceInvaders.keyFeatures.Sound & Collision'),
      'Entity Components': t('projects.items.spaceInvaders.keyFeatures.Entity Components'),
    },
    techDescriptions: {
      Python: t('projects.items.spaceInvaders.techDescriptions.Python'),
      Pygame: t('projects.items.spaceInvaders.techDescriptions.Pygame'),
    },
    techImpl: t('projects.items.spaceInvaders.techImpl'),
    tech: ["Python", "Pygame"],
    video: "/media/projects/videos/space-invaders.mp4",
    links: {
      github: "https://github.com/majoduan/Space-Invaders---Python.git"
    }
  },
  {
    slug: 'godot-2d',
    title: t('projects.items.godot2d.title'),
    description: t('projects.items.godot2d.description'),
    summary: t('projects.items.godot2d.summary'),
    longDescription: t('projects.items.godot2d.longDescription'),
    keyFeatures: {
      'Physics Movement': t('projects.items.godot2d.keyFeatures.Physics Movement'),
      Collectibles: t('projects.items.godot2d.keyFeatures.Collectibles'),
      'Hazards & Traps': t('projects.items.godot2d.keyFeatures.Hazards & Traps'),
      Checkpoints: t('projects.items.godot2d.keyFeatures.Checkpoints'),
      'Particle Effects': t('projects.items.godot2d.keyFeatures.Particle Effects'),
    },
    techDescriptions: {
      Godot: t('projects.items.godot2d.techDescriptions.Godot'),
    },
    techImpl: t('projects.items.godot2d.techImpl'),
    tech: ["Godot"],
    video: "/media/projects/videos/godot-game-2d.mp4",
    links: {
      github: "https://github.com/majoduan/Godot-Game-2D.git"
    }
  },
  {
    slug: 'godot-3d',
    title: t('projects.items.godot3d.title'),
    description: t('projects.items.godot3d.description'),
    summary: t('projects.items.godot3d.summary'),
    longDescription: t('projects.items.godot3d.longDescription'),
    keyFeatures: {
      '3D Controller': t('projects.items.godot3d.keyFeatures.3D Controller'),
      'Environment Design': t('projects.items.godot3d.keyFeatures.Environment Design'),
      '3D Collectibles': t('projects.items.godot3d.keyFeatures.3D Collectibles'),
      'Lighting & Shadows': t('projects.items.godot3d.keyFeatures.Lighting & Shadows'),
      'Victory System': t('projects.items.godot3d.keyFeatures.Victory System'),
    },
    techDescriptions: {
      Godot: t('projects.items.godot3d.techDescriptions.Godot'),
    },
    techImpl: t('projects.items.godot3d.techImpl'),
    tech: ["Godot"],
    video: "/media/projects/videos/godot-game-3d.mp4",
    links: {
      github: "https://github.com/majoduan/Godot-Game-3D.git"
    }
  }
];

// Helper function to get translated certificates data.
// The order matters: desktop shows 3 per page, so every 3 entries form one page
// (3 pages of AI, 1 of education, 1 of everything else).
// `background` is the certificate's own bottom-edge colour; the title band under
// the image uses it so both read as one piece. `darkText` is for white
// certificates. `verifyUrl` is optional.
export const getCertificatesData = (t) => [
  {
    title: t('certificates.items.claudeCodeAction.title'),
    org: t('certificates.items.claudeCodeAction.org'),
    icon: "⚡",
    slug: "claude-code-in-action",
    background: "#629987",
    verifyUrl: "https://academy.claude.com/verify/16876b1802dd26fce3b8952a83c8938e"
  },
  {
    title: t('certificates.items.mcp.title'),
    org: t('certificates.items.mcp.org'),
    icon: "🔌",
    slug: "claude-model-context-protocol",
    background: "#629987",
    verifyUrl: "https://academy.claude.com/verify/a5a24b5de0b7517d15a9dc8f458e7bd8"
  },
  {
    title: t('certificates.items.agentSkills.title'),
    org: t('certificates.items.agentSkills.org'),
    icon: "🛠️",
    slug: "claude-agent-skills",
    background: "#629987",
    verifyUrl: "https://academy.claude.com/verify/07d96a43116e5c179808af0f37c5912c"
  },
  {
    title: t('certificates.items.claudeCode101.title'),
    org: t('certificates.items.claudeCode101.org'),
    icon: "🤖",
    slug: "claude-code-101",
    background: "#D97757",
    verifyUrl: "https://academy.claude.com/verify/b5206129b4f893bfd4ddcfe4d997936c"
  },
  {
    title: t('certificates.items.aiFluency.title'),
    org: t('certificates.items.aiFluency.org'),
    icon: "🧭",
    slug: "claude-ai-fluency-framework",
    background: "#D97757",
    verifyUrl: "https://academy.claude.com/verify/a00cc3faf4a83ae0322dc365da44391f"
  },
  {
    title: t('certificates.items.aiLimitations.title'),
    org: t('certificates.items.aiLimitations.org'),
    icon: "🧠",
    slug: "claude-ai-capabilities-limitations",
    background: "#D97757",
    verifyUrl: "https://academy.claude.com/verify/c6c45364496d71058356b9260ac8ed01"
  },
  {
    title: t('certificates.items.claudeCowork.title'),
    org: t('certificates.items.claudeCowork.org'),
    icon: "🤝",
    slug: "claude-cowork",
    background: "#629987",
    verifyUrl: "https://academy.claude.com/verify/0af52fd7b33dcd5ec016042f096b27b8"
  },
  {
    title: t('certificates.items.claudeTag.title'),
    org: t('certificates.items.claudeTag.org'),
    icon: "💬",
    slug: "claude-tag",
    background: "#827DBD",
    verifyUrl: "https://academy.claude.com/verify/00c4d6359f68b371b3a49613254d7a7f"
  },
  {
    title: t('certificates.items.claude101.title'),
    org: t('certificates.items.claude101.org'),
    icon: "🤖",
    slug: "claude-101",
    background: "#D97757",
    verifyUrl: "https://academy.claude.com/verify/4621ad1200187504f18f1053b5d6134e"
  },
  {
    title: t('certificates.items.efset.title'),
    org: t('certificates.items.efset.org'),
    icon: "🗣️",
    slug: "ef-set-english",
    background: "#FFFFFF",
    darkText: true,
    verifyUrl: "https://cert.efset.org/5xr1oC"
  },
  {
    title: t('certificates.items.epn.title'),
    org: t('certificates.items.epn.org'),
    icon: "🏆",
    slug: "epn-award",
    background: "#F0F0F0",
    darkText: true
  },
  {
    title: t('certificates.items.epnFinal.title'),
    org: t('certificates.items.epnFinal.org'),
    icon: "🎓",
    slug: "epn-final-award",
    background: "#F0F0F0",
    darkText: true
  },
  {
    title: t('certificates.items.scrum.title'),
    org: t('certificates.items.scrum.org'),
    icon: "⚡",
    slug: "scrum-foundation",
    background: "#FFFFFF",
    darkText: true
  },
  {
    title: t('certificates.items.cisco.title'),
    org: t('certificates.items.cisco.org'),
    icon: "🌐",
    slug: "cisco-networking",
    background: "#FFFFFF",
    darkText: true,
    verifyUrl: "https://www.credly.com/go/3x6MjDN3"
  },
  {
    title: t('certificates.items.ieeextreme.title'),
    org: t('certificates.items.ieeextreme.org'),
    icon: "💻",
    slug: "ieeextreme-certificate",
    background: "#1B71AA"
  }
];
