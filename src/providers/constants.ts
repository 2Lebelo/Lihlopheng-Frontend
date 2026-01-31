// export const API_URL = "https://api.fake-rest.refine.dev";
// export interface Subject {
//   id: string;
//   code: string;
//   name: string;
//   department: string;
//   description: string;
// }
import { subject } from "@/types";

export const mockSubjects: subject[] = [
  {
    id: '1',
    code: 'CS101',
    name: 'Introduction to Computer Science',
    department: 'Computer Science',
    description: 'An introductory course covering fundamental concepts of computer science including programming, algorithms, and data structures.'
  },
  {
    id: '2',
    code: 'MATH201',
    name: 'Calculus and Analytical Geometry',
    department: 'Mathematics',
    description: 'A comprehensive study of differential and integral calculus, including limits, derivatives, and applications in various fields.'
  },
  {
    id: '3',
    code: 'ENG102',
    name: 'English Composition and Literature',
    department: 'English',
    description: 'Development of writing skills through the study of various literary forms, rhetorical strategies, and critical analysis of texts.'
  }
];