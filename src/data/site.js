// All school content lives here. Edit this file to update the website.
// Everything below comes from the school's own posters, certificates and the
// previous site. Do not add names, scores or quotes that are not real.

export const SITE = {
  name: 'Shree Krishna Public School',
  shortName: 'SKPS',
  fullName: 'Shree Krishna Public Senior Secondary School',
  url: 'https://www.shreekrishnaschools.com',
  founded: 2004,
  tagline: 'Quality of Education',
  motto: 'Where learning comes before everything',
  email: 'skpsudairamsar@gmail.com',
  phone: '+918708275671',
  phoneDisplay: '+91 87082 75671',
  phone2: '+919001547343',
  phone2Display: '+91 90015 47343',
  whatsapp: '918708275671',
  hours: 'Monday – Saturday, 8:00 AM – 4:00 PM',
  admissionsYear: '2026-27',
  // Set VITE_APP_URL (e.g. https://app.shreekrishnaschools.com) once the app
  // server is live: every Login button then opens the app's sign-in page.
  // Until then the Login buttons open /login here, which says login is opening soon.
  appUrl: (import.meta.env.VITE_APP_URL || '').replace(/\/$/, ''),
  get loginLive() { return Boolean(this.appUrl); },
  get loginHref() { return this.appUrl ? `${this.appUrl}/login` : '/login'; },
  social: {
    facebook: 'https://www.facebook.com/skpsudairamsar/',
    instagram: 'https://www.instagram.com/shree_krishna_publicudairamsar/',
    instagramLkps: 'https://www.instagram.com/lkpsenglishacademy/',
  },
};

export const yearsSince = () => new Date().getFullYear() - SITE.founded;

export const NAV = [
  { label: 'About', to: '/about' },
  {
    label: 'Campuses',
    to: '/campuses',
    children: [
      { label: 'Udairamsar · Nursery – 12', to: '/shree-krishna-public-school-udairamsar' },
      { label: 'LKPS Bikaner · Pre-Nursery – 5', to: '/little-krishna-public-school-bikaner' },
    ],
  },
  { label: 'Achievements', to: '/achievements' },
  {
    label: 'School Life',
    to: '/facilities',
    children: [
      { label: 'Facilities', to: '/facilities' },
      { label: 'Transport', to: '/transport' },
      { label: 'Events', to: '/events' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'Faculty', to: '/faculty' },
    ],
  },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Contact', to: '/contact' },
];

export const CAMPUSES = [
  {
    id: 'udairamsar',
    name: 'Shree Krishna Public School',
    place: 'Udairamsar, Bikaner',
    badge: 'Main Campus',
    classes: 'Nursery to Class 12',
    board: 'RBSE affiliated · Senior Secondary',
    since: 'Since 2004',
    address: 'N.H. 89, near Dhamiya Petrol Pump, Udairamsar, Bikaner, Rajasthan 334402',
    plusCode: 'W7QW+9G6',
    image: '/images/gallery/photo_2026-02-05 18.30.06.jpeg',
    logo: '/images/logo-full.png',
    page: '/shree-krishna-public-school-udairamsar',
    mapQuery: 'W7QW+9G6 Udairamsar Rajasthan 334402',
    summary:
      'The school where it all began. Senior secondary classes under the Rajasthan Board, with science labs, a library, sports and a strong record in NEET, JEE and board exams.',
  },
  {
    id: 'lkps',
    name: 'LKPS English Academy',
    formerly: 'Little Krishna Public School',
    place: 'Gangashahar, Bikaner',
    badge: 'Early Years Campus',
    classes: 'Pre-Nursery to Class 5',
    board: 'English medium · Play-based learning',
    since: 'Since 2024',
    address: 'C-115 Vyapaar Nagar, Gharsisar Road, Gangashahar, Bikaner, Rajasthan 334003',
    image: '/images/gallery/photo_2026-02-05 18.30.24.jpeg',
    logo: '/images/lkps-english-academy-logo.png',
    page: '/little-krishna-public-school-bikaner',
    mapQuery: 'C-115 Vyapaar Nagar Gangashahar Bikaner',
    summary:
      'A warm, English-medium start for young children. Small classes, play-based learning and teachers trained in early childhood, with the values of the SKPS family.',
  },
];

export const STATS = [
  { value: '2004', label: 'Founded in Udairamsar' },
  { value: '22', label: 'NEET & JEE selections in 2026' },
  { value: '16', label: 'Future doctors in 2026' },
  { value: '30,000+', label: 'Students taught' },
];

