import type {
  AwardsData,
  ContactData,
  EducationItem,
  ExperienceItem,
  HeroData,
  NavLink,
  ProjectItem,
  Publication,
  Recommendation,
  SkillGroup,
} from "@/types";

export const SITE = {
  name: "Rhea Dcunha",
  fullName: "Rhea Joel Dcunha",
  role: "MPH · Epidemiology & Biostatistics · Boston University",
  description:
    "Public health researcher and former dentist trained in epidemiology and biostatistics at Boston University. Portfolio of research, data analysis, and clinical work.",
  url: "https://rheadcunha.github.io/portfolio/",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Publications", href: "#publications" },
  { label: "Recommendations", href: "#recommendations" },
  { label: "Contact", href: "#contact" },
];

export const HERO: HeroData = {
  eyebrow: "MPH · Epidemiology & Biostatistics · Boston University",
  headlineLead: "Turning health data into ",
  headlineEmphasis: "evidence",
  bio:
    "I'm a public health researcher and former dentist, trained in epidemiology and biostatistics at Boston University. I study how social conditions shape health — and how data can change them.",
  focusAreas: [
    "Epidemiology",
    "Biostatistics",
    "GIS & Spatial Analysis",
    "Qualitative Methods",
    "Clinical Research",
  ],
  ctaPrimary: { label: "Get in touch", href: "mailto:rheajd@bu.edu" },
  ctaSecondary: { label: "View projects", href: "#projects" },
  ctaTertiary: {
    label: "Download CV",
    href: "https://rheadcunha.github.io/portfolio/documents/RheaJoelDcunha.pdf",
  },
  stats: [
    { value: "3.92", label: "GPA at BU" },
    { value: "2", label: "Peer-reviewed publications" },
    { value: "5", label: "Research roles" },
    { value: "65%", label: "Grant prep time saved" },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    dateRange: "Jun 2025 – May 2026",
    org: "TIME-AD",
    role: "Research Assistant",
    bullets: [
      "Conducted a systematic review in Covidence, performing literature searches, data extraction, and cleaning in R to identify evidence on hearing aids reducing dementia risk.",
      "Performed meta-analyses to synthesize study findings and generate actionable insights for dementia prevention research.",
      "Designed and tested gold-standard survey questions in Qualtrics to assess dementia-related social determinants, ensuring validity and reliability of collected data.",
      "Contributed to manuscript preparation and research dissemination, including presentations to professional audiences, with findings submitted to SER for presentation.",
    ],
  },
  {
    dateRange: "Jan 2025 – May 2026",
    org: "Jacobson López Research Group",
    role: "Graduate Research Assistant",
    bullets: [
      "Led trauma-informed research on healthcare providers' care of marginalized sexual assault survivors, recruiting 20+ participants and ensuring ethical, culturally sensitive engagement.",
      "Managed and maintained REDCap databases, ensuring accuracy, completeness, and secure handling of sensitive participant data.",
      "Performed rigorous analyses, including qualitative coding and thematic analysis in Dedoose and quantitative statistical analyses in IBM SPSS, to identify gaps in healthcare services.",
      "Disseminated findings by drafting abstracts and presenting research to professional audiences, including APHA and SSWR, contributing to evidence-based improvements in care.",
    ],
  },
  {
    dateRange: "Jan 2026 – May 2026",
    org: "Boston University SPH",
    role: "Graduate Administrative Assistant",
    bullets: [
      "Built VBA automation tools to streamline NIH biosketch formatting, reducing preparation time by 65%.",
      "Automated publication exports with a Python pipeline, saving 30+ hours of manual work; assisted in IRB- and sponsor-compliant grant proposal submission.",
      "Drafted concise research summaries for social media, newsletters, and departmental communications.",
      "Provided administrative support for faculty, including paper formatting, IRB write-ups, and biosketch updates.",
    ],
  },
  {
    dateRange: "Sep 2025 – Dec 2025",
    org: "Boston University SPH",
    role: "Graduate Teaching Assistant",
    bullets: [
      "Managed grading and evaluation for a core graduate-level epidemiology and biostatistics course, ensuring timely and accurate assessment of 60 students' assignments, exams, and projects.",
      "Provided one-on-one mentorship and academic support, guiding students through complex quantitative methods and fostering skill development in research and critical analysis.",
      "Instructed students in applying R for data analysis, helping them translate theoretical concepts into practical public health applications.",
      "Supported course management and content development, including preparing instructional materials, maintaining Blackboard resources, and facilitating review sessions to enhance learning outcomes.",
    ],
  },
  {
    dateRange: "Nov 2023 – Jul 2024",
    org: "IKS Health",
    role: "Clinical Documentation Specialist",
    bullets: [
      "Served as Lead Clinical Documentation Specialist for a newly onboarded psychiatric team, managing EHR documentation for 80+ patients weekly to ensure accuracy, completeness, and high-quality clinical records.",
      "Trained and supervised 10 scribes in psychiatric documentation using EPIC, standardizing workflows and improving team efficiency while reducing documentation errors.",
      "Analyzed documentation errors and workflow gaps, identifying patterns and implementing corrective strategies that improved data quality and minimized discrepancies.",
      "Collaborated with clinicians to enhance patient care continuity by ensuring accurate, timely, and consistent documentation, contributing to improved clinical outcomes.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "rodent-gis",
    category: "GIS · Spatial Analysis",
    title: "Spatial patterns of rodent complaints in Boston",
    description:
      "Geospatial analysis integrating 311 data, ACS census income estimates, and MBTA transit locations to identify rodent activity hotspots.",
    tags: ["QGIS", "ArcGIS", "Spatial joins", "Buffer analysis"],
  },
  {
    id: "zambia-water",
    category: "Cross-sectional · WASH",
    title: "SES and access to improved water sources in rural Zambia",
    description:
      "Multivariable logistic regression (n=1,170) estimating adjusted OR=2.07 (95% CI: 1.62–2.64) for improved water access among higher-wealth households.",
    tags: ["R", "UNICEF WASH", "Logistic regression"],
    highlight: "OR 2.07",
  },
  {
    id: "zambia-child-growth",
    category: "Child health · DHS 2018",
    title: "Household wealth and child growth outcomes in Zambia",
    description:
      "Cross-sectional analysis (n=8,744) using ANOVA, linear and logistic regression linking wealth to stunting; adjusted OR=1.25 (95% CI: 1.08–1.45).",
    tags: ["SAS", "2018 DHS", "ANOVA", "Multivariable regression"],
    highlight: "OR 1.25",
  },
  {
    id: "hrs-mortality",
    category: "Mortality analysis · HRS",
    title: "Education, Cognition, and Mortality in HRS",
    description:
      "Analyzed 9,627 Health and Retirement Study participants, higher cognitive scores were associated with lower mortality risk (HR=0.982), and the effect was slightly stronger among participants with more than 12 years of education.",
    tags: ["Cox regression", "Interaction analysis", "Kaplan-Meier", "Cognitive aging"],
    highlight: "HR 0.982",
  },
  {
    id: "cdc-tb-dashboard",
    category: "Surveillance · Dashboard",
    title: "CDC tuberculosis surveillance dashboard, 2000–2023",
    description:
      "Interactive Excel dashboard visualising 24-year TB surveillance data with 5 KPIs across demographic subgroups for CDC stakeholders.",
    tags: ["Excel", "Pivot tables", "VLOOKUP", "Conditional formatting"],
    highlight: "24 yrs",
  },
  {
    id: "swan-menstrual",
    category: "Women's health · SWAN",
    title: "Perceived unfair treatment and menstrual irregularity in midlife women",
    description:
      "Poisson regression with GEE (n=2,780) examining psychosocial stress and reproductive health, adjusting for 8 covariates.",
    tags: ["SAS", "SWAN Dataset", "GEE", "Poisson regression"],
    highlight: "n=2,780",
  },
  {
    id: "budget-variance",
    category: "Finance · Budget Analysis",
    title: "Budget Monitoring and Variance Analysis",
    description:
      "Analyzed annual and mid-year expenditures for an NGO budget, calculated burn rates and forecasted variances, and identified category-level spending adjustments needed to stay on budget. Also compared operating budget reports from a church and a hospital pharmacy department.",
    tags: ["Budget variance", "Forecasting", "Reporting", "Excel"],
  },
  {
    id: "homocysteine",
    category: "SAS · Regression",
    title: "Plasma Homocysteine and Cognitive Status",
    description:
      "SAS-based analysis of three linked datasets examining associations between plasma homocysteine, age, education, sex, and MMSE in older adults. Included data merging, variable creation, hypothesis testing, regression, diagnostics, and LASSO model selection.",
    tags: ["SAS", "PROC SQL", "Regression", "LASSO"],
  },
  {
    id: "aspirin-pancreatic",
    category: "Literature review · Epidemiology",
    title: "Aspirin Use and Pancreatic Cancer Risk",
    description:
      "Systematic literature review of observational studies examining whether aspirin use is associated with lower pancreatic cancer risk. Synthesized epidemiologic findings, biologic mechanisms, and study quality across cohort and case-control studies.",
    tags: ["PubMed", "EMBASE", "Risk of bias", "Epidemiology"],
  },
  {
    id: "on-flu-trial",
    category: "Clinical research · Trial protocol",
    title: "ON-FLU Trial: Onradivir for Influenza A",
    description:
      "Designed a phase 3 randomized, double-blind, placebo-controlled clinical trial protocol evaluating Onradivir 600 mg daily for acute uncomplicated influenza A, including endpoints, eligibility criteria, sample size, and statistical analysis.",
    tags: ["Clinical trial design", "Influenza A", "Protocol development", "Biostatistics"],
    highlight: "600 mg",
  },
  {
    id: "zambia-stunting",
    category: "Public health · DHS 2018",
    title: "Zambia DHS 2018: Severe Stunting Analysis",
    description:
      "Using multiple linear regression (n=8,744), children from the poorest households had lower height-for-age Z-scores than the middle wealth group (β=-0.121), while children from the richest households had higher scores (β=0.169). In multivariable logistic regression, the poorer group had higher odds of severe stunting (OR=1.251), and the richest group had lower odds (OR=0.743).",
    tags: ["ANOVA", "Multiple linear regression", "Multivariable logistic regression", "Interaction analysis"],
    highlight: "n=8,744",
  },
  {
    id: "lions-head-hospital",
    category: "Finance · Hospital Accounting",
    title: "Lions Head Hospital Case Study",
    description:
      "Prepared an income and expenses statement and balance sheet for a 25-bed hospital, applying grant accounting, in-kind donations, charity care deductions, and depreciation.",
    tags: ["Excel", "Financial statements", "Grant accounting", "Balance sheet"],
    highlight: "25 beds",
  },
];

export const SKILLS: SkillGroup[] = [
  {
    label: "Programming & statistics",
    items: ["R / RStudio", "SAS", "IBM SPSS", "Python", "SQL", "VBA"],
  },
  {
    label: "Research platforms",
    items: ["REDCap", "Qualtrics", "Covidence", "NVivo", "Dedoose", "EHR / EPIC", "Zotero"],
  },
  {
    label: "GIS & mapping",
    items: ["QGIS", "ArcGIS"],
  },
  {
    label: "Data viz & reporting",
    items: ["Power BI", "Microsoft Excel", "Microsoft Access", "Canva", "WordPress"],
  },
  {
    label: "Project Management",
    items: ["Asana", "Notion", "Smartsheet", "Jira"],
  },
];

export const CERTIFICATIONS: string[] = [
  "CITI Biomedical Researchers",
  "HIPAA",
  "GCP",
  "Human Subjects Protection",
  "Information Privacy & Security",
  "Basic Life Support (BLS)",
];

export const PUBLICATIONS: Publication[] = [
  {
    venue: "Scholars Journal of Dental Sciences",
    year: "2023",
    title:
      "Evaluation of the Knowledge, Awareness and Attitude Towards Orthodontic Treatment amongst Adult Population in Navi Mumbai: A Cross-Sectional Survey",
    authors: "D'cunha R, Agrawal A, Kolge N, Ravindranath V, Rodrigues L, Umalkar D.",
    url: "https://saspublishers.com/article/16988/",
  },
  {
    venue: "European Chemical Bulletin",
    year: "2023",
    title:
      "Long-Term Comparative Assessment of Nutrient Intake in Adolescent Urban Indian Population Undergoing Orthodontic Treatment",
    authors: "D'cunha R, Kolge N, Rodrigues L, Agrawal M, Minase D, Jamenis S, Madhyan D, Ravindranath V.",
    url: "https://www.eurchembull.com/archives/volume-12/special%20issue-3/12641",
  },
];

export const RECOMMENDATIONS: Recommendation[] = [
  {
    org: "Boston University School of Social Work",
    name: "Dr. Daniel Jacobson López",
    title: "Assistant Professor · Boston University",
    quote:
      "She is by far the best research assistant I have worked with and I undoubtedly know that she will be an asset to your team.",
    url: "https://rheadcunha.github.io/portfolio/documents/LOR_DJL.pdf",
  },
  {
    org: "Boston University School of Public Health",
    name: "Dr. Emily Goldmann",
    title: "Clinical Associate Professor · Boston University",
    quote:
      "Rhea stands out as one of the brightest and most diligent students I have known in my career.",
    url: "https://rheadcunha.github.io/portfolio/documents/LOR_ESG.pdf",
  },
  {
    org: "Braces and More Superspeciality Dental Clinic",
    name: "Dr. Amol Mhatre",
    title: "Chief Orthodontist · MDS (Orthodontics), FOI (Fellowship in Oral Implantology)",
    quote:
      "Her combination of clinical expertise, dedication to patient care, and continuous pursuit of knowledge will undoubtedly make her an asset to your academic community.",
    url: "https://rheadcunha.github.io/portfolio/documents/Dr. Amol Mhatre LOR.pdf",
  },
  {
    org: "MGM Dental College & Hospital",
    name: "Dr. Ravindranath V.K.",
    title:
      "Professor and Head, Department of Orthodontics · MDS (Orthodontics), MDS (Oral Medicine, Diagnosis, and Radiology)",
    quote:
      "Rhea is one of the top students at our college, who has not only secured the 2nd rank in Maharashtra University of Health Sciences in 2020 but also been awarded the PFA award for outstanding academic achievements in 2023.",
    url: "https://rheadcunha.github.io/portfolio/documents/Dr. Ravindranath V.K. LOR.pdf",
  },
  {
    org: "MGM Dental College & Hospital",
    name: "Dr. Srivalli Natarajan",
    title: "Dean, Professor and Head of Department · MDS (Oral & Maxillofacial Surgery)",
    quote:
      "She possesses a sharp analytical mind and her ability to grasp complex concepts and apply them in practical settings is truly commendable.",
    url: "https://rheadcunha.github.io/portfolio/documents/Dr. Srivalli LOR.pdf",
  },
  {
    org: "MGM Dental College & Hospital",
    name: "Dr. Vaibhav Thakkar",
    title: "Reader and Head, Department of Public Health Dentistry · MDS (Public Health Dentistry)",
    quote:
      "I have observed her ability to articulate ideas with precision during various seminars and presentations, showcasing her strong communication skills and confidence.",
    url: "https://rheadcunha.github.io/portfolio/documents/Dr. Vaibhav Thakkar LOR.pdf",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Master of Public Health",
    school: "Boston University",
    gpa: "GPA 3.92/4.0",
    date: "Epidemiology & Biostatistics · May 2026",
    focus: [
      "Clinical Trials",
      "Cancer Epidemiology",
      "Financial Management for Health Programs",
      "Global Mental Health",
    ],
    url: "https://rheadcunha.github.io/portfolio/documents/Transcript_BU001_U38951031.pdf",
  },
  {
    degree: "Bachelor of Dental Surgery",
    school: "MGM Dental College & Hospital",
    gpa: "GPA 4.0/4.0",
    date: "Oct 2023",
    focus: [
      "General Human Physiology & Biochemistry",
      "General Pathology & Microbiology",
      "Oral and Maxillofacial Surgery",
    ],
    url: "https://rheadcunha.github.io/portfolio/documents/Rhea_Dcunha_AdditionalTranscripts.pdf",
  },
];

export const AWARDS: AwardsData = {
  academic: [
    "Pierre Fauchard Academy International Senior Student Award, 2023.",
    "IDA Merit Certificate for 1st rank in II BDS, and 2nd rank in III BDS and IV BDS.",
    "IAOMR Highest Marks Award in Oral Medicine and Radiology, BDS Examination, 2021–2022.",
    "Vice-Chancellor's Certificate of Merit for 2nd rank in MUHS Summer 2020 Examination and 1st rank in General Pathology and Microbiology.",
    "TATA Trusts Medical and Healthcare Scholarship, 2019–2020, 2020–2021, and 2021–2022.",
    "Certificate of Merit for highest marks in MUHS Summer Examinations at MGM Dental College and Hospital in multiple subjects from 2019 to 2022.",
  ],
  presentations: [
    'MPH Fellows Poster Presentation Day on "Impact of Hearing Interventions on Dementia Risk and Cognitive Decline in Older Adults with Hearing Aids"-3rd position',
    'Poster presentation on "Digital Impressions—Here\'s the scoop, no more goop!" at DENTCON 2023-3rd position.',
    'Scientific paper presentation on "An Underrecognised and Underdiagnosed Pain in the Head and Neck Region—A Diagnostic Dilemma" at DENTCON 2023-3rd position.',
    'Paper presentation on "An Underrecognised and Underdiagnosed Pain in the Head and Neck Region—A Diagnostic Dilemma" at Dentocon 3, Seema Dental College, 2023-1st position.',
    'Poster presentation on "Digital Impressions" at Dentocon 3, Seema Dental College, 2023-1st position.',
    'Scientific paper presentation on "First Bite Syndrome" at MAGNUM 2022, MGMDCH-1st position.',
    'Poster presentation on "Digital Impressions in Dentistry" at MAGNUM 2022, MGMDCH-1st position.',
    'Paper presentation on "Artificial Intelligence in Dentistry" at MAGNUM 2021-2nd position.',
    'National-level e-poster competition on "Artificial Intelligence in Dentistry" at Government Dental College and Hospital, Mumbai-3rd position',
  ],
  professional: [
    "Member of the Organizing Committee for Health Equity Hackathon 2026.",
    "Member of the Organizing Committee for MPH Fellows Research Presentation Day 2026.",
    'Member of the Organizing Committee for Health "Comm"petition 2025.',
    "Scientific Co-Head, College Working Committee, 2022–2023.",
    "Volunteer, Youth Cultural Event Spandan 2023, MGMDCH.",
    "Member, Organising Committee, Ananta 2022, an international scientific and fine arts virtual conference by IADS Maharashtra in association with MGMDCH.",
    "Member, College Student Council, MGMDCH, 2021–2022.",
  ],
  extracurricular: [
    'Won Best Photo award at 2026 Health "Comm"petition-BUSPH.',
    'Won Best Photo and "Comm"unity Choice award at 2025 Health "Comm"petition-BUSPH.',
    "Won the ICD-Cynodent E-Slogan Competition on World Tobacco Day, 2023.",
    "Won the ICD-Cynodent Slogan Competition on World Oral Health Day, 2023.",
    "1st position in the Quiz Competition at MAGNUM, MGMDCH, 2022.",
    "3rd position in the Meme Competition at Ananta 2022 by IADS.",
    "3rd position in the Artment Competition at Ananta 2022 by IADS.",
  ],
};

export const CONTACT: ContactData = {
  blurb:
    "Open to research, public health, and data science opportunities. Willing to relocate.",
  email: "rheajd@bu.edu",
  phone: { display: "+1 617-212-8132", href: "tel:+16172128132" },
  linkedin: "https://www.linkedin.com/in/rhea-dcunha-mph-403340252",
  cvUrl: "https://rheadcunha.github.io/portfolio/documents/RheaJoelDcunha.pdf",
};

export const FOOTER_NOTE = "© 2026 Rhea Joel Dcunha";
