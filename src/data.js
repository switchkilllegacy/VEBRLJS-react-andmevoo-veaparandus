export const courses = [
  {
    id: 1,
    title: 'Reacti alused',
    category: 'Programmeerimine',
    duration: '12 tundi',
    level: 'Algaja',
  },
  {
    id: 2,
    title: 'Python andmeanalüüsis',
    category: 'Andmeanalüüs',
    duration: '18 tundi',
    level: 'Edasijõudnu',
  },
  {
    id: 3,
    title: 'Veebilehe kujundamise alused',
    category: 'Veebiarendus',
    duration: '8 tundi',
    level: 'Algaja',
  },
  {
    id: 4,
    title: 'JavaScripti praktiline kursus',
    category: 'Programmeerimine',
    duration: '16 tundi',
    level: 'Kesktase',
  },
  {
    id: 5,
    title: 'Andmete visualiseerimine',
    category: 'Andmeanalüüs',
    duration: '10 tundi',
    level: 'Kesktase',
  },
];

export const categories = [
  'Kõik',
  ...new Set(courses.map((course) => course.category)),
];
