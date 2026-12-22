import React from 'react';
import CampusPage from '../components/CampusPage';
import { CAMPUSES, GALLERY } from '../data/site';

const campus = CAMPUSES.find((c) => c.id === 'udairamsar');

export default function ShreeKrishnaUdairamsarPage() {
  return (
    <CampusPage
      campus={campus}
      seo={{
        title: 'Udairamsar Campus, RBSE School in Bikaner',
        description: 'Shree Krishna Public School, Udairamsar, Bikaner: RBSE affiliated senior secondary school, Nursery to Class 12, since 2004. NEET, JEE and board results every year. Admissions 2026-27 open.',
        path: '/shree-krishna-public-school-udairamsar',
      }}
      heroTitle={<>Shree Krishna Public School, <em className="text-gold-300">Udairamsar</em></>}
      intro="Our main campus since 2004: Nursery to Class 12 under the Rajasthan Board, on N.H. 89 in Udairamsar, Bikaner."
      extra={
        <p>
          It is here that the school began, and here that our students prepare for board exams, NEET and JEE. In recent
          years they have been selected for MBBS at government medical colleges and for IIT Delhi.
        </p>
      }
      highlights={[
        { title: 'RBSE affiliated', text: 'Recognised Rajasthan Board curriculum from Nursery to Class 12, with science at senior secondary.' },
        { title: 'Strong board results', text: 'Class 10 toppers at 95–97%, and strong results in Classes 5, 8, 10 and 12.' },
        { title: 'NEET & JEE success', text: '22 selections in 2026: 16 future doctors (AIIMS Raipur, KGMU Lucknow and more) and IIT Roorkee, IIT Guwahati.' },
        { title: 'National recognition', text: 'Best Principal Award: among India’s top 1,000 of 15 lakh schools (Indian Talent Olympiad).' },
        { title: 'Sport & karate', text: 'Gold in games for four years in a row, 25 sports medals and 5 black belts in a single year.' },
        { title: 'Labs & library', text: 'Physics, Chemistry, Biology and computer labs, and a library for every class.' },
      ]}
      gallery={[GALLERY[0], GALLERY[1], GALLERY[3], GALLERY[13], GALLERY[9]]}
    />
  );
}
