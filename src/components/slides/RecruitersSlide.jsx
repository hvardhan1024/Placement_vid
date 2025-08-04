import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import Header from '../shared/Header';
import { fadeIn } from '../../utils/animations';
import Card from '../shared/Card';

const recruiters = [
  { name: 'Company A', color: '#1E3A8A' },
  { name: 'Company B', color: '#15803D' },
  { name: 'Company C', color: '#B91C1C' },
  { name: 'Company D', color: '#6B7280' },
  { name: 'Company E', color: '#1E3A8A' },
  { name: 'Company F', color: '#15803D' },
];

const RecruitersSlide = () => {
  const frame = useCurrentFrame();
  const opacity = fadeIn(frame, 0, 30);

  return (
    <AbsoluteFill>
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200" />
      <Header />
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-36 pb-20" style={{ opacity }}>
        <h2 className="text-7xl font-bold text-gray-800 mb-12 text-center">
          Top Recruiters 2024-25
        </h2>
        <div className="grid grid-cols-3 gap-12 max-w-7xl mx-auto px-12">
          {recruiters.map((recruiter, index) => (
            <Card
              key={index}
              className="text-center min-h-48 flex flex-col justify-center"
              style={{
                opacity,
                width: '360px',
                padding: '2.5rem',
              }}
              hover={true}
            >
              <h3 className="text-3xl font-semibold" style={{ color: recruiter.color }}>
                {recruiter.name}
              </h3>
            </Card>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default RecruitersSlide;