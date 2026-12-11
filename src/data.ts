// بيانات الأكاديمية: الصفوف والوحدات والدروس.
//
// التقسيمة للترم التاني زي ما مستر عبدالرحمن طلبها: كل صف ٦ وحدات.
// ابتدائي: كل وحدة ٥ دروس (الأول → الخامس).
// إعدادي: كل وحدة ٦ دروس (الأول → السادس)، والدرس الرابع قصة.
//
// كل درس فاضي دلوقتي، والمربع اللي جواه بيستقبل مادة الترم التاني زي ما هي.
// عشان تحط مادة درس: املا material (صور صفحات) أو pdf (ملف PDF) جوه الدرس نفسه في الملف ده.

export type Lesson = {
  n: number;
  unit?: string | null;
  title: string;
  titleAr?: string | null;
  // مادة الدرس للترم التاني: صور صفحات (PDF محوّل لصور) بتنزل ورا بعضها، أو ملف PDF واحد.
  material?: string[] | null;
  pdf?: string | null;
};
export type Grade = { id: string; label: string; labelFull: string; stage: string; accent: string; tile: string; hasVideo: boolean; videoOpensAt?: string | null; pages: { dir: string; count: number }; lessons: Lesson[] };

// الصفوف كلها بنفس الشكل: ٦ وحدات، والدروس مرقّمة جوه كل وحدة.
const UNITS = 6;
const AR_ORD = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'];

function buildLessons(perUnit: number, storyAt: number | null): Lesson[] {
  const out: Lesson[] = [];
  for (let u = 1; u <= UNITS; u += 1) {
    for (let i = 1; i <= perUnit; i += 1) {
      const isStory = storyAt === i;
      out.push({
        n: (u - 1) * perUnit + i,
        unit: `Unit ${u}`,
        title: isStory ? `Lesson ${i} · Story` : `Lesson ${i}`,
        titleAr: isStory ? `الدرس ${AR_ORD[i - 1]} · القصة` : `الدرس ${AR_ORD[i - 1]}`,
      });
    }
  }
  return out;
}

export const grades: Grade[] = [
  {
    id: 'g1',
    label: 'الصف الأول الابتدائي',
    labelFull: 'الصف الأول الابتدائي · Term 2',
    stage: 'primary',
    accent: '#c2185b',
    tile: '1',
    hasVideo: true,
    videoOpensAt: null,
    pages: { dir: 'g1', count: 0 },
    lessons: buildLessons(5, null),
  },
  {
    id: 'g2',
    label: 'الصف الثاني الابتدائي',
    labelFull: 'الصف الثاني الابتدائي · Term 2',
    stage: 'primary',
    accent: '#ef7d1a',
    tile: '2',
    hasVideo: true,
    videoOpensAt: null,
    pages: { dir: 'g2', count: 0 },
    lessons: buildLessons(5, null),
  },
  {
    id: 'g3',
    label: 'الصف الثالث الابتدائي',
    labelFull: 'الصف الثالث الابتدائي · Term 2',
    stage: 'primary',
    accent: '#2e8b57',
    tile: '3',
    hasVideo: true,
    videoOpensAt: null,
    pages: { dir: 'g3', count: 0 },
    lessons: buildLessons(5, null),
  },
  {
    id: 'g4',
    label: 'الصف الرابع الابتدائي',
    labelFull: 'الصف الرابع الابتدائي · Term 2',
    stage: 'primary',
    accent: '#1f6fb2',
    tile: '4',
    hasVideo: true,
    videoOpensAt: null,
    pages: { dir: 'g4', count: 0 },
    lessons: buildLessons(5, null),
  },
  {
    id: 'g5',
    label: 'الصف الخامس الابتدائي',
    labelFull: 'الصف الخامس الابتدائي · Term 2',
    stage: 'primary',
    accent: '#b3261e',
    tile: '5',
    hasVideo: true,
    videoOpensAt: null,
    pages: { dir: 'g5', count: 0 },
    lessons: buildLessons(5, null),
  },
  {
    id: 'g6',
    label: 'الصف السادس الابتدائي',
    labelFull: 'الصف السادس الابتدائي · Term 2',
    stage: 'primary',
    accent: '#7b3fa0',
    tile: '6',
    hasVideo: true,
    videoOpensAt: null,
    pages: { dir: 'g6', count: 0 },
    lessons: buildLessons(5, null),
  },
  {
    id: 'prep1',
    label: 'الصف الأول الإعدادي',
    labelFull: 'الصف الأول الإعدادي · Term 2',
    stage: 'prep',
    accent: '#c07a12',
    tile: 'ع١',
    hasVideo: false,
    videoOpensAt: null,
    pages: { dir: 'p1', count: 0 },
    lessons: buildLessons(6, 4),
  },
  {
    id: 'prep2',
    label: 'الصف الثاني الإعدادي',
    labelFull: 'الصف الثاني الإعدادي · Term 2',
    stage: 'prep',
    accent: '#12857e',
    tile: 'ع٢',
    hasVideo: false,
    videoOpensAt: null,
    pages: { dir: 'p2', count: 0 },
    lessons: buildLessons(6, 4),
  },
  {
    id: 'prep3',
    label: 'الصف الثالث الإعدادي',
    labelFull: 'الصف الثالث الإعدادي · Term 2',
    stage: 'prep',
    accent: '#4457b3',
    tile: 'ع٣',
    hasVideo: false,
    videoOpensAt: null,
    pages: { dir: 'p3', count: 0 },
    lessons: buildLessons(6, 4),
  },
];

