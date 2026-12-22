import React from 'react';
import CampusPage from '../components/CampusPage';
import { CAMPUSES, GALLERY } from '../data/site';

const campus = CAMPUSES.find((c) => c.id === 'lkps');

export default function LittleKrishnaBikanerPage() {
  return (
    <CampusPage
      campus={campus}
      seo={{
        title: 'LKPS English Academy, Gangashahar, Bikaner',
        description: 'LKPS English Academy (Little Krishna Public School), Gangashahar, Bikaner: English-medium early years school, Pre-Nursery to Class 5, part of Shree Krishna Public School. Admissions 2026-27 open.',
        path: '/little-krishna-public-school-bikaner',
      }}
      heroTitle={<>LKPS English Academy, <em className="text-gold-300">Gangashahar</em></>}
      intro="An English-medium start for young children, Pre-Nursery to Class 5, from the family behind Shree Krishna Public School."
      extra={
        <p>
          The early years shape how a child feels about learning for life. So every day at LKPS mixes play, stories
          and music with the first steps in reading, numbers and English.
        </p>
      }
      highlights={[
        { title: 'Learning through play', text: 'Activity-based lessons built on play, exploration and creative expression.' },
        { title: 'Small classes', text: 'Limited students in each class, so every child gets personal attention and care.' },
        { title: 'Caring teachers', text: 'Teachers trained in early childhood education and child psychology.' },
        { title: 'Whole-child growth', text: 'Thinking, movement, friendships and feelings developed together.' },
        { title: 'Safe and child-friendly', text: 'Play area, ride-on toys and bright classrooms designed for little ones.' },
        { title: 'Part of SKPS', text: 'Children can move on to our Udairamsar campus for Classes 6 to 12.' },
      ]}
      programmes={[
        { age: 'Age 2–3', title: 'Pre-Nursery & Nursery', text: 'A gentle start to school through play, music, art and sensory activities.' },
        { age: 'Age 3–5', title: 'Kindergarten', text: 'Letters, numbers, rhymes and early English, through games and stories.' },
        { age: 'Class 1–5', title: 'Primary', text: 'A strong base in English, Maths and Science, ready for higher classes.' },
      ]}
      gallery={[GALLERY[21], GALLERY[20], GALLERY[22], GALLERY[16], GALLERY[23]]}
    />
  );
}
