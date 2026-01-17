// Mock data for Student Book Exchange Platform

export const streams = [
  'BCA',
  'BCOM',
  'BVOC',
  'BA',
  'BBA'

];

export const semesters = [1, 2, 3, 4, 5, 6];

export const conditions = ['New', 'Like New', 'Good', 'Fair', 'Acceptable'];

export const materials = [
  {
    id: '1',
    title: 'Data Structures and Algorithms',
    stream: 'CSE',
    semester: 3,
    condition: 'Good',
    price: 450,
    type: 'sell',
    seller: {
      id: 'u1',
      name: 'Rahul Kumar',
      avatar: 'RK',
      year: 'Final Year'
    },
    description: 'Complete DSA book with handwritten notes. All chapters covered with examples.',
    image: '#10b981',
    uploadedAt: '2025-01-15'
  },
  {
    id: '2',
    title: 'Digital Electronics',
    stream: 'ECE',
    semester: 4,
    condition: 'Like New',
    price: 0,
    type: 'exchange',
    seller: {
      id: 'u2',
      name: 'Priya Sharma',
      avatar: 'PS',
      year: 'Third Year'
    },
    description: 'Looking to exchange for Signals and Systems book.',
    image: '#3b82f6',
    uploadedAt: '2025-01-18'
  },
  {
    id: '3',
    title: 'Operating Systems Concepts',
    stream: 'CSE',
    semester: 5,
    condition: 'Good',
    price: 380,
    type: 'sell',
    seller: {
      id: 'u3',
      name: 'Amit Singh',
      avatar: 'AS',
      year: 'Final Year'
    },
    description: 'Classic OS book by Silberschatz. Some highlighting but in good condition.',
    image: '#8b5cf6',
    uploadedAt: '2025-01-20'
  },
  {
    id: '4',
    title: 'Database Management Systems',
    stream: 'BCA',
    semester: 4,
    condition: 'New',
    price: 520,
    type: 'sell',
    seller: {
      id: 'u4',
      name: 'Sneha Patel',
      avatar: 'SP',
      year: 'Third Year'
    },
    description: 'Brand new DBMS book, never used. Bought extra by mistake.',
    image: '#06b6d4',
    uploadedAt: '2025-01-22'
  },
  {
    id: '5',
    title: 'Thermodynamics Engineering',
    stream: 'ME',
    semester: 3,
    condition: 'Fair',
    price: 280,
    type: 'sell',
    seller: {
      id: 'u5',
      name: 'Vikas Reddy',
      avatar: 'VR',
      year: 'Second Year'
    },
    description: 'Standard thermodynamics textbook. Some wear and tear but fully readable.',
    image: '#f59e0b',
    uploadedAt: '2025-01-10'
  },
  {
    id: '6',
    title: 'Computer Networks',
    stream: 'CSE',
    semester: 5,
    condition: 'Like New',
    price: 0,
    type: 'exchange',
    seller: {
      id: 'u6',
      name: 'Anjali Verma',
      avatar: 'AV',
      year: 'Final Year'
    },
    description: 'Tanenbaum book. Want to exchange for Compiler Design.',
    image: '#14b8a6',
    uploadedAt: '2025-01-25'
  },
  {
    id: '7',
    title: 'Marketing Management',
    stream: 'BBA',
    semester: 6,
    condition: 'Good',
    price: 340,
    type: 'sell',
    seller: {
      id: 'u7',
      name: 'Rohit Gupta',
      avatar: 'RG',
      year: 'Final Year'
    },
    description: 'Kotler marketing book with case studies. Great for exam prep.',
    image: '#ec4899',
    uploadedAt: '2025-01-12'
  },
  {
    id: '8',
    title: 'Structural Analysis',
    stream: 'Civil',
    semester: 5,
    condition: 'Good',
    price: 410,
    type: 'sell',
    seller: {
      id: 'u8',
      name: 'Karan Malhotra',
      avatar: 'KM',
      year: 'Third Year'
    },
    description: 'Complete structural analysis guide with solved examples.',
    image: '#6366f1',
    uploadedAt: '2025-01-16'
  }
];

export const mockUser = {
  id: 'u1',
  name: 'Rahul Kumar',
  email: 'rahul.kumar@college.edu',
  stream: 'CSE',
  semester: 7,
  avatar: 'RK',
  uploadedMaterials: ['1']
};