export const LEADERS = [
  {
    name: 'Mr. Birendra Singh Yadav',
    role: 'Founder & Managing Director',
    image: '/images/leadership/managing-director.png',
    note: 'Started the school in 2004 with almost nothing but a belief that every child deserves a good education.',
  },
  {
    name: 'Mrs. Suresh Yadav',
    role: 'Principal & Co-Founder',
    image: '/images/leadership/principal-suresh-yadav.png',
    note: 'Best Principal Award, Indian Talent Olympiad. Shaped the school around discipline and values.',
  },
  {
    name: 'Mr. Bhanwar Singh',
    role: 'Director',
    image: '/images/leadership/director.png',
    note: 'Guides the school family with experience and care.',
  },
];

export const PRINCIPAL_MESSAGE = [
  'At Shree Krishna Public School we believe education is about values, discipline and the future of every child. We focus not on profits, but on the principles that shape young lives.',
  'Since 2004 we have been driven by one vision: quality education for every student, whatever their background. We have built a school where learning comes before everything.',
];

export const STORY = {
  lead: 'Founded in 2004 in Udairamsar, Bikaner, the story of Shree Krishna Public School is one of extraordinary courage.',
  paragraphs: [
    'It began with Mr. Birendra Singh Yadav, who started his journey teaching under a tree, with barely any resources but an unshakeable belief in education.',
    'In those early days he played every role the school needed: bus driver at 4 AM, caretaker at dawn, manager through the morning, government school teacher by noon and free tutor for students in the evening. He kept that routine for years to build what stands today.',
    'Alongside him, Mrs. Suresh Yadav shaped the school’s identity with discipline and values. Today the school family spans two campuses, has taught more than 30,000 students, and in 2026 alone saw 22 of its students selected: 16 for medical colleges, including AIIMS Raipur, and 3 for IITs.',
  ],
  quote: 'Values and discipline are the true foundation of success.',
};

export const PILLARS = [
  {
    title: 'Academic rigour',
    text: 'RBSE curriculum taught with care, regular tests and personal attention, so every child keeps up and the strong ones go further.',
  },
  {
    title: 'Values & discipline',
    text: 'Respect, honesty and hard work are part of every school day, not a poster on the wall.',
  },
  {
    title: 'Sport & character',
    text: 'Karate, athletics and games build confidence. Our students bring home district and state medals every year.',
  },
  {
    title: 'Fair to every family',
    text: 'Founded on the idea that values come before money. Merit scholarships help deserving students.',
  },
];

// From the school's own congratulation posters.
export const ACHIEVERS = [
  { name: 'Amisha Karwasara', exam: 'NEET', score: '688', outOf: '720', result: 'Selected for MBBS' },
  { name: 'Aashish Gaat', exam: 'NEET', score: '685', outOf: '720', result: 'Selected for MBBS' },
  { name: 'Vishna Ram', exam: 'NEET 2025', score: '655', outOf: '720', result: 'MBBS · AIR 5,839' },
  { name: 'Mahesh Godara', exam: 'NEET', score: 'AIR 6,795', result: 'MBBS · Govt. M.P. Shah Medical College, Jamnagar' },
  { name: 'Pooja Yadav', exam: 'NEET', score: 'MBBS', result: 'Govt. Medical College (RIMS), Ongole' },
  { name: 'Manisha Karwasara', exam: 'NEET', score: 'MBBS', result: 'Govt. Medical College, Churu' },
  { name: 'Kalu Ram Tard', exam: 'JEE Advanced', score: 'IIT Delhi', result: 'AIR 2,452 · OBC rank 366' },
];

