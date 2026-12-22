/**
 * Complete profile & project configuration for Keerthi Vasan V K (v2).
 * College: New Horizon College of Engineering, Bangalore.
 */
window.PORTFOLIO_V2_CONFIG = {
  identity: {
    name: "Keerthi Vasan V K",
    initials: "KV",
    role: "Computer Science & Engineering Student",
    college: "New Horizon College of Engineering, Bangalore",
    location: "Bangalore, India",
    availability: "Open to AI Systems, Full-Stack & Cybersecurity Internships",
    cgpa: "9.6",
    email: "vasankeerthi0543@gmail.com",
    phone: "+91 7200796260",
    githubHandle: "KeerthiVasan077-web"
  },
  links: {
    github: "https://github.com/KeerthiVasan077-web",
    linkedin: "https://www.linkedin.com/in/keerthi-vasan-v-k-59598a351",
    resumePdf: ""
  },
  projects: [
    {
      id: "aegis",
      num: "01",
      domain: "AIOPS & CRYPTOGRAPHIC SECURITY",
      title: "Aegis — Privacy-First AIOps Observability Platform",
      summary:
        "Two-tier, privacy-first AIOps observability and incident-intelligence platform designed for regulated fintech infrastructure.",
      points: [
        "Engineered a local collector pipeline that scrubs sensitive data and enforces a default-deny metadata allow-list prior to egress.",
        "Guaranteed zero-loss outage recovery through a durable SQLite outbox with idempotent retries.",
        "Backed every transmission with exact-byte SHA-256 egress proofs and hash-chained audit logs."
      ],
      stack: ["Python", "FastAPI", "SQLite", "React", "NetworkX", "HTTPS/TLS", "SHA-256"],
      svg: `
        <svg viewBox="0 0 320 190" fill="none" aria-hidden="true">
          <rect x="14" y="22" width="90" height="48" rx="4" stroke="#111214" stroke-width="1.5" fill="#ffffff"/>
          <text x="59" y="43" text-anchor="middle" fill="#111214" font-family="DM Mono" font-size="9.5" font-weight="500">COLLECTOR</text>
          <text x="59" y="58" text-anchor="middle" fill="#d9480f" font-family="DM Mono" font-size="8">Allow-List</text>

          <rect x="116" y="72" width="90" height="48" rx="4" stroke="#111214" stroke-width="1.5" fill="#ffffff"/>
          <text x="161" y="93" text-anchor="middle" fill="#111214" font-family="DM Mono" font-size="9.5" font-weight="500">SQLITE OUTBOX</text>
          <text x="161" y="108" text-anchor="middle" fill="#0b6e4f" font-family="DM Mono" font-size="8">Idempotent</text>

          <rect x="216" y="122" width="90" height="48" rx="4" stroke="#111214" stroke-width="1.5" fill="#ffffff"/>
          <text x="261" y="143" text-anchor="middle" fill="#111214" font-family="DM Mono" font-size="9.5" font-weight="500">AUDIT CHAIN</text>
          <text x="261" y="158" text-anchor="middle" fill="#d9480f" font-family="DM Mono" font-size="8">SHA-256 Proof</text>

          <path class="svg-flow" d="M104 46 C140 46, 130 96, 116 96" stroke="#d9480f" stroke-width="1.6" stroke-dasharray="5 4"/>
          <path class="svg-flow" d="M206 96 C238 96, 238 146, 216 146" stroke="#0b6e4f" stroke-width="1.6" stroke-dasharray="5 4"/>
        </svg>`
    },
    {
      id: "applypilot",
      num: "02",
      domain: "FULL-STACK EDTECH PRODUCT",
      title: "ApplyPilot — Internship Discovery & Application Tracker",
      summary:
        "Student-focused EdTech and career platform evaluating internship opportunities against academic profiles, eligibility criteria, and skill gaps.",
      points: [
        "Built a responsive React dashboard paired with a Python REST API backend for real-time eligibility scoring.",
        "Automated eligibility-matching workflow surfacing concrete skill gaps and application readiness.",
        "Delivered MongoDB-backed application tracking, status/notes updates, a review queue, and analytics views."
      ],
      stack: ["React", "Python", "MongoDB", "REST APIs"],
      svg: `
        <svg viewBox="0 0 320 190" fill="none" aria-hidden="true">
          <rect x="20" y="18" width="280" height="154" rx="6" stroke="#111214" stroke-width="1.5" fill="#ffffff"/>
          <rect x="34" y="34" width="112" height="24" rx="4" fill="#e6f4ef" stroke="#0b6e4f"/>
          <text x="90" y="50" text-anchor="middle" fill="#0b6e4f" font-family="DM Mono" font-size="9">ELIGIBILITY: 92%</text>
          <rect x="156" y="34" width="130" height="24" rx="4" fill="#fdece5" stroke="#d9480f"/>
          <text x="221" y="50" text-anchor="middle" fill="#d9480f" font-family="DM Mono" font-size="9">REVIEW QUEUE</text>
          <rect x="34" y="72" width="252" height="24" rx="4" fill="#f4f1ea" stroke="#d5cfc2"/>
          <rect x="44" y="80" width="98" height="8" rx="2" fill="#0b6e4f"/>
          <rect x="34" y="106" width="252" height="24" rx="4" fill="#f4f1ea" stroke="#d5cfc2"/>
          <rect x="44" y="114" width="146" height="8" rx="2" fill="#d9480f"/>
          <rect x="34" y="140" width="252" height="18" rx="4" fill="#f4f1ea" stroke="#d5cfc2"/>
        </svg>`
    },
    {
      id: "sw27",
      num: "03",
      domain: "GEOSPATIAL TELECOM ANALYTICS",
      title: "Rural Connectivity & Capacity Gap Mapper (SW-27)",
      summary:
        "End-to-end geospatial web application implementing the Department of Telecommunications (DoT) Audit & Open Geospatial Framework.",
      points: [
        "Modeled and optimized Zero-Signal Tribal Blackspots and High-Population Capacity Bottlenecks across rural India.",
        "Combined WorldPop 100m demographic grids with OpenCellID 4G/5G NR tower and OpenStreetMap datasets.",
        "Built array-based geoprocessing and spatial intersection pipelines using Python and Shapely."
      ],
      stack: ["Python", "Shapely", "WorldPop 100m", "OpenCellID", "OpenStreetMap"],
      svg: `
        <svg viewBox="0 0 320 190" fill="none" aria-hidden="true">
          <circle cx="112" cy="90" r="52" stroke="#0b6e4f" stroke-width="1.4" stroke-dasharray="4 4" fill="rgba(11,110,79,0.06)"/>
          <circle cx="112" cy="90" r="5" fill="#0b6e4f"/>
          <circle cx="206" cy="106" r="46" stroke="#111214" stroke-width="1.4" stroke-dasharray="4 4" fill="rgba(17,18,20,0.04)"/>
          <circle cx="206" cy="106" r="5" fill="#111214"/>
          <circle cx="158" cy="60" r="22" stroke="#d9480f" stroke-width="1.6" fill="rgba(217,72,15,0.1)"/>
          <text x="158" y="63" text-anchor="middle" fill="#d9480f" font-family="DM Mono" font-size="8.5" font-weight="500">GAP</text>
          <text x="160" y="172" text-anchor="middle" fill="#4a4e54" font-family="DM Mono" font-size="8.5">4G/5G NR + WORLDPOP 100M</text>
        </svg>`
    }
  ],
  certificates: [
    {
      id: "cicada-2026",
      issuer: "Atria Institute of Technology, Bengaluru",
      status: "Participated",
      duration: "20–21 Nov 2026",
      title: "CICADA Inter-Collegiate Tech Fest Hackathon",
      description: "Participated in the 2-day inter-collegiate hackathon conducted during CICADA Tech Fest.",
      eventBrief:
        "2-day inter-collegiate hackathon at Atria Institute of Technology (Bengaluru) focused on rapid prototyping, collaborative system architecture, and live technical execution under sprint deadlines.",
      certId: "Atria CICADA 2026",
      fileUrl: "./certificates/cicada-hackathon-atria-2026.jpg"
    },
    {
      id: "nhce-vapt-2026",
      issuer: "New Horizon College of Engineering (CSE)",
      status: "Completed",
      duration: "13 Nov 2026",
      title: "Cybersecurity Fundamentals & VAPT Workshop",
      description: "One-day technical workshop on Cybersecurity Fundamentals and Vulnerability Assessment & Penetration Testing.",
      eventBrief:
        "Organised by the Department of Computer Science & Engineering at NHCE, Bangalore. Covered practical vulnerability assessment, penetration testing workflows, and defensive security fundamentals.",
      certId: "cybersecurity-2026-308ea0",
      fileUrl: "./certificates/nhce-cybersecurity-vapt-2026.jpg"
    },
    {
      id: "wcc-launchpad-2026",
      issuer: "WeCodeCoders × inkloom.",
      status: "Participated",
      duration: "4–5 Oct 2026",
      title: "WCC Launchpad 30 — National Online Hackathon",
      description: "Team NextGenCoders — Contributed on Frontend building the opportunity analysis & skill-match page.",
      eventBrief:
        "National-level online hackathon (4–5 Oct 2026). As Frontend contributor for Team NextGenCoders, built the opportunity analysis interface displaying expected vs. actual skills and match scoring.",
      certId: "L30-6JTSWB (wecodecoders.in/verify/L30-6JTSWB)",
      fileUrl: "./certificates/wcc-launchpad-30-2026.jpg"
    },
    {
      id: "nhce-sih-2026",
      issuer: "NHCE Bangalore · IIC & NHIIE",
      status: "Participated",
      duration: "10 Sep 2026",
      title: "Internal Smart India Hackathon 2026",
      description: "Active participant representing USN 1NH25CS611-T in the Internal SIH 2026 at NHCE Bangalore.",
      eventBrief:
        "Organised by New Horizon College of Engineering in association with Institution's Innovation Council (IIC) & NHIIE for Smart India Hackathon 2026 problem scoping and technical pitching.",
      certId: "internal-sih-2026-9e0124",
      fileUrl: "./certificates/nhce-internal-sih-2026.jpg"
    },
    {
      id: "cisco-python",
      issuer: "Cisco Networking Academy",
      status: "Verified · Completed",
      duration: "18 Dec 2026 · 40h",
      title: "Python Essentials 2 (Advanced Python)",
      description: "Intermediate-to-advanced Python programming covering OOP, modules, packages, exception handling, and file processing.",
      eventBrief:
        "Completed Python Essentials 2 offered by Python Institute through Cisco Networking Academy on 18 Dec 2026. Verified digital badge and official certificate covering OOP, modules, and file I/O.",
      certId: "98fc1e2f-465b-4816-b675-fb9135fdc2d6",
      previewImg: "./certificates/cisco-python-essentials-2-badge.png",
      fileUrl: "./certificates/cisco-python-essentials-2.pdf"
    },
    {
      id: "nptel-se",
      issuer: "NPTEL · IIT (ISM) Dhanbad",
      status: "Elite · 81%",
      duration: "Jul–Oct 2026 · 12 Weeks",
      title: "Introduction to Software Engineering",
      description: "A Road Map to Reliable Software Development and Maintenance—25/25 Assignments, 55.5/75 Proctored Exam (81% Consolidated).",
      eventBrief:
        "Awarded NPTEL Elite Online Certification (4 credits recommended) out of 1,357 registered candidates: 25/25 in Online Assignments and 55.5/75 in the Proctored Exam (81% consolidated score).",
      certId: "NPTEL26MA80S452105573",
      previewImg: "./certificates/nptel-software-engineering-2026.jpg",
      fileUrl: "./certificates/nptel-software-engineering-2026.jpg"
    },
    {
      id: "tryhackme-cyber",
      issuer: "TryHackMe",
      status: "In Progress",
      duration: "Hands-On Lab",
      title: "Introduction to Cybersecurity",
      description: "Practical training in defensive security, offensive security, network security, and cyber threat fundamentals.",
      eventBrief:
        "Ongoing hands-on cybersecurity labs covering defensive monitoring, offensive fundamentals, and network security concepts.",
      certId: "TryHackMe",
      fileUrl: ""
    }
  ]
};
