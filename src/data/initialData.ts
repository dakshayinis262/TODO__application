import { NotificationPreferences, Task, UserProfile } from '../types/task';

export const TODAY_ISO = '2026-12-03';

export const INITIAL_PROFILE: UserProfile = {
  fullName: 'Maya Patel',
  email: 'maya.patel@university.edu',
  major: 'Computer Science',
  academicYear: 'Junior',
  graduationLabel: 'Class of 2027 • Fall Semester',
  dailyGoal: 4,
};

export const INITIAL_NOTIFICATIONS: NotificationPreferences = {
  deadlineReminders: true,
  dailyDigest: true,
  overdueAlerts: true,
};

export const INITIAL_WEEKLY_HISTORY = [
  { day: 'Mon', completed: 2 },
  { day: 'Tue', completed: 4 },
  { day: 'Wed', completed: 3 },
  { day: 'Thu', completed: 4 },
  { day: 'Fri', completed: 1 },
  { day: 'Sat', completed: 1 },
  { day: 'Sun', completed: 0 },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 1,
    title: 'Organic Chemistry Lab Report',
    desc: 'Finalize titration calculations, plot standard curve in Excel, and upload final PDF to Canvas before 5:00 PM. Include error propagation appendix and lab partner sign-off.',
    due: '2026-12-03',
    dueTime: '5:00 PM',
    category: 'Academic',
    course: 'CHEM 212',
    priority: 'High',
    status: 'pending',
    created: '2026-11-28',
  },
  {
    id: 2,
    title: 'CS 201 Algorithm Problem Set 5',
    desc: 'Complete dynamic programming proofs and runtime analysis.',
    due: '2026-12-03',
    dueTime: '11:59 PM',
    category: 'Projects',
    course: 'CS 201',
    priority: 'Medium',
    status: 'pending',
    created: '2026-11-26',
  },
  {
    id: 3,
    title: 'Review Macroeconomics Lecture Notes',
    desc: 'Summarize fiscal policy graphs for Friday discussion section.',
    due: '2026-12-02',
    dueTime: '9:30 AM',
    category: 'Academic',
    course: 'ECON 102',
    priority: 'Low',
    status: 'completed',
    created: '2026-11-29',
    completedAt: '9:30 AM',
  },
  {
    id: 4,
    title: 'Renew Campus Library Study Room',
    desc: 'Confirm Room 4B reservation for weekend Linear Algebra study group.',
    due: '2026-12-03',
    dueTime: '6:00 PM',
    category: 'Personal',
    course: 'Campus Life',
    priority: 'Low',
    status: 'pending',
    created: '2026-12-01',
  },
  {
    id: 5,
    title: 'Linear Algebra Midterm Exam',
    desc: 'Review eigenvalues, eigenvectors, and orthogonality chapters.',
    due: '2026-12-06',
    dueTime: '10:00 AM',
    category: 'Exams',
    course: 'MATH 240',
    priority: 'High',
    status: 'pending',
    created: '2026-11-25',
  },
  {
    id: 6,
    title: 'HCI Group Prototype Deck',
    desc: 'Prepare 8 slides covering user testing findings and wireframes.',
    due: '2026-12-08',
    dueTime: '3:00 PM',
    category: 'Projects',
    course: 'CS 310',
    priority: 'Medium',
    status: 'pending',
    created: '2026-11-27',
  },
  {
    id: 7,
    title: 'Ethics Seminar Reflection Essay',
    desc: 'Write 1,200-word synthesis on algorithmic fairness and accountability readings.',
    due: '2026-12-11',
    dueTime: '11:59 PM',
    category: 'Academic',
    course: 'PHIL 204',
    priority: 'Medium',
    status: 'pending',
    created: '2026-11-30',
  },
  {
    id: 8,
    title: 'Submit Financial Aid Renewal',
    desc: 'Upload 2026 transcript and verify semester enrollment status.',
    due: '2026-12-01',
    dueTime: '5:00 PM',
    category: 'Personal',
    course: 'Student Admin',
    priority: 'High',
    status: 'overdue',
    created: '2026-11-18',
  },
  {
    id: 9,
    title: 'Database Systems ER Diagram',
    desc: 'Normalize relational schema to BCNF and export SQL migration script.',
    due: '2026-12-14',
    dueTime: '11:59 PM',
    category: 'Projects',
    course: 'CS 340',
    priority: 'Low',
    status: 'pending',
    created: '2026-12-01',
  },
  {
    id: 10,
    title: 'Physics 104 Pre-Lab Quiz',
    desc: 'Complete online optics interference comprehension questions before lab check-in.',
    due: '2026-12-01',
    dueTime: '8:00 PM',
    category: 'Academic',
    course: 'PHYS 104',
    priority: 'Medium',
    status: 'overdue',
    created: '2026-11-24',
  },
  {
    id: 11,
    title: 'CS 201 Binary Tree Implementation',
    desc: 'Implement AVL rotations and pass all unit tests in Gradescope.',
    due: '2026-11-29',
    category: 'Projects',
    course: 'CS 201',
    priority: 'High',
    status: 'completed',
    created: '2026-11-19',
    completedAt: '4:15 PM',
  },
  {
    id: 12,
    title: 'Organic Chemistry Spectroscopy Worksheet',
    desc: 'Annotate IR and NMR spectra peaks for unknown organic compounds.',
    due: '2026-11-28',
    category: 'Academic',
    course: 'CHEM 212',
    priority: 'Medium',
    status: 'completed',
    created: '2026-11-21',
    completedAt: '2:10 PM',
  },
  {
    id: 13,
    title: 'Linear Algebra Homework 8',
    desc: 'Solve Gram-Schmidt orthogonalization exercises 1 through 14.',
    due: '2026-11-27',
    category: 'Academic',
    course: 'MATH 240',
    priority: 'Medium',
    status: 'completed',
    created: '2026-11-20',
    completedAt: '6:40 PM',
  },
  {
    id: 14,
    title: 'Register for Spring Advising Slot',
    desc: 'Book 20-minute degree audit session with CS faculty advisor.',
    due: '2026-11-26',
    category: 'Personal',
    course: 'Advising',
    priority: 'Low',
    status: 'completed',
    created: '2026-11-15',
    completedAt: '11:05 AM',
  },
  {
    id: 15,
    title: 'HCI Heuristic Evaluation Audit',
    desc: 'Document 10 usability findings using Nielsen heuristics.',
    due: '2026-11-24',
    category: 'Projects',
    course: 'CS 310',
    priority: 'Medium',
    status: 'completed',
    created: '2026-11-14',
    completedAt: '3:50 PM',
  },
  {
    id: 16,
    title: 'Macroeconomics Quiz 4',
    desc: 'Complete timed online quiz covering monetary policy and inflation.',
    due: '2026-11-22',
    category: 'Exams',
    course: 'ECON 102',
    priority: 'High',
    status: 'completed',
    created: '2026-11-16',
    completedAt: '7:20 PM',
  },
  {
    id: 17,
    title: 'Update GitHub Portfolio Readme',
    desc: 'Add architecture diagrams and live demo screenshots for internship applications.',
    due: '2026-11-20',
    category: 'Personal',
    course: 'Career',
    priority: 'Low',
    status: 'completed',
    created: '2026-11-10',
    completedAt: '8:00 PM',
  },
  {
    id: 18,
    title: 'CHEM 212 Midterm Exam 2',
    desc: 'Review stereochemistry, SN1/SN2 mechanisms, and alkene reactions.',
    due: '2026-11-18',
    category: 'Exams',
    course: 'CHEM 212',
    priority: 'High',
    status: 'completed',
    created: '2026-11-05',
    completedAt: '11:30 AM',
  },
  {
    id: 19,
    title: 'CS 201 Graph Traversal Lab',
    desc: 'Implement BFS and Dijkstra shortest path in C++.',
    due: '2026-11-15',
    category: 'Projects',
    course: 'CS 201',
    priority: 'High',
    status: 'completed',
    created: '2026-11-04',
    completedAt: '9:45 PM',
  },
  {
    id: 20,
    title: 'Philosophy Peer Review Drafts',
    desc: 'Provide structured feedback on two classmates argument outlines.',
    due: '2026-11-12',
    category: 'Academic',
    course: 'PHIL 204',
    priority: 'Low',
    status: 'completed',
    created: '2026-11-06',
    completedAt: '1:25 PM',
  },
  {
    id: 21,
    title: 'Order Lab Safety Goggles',
    desc: 'Pick up replacement ANSI Z87.1 goggles from campus bookstore.',
    due: '2026-11-10',
    category: 'Personal',
    course: 'Campus Life',
    priority: 'Low',
    status: 'completed',
    created: '2026-11-03',
    completedAt: '12:15 PM',
  },
  {
    id: 22,
    title: 'CS 310 User Interview Transcripts',
    desc: 'Code key pain points from five student usability interview recordings.',
    due: '2026-11-08',
    category: 'Projects',
    course: 'CS 310',
    priority: 'Medium',
    status: 'completed',
    created: '2026-11-01',
    completedAt: '5:30 PM',
  },
  {
    id: 23,
    title: 'Linear Algebra Quiz 3',
    desc: 'Cover vector spaces, basis, and rank-nullity theorem.',
    due: '2026-11-05',
    category: 'Exams',
    course: 'MATH 240',
    priority: 'High',
    status: 'completed',
    created: '2026-10-28',
    completedAt: '10:50 AM',
  },
  {
    id: 24,
    title: 'Submit Summer Internship Resume',
    desc: 'Tailor technical bullet points and submit via university career portal.',
    due: '2026-11-02',
    category: 'Personal',
    course: 'Career',
    priority: 'High',
    status: 'completed',
    created: '2026-10-25',
    completedAt: '4:00 PM',
  },
];

export function formatShortDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return isoDate;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getDaysDifference(fromIso: string, toIso: string): number {
  const [fy, fm, fd] = fromIso.split('-').map(Number);
  const [ty, tm, td] = toIso.split('-').map(Number);
  const from = new Date(fy, fm - 1, fd).getTime();
  const to = new Date(ty, tm - 1, td).getTime();
  return Math.round((to - from) / (1000 * 60 * 60 * 24));
}

export function formatRelativeCountdown(dueIso: string): string {
  const diff = getDaysDifference(TODAY_ISO, dueIso);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff > 1) return `In ${diff} days`;
  if (diff === -1) return '1 day ago';
  return `${Math.abs(diff)} days ago`;
}

export function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'ST';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}
