import semesters1 from '../data/semesters_1.json';
import semesters2 from '../data/semesters_2.json';
import semesters3 from '../data/semesters_3.json';

export interface Subject {
  name: string;
  link: string;
  link_type: string;
}

export interface Semester {
  semester: string;
  subjects: Subject[];
}

export const semestersData: Semester[] = [
  ...semesters1,
  ...semesters2,
  ...semesters3,
];