/* Result 2026, from the school's official result poster (NEET & JEE 2026). */
export const RESULT_2026 = {
  year: 2026,
  poster: '/images/results/result-2026-poster.jpg',
  totals: [
    { value: '22', label: 'Selections in 2026' },
    { value: '16', label: 'Future doctors (NEET)' },
    { value: '647', label: 'Highest NEET score' },
    { value: '3', label: 'IIT selections' },
  ],
  topper: {
    name: 'Shree Krishan Siyag',
    score: '647',
    outOf: '720',
    exam: 'NEET 2026',
    result: 'MBBS · AIIMS Raipur',
    tag: 'With Class 12',
    photo: '/images/results/topper-2026.webp',
  },
  // Ranked by score, as on the poster. tag: 'With Class 12' = cleared in the same year as Class 12.
  neet: [
    { rank: 1, name: 'Shree Krishan Siyag', score: '647', college: 'AIIMS Raipur', tag: 'With Class 12' },
    { rank: 2, name: 'Mukesh Godara', score: '622', college: 'KGMU Lucknow' },
    { rank: 3, name: 'Harshit Jaat', score: '597', college: 'LLRMC Meerut' },
    { rank: 4, name: 'Manish Kadwasra', score: '588', college: 'GMC Kathua', tag: 'With Class 12' },
    { rank: 5, name: 'Hari Kishan', score: '588', college: 'GMC Nagaur' },
    { rank: 6, name: 'Virendra Solanki', score: '587', college: 'RCSM Kolhapur', tag: 'With Class 12' },
    { rank: 7, name: 'Aarti Siyag', score: '586', college: 'GMC Sawai Madhopur' },
    { rank: 8, name: 'Anjali Gat', score: '584', college: 'SLBSGMC Himachal' },
    { rank: 9, name: 'Neha Sharma', score: '576', college: 'SVMC' },
    { rank: 10, name: 'Vikash Siyag', score: '574', college: 'GMC Doda, J&K' },
    { rank: 11, name: 'Govind Soni', score: '561', college: 'IVRI Bareilly', tag: 'BVSc' },
    { rank: 12, name: 'Nirmal', score: '560', college: 'Allotment awaited' },
    { rank: 13, name: 'Bhawana', score: '555', college: 'Allotment awaited' },
    { rank: 14, name: 'Ritu Bishnoi', score: '552', college: 'GMC Hyderabad' },
    { rank: 15, name: 'Anita', score: '545', college: 'Allotment awaited' },
    { rank: 16, name: 'Abhishek Sahu', score: null, college: 'LLRMC Meerut' },
  ],
  others: [
    { name: 'Shubhkaran', where: 'IIT Roorkee', course: 'B.Tech' },
    { name: 'Khetpal', where: 'IIT Guwahati', course: 'B.Tech', tag: 'With Class 12' },
    { name: 'Abhijeet', where: 'Selected in IIT', course: 'B.Tech', tag: 'With Class 12' },
    { name: 'Harish Kaswan', where: 'IMU Kolkata', course: 'Marine / B.Tech' },
    { name: 'Chitranshu Yadav', where: 'RTU Kota', course: 'B.Tech' },
    { name: 'Bhagyashri', where: 'SOU Ahmedabad', course: 'Professional course' },
  ],
};

export const BOARD_TOPPERS = {
  title: 'RBSE Class 10',
  students: [
    { name: 'Kiran Nain', score: '97%' },
    { name: 'Amisha Singhal', score: '97%' },
    { name: 'Mamta', score: '96%' },
    { name: 'Umesh Siyag', score: '96%' },
    { name: 'Nishika Yadav', score: '95%' },
    { name: 'Radha Godara', score: '95%' },
    { name: 'Rohit Jakhar', score: '95%' },
  ],
};

export const HONOURS = [
  {
    figure: 'Top 1,000',
    title: 'Best Principal Award',
    text: 'Indian Talent Olympiad placed the school among the top 1,000 of 15 lakh schools in India.',
  },
  { figure: '38', title: 'Gold medals in one year', text: 'SOF International Olympiads.' },
  { figure: '5', title: 'Black belts in one year', text: 'Okinawa Shorin-Ryu Karate.' },
  { figure: '25', title: 'Sports medals in one year', text: 'District and state level games.' },
  { figure: '4 yrs', title: 'Gold in games', text: 'Four years in a row.' },
];

export const CERTIFICATES = [
  {
    src: '/images/achievements/WhatsApp_Image_2025-12-02_at_18.32.52-e978874f-94e5-4cda-a7c9-56bd65e6cdd6.png',
    title: 'Best Principal Award',
    text: 'Indian Talent Olympiad',
  },
  {
    src: '/images/achievements/WhatsApp_Image_2025-12-02_at_18.35.01-4f840596-1c32-47a8-ac4c-a590a5b9ba60.png',
    title: 'Award letter',
    text: 'Indian Talent Olympiad',
  },
  {
    src: '/images/achievements/WhatsApp_Image_2025-12-02_at_18.35.06-c4f1bd20-a074-413d-ad86-ae5adc0f4804.png',
    title: 'Achievement certificate',
    text: 'Best Principal Award',
  },
  {
    src: '/images/achievements/WhatsApp_Image_2025-12-02_at_18.34.51-981c573a-a11f-49e3-ab1d-0ebd22b68ff5.png',
    title: 'School achievements',
    text: 'Overview',
  },
  {
    src: '/images/achievements/WhatsApp_Image_2025-12-02_at_18.32.18-6d9c9dc2-12c2-4d2e-a733-c1da0a5b4ffb.png',
    title: 'In the news',
    text: 'Dainik Bhaskar',
  },
];

