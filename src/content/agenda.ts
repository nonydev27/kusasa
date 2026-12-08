/**
 * Campaign content for /agenda. Edit freely: the page lays itself out
 * from this file, so adding or removing a plank needs no other change.
 */
export const candidate = {
  name: "Sebastian Egeh",
  office: "SRC President",
  slogan: "Access for all. Excellence for each.",
  intro:
    "Every student deserves the same head start: the same past questions, the same information and the same voice. This agenda turns that into things you can use, measure and hold me to.",
};

export type Plank = {
  number: string;
  title: string;
  summary: string;
  points: string[];
  status: "live" | "planned";
};

export const planks: Plank[] = [
  {
    number: "01",
    title: "Academic access",
    summary: "A free library of past questions, notes and slides for every course in every college.",
    points: [
      "Kusasa is live today. Search, tap, download",
      "Course reps upload each semester's papers",
      "Every college and department covered, level by level",
    ],
    status: "live",
  },
  {
    number: "02",
    title: "Exam-season welfare",
    summary: "Make the weeks that matter most a little easier to get through.",
    points: [
      "Push for extended library and study-room hours during exams",
      "One place to report timetable clashes early",
      "Revision sessions led by senior students",
    ],
    status: "planned",
  },
  {
    number: "03",
    title: "Wellbeing first",
    summary: "Nobody should carry academic pressure alone.",
    points: [
      "Trained peer listeners in every college",
      "Clear signposting to counselling services",
      "Quiet spaces and check-ins during exam weeks",
    ],
    status: "planned",
  },
  {
    number: "04",
    title: "An SRC you can see into",
    summary: "Your dues, your decisions, in plain sight.",
    points: [
      "Publish the SRC budget and spending each semester",
      "Open town halls, in person and online",
      "A public tracker for every promise on this page",
    ],
    status: "planned",
  },
  {
    number: "05",
    title: "Getting around, getting settled",
    summary: "Less time stuck, more time studying.",
    points: [
      "Work with management on shuttle routes and timing",
      "An accommodation helpdesk for freshers",
      "Better lighting on late-night walking routes",
    ],
    status: "planned",
  },
  {
    number: "06",
    title: "Beyond the degree",
    summary: "Open doors to what comes after graduation.",
    points: [
      "An internships and attachment board",
      "Support for student-run businesses",
      "CV and interview clinics every semester",
    ],
    status: "planned",
  },
];
