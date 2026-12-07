import type { College, Course, Database, Department } from "./types";

/**
 * Starter catalog. Admins can add departments and courses from /admin,
 * so this only needs to be a sensible starting point.
 */

export const colleges: College[] = [
  {
    slug: "engineering",
    name: "College of Engineering",
    short: "CoE",
    blurb: "Circuits, structures, machines and the maths that holds them up.",
    accent: "#f2b51d",
  },
  {
    slug: "science",
    name: "College of Science",
    short: "CoS",
    blurb: "From proofs to proteins: computing, maths and the natural sciences.",
    accent: "#4fb3a9",
  },
  {
    slug: "health-sciences",
    name: "College of Health Sciences",
    short: "CHS",
    blurb: "Medicine, pharmacy, nursing and the allied health professions.",
    accent: "#e0604b",
  },
  {
    slug: "humanities-social-sciences",
    name: "College of Humanities & Social Sciences",
    short: "CHSS",
    blurb: "Law, business, economics, languages and the study of society.",
    accent: "#9b7ede",
  },
  {
    slug: "art-built-environment",
    name: "College of Art & Built Environment",
    short: "CABE",
    blurb: "Architecture, planning, design and the creative industries.",
    accent: "#e98fb5",
  },
  {
    slug: "agriculture-natural-resources",
    name: "College of Agriculture & Natural Resources",
    short: "CANR",
    blurb: "Crops, livestock, forests, wildlife and the food economy.",
    accent: "#6fbf5b",
  },
];

type DeptSeed = [slug: string, name: string, courses?: string[]];