export const FACILITIES = [
  { icon: 'book', title: 'Library', text: 'Books, journals and quiet reading space for every age.' },
  { icon: 'flask', title: 'Science labs', text: 'Physics, Chemistry and Biology labs for hands-on practicals.' },
  { icon: 'monitor', title: 'Computer lab', text: 'Computers with internet for digital skills from early classes.' },
  { icon: 'award', title: 'Sports & karate', text: 'Ground for cricket, football and athletics, plus karate training.' },
  { icon: 'feather', title: 'Art & music', text: 'Art, craft, music and dance to build creativity and confidence.' },
  { icon: 'users', title: 'Auditorium', text: 'Assemblies, annual functions and cultural programmes.' },
  { icon: 'heart', title: 'Medical room', text: 'First aid and care with trained staff on campus.' },
  { icon: 'shield', title: 'Safe campus', text: 'CCTV, staff on duty and clear safety procedures.' },
  { icon: 'truck', title: 'School transport', text: 'Buses with attendants on routes across Udairamsar and Bikaner.' },
];

export const ADMISSION_STEPS = [
  { title: 'Enquire', text: 'Send the form below, call, or walk in to either campus.' },
  { title: 'Visit', text: 'See the classrooms and meet the teachers on a campus tour.' },
  { title: 'Apply', text: 'Fill the application form at the school office.' },
  { title: 'Interact', text: 'A short, age-appropriate interaction with your child.' },
  { title: 'Join', text: 'Complete the formalities and welcome to the family.' },
];

export const DOCUMENTS = [
  'Birth certificate of the child',
  'Previous school records and transfer certificate (if joining from another school)',
  'ID proof of the child and a parent',
];

export const FAQS = [
  {
    q: 'How do I apply for admission?',
    a: 'Send the enquiry form, call us or visit either campus. We will show you around, give you the application form and guide you through the documents. Admissions run through the year, subject to seats.',
  },
  {
    q: 'Which board does the school follow?',
    a: 'The Udairamsar campus is affiliated to the Rajasthan Board of Secondary Education (RBSE) up to Class 12. LKPS English Academy in Gangashahar teaches Pre-Nursery to Class 5 in English medium.',
  },
  {
    q: 'What are the school timings?',
    a: 'Classes run from 8:00 AM to 2:00 PM. The office is open Monday to Saturday, 8:00 AM to 4:00 PM.',
  },
  {
    q: 'Is school transport available?',
    a: 'Yes. Our buses cover the main routes around Udairamsar and Bikaner, with an attendant on board. Call us to check the route for your area.',
  },
  {
    q: 'Do you prepare students for NEET and JEE?',
    a: 'Yes. Science students get focused preparation alongside the board syllabus. In 2026, 22 of our students were selected: 16 through NEET (top score 647/720, MBBS at AIIMS Raipur) and 6 in engineering and other courses, including IIT Roorkee and IIT Guwahati.',
  },
  {
    q: 'What activities are there beyond studies?',
    a: 'Karate (with black-belt training), cricket, football, athletics, music, dance, art and craft, science club and national Olympiads.',
  },
  {
    q: 'Are scholarships available?',
    a: 'Yes, merit scholarships for students who excel in studies and sport, and support for deserving families. Ask at the office for details.',
  },
  {
    q: 'How will I know how my child is doing?',
    a: 'Regular parent–teacher meetings and report cards. Soon you will also see attendance, test results and progress online, using your child’s login.',
  },
];

export const EVENTS = [
  { month: 'March', title: 'Annual Sports Day', place: 'Main campus ground', text: 'Athletics, team games and a day that celebrates effort and sportsmanship.', tag: 'Sports' },
  { month: 'March', title: 'Parent–Teacher Meeting', place: 'Both campuses', text: 'One-to-one time with teachers to review progress and set goals.', tag: 'Parents' },
  { month: 'April', title: 'Science Exhibition', place: 'School auditorium', text: 'Students present working models and experiments from every stream.', tag: 'Academic' },
  { month: 'May', title: 'Cultural Festival', place: 'School auditorium', text: 'Music, dance and drama by students of every class.', tag: 'Culture' },
  { month: 'Through the year', title: 'Olympiads', place: 'SOF & Indian Talent Olympiad', text: 'Our students have won 38 gold medals in a single year.', tag: 'Academic' },
  { month: 'Every year', title: 'Annual Function', place: 'Udairamsar & Gangashahar', text: 'The whole school family celebrates the year’s achievers on stage.', tag: 'Culture' },
];

