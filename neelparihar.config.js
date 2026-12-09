// Upload files in static/ So any file static/file.pdf -> /file.pdf is accessible at root

export default {
  name: "Neel Parihar",
  domain: "neelparihar.com", // add without https:// , used in meta tags and share urls
  image: "https://neelparihar.com/images/avatar.png",
  email: "contact@neelparihar.com",
  googleAnalyticsV4: {
    enabled: true,
    id: "G-QHQT2WMY87",
  },
  plausibleAnalytics: {
    enabled: false,
    domain: "neelparihar.com",
    trackLocalhost: false,
  },
  // enable if you want comments and likes on posts
  // see how it looks on karngyan.com
  firebase: {
    enabled: false,
  },
  social: {
    github: "NeelParihar",
    linkedin: "neel-parihar",
    twitter: "neelpariharr",
    instagram: "neelpariharr",
  },
  buyMeACoffee: {
    enabled: false,
    url: "https://www.buymeacoffee.com/neelparihar",
  },
  projects: {
    enabled: true,
  },
  blog: {
    enabled: true,
  },
  resume: {
    enabled: true,
    pdfUrl: "/NeelParihar2025.pdf", // add files in static folder
  },
  uses: {
    enabled: false,
    meta: [
      { title: "OS", value: "macOS Catalina" },
      { title: "Memory", value: "16 GB 2667 MHz DDR4" },
      { title: "Keyboard", value: "Keychron K2 - Gateron Brown Keys" },
      { title: "Mouse", value: "Logitech Silent Pebble" },
      { title: "Monitor", value: "LG QHD (2560 x 1440) 27 Inch IPS Display" },
      {
        title: "Laptop • Processor • Graphics",
        value:
          "MacBook Pro (16-inch, 2019) • 2.6 GHz 6-Core Intel Core i7 • AMD Radeon Pro 5300M 4 GB + Intel UHD Graphics 630 1536 MB",
      },
    ],
  },
  // Work timeline on the homepage, newest first.
  // logo is optional: without one, a lettered tile is shown.
  work: {
    enabled: true,
    meta: [
      {
        name: "BlackRock",
        url: "https://www.blackrock.com/",
        note: "Working on 1BLK, the design system behind BlackRock's digital products, and a custom CMS that spans BlackRock, iShares and Aladdin.",
        roles: [{ title: "SDE 2", period: "Jan 2026 - Present" }],
      },
      {
        name: "Rivi",
        logo: "/images/rivi-logo.png",
        url: "https://rivi.co/",
        note: "Built the Rivi AI SDKs for React, Angular and JS, voice and multimedia travel agents, and a design system for travel. Led the Decathlon Play frontend.",
        roles: [{ title: "SDE", period: "Feb 2023 - Dec 2025" }],
      },
      {
        name: "TerminusDB",
        logo: "/images/terminusdb-mark.png",
        url: "https://terminusdb.org/",
        note: "Maintained the open-source TerminusDB JavaScript client and built features for TerminusX.",
        roles: [{ title: "Software Engineer, Frontend", period: "Jul 2021 - Jul 2022" }],
      },
      {
        name: "Classplus",
        logo: "/images/classplus-mark.png",
        url: "https://classplusapp.com/",
        note: "Worked on the backend for the test portal and the chat engine.",
        roles: [{ title: "Engineering Intern", period: "Nov 2020 - Mar 2021" }],
      },
    ],
  },
  // "Toolbox" list on the homepage
  skills: {
    enabled: true,
    meta: [
      { group: "Languages", items: ["TypeScript", "JavaScript", "Go", "SQL", "Python", "Rust"] },
      {
        group: "Frontend",
        items: ["React", "TanStack", "Next.js", "Angular", "Ember.js", "React Native", "Redux", "Base UI", "Tailwind CSS", "SCSS", "HTML5"],
      },
      {
        group: "Backend & data",
        items: ["Node.js (Express)", "Postgres", "PostGIS", "MySQL", "MongoDB", "Supabase", "Bigtable", "Redis", "Temporal", "Kafka", "gRPC"],
      },
      {
        group: "Platform & AI",
        items: ["MCP", "OAuth", "Docker", "AWS / GCP", "Cloudflare Workers", "Prometheus", "Grafana", "Machine learning", "Neural nets"],
      },
      { group: "Tooling", items: ["Git", "Webpack", "Gulp", "PWA", "Service workers"] },
    ],
  },
  recommendations: {
    enabled: true,
    meta: [
      {
        name: "Harikrupa Padmanabhan",
        designation: "Delivery Head, Decathlon",
        relation: "Worked with me on Decathlon Play",
        image: "/images/harikrupa.png",
        linkedin: "https://www.linkedin.com/in/harikrupa/",
        content:
          "Neel is an extraordinarily talented, diligent, and foresighted individual. He is gifted at building products from paper to code and has a knack for finding efficient solutions to complex problems. One remarkable instance that highlights his problem-solving abilities was during a critical Prod troubleshooting session. His ability to think ahead, troubleshoot effectively, and deliver results with such dedication makes him an invaluable asset to any team.",
      },
      {
        name: "Gavin Mendel-Gleason",
        designation: "Founder/CTO, TerminusDB",
        relation: "Worked with me at TerminusDB",
        image: "/images/gavin.png",
        linkedin: "https://www.linkedin.com/in/gavinmendelgleason/",
        content:
          "Neel worked full-time with TerminusDB for around 1 year. He is a very strong full-stack engineer who can create pixel-perfect frontends while being able to work on complex nodejs projects such as creating database sdk's. He is a quick learner, a great team player, and has a very strong work ethic. You can rely on him that things will be done with utmost quality.",
      },
      {
        name: "Ankita Chaudhary",
        designation: "VP of Product & Strategy, Rivi",
        relation: "Worked with me at Rivi",
        image: "/images/avatar-placeholder.svg", // placeholder until a real photo is added
        linkedin: "https://www.linkedin.com/in/chaudhary-ankita/",
        content:
          "Neel brought great speed, strong frontend skills, and a real focus on quality to his work. From building our AI chat experience for complex travel use cases to leading frontend efforts for clients like Decathlon Play, he made meaningful contributions throughout his time with us. He may be on the quieter side, but he more than makes up for it with his sharp skillset and ability to deliver. I'm really glad we got to work together and wish him the very best for what's ahead. 😊",
      },
    ],
  },
  loadingIndicator: {
    name: "pulse",
    // https://tobiasahlin.com/spinkit/
    // circle
    // cube-grid
    // fading-circle
    // folding-cube
    // chasing-dots
    // nuxt
    // pulse
    // rectangle-bounce
    // rotating-plane
    // three-bounce
    // wandering-cubes
  },
  languageSwitcher: {
    enabled: true,
  },
  strings: {
    en_US: {
      download: "download",
      nav: {
        home: "home",
        blog: "blog",
        projects: "projects",
        uses: "uses",
        resume: "résumé",
        buyMeACoffee: "buy me a coffee",
        signIn: "sign in",
        signOut: "sign out",
      },
      hero: {
        headline: "I care about the craft, from a pixel-perfect UI to the system underneath it.",
        description:
          "I'm Neel, a software engineer with 5+ years of building products where design meets technology. These days I'm at BlackRock in Mumbai, working on the 1BLK design system and a custom CMS that spans BlackRock, iShares and Aladdin. Before that I built AI SDKs, voice and multimedia agents, and design systems for travel at Rivi, and worked on open-source knowledge graph tooling at TerminusDB.",
      },
      home: {
        shelfKicker: "neel's workbench",
        shelfHeader: "A few things I've built",
        shelfLink: "See the whole shelf",
        writingHeader: "Writing",
        readArticle: "Read article",
        allWriting: "All writing",
        workHeader: "Work",
        downloadCv: "Download CV",
        toolboxHeader: "Toolbox",
        kindWordsHeader: "Kind words",
        kindWordsSubtext:
          "Recommendations from managers and teammates over the years, straight from",
      },
      githubCalendar: {
        header: "contributions",
        subtext: "github calendar heatmap",
      },
      blog: {
        header: "blog",
        subtext:
          "i try to write once in a while. let me know your thoughts in comments or neelparihar599@gmail.com",
      },
      recentBlog: {
        header: "recent blogs",
        subtext: "it takes a lot of time to write man",
      },
      uses: {
        header: "uses",
        subtext:
          "a quick summary of what I use on a daily basis to code and some codestats.net flex",
      },
      projects: {
        header: "projects",
        subtext:
          "this page lists some of my personal and work projects. every project has some story, click on the title to read",
      },
      recommendations: {
        header: "recommendations",
        subtext: "what do my mentors say",
      },
    },
  },
};
