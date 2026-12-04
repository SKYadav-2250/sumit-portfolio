export const projects = [
  {
    slug: "pcs",
    number: "01",
    title: "PCS Industrial Telemetry",
    cardTitle: "Industrial telemetry for factory-floor PLCs",
    shortTitle: "PCS",
    tagline: "Remote monitoring and control for machines that cannot go offline.",
    summary:
      "A platform that reads and writes Modbus TCP registers on industrial PLCs through encrypted VPN tunnels, then streams live telemetry to Flutter and web dashboards.",
    year: "2026 — Present",
    role: "Flutter & backend developer",
    timeline: "2026 — Present",
    surface: "Mobile, web, cloud",
    status: "In production",
    stack: ["Flutter", "Node.js", "AWS", "Modbus TCP", "WebSockets", "VPN"],
    visual: "pcs",
    visualNote:
      "System schematic. Live product screens are available on request.",
    cover: null,
    gallery: [],
    links: [],
    featured: true,
    sections: {
      overview: [
        "PCS (Power & Control Solution) builds industrial control systems for factories. I work on the software that connects its PLCs to the people running them: a Flutter client, a Node.js backend, and the network layer that reaches machines behind industrial routers.",
      ],
      problem: [
        "Machine data usually stops at the factory floor. An operator has to be on site to read a register or notice an alarm, and every site has its own network setup. PCS needed one system that could poll PLCs remotely, show live values and alarms, and give technicians a safe way in without exposing equipment to the public internet.",
      ],
      constraints: [
        "Industrial hardware is old, slow, and unforgiving. Register maps differ per machine, connectivity drops, and a bad write can affect a running line. The team was small, the client had to run on mobile and desktop, and the people using it are technicians rather than developers.",
      ],
      build: [
        "Built the Modbus TCP polling layer that reads and writes holding and input registers, with an explicit register map for each machine.",
        "Connected remote sites through encrypted VPN tunnels and industrial gateways, so no PLC needs a public IP address.",
        "Built the Node.js service that schedules polls, normalises values, streams updates over WebSockets, and stores history and audit logs on AWS.",
        "Built the Flutter dashboard used by operators and field technicians: live gauges, trends, alarm thresholds, and a device list.",
      ],
      decisions: [
        {
          title: "VPN over public exposure",
          body: "Routing through an encrypted tunnel is slower to set up than forwarding a port to a PLC, but it keeps every machine off the public internet and leaves one controlled path in. For industrial equipment, that trade is not close.",
        },
        {
          title: "Explicit register maps over auto-discovery",
          body: "Discovery looks elegant in a demo. In a factory, a wrong guess can write to the wrong coil. Register maps are slower to author, but they are reviewable, versionable, and safe.",
        },
        {
          title: "One Flutter codebase over separate native apps",
          body: "The team was small. A single codebase for Android, iOS, and desktop kept behaviour consistent and made field fixes cheaper to ship.",
        },
      ],
      outcome: [
        "The platform is in active use at PCS. Operators can monitor live machine values, trends, and alarms from mobile or desktop, and technicians can reach remote PLCs without a site visit.",
        "Telemetry from remote sites is available in one place instead of being read machine by machine.",
      ],
      reflection: [
        "If I rebuilt it, I would start with a simulated PLC and an automated integration suite. Most of the hard bugs lived in timing and register mapping, not in the UI.",
        "I would also version register maps as data, with a migration path, instead of treating them as configuration.",
      ],
    },
  },
  {
    slug: "tellme",
    number: "02",
    title: "TellMe",
    cardTitle: "A real-time messenger across mobile and web",
    shortTitle: "TellMe",
    tagline: "Chat that stays in sync between an Android app and a browser.",
    summary:
      "A full-stack messaging product built with Flutter, Firebase, React, and WebSockets. Live conversations, presence, media, and push notifications across two clients.",
    year: "2025",
    role: "Solo developer",
    timeline: "2025",
    surface: "Android, web",
    status: "Live demo",
    stack: ["Flutter", "Firebase", "React", "Node.js", "Socket.IO"],
    visual: "tellme",
    visualNote: "Interface wireframe. The live web client is linked below.",
    cover: null,
    gallery: [],
    links: [
      {
        label: "Live web client",
        href: "https://tellme-frontend.vercel.app/",
        external: true,
      },
      {
        label: "Mobile repository",
        href: "https://github.com/SKYadav-2250/Tellme-app",
        external: true,
      },
      {
        label: "Web repository",
        href: "https://github.com/SKYadav-2250/Tellme-frontend",
        external: true,
      },
    ],
    featured: true,
    sections: {
      overview: [
        "TellMe is a real-time messaging product I built to work through the full stack: a Flutter client, a React web client, Firebase for auth and messaging, and a Node/Express service for the web side.",
      ],
      problem: [
        "Most messenger demos stop at sending a message. I wanted presence, delivery state, media, push notifications, and a web client that stayed in sync with the phone. Those are the parts that make chat feel real, and they are where most of the engineering lives.",
      ],
      constraints: [
        "A solo project with no backend team and a limited Firebase budget. The app had to work on slow Android devices and survive a lost connection without losing the conversation.",
      ],
      build: [
        "Flutter app with Firebase Auth, Firestore listeners, FCM push notifications, and a local SQLite/Hive cache for recent messages.",
        "React web client backed by Express and Socket.IO, with JWT sessions for the browser.",
        "Optimistic message rendering with delivery states, presence indicators, and image sharing.",
      ],
      decisions: [
        {
          title: "Real-time listeners over polling",
          body: "Firestore listeners cost less to operate than a polling loop and give instant updates, at the price of being careful with query shape and listener cleanup.",
        },
        {
          title: "Optimistic UI with a local cache",
          body: "Messages appear immediately and reconcile when the server confirms. It makes a slow network feel usable, but it forces you to handle duplicates and failed sends honestly.",
        },
        {
          title: "A separate web client over a wrapped mobile build",
          body: "The web app needed a different layout and session model. A shared backend was simpler than pretending one UI could serve both screens.",
        },
      ],
      outcome: [
        "TellMe runs as a working Android app and a live web client. Conversations sync in real time across both, with push notifications when the app is in the background.",
      ],
      reflection: [
        "The next step is end-to-end encryption and a proper message store. Firestore is excellent for a prototype, but a long-lived chat product needs clearer ownership of message history.",
      ],
    },
  },
  {
    slug: "ophiz",
    number: "03",
    title: "Ophiz",
    cardTitle: "A commercial Flutter app, shipped to Google Play",
    shortTitle: "Ophiz",
    tagline: "Production mobile work at TerraBiz, from feature modules to release.",
    summary:
      "A commercial Flutter application published on Google Play. I worked on the production app as a Flutter intern, building feature modules with BLoC and taking part in the release process.",
    year: "2025",
    role: "Flutter developer intern",
    timeline: "2025",
    surface: "Android",
    status: "Live on Google Play",
    stack: ["Flutter", "Dart", "BLoC", "REST", "Play Console"],
    visual: "ophiz",
    visualNote: "Product illustration. The store listing is available on request.",
    cover: null,
    gallery: [],
    links: [],
    featured: true,
    sections: {
      overview: [
        "Ophiz is a commercial Flutter application published on Google Play. I joined TerraBiz Tech as a Flutter intern and worked on the production app through its release cycle.",
      ],
      problem: [
        "The app needed predictable state management and a release process that could survive real users. It also had to handle unreliable networks and API errors without trapping people in broken screens.",
      ],
      constraints: [
        "A production app with real users, Play Store review, and an existing codebase. Changes had to fit the team's architecture and ship without breaking live behaviour.",
      ],
      build: [
        "Implemented BLoC-based state management across feature modules, separating events, state, and UI.",
        "Integrated REST endpoints with JSON serialisation and offline token caching.",
        "Worked through Google Play Console release tracks, app bundle signing, and production build checks.",
        "Added error and empty states for failed requests and offline conditions.",
      ],
      decisions: [
        {
          title: "BLoC over ad-hoc state",
          body: "The app had grown past the point where setState was honest. BLoC made state transitions testable and kept widgets dumb.",
        },
        {
          title: "Cache the session, not the whole app",
          body: "Offline token caching kept people signed in through bad networks without pretending stale data was fresh.",
        },
      ],
      outcome: [
        "Ophiz is live on Google Play. The release moved through internal testing, closed tracks, and production, and the feature modules stayed maintainable for the team.",
      ],
      reflection: [
        "I would add widget and integration tests earlier. The architecture was testable, but the test suite did not keep up with the feature work.",
      ],
    },
  },
  {
    slug: "koshis",
    number: "04",
    title: "KOSHIS Engine",
    cardTitle: "Event registration and schedules for campus festivals",
    shortTitle: "KOSHIS",
    tagline: "One place for campus events instead of posters and group chats.",
    summary:
      "A Flutter app for PCTE campus events: registration, schedules, categories, digital passes, and announcements.",
    year: "2024",
    role: "Mobile developer",
    timeline: "2024",
    surface: "Android",
    status: "Campus project",
    stack: ["Flutter", "Dart", "Provider", "REST"],
    visual: "koshis",
    visualNote: "Event identity plate.",
    cover: null,
    gallery: [],
    links: [
      {
        label: "Source code",
        href: "https://github.com/SKYadav-2250/pcte_event_management",
        external: true,
      },
    ],
    featured: false,
    sections: {
      overview: [
        "KOSHIS Engine is a Flutter app for campus events at PCTE Group of Institutes: registration, schedules, categories, and announcements in one place.",
      ],
      problem: [
        "Event information was spread across posters, messages, and word of mouth. Students missed schedule changes, and organisers had no single view of registrations.",
      ],
      constraints: [
        "A student project with one developer, varying Android devices, and a short event timeline.",
      ],
      build: [
        "Flutter app with Provider state management, an event catalogue, filters, and bookmarks.",
        "Registration flow with digital passes and a schedule view.",
        "Push announcements for schedule changes.",
      ],
      decisions: [
        {
          title: "Provider over a heavier architecture",
          body: "The app was small and the team was one person. Provider kept the state readable without ceremony.",
        },
      ],
      outcome: [
        "The app gave students one place to browse events and gave organisers a digital registration flow. It was used for campus technical events.",
      ],
      reflection: [
        "A real backend with organiser roles would have made the app more useful after the event. The next version should treat event staff as users too.",
      ],
    },
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
