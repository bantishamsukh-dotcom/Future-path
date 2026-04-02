export interface Career {
  id: string;
  title: string;
  category: string;
  description: string;
  skills: string[];
  salaryRange: string;
  studyPath: string;
  futureScope: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  examples: string[];
  icon: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    category: string;
  }[];
}

export const CAREERS: Career[] = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    category: 'Technology',
    description: 'Design, develop, and maintain software systems and applications.',
    skills: ['Problem Solving', 'Coding', 'Logic', 'Teamwork'],
    salaryRange: '$80,000 - $150,000',
    studyPath: 'Computer Science degree, Bootcamps, Self-taught',
    futureScope: 'High growth with AI and cloud computing.',
    difficulty: 'Hard',
    examples: ['Google', 'Meta', 'Startups'],
    icon: 'Code'
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    category: 'Technology',
    description: 'Analyze complex data to help organizations make better decisions.',
    skills: ['Statistics', 'Python/R', 'Machine Learning', 'Data Visualization'],
    salaryRange: '$90,000 - $160,000',
    studyPath: 'Statistics, Math, or CS degree',
    futureScope: 'Essential for every data-driven industry.',
    difficulty: 'Hard',
    examples: ['Netflix', 'Amazon', 'Finance'],
    icon: 'Database'
  },
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    category: 'Arts & Design',
    description: 'Create visual concepts to communicate ideas that inspire, inform, or captivate consumers.',
    skills: ['Creativity', 'Adobe Suite', 'Typography', 'Color Theory'],
    salaryRange: '$45,000 - $85,000',
    studyPath: 'Fine Arts or Design degree, Portfolio building',
    futureScope: 'Steady demand in marketing and digital media.',
    difficulty: 'Medium',
    examples: ['Ad Agencies', 'Freelance', 'Tech Companies'],
    icon: 'Palette'
  },
  {
    id: 'nurse-practitioner',
    title: 'Nurse Practitioner',
    category: 'Healthcare',
    description: 'Provide advanced nursing services to patients, including diagnosing and treating illnesses.',
    skills: ['Empathy', 'Medical Knowledge', 'Critical Thinking', 'Communication'],
    salaryRange: '$100,000 - $140,000',
    studyPath: 'Nursing degree (BSN), Master\'s (MSN) or Doctorate (DNP)',
    futureScope: 'Very high demand due to aging population.',
    difficulty: 'Hard',
    examples: ['Hospitals', 'Private Clinics', 'Public Health'],
    icon: 'Stethoscope'
  },
  {
    id: 'marketing-manager',
    title: 'Marketing Manager',
    category: 'Business',
    description: 'Plan and execute programs to generate interest in products or services.',
    skills: ['Strategic Planning', 'Communication', 'Market Research', 'Leadership'],
    salaryRange: '$70,000 - $130,000',
    studyPath: 'Business or Marketing degree',
    futureScope: 'Evolving with digital and social media trends.',
    difficulty: 'Medium',
    examples: ['Coca-Cola', 'Nike', 'Digital Agencies'],
    icon: 'TrendingUp'
  },
  {
    id: 'civil-servant',
    title: 'Civil Servant',
    category: 'Government Jobs',
    description: 'Work in various government departments to implement policies and provide public services.',
    skills: ['Administration', 'Public Policy', 'Integrity', 'Organization'],
    salaryRange: '$50,000 - $110,000',
    studyPath: 'Public Administration, Law, or specialized exams',
    futureScope: 'Stable career with good benefits.',
    difficulty: 'Medium',
    examples: ['Local Government', 'Federal Agencies', 'Diplomatic Service'],
    icon: 'Building2'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "What do you enjoy doing in your free time?",
    options: [
      { text: "Solving puzzles or coding", category: "Technology" },
      { text: "Helping people or learning about biology", category: "Healthcare" },
      { text: "Drawing, painting, or designing", category: "Arts & Design" },
      { text: "Organizing events or selling things", category: "Business" },
      { text: "Debating or learning about laws", category: "Government Jobs" }
    ]
  },
  {
    id: 2,
    question: "Which subject do you like the most?",
    options: [
      { text: "Math or Computer Science", category: "Technology" },
      { text: "Biology or Chemistry", category: "Healthcare" },
      { text: "Art or Literature", category: "Arts & Design" },
      { text: "Economics or Social Studies", category: "Business" },
      { text: "History or Political Science", category: "Government Jobs" }
    ]
  },
  {
    id: 3,
    question: "How do you prefer to work?",
    options: [
      { text: "Independently on a computer", category: "Technology" },
      { text: "In a team caring for others", category: "Healthcare" },
      { text: "In a creative studio environment", category: "Arts & Design" },
      { text: "Leading a group towards a goal", category: "Business" },
      { text: "Following structured procedures", category: "Government Jobs" }
    ]
  },
  {
    id: 4,
    question: "What kind of problems do you like to solve?",
    options: [
      { text: "Technical bugs or logical errors", category: "Technology" },
      { text: "Health issues or physical ailments", category: "Healthcare" },
      { text: "Visual or aesthetic challenges", category: "Arts & Design" },
      { text: "Financial or organizational problems", category: "Business" },
      { text: "Societal or administrative issues", category: "Government Jobs" }
    ]
  },
  {
    id: 6,
    question: "How do you feel about working with numbers and data?",
    options: [
      { text: "I love analyzing patterns and statistics", category: "Technology" },
      { text: "I prefer focusing on patient outcomes", category: "Healthcare" },
      { text: "I'd rather focus on visual aesthetics", category: "Arts & Design" },
      { text: "I like using data to drive business growth", category: "Business" },
      { text: "I like using data for public policy", category: "Government Jobs" }
    ]
  },
  {
    id: 7,
    question: "Which of these sounds most exciting to you?",
    options: [
      { text: "Building a new app or website", category: "Technology" },
      { text: "Saving lives in an emergency room", category: "Healthcare" },
      { text: "Designing a brand identity", category: "Arts & Design" },
      { text: "Launching a global marketing campaign", category: "Business" },
      { text: "Improving city infrastructure", category: "Government Jobs" }
    ]
  },
  {
    id: 8,
    question: "What is your preferred way to learn?",
    options: [
      { text: "Experimenting with code and tools", category: "Technology" },
      { text: "Hands-on clinical practice", category: "Healthcare" },
      { text: "Creating portfolios and projects", category: "Arts & Design" },
      { text: "Case studies and networking", category: "Business" },
      { text: "Studying regulations and history", category: "Government Jobs" }
    ]
  },
  {
    id: 9,
    question: "How do you handle high-pressure situations?",
    options: [
      { text: "I debug and find logical solutions", category: "Technology" },
      { text: "I stay calm and provide medical care", category: "Healthcare" },
      { text: "I use the pressure to fuel creativity", category: "Arts & Design" },
      { text: "I make quick strategic decisions", category: "Business" },
      { text: "I follow protocol and maintain order", category: "Government Jobs" }
    ]
  },
  {
    id: 10,
    question: "What impact do you want to have on the world?",
    options: [
      { text: "Innovate through technology", category: "Technology" },
      { text: "Improve human health and well-being", category: "Healthcare" },
      { text: "Inspire people through art and design", category: "Arts & Design" },
      { text: "Drive economic growth and prosperity", category: "Business" },
      { text: "Serve the public and ensure justice", category: "Government Jobs" }
    ]
  }
];
