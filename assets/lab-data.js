export const labData = {
  "tracks": [
    {
      "id": "github",
      "title": "GitHub profile & repository",
      "intro": "Build a credible, understandable portfolio. Public code is optional; never publish coursework, client code, credentials or private data without permission.",
      "guide": "https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume",
      "tasks": [
        {
          "id": "advanced-github-1",
          "title": "Profile identity",
          "how": "Choose a readable username and accurate bio; add a safe contact link and review email visibility."
        },
        {
          "id": "advanced-github-2",
          "title": "Account security",
          "how": "Enable strong authentication and review access tokens, recovery methods and commit email privacy."
        },
        {
          "id": "advanced-github-3",
          "title": "Profile README",
          "how": "Create a public repository named exactly like your username with a README.md; introduce your interests and link selected work. This is optional."
        },
        {
          "id": "advanced-github-4",
          "title": "Pinned repositories",
          "how": "Pin a small selection of relevant repositories or gists; include work you understand and have permission to show."
        },
        {
          "id": "advanced-github-5",
          "title": "Repository description and topics",
          "how": "Use a descriptive title, concise purpose, relevant topics and a valid homepage link if appropriate."
        },
        {
          "id": "advanced-github-6",
          "title": "Project README",
          "how": "Describe the problem, features, your role, prerequisites, installation, usage, example output and limitations."
        },
        {
          "id": "advanced-github-7",
          "title": "Reproducibility and testing",
          "how": "Include dependency/version instructions, sample inputs without private information, and meaningful tests or reproducible checks."
        },
        {
          "id": "advanced-github-8",
          "title": "License and attribution",
          "how": "Check rights before adding a license. Credit collaborators, libraries, data and adapted code."
        },
        {
          "id": "advanced-github-9",
          "title": "Repository hygiene",
          "how": "Use meaningful commit messages, a suitable .gitignore and organized folders. Never commit tokens; revoke exposed secrets."
        },
        {
          "id": "advanced-github-10",
          "title": "Review a project as a visitor",
          "how": "Try the instructions in a clean environment and check public links and accessibility. Describe AI-assisted contributions honestly."
        }
      ]
    },
    {
      "id": "research",
      "title": "Academic & research profile",
      "intro": "For students exploring research, postgraduate study and early-career researchers. You do not need publications to begin, and citation counts are not a measure of personal worth.",
      "guide": "https://info.orcid.org/researchers/",
      "tasks": [
        {
          "id": "advanced-research-1",
          "title": "Research identity and interests",
          "how": "Write an accurate academic bio with your current affiliation, research topics and methods; do not claim degrees not yet awarded."
        },
        {
          "id": "advanced-research-2",
          "title": "ORCID iD",
          "how": "If participating in research, register a free persistent identifier, set visibility preferences and retain access after graduation."
        },
        {
          "id": "advanced-research-3",
          "title": "ORCID record",
          "how": "Add accurate affiliations, works and funding where relevant; review permissions and use identifiers for disambiguation."
        },
        {
          "id": "advanced-research-4",
          "title": "Google Scholar profile",
          "how": "If you have indexed scholarly work, review author matches, duplicates, affiliation and visibility. No publications yet? Mark not applicable."
        },
        {
          "id": "advanced-research-5",
          "title": "Publication and preprint list",
          "how": "Separate peer-reviewed publications, preprints, posters, theses and work in progress. Link DOI or authorized repository copies."
        },
        {
          "id": "advanced-research-6",
          "title": "Author identity across databases",
          "how": "Where applicable, review Semantic Scholar, OpenAlex, Scopus or Web of Science author records for incorrect matches."
        },
        {
          "id": "advanced-research-7",
          "title": "ResearchGate or academic network",
          "how": "Optional: share permitted links and network professionally; respect publisher copyright and institutional policies."
        },
        {
          "id": "advanced-research-8",
          "title": "Research artifacts and reproducibility",
          "how": "Document permitted code, data, methods and limitations; obtain appropriate consent and respect ethics and licensing."
        },
        {
          "id": "advanced-research-9",
          "title": "Academic CV and research portfolio",
          "how": "Include education, research experience, outputs, presentations, service and grants accurately; use consistent citation formats."
        },
        {
          "id": "advanced-research-10",
          "title": "Research integrity and maintenance",
          "how": "Check authorship, metadata, retractions/corrections, conflicts and permissions. Review records periodically; never inflate citation metrics."
        }
      ]
    }
  ],
  "prompts": [
    [
      "LinkedIn headline",
      "Give three accurate headline options for a [career stage] targeting [field]. Use only [verified skills/projects]. Explain what each emphasizes. Do not invent employers, titles or expertise."
    ],
    [
      "LinkedIn About section",
      "Review my redacted draft [text]. Suggest a concise introduction, evidence of skills, and a realistic learning goal. Flag unsupported claims; preserve my voice."
    ],
    [
      "CV review",
      "Review this redacted CV against [public role description]. Identify missing evidence, clarity issues and formatting problems. Suggest edits using only facts supplied; never invent metrics or employment."
    ],
    [
      "CV project bullets",
      "Turn [project details and my role] into three concise accomplishment bullets. Distinguish measured outcomes from qualitative results. Ask for missing facts instead of inventing them."
    ],
    [
      "Portfolio review",
      "Act as a constructive reviewer of [public project description]. Evaluate problem, method, evidence, accessibility, limitations and clarity. Give a prioritized improvement plan, not a hiring prediction."
    ],
    [
      "Project case study",
      "Help organize [approved project facts] into problem, role, approach, outcomes and limitations. Clearly mark missing details and suggest visuals I can legally share."
    ],
    [
      "GitHub profile README",
      "Review [public README text] for readability, truthful claims, project links and accessibility. Suggest a brief revision without adding badges, inflated titles or private contact details."
    ],
    [
      "Repository README",
      "Review [public repository README] and [verified project details]. Propose sections for purpose, setup, usage, tests, license and limitations. Mark commands that need human verification; do not invent working features."
    ],
    [
      "Research biography",
      "Review [redacted academic bio] for accurate affiliation, research interests and publication status. Keep preprints separate from peer-reviewed work and do not invent citations or credentials."
    ],
    [
      "Technical article review",
      "Review [article draft] for technical accuracy, clarity, originality, citations and reproducibility. Flag unverifiable claims and suggest improvements. Do not generate fake references."
    ]
  ],
  "examples": [
    [
      "LinkedIn headline",
      "AI Expert | Future CEO | Passionate about everything",
      "Final-year CS student | Python and SQL | Building data analysis projects",
      "The revision names a real career stage, skills and evidence instead of inflated titles."
    ],
    [
      "LinkedIn About",
      "I am a hardworking person seeking a challenging job.",
      "I study computer science and enjoy turning data into understandable visualizations. In a course project I built a dashboard using public transport data. I am learning SQL and looking for an internship where I can improve my analytical skills.",
      "Specific examples help readers understand the person's interests and actual experience."
    ],
    [
      "CV project bullet",
      "Worked on a dashboard project with AI.",
      "Built a Power BI dashboard for a course project using a public dataset; cleaned missing values and documented assumptions. Collaborated with two classmates.",
      "It identifies contributions and scope without inventing impact metrics."
    ],
    [
      "GitHub profile bio",
      "Full-stack guru. Check all my repos.",
      "Computer science student exploring web development. Selected projects include a task tracker and an accessible portfolio prototype.",
      "The wording is honest and points toward relevant work."
    ],
    [
      "Repository README",
      "My project. Run it. Thanks.",
      "Expense tracker — classroom prototype. Purpose: categorize sample expenses. Setup: see requirements and run instructions. Includes synthetic example data, tests and known limitations.",
      "A visitor can understand the project and find the evidence needed to reproduce it. Verify actual commands before publication."
    ],
    [
      "Academic biography",
      "Renowned researcher with many publications in AI.",
      "Master’s student exploring data quality. Completed a literature review and presented a research proposal in a university seminar. No peer-reviewed publications yet.",
      "This respects the distinction between training, presentations and published research."
    ]
  ],
  "cases": [
    {
      "title": "Data analyst internship",
      "role": "The fictional role needs SQL, clear visualization and a reproducible work sample.",
      "a": [
        "Candidate A",
        "Lists SQL, Python and Power BI as expert skills; provides a certificate list but no project description. A dashboard screenshot has no dataset or explanation."
      ],
      "b": [
        "Candidate B",
        "Describes a course dashboard, links a permitted synthetic dataset, explains cleaning decisions and includes limitations. Lists SQL as an intermediate skill."
      ],
      "opts": [
        "A — credentials alone establish fit",
        "B — more relevant, explainable evidence",
        "Neither — only paid experience matters"
      ],
      "correct": 1,
      "why": "B offers evidence aligned with the role. A may also have skills, but the profile does not demonstrate them. A real recruiter would ask both candidates for clarification and use a consistent job-related rubric."
    },
    {
      "title": "Junior software developer",
      "role": "The fictional role needs maintainable code, collaboration and basic testing.",
      "a": [
        "Candidate A",
        "Shows one small project with setup steps, tests, accessible issue history and a clear explanation of their contribution."
      ],
      "b": [
        "Candidate B",
        "Shows many forked repositories and an impressive contribution graph but provides no explanation of changes or working examples."
      ],
      "opts": [
        "A — clearer evidence of relevant work",
        "B — more repositories always means more skill",
        "B — activity counts should decide"
      ],
      "correct": 0,
      "why": "A demonstrates maintainability and contribution. Repository counts and activity graphs are not sufficient evidence; private work and unequal access also affect public activity."
    },
    {
      "title": "Research assistant",
      "role": "The fictional role needs literature review skills and transparent methodology.",
      "a": [
        "Candidate A",
        "Claims multiple published papers but links only unpublished proposals and does not distinguish publication status."
      ],
      "b": [
        "Candidate B",
        "Has no journal papers, but shares a permitted research poster, accurately describes a literature review and documents search and inclusion criteria."
      ],
      "opts": [
        "A — more claimed papers",
        "B — clearer evidence and accurate status",
        "Reject both — no citations means no ability"
      ],
      "correct": 1,
      "why": "B supplies directly relevant, credible evidence. Publication counts are not necessary for entry-level research work. Ask for an equivalent work sample if public materials are unavailable."
    }
  ],
  "quizzes": [
    [
      "Digital footprint",
      "Your university email will expire after graduation. What should you do? ",
      [
        "Publish your personal phone number",
        "Set a lasting professional contact address and update links",
        "Use a friend's address"
      ],
      1,
      "A stable contact address supports continuity without revealing unnecessary private information."
    ],
    [
      "Privacy",
      "A public GitHub repo accidentally contains an API key. What is the first action?",
      [
        "Delete the visible line only",
        "Ignore it if there are no stars",
        "Revoke or rotate the exposed key, then clean history and review exposure"
      ],
      2,
      "Removing a line does not invalidate a leaked credential."
    ],
    [
      "Credentials",
      "You completed an online course, but the issuer does not call it a professional certification.",
      [
        "List it accurately as course completion",
        "Claim professional certification",
        "Invent a credential number"
      ],
      0,
      "Distinguish course completion from an assessed professional credential."
    ],
    [
      "Responsible AI",
      "AI proposes an impressive project result you never measured.",
      [
        "Use it if it sounds realistic",
        "Remove it or replace it with a verified result",
        "Add it to your CV but not LinkedIn"
      ],
      1,
      "All achievement claims should be supported by evidence."
    ],
    [
      "Open source",
      "You want to publish a team assignment.",
      [
        "Publish it under your own name",
        "Assume all coursework is open source",
        "Check university rules, teammates' consent and rights before publishing"
      ],
      2,
      "Respect confidentiality, authorship and copyright."
    ],
    [
      "Academic profiles",
      "Google Scholar suggests a paper by someone with your name.",
      [
        "Reject the incorrect match",
        "Accept it to improve your metrics",
        "Ask AI to change the authors"
      ],
      0,
      "Identity disambiguation matters more than citation counts."
    ],
    [
      "Networking",
      "What is a constructive first message to a professional?",
      [
        "Send a generic job request to everyone",
        "Introduce yourself and mention a specific shared interest",
        "Demand a referral"
      ],
      1,
      "Respectful, specific communication is more meaningful than mass outreach."
    ],
    [
      "Student benefits",
      "A student cloud offer has a limited credit balance.",
      [
        "Ignore quotas",
        "Assume it stays free forever",
        "Check eligibility, limits, expiration and billing before using it"
      ],
      2,
      "Offers change; monitor resource consumption and terms."
    ]
  ],
  "challenges": [
    [
      "15 min",
      "Digital footprint check",
      "Search your own name privately; note two changes you want to make. Do not share search results with classmates.",
      "A private action list with one privacy decision."
    ],
    [
      "20 min",
      "Rewrite a headline",
      "Draft two alternatives using your current stage, a relevant skill and evidence; ask a peer which is clearest.",
      "One verified, concise headline."
    ],
    [
      "30 min",
      "Project evidence card",
      "Choose a permitted project; write problem, role, method, result and limitations.",
      "A short portfolio entry with a safe link or private sample."
    ],
    [
      "30 min",
      "README review",
      "Ask a peer to follow setup instructions for a public or local sample repo; note what failed.",
      "A corrected README or improvement issue."
    ],
    [
      "20 min",
      "Community exploration",
      "Find a relevant chapter or ambassador initiative; check official eligibility and current activity.",
      "A source link, date checked and next action; no requirement to join."
    ],
    [
      "20 min",
      "Research identity audit",
      "For a real or fictional academic profile, distinguish research interests, preprints and peer-reviewed works.",
      "An accurate academic bio or annotated fictional example."
    ]
  ],
  "benefits": [
    [
      "GitHub Student Developer Pack",
      "https://education.github.com/pack",
      "Verified students; eligibility and partner benefits vary. Check dated proof of enrollment and individual offer terms.",
      "Developer tools"
    ],
    [
      "Azure for Students",
      "https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0170p",
      "Eligible higher-education students; official offer describes $100 credit for 12 months without a credit card. Review limits, geography and renewal conditions.",
      "Cloud"
    ],
    [
      "JetBrains Student Pack",
      "https://www.jetbrains.com/academy/student-pack/",
      "Free educational IDE access for eligible students; verify status and usage restrictions. Not a commercial license.",
      "Developer tools"
    ],
    [
      "GDG on Campus",
      "https://gdg.community.dev/",
      "Find a campus chapter and its events. Ask the chapter about student leadership roles; applications depend on location.",
      "Community leadership"
    ],
    [
      "IEEE Student Branches",
      "https://www.comsoc.org/engagement-community/chapters/directory?country=LB",
      "Find branches and ask your university about membership, costs and volunteering; not necessarily free.",
      "Community leadership"
    ],
    [
      "ZAKA Ambassadors Program",
      "https://platform.zaka.ai/programs/6ac49ddf6e781da9a14a9e41",
      "AI community and ambassador initiative for students and other enthusiasts. Official program page available; verify current intake directly.",
      "Ambassador"
    ],
    [
      "Semicolon Security",
      "https://semsec.org/",
      "Lebanon cybersecurity community. Ask organizers about ambassador eligibility and current intake; open applications not verified.",
      "Ambassador"
    ],
    [
      "Figma Education",
      "https://www.figma.com/education/",
      "Free Education plan subject to education verification. Official details reviewed 2026-12-15.",
      "Student benefits"
    ],
    [
      "Notion for Education",
      "https://www.notion.com/help/notion-for-education",
      "Education plans for eligible students and student organizations; verify current conditions. Official details reviewed 2026-12-15.",
      "Student benefits"
    ],
    [
      "Autodesk Education",
      "https://www.autodesk.com/support/account/education/students-educators/overview",
      "Eligible students can access educational software for one year; verify licensing and renewal. Official details reviewed 2026-12-15.",
      "Student benefits"
    ],
    [
      "JetBrains graduation discount",
      "https://sales.jetbrains.com/hc/en-gb/articles/11564686450322-Are-there-any-special-offers-for-students-upon-graduation",
      "Official 40% graduation discount for eligible student license holders purchasing a personal subscription; check terms. Official details reviewed 2026-12-15.",
      "Discounts"
    ],
    [
      "Coursera financial aid",
      "https://www.coursera.support/s/article/learner-000001455?language=en_US",
      "Financial aid for learners who cannot afford eligible paid content. Amount and availability vary; not automatically free. Official details reviewed 2026-12-15.",
      "Scholarships & financial aid"
    ],
    [
      "DAAD scholarship database",
      "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/",
      "Discover funding for international students and researchers; confirm country, degree and deadlines per listing. Official details reviewed 2026-12-15.",
      "Scholarships & financial aid"
    ],
    [
      "Erasmus Mundus Joint Masters",
      "https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters",
      "Joint master’s programs with scholarships for selected applicants; check each consortium. Official details reviewed 2026-12-15.",
      "Scholarships & financial aid"
    ],
    [
      "GitHub Campus Experts",
      "https://github.com/education/students/campus-expert",
      "Campus technical community leadership and training; verify application dates and eligibility. Official details reviewed 2026-12-15.",
      "Ambassadors & leadership"
    ],
    [
      "Microsoft Student Ambassadors",
      "https://learn.microsoft.com/en-us/training/student-hub/become-a-student-ambassador",
      "Explore the official student ambassador pathway and current participation instructions. Official details reviewed 2026-12-15.",
      "Ambassadors & leadership"
    ],
    [
      "Google Developer Groups on Campus",
      "https://developers.google.com/community/",
      "Find campus communities and ask chapter organizers about leadership opportunities. Official details reviewed 2026-12-15.",
      "Ambassadors & leadership"
    ]
  ]
};
