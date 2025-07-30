import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import Header from '../shared/Header';
import { fadeIn, infiniteScroll } from '../../utils/animations';
import recruitersData from '../../data/recruiters.json';
import imagesData from '../../data/images.json';

/**
 * Our Recruiters slide with infinite scrolling company logos
 */
const RecruitersSlide = () => {
  const frame = useCurrentFrame();
  const companies = recruitersData.companies;
  
  // Create multiple rows with different scroll directions and speeds
  const createCompanyRow = (startIndex, direction = 'left', speed = 2) => {
    const rowCompanies = [...companies, ...companies]; // Duplicate for seamless loop
    const scrollX = infiniteScroll(frame, speed, 1920);
    const finalScrollX = direction === 'left' ? scrollX : -scrollX;
    
    return (
      <div 
        className="flex items-center space-x-8 py-4"
        style={{
          transform: `translateX(${finalScrollX}px)`,
          width: 'fit-content',
        }}
      >
        {rowCompanies.map((company, index) => (
          <div
            key={`${company.name}-${index}`}
            className="bg-white rounded-lg shadow-md p-6 min-w-40 h-24 flex items-center justify-center"
          >
            <img 
              src={company.logo || imagesData.companies.defaultLogo}
              alt={company.name}
              className="max-w-full max-h-full object-contain"
            />
          </div>
        ))}
      </div>
    );
  };

  return (
    <AbsoluteFill>
      {/* Background with College Image Overlay */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${imagesData.backgrounds.college})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-black bg-opacity-40" />
      
      {/* Header */}
      <Header />
      
      {/* Title */}
      <div className="absolute top-32 left-0 right-0 text-center z-20">
        <h2 
          className="text-6xl font-bold text-white mb-4"
          style={{ opacity: fadeIn(frame, 0, 30) }}
        >
          Our Recruiters
        </h2>
        <div 
          className="w-32 h-1 bg-[#FFD700] mx-auto rounded-full"
          style={{ opacity: fadeIn(frame, 20, 30) }}
        />
      </div>
      
      {/* Scrolling Company Rows */}
      <div 
        className="absolute inset-0 flex flex-col justify-center space-y-6 overflow-hidden"
        style={{ 
          opacity: fadeIn(frame, 30, 40),
          paddingTop: '200px',
          paddingBottom: '100px'
        }}
      >
        {/* Row 1 - Left to Right */}
        {createCompanyRow(0, 'left', 1.5)}
        
        {/* Row 2 - Right to Left */}
        {createCompanyRow(4, 'right', 2)}
        
        {/* Row 3 - Left to Right */}
        {createCompanyRow(8, 'left', 1.8)}
        
        {/* Row 4 - Right to Left */}
        {createCompanyRow(0, 'right', 1.3)}
      </div>
    </AbsoluteFill>
  );
};

export default RecruitersSlide;