/* YOUR EDITABLE CONTENT
   Put files in assets/photos, assets/projects or assets/certificates.
   Set src/image/file to a relative path, e.g. "assets/photos/portrait.jpg".
   Empty paths show placeholders. Add your actual role, dates and reflections.
   Set visible: false on any project to hide it without deleting its content. */

const PORTFOLIO = {
  introduction: {
    label: "TEMASEK POLYTECHNIC", name: "Fu Chuanxin", subtitle: "Year 3 Big Data & Analytics student",
    image: "assets/photos/Introduction_Image.jpg", imageAlt: "Portrait of me",
    paragraphs: [
      "I’m Chuanxin, a Big Data & Analytics student who loves exploring data, building visual solutions, and tackling new challenges. This portfolio showcases my projects, skills, competitions, and experiences.",
      "Growing up watching YouTube and dramas on Netflix, I used to wonder how those platforms always knew exactly what I’d enjoy next—I genuinely thought there was a person behind the screen remembering my favourite princess movies! Learning that it was actually driven by algorithms and data sparked a fascination that led me to where I am today.",
      "I’m a curious, hands-on, and detail-oriented problem solver who loves bringing ideas to life—whether that’s designing intuitive dashboards in Power BI and Tableau, streamlining workflows with Python and SQL, leading student initiatives on campus, or working on personal crafts at home. No matter the challenge, I’m always eager to dive in, learn something new, and build solutions that make an impact.",
      ]
  },

  projects: [
  {
    id: "salary",
    visible: true,
    category: "Machine learning",
    title: "Salary Prediction",

    description:
      "Interpretable salary prediction using job characteristics.",

    image: "assets/photos/salary-shap-importance.png",
    imageAlt: "Salary prediction SHAP feature importance",

    tools: [
      "Python",
      "pandas",
      "scikit-learn",
      "SHAP"
    ],

    overview:
      "Compared Linear Regression and Decision Trees to estimate salaries from job characteristics. Used 10,073 cleaned training records and evaluated the final pruned tree on 2,000 supplied test records.",

    work: [
      "Engineered features for job roles, seniority, skills and company posting frequency.",
      "Pruned the Decision Tree to control complexity and used SHAP to explain predictions."
    ],

    evaluation:
      "Final test set: 2,000 records. Salary errors are in USD.",

    results: [
      {
        label: "R²",
        value: "0.7367",
        explanation:
          "About 73.7% of test salary variation explained."
      },
      {
        label: "RMSE",
        value: "US$17,989.58",
        explanation:
          "Penalises larger prediction errors more heavily."
      },
      {
        label: "MAE",
        value: "US$12,665.24",
        explanation:
          "Average absolute prediction error."
      }
    ],

    findings: [
      "Feature engineering raised validation R² from 0.5566 to 0.7179; pruning improved it further to 0.7870.",
      "SHAP ranked the managerial-role flag highest in average impact, with role and seniority indicators also influential."
    ],

    conclusion:
      "Feature engineering and pruning were more useful than changing the algorithm alone. The final model captured useful patterns while retaining sizeable salary prediction errors.",

    contribution: "",
    reflection: "",

    note:
      "R² measures explained variance, not prediction accuracy. SHAP describes model associations, not causal effects.",

    gallery: [
      {
        src: "assets/photos/salary-shap-importance.png",
        alt: "Top ten SHAP feature importance values",
        caption: "Average feature impact in the final model."
      },
      {
        src: "assets/photos/salary-shap-summary.png",
        alt: "SHAP summary of salary prediction features",
        caption: "SHAP summary using sampled training records."
      }
    ],

    links: []
  },

  {
    id: "ocbc",
    visible: true,
    category: "Visualisation & storytelling",
    title: "OCBC Service Analysis",

    description:
      "A Tableau dashboard examining branch and phone customer service.",

    image: "assets/photos/ocbc_dashboard.png",
    imageAlt: "OCBC service analysis dashboard",

    tools: [
      "Tableau",
      "Data visualisation",
      "Storytelling"
    ],

    overview:
      "Designed an interactive Tableau dashboard and an 11-point data story to examine customer service across branch and phone channels. The analysis focused on demand, service times, escalation rates and customer feedback.",

    work: [
      "Combined KPI cards, hourly trends, query comparisons and a branch map into one dashboard.",
      "Added channel, query and year filters, with chart selections that filter the other views.",
      "Used consistent colours, annotations and a structured narrative to communicate findings."
    ],

    findings: [
      "Customer interaction volumes peaked around 11 AM to 2 PM.",
      "Balance and transaction enquiries were a major contact driver, suggesting opportunities for self-service.",
      "Service times varied across branches, supporting targeted investigation of local workflows."
    ],

    conclusion:
      "Recommended aligning staffing with peak demand, reviewing slower branch workflows and directing routine enquiries towards self-service. The project connected analytical findings with practical service recommendations.",

    contribution: "",
    reflection: "",

    note:
      "Academic case study. The recommendations are proposals, rather than claimed operational outcomes at OCBC.",

    gallery: [
      {
        src: "assets/photos/ocbc_dashboard.png",
        alt: "Full OCBC operational insights dashboard",
        caption:
          "Dashboard overview: service demand and performance across branch and phone channels."
      }
    ],

    links: []
  },

  
  {
    id: "synth",
    visible: true,
    category: "Personal web project",
    title: "Interactive Synth",

    description:
      "Live voice effects and hand-controlled sound in the browser.",

    image: "assets/photos/Interactive Synth Image.png",
    imageAlt: "Interactive Synth interface screenshot",

    tools: [
      "HTML",
      "CSS",
      "JavaScript",
      "Web Audio API",
      "MediaPipe"
    ],

    overview:
      "I combined my love for music and technology to create a browser-based interactive synthesiser. The project uses the Web Audio API for audio processing and MediaPipe for hand tracking, allowing users to control sound effects with gestures, making live singing so much more fun!",

    work: [
      "Built the interface and interactions using HTML, CSS and JavaScript.",
      "Used the Web Audio API for microphone processing, synth notes and adjustable audio effects.",
      "Integrated MediaPipe hand tracking and refined the interaction through testing."
    ],

    findings: [],

    conclusion:
      "The project helped me to understand how computer vision and browser audio can work together in an interactive creative application.",

    contribution: "",
    reflection: "",

    note:
      "The live experiment may request microphone and camera access.",

    gallery: [
      {
        src: "assets/photos/Interactive Synth Image.png",
        alt: "Full Interactive Synth interface",
        caption:
          "Interactive Synth: voice effects, synth controls and gesture input"
      }
    ],

    links: [
      {
        label: "Open live project",
        url: "https://chuan-xin234567890.github.io/cx_interactivesynth/"
      }
    ]
  }
],
  // Categories are not proficiency rankings. Edit descriptions to match your experience.
  skills: [
    {name: "Programming & data", tools: ["Python", "SQL", "Java", "JSON", "MySQL"], description: "Programming, querying and working with structured data.", applications: ["Python: data preparation, machine learning and AWS Lambda ingestion.", "SQL and MySQL: querying, relational data and analytical views.", "JSON: reading API responses and exchanging structured data.", "Java: part of my programming toolkit; add a coursework example here."]},
    {name: "Analytics & BI", tools: ["Power BI", "DAX", "Power Query", "Tableau", "Excel", "Statistics", "Quantitative Analysis"], description: "Exploring data, building analytical calculations and presenting findings.", applications: ["Power BI, DAX and Power Query: creating and maintaining dashboards during my internship.", "Tableau: interactive dashboards and the OCBC service analysis data story.", "Excel, statistics and quantitative analysis: organising data, examining patterns and supporting analysis."]},
    {name: "Cloud & automation", tools: ["AWS", "Microsoft Azure", "Power Automate"], description: "Cloud services and workflows that connect stages of a data solution.", applications: ["AWS: Lambda, S3, Glue, Athena, Step Functions, EventBridge, CloudWatch and SNS in my energy pipeline project.", "Power Automate: supporting workflow automation in resource optimisation.", "Microsoft Azure: part of my cloud toolkit; add a specific service or coursework example here."]},
    {name: "Design & web", tools: ["HTML", "CSS", "Figma", "Axure"], description: "Planning interfaces, prototyping interactions and building web pages.", applications: ["HTML and CSS: structuring and styling Interactive Synth and this portfolio.", "Figma and Axure: interface design and prototyping; add a specific example here."]},
    {name: "Data tools & collaboration", tools: ["KNIME", "Alteryx", "GitHub"], description: "Tools for data workflows and organising project work.", applications: ["KNIME and Alteryx: part of my data workflow toolkit; add the transformations or analyses you used them for.", "GitHub: hosting project code and publishing web projects."]}
  ],
  // Each competition has a separate image collection.
  competitions: [
    {id: "vac2025", shortLabel: "SUSS 2025", 
      title: "SUSS Analytics and Visualisation Challenge 2025", 
      subtitle: "Creating an analytical dashboard for Kindra",
      year: "2025", award: "Merit Award", 
      description: "Went into the competition not knowing Tableau and learnt it from scratch during the competition. Created an analytical dashboard to visualise Kindra's data and presented our findings.", points: [], gallery: [
      {src: "assets/photos/SUSS_VAC2025.jpg", 
        alt: "SUSS VAC 2025 event photo 1", 
        caption: "SUSS VAC 2025"},

      {src: "assets/photos/SUSS_VAC2025_02.jpg", 
        alt: "SUSS VAC 2025 event photo 2", 
        caption: "SUSS VAC 2025 · Presenting Our Ideas"},

      {src: "assets/certificates/SUSS AVC 2025 - Merit Award.pdf", 
        preview: "assets/certificates/SUSS AVC 2025 - Merit Award.png",
        alt: "SUSS VAC 2025 Merit Award certificate", 
        caption: "Merit Award certificate", 
        kind: "document"}
    ], links: []},

    {
  id: "vac2026",
  shortLabel: "SUSS 2026",
  title: "SUSS Analytics and Visualisation Challenge 2026",
  subtitle: "Creating an analytical sales dashboard for Social Gifting",
  year: "2026",
  award: "Silver Award",

  description: `For the SUSS Analytics and Visualisation Challenge 2026, my team and I prepared Social Gifting’s sales data by reviewing missing values, standardising customer classifications and engineering time-based and customer features in Excel. We also categorised products using SKU prefixes in Tableau to support consistent analysis.

We then created an analytical and predictive dashboard to help Social Gifting understand sales performance, identify product and customer purchasing patterns, and explore future sales trends to support planning and decision-making.`,

  points: [],

  gallery: [
    {
      src: "assets/photos/SUSS_VAC2026_02.jpeg",
      alt: "SUSS VAC 2026 event photo 1",
      caption: "SUSS VAC 2026 · Photo 1"
    },
    {
      src: "assets/photos/SUSS_VAC2026.jpg",
      alt: "SUSS VAC 2026 event photo 2",
      caption: "SUSS VAC 2026 · Photo 2"
    },
    {
      src: "assets/certificates/SUSS AVC 2026 - Silver Award.pdf",
      preview: "assets/certificates/SUSS AVC 2026 - Silver Award.png",
      alt: "SUSS VAC 2026 Silver Award certificate",
      caption: "Silver Award certificate",
      kind: "document"
    }
  ],

  links: []
},

    {id: "nusposter", shortLabel: "NUS Poster", title: "NUS Visualisation Poster Competition", year: "2025", award: "Participation Award", 
      description: "Created an analytical poster examining the sustainability of Singapore’s blood donor community. Using Singapore Department of Statistics data, Power BI and Google Colab, we explored donation trends, donor demographics and declining youth participation. We combined these findings with survey responses about donation barriers and misconceptions, and used regression-based projections to explore possible future trends. The poster translated the analysis into a visual narrative, highlighting reliance on regular donors and recommending targeted outreach to encourage younger and first-time donors.", 
      points: [], gallery: [
      {src: "assets/certificates/NUS poster.png", 
        alt: "NUS Visualisation Poster Competition 2025 poster", 
        caption: "Competition poster", 
        kind: "document"}
    ], links: []},

    {id: "micron", 
      shortLabel: "Micron BACC", 
      title: "Micron NUS-ISE Business Analytics Case Competition", 
      year: "2026", award: "Participation", 
      description:"Contributed to a semiconductor capacity-planning case study across three manufacturing facilities. I compared projected production demand with available equipment capacity to identify bottlenecks, then explored equipment purchases, upgrades and production routing under cost and floor-space constraints. My work included capacity calculations and optimisation modelling using Python and PuLP. This experience strengthened my ability to translate operational requirements into analytical models and evaluate trade-offs between production capacity, investment and physical space.", contribution: "",
      gallery: [
          {src: "assets/photos/MicronCompetition_Image.jpg", 
          alt: "Collaborating on the Micron NUS-ISE BACC 2026 case study", 
          caption: "Working with my team on figuring out the semiconductor capacity-planning case study.", 
          kind: "image"}
      ], links: []
      // Reconcile the report's conflicting feasibility conclusions before adding a result claim.
    }
  ],

  experience: {
    organisation: "University of the Arts Singapore", role: "Business Analyst Intern", 
    dates: "March 2026 - August 2026",
    description: "Worked with academic, student, staff and HR data to support reporting and business analysis.",
    responsibilities: ["Created and improved Power BI dashboards using DAX and Power Query.", "Created and maintained SQL stored procedures and investigated data inconsistencies.", "Maintained existing dashboards and refined reports based on operational requirements."],
    tools: ["Power BI", "DAX", "Power Query", "SQL", "Microsoft Fabric", "Microsoft Azure", "Power Automate"],
    gallery: [
  {
    src: "assets/photos/NAFA_Image.jpg",
    alt: "My internship team at UAS",
    caption: "My supervisor and colleagues at UAS."
  },
  {
    src: "assets/photos/NAFA_Pilates.jpg",
    alt: "My internship at UAS",
    caption: "Pilates with the team."
  },
  {
    src: "assets/photos/Nafa Desk.jpg",
    alt: "An internship activity",
    caption: "Saying goodbye to my table."
  }
]
  },

  tpa: {
    title: "Temasek Polytechnic Ambassadors", subtitle: "Leadership & co-curricular activity",
    description: "As Honorary General Secretary and later President, I supported CCA administration, communication and event coordination, then took on responsibility for leading the Executive Committee and overseeing CCA operations.",
    roles: [
      {title: "Honorary General Secretary", 
        dates: "AY25/26", 
        description: "Administration, internal communication, event coordination and logistics.", 
        letterFile: "assets/certificates/Secretary Letter of Appointment.pdf", 
        status: "Letter of appointment · upload pending"},
      
      // put when have
      {title: "President", 
        dates: "AY26/27", 
        description: "Executive Committee leadership, CCA operations and supporting an inclusive team environment.", 
        letterFile: "", 
        status: "Letter of appointment coming soon"}
    ],

    gallery: [
      {src: "assets/photos/TPA_OpenHouse.jpg", alt: "TPA Open House", caption: "TPA · Open House"},
      {src: "assets/photos/TPA_Outreach.jpg", alt: "TPA Outreach", caption: "TPA · Outreach"},
      {src: "assets/photos/TPA_EAESeminar.jpg", alt: "TPA EAE Seminar", caption: "TPA · EAE Seminar"},
      {src: "assets/photos/TPA_Camp.jpg", alt: "TPA Camp", caption: "TPA · Camp 2025"},
    ]
  },

  lead: {
    title: "Temasek LEADership Programme", subtitle: "TP LEAD Core",
    description: "Three modules focused on community, practical leadership and ethical decision-making. Select a module to read more.",
    modules: [
      {title: "LEAD Heart", subtitle: "Discovering Heartbeat of Banda Street", description: "A community-focused module centred on Banda Street.", reflection: ""},
      {title: "LEAD Challenge", subtitle: "Developing Leadership — 2D1N Outward Bound Singapore at Pulau Ubin", description: "A two-day, one-night outdoor leadership experience at Pulau Ubin.", reflection: ""},
      {title: "LEAD Summit", subtitle: "Navigating Ethical Challenges and Thriving in a Beyond-AI World", description: "A module exploring ethical challenges and leadership in a world shaped by AI.", reflection: ""}
    ]
  },

  club: {
    title: "Informatics & IT Studies Club and BDA", subtitle: "Member · events & service",
    description: "Supported school activities including Open House, Freshman Orientation and Ecofest, and participated in the 2025 Sports League. I served as an orientation leader and helped share sustainability in technology with the Tampines community.",
    gallery: [
      {src: "assets/photos/OpenHouse_2026.jpg", alt: "Open House photo", caption: "BDA Open House"},
      {src: "assets/photos/OpenHouse_2026_Nami.jpg", alt: "Open House photo", caption: "BDA Open House · With Ms Nami, Head of BDA"},
      {src: "assets/photos/Orientation_Leader_2025.jpg", alt: "Freshman Orientation leaders", caption: "Freshman Orientation 2025 · Orientation leader"},
      {src: "assets/photos/ECOFest_2026.jpg", alt: "Ecofest community engagement", caption: "Ecofest · Sustainability in technology"},
      {src: "assets/photos/2025_IIT_Sports_League.jpg", alt: "2025 Sports League team", caption: "Sports League 2025 · Silver in tug of war; BDA placed first overall"}
    ]
  },
  // First 3 are featured: reorder these to choose your preferred certificates.
  // The remaining 17 slots are placeholders, not invented qualifications.
  certificates: [
    {title: "Designer Core Micro-Credential: Data Preparation", subtitle: "Alteryx Academy", file: "assets/certificates/Alteryx Data Preperation Certificate.pdf"},
    {title: "Designer Core Micro-Credential: General Knowledge", subtitle: "Alteryx Academy", file: "assets/certificates/Alteryx General Knowledge Certificate.pdf"},
    {title: "Basic Proficiency in KNIME Analytics Platform", subtitle: "Knime", file: "assets/certificates/BasicProficiencyinKNIMEAnalyticsPlatform_Badge20261216-20-7pl3nk.pdf"},
    {title: "Advanced Power BI DAX Language Formulas and Calculations", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_Advanced Power BI DAX Language Formulas and Calculations 2022.pdf"},
    {title: "Ethics in the Age of Generative AI", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_Ethics in the Age of Generative AI.pdf"},
    {title: "From Excel to Tableau", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_From Excel to Tableau.pdf"},
    {title: "Generative AI: The Evolution of Thoughtful Online Search", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_Generative AI The Evolution of Thoughtful Online Search.pdf"},
    {title: "Introduction to Artificial Intelligence", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_Introduction to Artificial Intelligence.pdf"},
    {title: "Introduction to Data Science", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_Introduction to Data Science.pdf"},
    {title: "Learning Microsoft 365 Copilot", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_Learning Microsoft 365 Copilot.pdf"},
    {title: "Power BI Data Modeling with DAX", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_Power BI Data Modeling with DAX.pdf"},
    {title: "Power BI Data Visualization and Dashboard Tips, Tricks and Techniques", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_Power BI Data Visualization and Dashboard Tips Tricks and Techniques.pdf"},
    {title: "Python Code Challenges for Data Analysis", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_Python Code Challenges for Data Analysis.pdf"},
    {title: "Python Data Analysis", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_Python Data Analysis.pdf"},
    {title: "Streamlining Your Work with Microsoft Copilot", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_Streamlining Your Work with Microsoft Copilot.pdf"},
    {title: "What Is Generative AI?", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_What Is Generative AI.pdf"},
    {title: "Windows 11 Security", subtitle: "Linkedin Learning", file: "assets/certificates/CertificateOfCompletion_Windows 11 Security.pdf"},
  ]
};