// course strings: "CODE NUM|Title|level|semester"
const departmentSeeds: Record<string, DeptSeed[]> = {
  engineering: [
    ["computer-engineering", "Computer Engineering", [
      "COE 151|Applied Electricity|100|1",
      "COE 152|Basic Electronics|100|2",
      "COE 158|Introduction to Programming|100|2",
      "COE 252|Data Structures & Algorithms|200|2",
      "COE 254|Digital Logic Design|200|2",
      "COE 381|Microprocessors|300|1",
      "COE 384|Computer Networks|300|2",
      "COE 456|Embedded Systems|400|2",
    ]],
    ["electrical-electronic-engineering", "Electrical & Electronic Engineering", [
      "EE 151|Applied Electricity|100|1",
      "EE 252|Circuit Theory II|200|2",
      "EE 271|Electromagnetic Fields|200|1",
      "EE 351|Signals & Systems|300|1",
      "EE 362|Power Systems I|300|2",
      "EE 451|Control Systems|400|1",
    ]],
    ["civil-engineering", "Civil Engineering", [
      "CE 151|Engineering Drawing|100|1",
      "CE 255|Strength of Materials|200|1",
      "CE 257|Fluid Mechanics|200|1",
      "CE 351|Structural Analysis|300|1",
      "CE 357|Soil Mechanics|300|1",
      "CE 451|Reinforced Concrete Design|400|1",
    ]],
    ["mechanical-engineering", "Mechanical Engineering", [
      "ME 159|Technical Drawing|100|1",
      "ME 161|Basic Mechanics|100|1",
      "ME 251|Thermodynamics I|200|1",
      "ME 263|Mechanics of Machines|200|1",
      "ME 353|Heat Transfer|300|1",
      "ME 465|Machine Design|400|1",
    ]],
    ["chemical-engineering", "Chemical Engineering", [
      "CHE 151|Introduction to Chemical Engineering|100|1",
      "CHE 253|Material & Energy Balances|200|1",
      "CHE 351|Transport Phenomena|300|1",
      "CHE 455|Process Control|400|1",
    ]],
    ["petroleum-engineering", "Petroleum Engineering", [
      "PE 251|Introduction to Petroleum Engineering|200|1",
      "PE 352|Reservoir Engineering|300|2",
      "PE 451|Drilling Engineering|400|1",
    ]],
    ["geomatic-engineering", "Geomatic Engineering", [
      "GE 151|Introduction to Surveying|100|1",
      "GE 252|Geodesy|200|2",
      "GE 351|Remote Sensing|300|1",
    ]],
    ["agricultural-biosystems-engineering", "Agricultural & Biosystems Engineering", [
      "ABE 251|Farm Power & Machinery|200|1",
      "ABE 352|Soil & Water Engineering|300|2",
    ]],
    ["materials-engineering", "Materials Engineering", [
      "MSE 251|Introduction to Materials Science|200|1",
      "MSE 354|Polymers & Composites|300|2",
    ]],
    ["biomedical-engineering", "Biomedical Engineering", [
      "BME 251|Human Anatomy for Engineers|200|1",
      "BME 352|Biomedical Instrumentation|300|2",
    ]],
    ["geological-engineering", "Geological Engineering", [
      "GL 251|Physical Geology|200|1",
      "GL 352|Mineralogy|300|2",
    ]],
    ["aerospace-engineering", "Aerospace Engineering", [
      "AE 251|Introduction to Aerodynamics|200|1",
      "AE 352|Aircraft Structures|300|2",
    ]],
  ],
  science: [
    ["computer-science", "Computer Science", [
      "CSM 151|Information Technology I|100|1",
      "CSM 157|Introduction to Structured Programming|100|1",
      "CSM 158|Programming with C++|100|2",
      "CSM 281|Object Oriented Programming|200|1",
      "CSM 284|Database Management Systems|200|2",
      "CSM 357|Operating Systems|300|1",
      "CSM 388|Software Engineering|300|2",
      "CSM 461|Artificial Intelligence|400|1",
    ]],
    ["mathematics", "Mathematics", [
      "MATH 151|Algebra|100|1",
      "MATH 152|Calculus I|100|2",
      "MATH 251|Differential Equations|200|1",
      "MATH 252|Linear Algebra|200|2",
      "MATH 351|Real Analysis|300|1",
      "MATH 354|Numerical Analysis|300|2",
    ]],
    ["statistics-actuarial-science", "Statistics & Actuarial Science", [
      "STAT 151|Introduction to Statistics|100|1",
      "STAT 252|Probability Distributions|200|2",
      "STAT 351|Regression Analysis|300|1",
      "ACSC 361|Financial Mathematics|300|1",
    ]],
    ["physics", "Physics", [
      "PHY 151|Mechanics & Properties of Matter|100|1",
      "PHY 152|Electricity & Magnetism|100|2",
      "PHY 251|Waves & Optics|200|1",
      "PHY 352|Quantum Mechanics I|300|2",
    ]],
    ["chemistry", "Chemistry", [
      "CHEM 151|General Chemistry I|100|1",
      "CHEM 152|General Chemistry II|100|2",
      "CHEM 251|Organic Chemistry I|200|1",
      "CHEM 352|Physical Chemistry|300|2",
    ]],
    ["biochemistry-biotechnology", "Biochemistry & Biotechnology", [
      "BCHEM 251|Introduction to Biochemistry|200|1",
      "BCHEM 254|Enzymology|200|2",
      "BCHEM 357|Molecular Biology|300|1",
    ]],
    ["biological-sciences", "Biological Sciences", [
      "BIOL 151|Cell Biology|100|1",
      "BIOL 152|Genetics & Evolution|100|2",
      "BIOL 251|Microbiology|200|1",
    ]],
    ["environmental-science", "Environmental Science", [
      "ENVS 151|Introduction to Environmental Science|100|1",
      "ENVS 254|Environmental Chemistry|200|2",
    ]],
    ["optometry-visual-science", "Optometry & Visual Science", [
      "OPTOM 251|Geometric Optics|200|1",
      "OPTOM 352|Ocular Anatomy|300|2",
    ]],
    ["meteorology-climate-science", "Meteorology & Climate Science", [
      "MET 251|Introduction to Meteorology|200|1",
      "MET 352|Climate Dynamics|300|2",
    ]],
  ],
  "health-sciences": [
    ["medicine", "Medicine & Surgery", [
      "MBCHB 251|Gross Anatomy|200|1",
      "MBCHB 252|Physiology|200|2",
      "MBCHB 351|Pathology|300|1",
      "MBCHB 352|Pharmacology|300|2",
    ]],
    ["pharmacy", "Pharmacy", [
      "PHAR 151|Introduction to Pharmacy|100|1",
      "PHAR 253|Pharmaceutical Chemistry|200|1",
      "PHAR 254|Pharmaceutics I|200|2",
      "PHAR 351|Pharmacology I|300|1",
    ]],
    ["nursing", "Nursing", [
      "NURS 151|Foundations of Nursing|100|1",
      "NURS 252|Medical-Surgical Nursing|200|2",
      "NURS 351|Community Health Nursing|300|1",
    ]],
    ["medical-laboratory-technology", "Medical Laboratory Technology", [
      "MLT 251|Haematology I|200|1",
      "MLT 252|Clinical Chemistry|200|2",
      "MLT 351|Medical Microbiology|300|1",
    ]],
    ["dental-surgery", "Dental Surgery", [
      "BDS 251|Oral Biology|200|1",
      "BDS 352|Dental Materials|300|2",
    ]],
    ["veterinary-medicine", "Veterinary Medicine", [
      "DVM 251|Veterinary Anatomy|200|1",
      "DVM 352|Veterinary Pathology|300|2",
    ]],
    ["physician-assistantship", "Physician Assistantship", [
      "PA 251|Clinical Medicine I|200|1",
      "PA 352|Diagnostic Methods|300|2",
    ]],
    ["sonography", "Sonography", [
      "SONO 251|Ultrasound Physics|200|1",
      "SONO 352|Obstetric Sonography|300|2",
    ]],
    ["disability-rehabilitation-studies", "Disability & Rehabilitation Studies", [
      "DRS 251|Introduction to Rehabilitation|200|1",
    ]],
  ],
  "humanities-social-sciences": [
    ["law", "Law", [
      "LAW 151|Legal Methods|100|1",
      "LAW 152|Ghana Legal System|100|2",
      "LAW 251|Law of Contract|200|1",
      "LAW 252|Law of Torts|200|2",
      "LAW 351|Constitutional Law|300|1",
      "LAW 352|Criminal Law|300|2",
    ]],
    ["economics", "Economics", [
      "ECON 151|Principles of Microeconomics|100|1",
      "ECON 152|Principles of Macroeconomics|100|2",
      "ECON 251|Intermediate Microeconomics|200|1",
      "ECON 353|Econometrics|300|1",
    ]],
    ["accounting-finance", "Accounting & Finance", [
      "ACF 151|Principles of Accounting|100|1",
      "ACF 252|Financial Accounting|200|2",
      "ACF 351|Corporate Finance|300|1",
      "ACF 354|Auditing|300|2",
    ]],
    ["marketing-corporate-strategy", "Marketing & Corporate Strategy", [
      "MCS 251|Principles of Marketing|200|1",
      "MCS 352|Consumer Behaviour|300|2",
    ]],
    ["human-resource-management", "Human Resource & Organisational Development", [
      "HROD 251|Organisational Behaviour|200|1",
      "HROD 352|Human Resource Management|300|2",
    ]],
    ["supply-chain-information-systems", "Supply Chain & Information Systems", [
      "SCIS 251|Introduction to Supply Chain|200|1",
      "SCIS 352|Logistics Management|300|2",
    ]],
    ["political-studies", "Political Studies", [
      "POLS 151|Introduction to Political Science|100|1",
      "POLS 252|African Politics|200|2",
    ]],
    ["sociology-social-work", "Sociology & Social Work", [
      "SOC 151|Introduction to Sociology|100|1",
      "SOC 252|Social Research Methods|200|2",
    ]],
    ["geography-rural-development", "Geography & Rural Development", [
      "GEOG 151|Physical Geography|100|1",
      "GEOG 252|Rural Development|200|2",
    ]],
    ["language-communication-sciences", "Language & Communication Sciences", [
      "ENGL 157|Communication Skills I|100|1",
      "ENGL 158|Communication Skills II|100|2",
    ]],
    ["history-political-studies", "History", [
      "HIST 151|Introduction to African History|100|1",
    ]],
    ["religious-studies", "Religious Studies", [
      "RS 151|Introduction to the Study of Religion|100|1",
    ]],
  ],
  "art-built-environment": [
    ["architecture", "Architecture", [
      "ARCH 151|Basic Design I|100|1",
      "ARCH 252|Architectural Design II|200|2",
      "ARCH 255|History of Architecture|200|1",
      "ARCH 351|Building Construction|300|1",
    ]],
    ["planning", "Planning", [
      "PLAN 151|Introduction to Planning|100|1",
      "PLAN 252|Land Use Planning|200|2",
      "PLAN 351|Transport Planning|300|1",
    ]],
    ["land-economy", "Land Economy", [
      "LE 151|Introduction to Land Economy|100|1",
      "LE 252|Valuation I|200|2",
      "LE 351|Property Law|300|1",
    ]],
    ["construction-technology-management", "Construction Technology & Management", [
      "CTM 251|Construction Technology|200|1",
      "CTM 352|Quantity Surveying|300|2",
      "CTM 451|Project Management|400|1",
    ]],
    ["communication-design", "Communication Design", [
      "CD 151|Drawing & Visualisation|100|1",
      "CD 252|Typography|200|2",
    ]],
    ["publishing-studies", "Publishing Studies", [
      "PUB 251|Introduction to Publishing|200|1",
    ]],
    ["painting-sculpture", "Painting & Sculpture", [
      "PS 151|Fundamentals of Drawing|100|1",
    ]],
    ["industrial-art", "Industrial Art", [
      "IA 151|Textiles Fundamentals|100|1",
      "IA 252|Ceramics Technology|200|2",
    ]],
  ],
  "agriculture-natural-resources": [
    ["crop-soil-sciences", "Crop & Soil Sciences", [
      "CSS 151|Principles of Crop Production|100|1",
      "CSS 252|Soil Fertility|200|2",
      "CSS 351|Plant Breeding|300|1",
    ]],
    ["animal-science", "Animal Science", [
      "ANSC 151|Introduction to Animal Science|100|1",
      "ANSC 252|Animal Nutrition|200|2",
    ]],
    ["horticulture", "Horticulture", [
      "HORT 251|Principles of Horticulture|200|1",
      "HORT 352|Postharvest Technology|300|2",
    ]],
    ["agricultural-economics", "Agricultural Economics, Agribusiness & Extension", [
      "AGEC 151|Introduction to Agricultural Economics|100|1",
      "AGEC 252|Farm Management|200|2",
      "AGEC 351|Agribusiness Management|300|1",
    ]],
    ["forest-resources", "Forest Resources Technology", [
      "FRT 251|Introduction to Forestry|200|1",
    ]],
    ["wildlife-range-management", "Wildlife & Range Management", [
      "WRM 251|Wildlife Ecology|200|1",
    ]],
    ["fisheries-watershed-management", "Fisheries & Watershed Management", [
      "FWM 251|Fish Biology|200|1",
    ]],
    ["wood-science-technology", "Wood Science & Technology", [
      "WST 251|Wood Anatomy|200|1",
    ]],
  ],
};

export function codeToSlug(code: string) {
  return code.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function buildSeed(): Database {
  const departments: Department[] = [];
  const courses: Course[] = [];

  for (const [collegeSlug, depts] of Object.entries(departmentSeeds)) {
    for (const [slug, name, courseLines = []] of depts) {
      departments.push({ slug, collegeSlug, name });
      for (const line of courseLines) {
        const [code, title, level, sem] = line.split("|");
        courses.push({
          slug: codeToSlug(code),
          code,
          title,
          departmentSlug: slug,
          level: Number(level),
          semester: Number(sem) === 2 ? 2 : 1,
        });
      }
    }
  }

  return { colleges, departments, courses, resources: [] };
}
