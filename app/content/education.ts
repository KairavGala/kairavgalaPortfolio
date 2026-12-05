import type { EducationEntry } from '@types';

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'nes-national-public-school',
    institution: 'NES National Public School',
    location: 'Mulund',
    qualification: 'ICSE',
    level: 'Class 10',
    result: '93.8%',
    status: 'completed',
    statusLabel: 'Completed',
  },
  {
    id: 'iitians-spectrum',
    institution: 'IITians Spectrum',
    description: 'JEE preparation',
    status: 'attending_preparing',
    statusLabel: 'Attending / Preparing',
  },
  {
    id: 'scaler-school-of-technology',
    institution: 'Scaler School of Technology',
    description: 'Aspiring student',
    status: 'future_aspiration',
    statusLabel: 'Future aspiration — NOT enrolled or admitted',
    isEnrolled: false,
  },
];