// الأرقام محسوبة من البيانات نفسها، عشان الكروت متقولش رقم قديم.
export const stats = { lessons: grades.reduce((a, g) => a + g.lessons.length, 0), grades: grades.length };

// باسورد كل صف. الطالب بيكتبه مرة واحدة على جهازه ويفضل مفتوح.
// عشان تغيّر باسورد أي صف: غيّر الكلمة اللي جنبه هنا واعمل حفظ، وخلاص.
// خليها كلمة سهلة الكتابة على الموبايل، وحروف إنجليزي صغيرة وأرقام.
export const gradePasswords: Record<string, string> = {
  g1: 'prime1',
  g2: 'prime2',
  g3: 'prime3',
  g4: 'prime4',
  g5: 'prime5',
  g6: 'prime6',
  prep1: 'prep1',
  prep2: 'prep2',
  prep3: 'prep3',
};

export const phone = { display: '01095924854', tel: '+201095924854', wa: 'https://wa.me/201095924854' };

// لينكات جروبات الواتساب الحقيقية، مجموعة واحدة لكل صف.
// الصف الثالث الإعدادي ليه جروبين (بنين وبنات) على نفس الكارت.
export const groupInvites: Record<string, { label: string; href: string }[]> = {
  g1: [{ label: 'جروب الواتساب', href: 'https://chat.whatsapp.com/LPLpU23EkhtJZYd2jtMExp' }],
  g2: [{ label: 'جروب الواتساب', href: 'https://chat.whatsapp.com/EEkHS4Nr0lmH6r5StZG4wZ' }],
  g3: [{ label: 'جروب الواتساب', href: 'https://chat.whatsapp.com/Lh0kUhZDQj7Cz8AsQZ1klR' }],
  g4: [{ label: 'جروب الواتساب', href: 'https://chat.whatsapp.com/GzTGeEgHHtL64Ew3X5G4Sn' }],
  g5: [{ label: 'جروب الواتساب', href: 'https://chat.whatsapp.com/CblrTI5eto527W2GlD6MwT' }],
  g6: [{ label: 'جروب الواتساب', href: 'https://chat.whatsapp.com/BiChbpoGW3ABpbABPad8s9' }],
  prep1: [{ label: 'جروب الواتساب', href: 'https://chat.whatsapp.com/Gp5Ba67F9mm1V4dMctqBS2?s=sh&p=a&iam=2' }],
  prep2: [{ label: 'جروب الواتساب', href: 'https://chat.whatsapp.com/HVGjE4Au73i6PlmXowHODO?s=sh&p=a&iam=2' }],
  prep3: [
    { label: 'جروب البنين', href: 'https://chat.whatsapp.com/DfinvX8iKk2I3A6LW2wjip?s=sh&p=a&iam=2' },
    { label: 'جروب البنات', href: 'https://chat.whatsapp.com/LcvCJhb1KUxCJLkY2Tojhw?s=sh&p=a&iam=2' },
  ],
};

// لينكات صفحات الأكاديمية على السوشيال.
// فيسبوك لسه من غير لينك، فبنحطه هنا أول ما يوصل وبيظهر لوحده.
export const socials: { id: 'yt' | 'tt' | 'fb' | 'ig'; label: string; href: string }[] = [
  { id: 'yt', label: 'YouTube', href: 'https://www.youtube.com/@mr_abdulrahman_english' },
  { id: 'tt', label: 'TikTok', href: 'https://www.tiktok.com/@step.by.step.academy' },
  { id: 'fb', label: 'Facebook', href: 'https://www.facebook.com/people/Step-By-Step-Academy-Mr-Abdulrahman-Ali/61596618405947/' },
  { id: 'ig', label: 'Instagram', href: 'https://www.instagram.com/abdo.halafawy' },
];