const g = (t) => `/images/gallery/photo_2026-02-05 ${t}.jpeg`;
export const GALLERY = [
  { src: g('18.29.56'), cat: 'Medal winners', alt: 'Medal-winning students with the principal at Udairamsar' },
  { src: g('18.29.54'), cat: 'Medal winners', alt: 'Students with their Olympiad medals' },
  { src: g('18.30.06'), cat: 'Medal winners', alt: 'Medal winners with teachers in front of the school mural' },
  { src: g('18.29.57'), cat: 'Medal winners', alt: 'Olympiad medal winners with teachers' },
  { src: g('18.30.02'), cat: 'Medal winners', alt: 'Students holding up their medals' },
  { src: g('18.30.04'), cat: 'Medal winners', alt: 'Group of medal winners in school blazers' },
  { src: g('18.30.05'), cat: 'Medal winners', alt: 'Students with medals and teachers' },
  { src: g('18.30.08'), cat: 'Medal winners', alt: 'Medal winners with the principal' },
  { src: g('18.30.14'), cat: 'Medal winners', alt: 'Students celebrating their medals' },
  { src: g('18.30.19'), cat: 'Medal winners', alt: 'Large group of Olympiad medal winners' },
  { src: g('18.28.58'), cat: 'Medal winners', alt: 'Medal winners on the stage' },
  { src: g('18.29.01'), cat: 'Medal winners', alt: 'Young medal winners with teachers' },
  { src: g('18.29.14'), cat: 'Medal winners', alt: 'A young student with a medal' },
  { src: g('18.28.52'), cat: 'Felicitation', alt: 'A student being honoured at the school' },
  { src: g('18.29.13'), cat: 'Felicitation', alt: 'A student receiving a prize' },
  { src: g('18.29.15'), cat: 'Felicitation', alt: 'An achiever with a teacher' },
  { src: g('18.29.48'), cat: 'Felicitation', alt: 'Students honoured at LKPS' },
  { src: g('18.29.49'), cat: 'Felicitation', alt: 'Prize distribution at LKPS' },
  { src: g('18.29.50'), cat: 'Felicitation', alt: 'A student receiving an award' },
  { src: g('18.29.40'), cat: 'Felicitation', alt: 'Teachers with students at a felicitation' },
  { src: g('18.30.24'), cat: 'Early years', alt: 'Young children in the LKPS play area' },
  { src: g('18.30.26'), cat: 'Early years', alt: 'A smiling child at LKPS English Academy' },
  { src: g('18.30.27'), cat: 'Early years', alt: 'Children on ride-on toys at LKPS' },
  { src: g('18.30.31'), cat: 'Early years', alt: 'Play-based learning at LKPS' },
  { src: g('18.15.56'), cat: 'Early years', alt: 'Children playing at LKPS' },
  { src: g('18.29.10'), cat: 'Results', alt: 'RBSE Class 10 toppers poster' },
  { src: g('18.29.05'), cat: 'Results', alt: 'RBSE Class 5 results 2025 poster' },
  { src: g('18.17.23'), cat: 'Results', alt: 'Amisha Karwasara, NEET 688/720' },
  { src: g('18.28.27'), cat: 'Results', alt: 'Aashish Gaat, NEET 685/720' },
  { src: g('18.29.30'), cat: 'Results', alt: 'Kalu Ram Tard, selected for IIT Delhi' },
  { src: g('18.29.22'), cat: 'Results', alt: 'Mahesh Godara, selected for MBBS' },
  { src: g('18.29.25'), cat: 'Results', alt: 'Pooja Yadav, selected for MBBS' },
  { src: g('18.29.31'), cat: 'Results', alt: 'Manisha Karwasara, selected for MBBS' },
  { src: g('18.29.58'), cat: 'In the news', alt: 'Newspaper coverage of the school’s Olympiad results' },
  { src: g('18.29.43'), cat: 'In the news', alt: 'Annual function banner' },
];
