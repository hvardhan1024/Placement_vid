import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Trophy, Medal, Award } from 'lucide-react';
import Header from '../shared/Header';
import Card from '../shared/Card';
import { fadeIn, scaleIn } from '../../utils/animations';
import studentsData from '../../data/students.json';

/**
 * Top 3 offers slide component
 */
const TopOffersSlide = () => {
  const frame = useCurrentFrame();
  const topOffers = studentsData.top_offers;
  
  const titleOpacity = fadeIn(frame, 0, 30);
  
  // Podium arrangement: 2nd, 1st, 3rd
  const arrangePodium = (offers) => {
    if (offers.length < 3) return offers;
    return [offers[1], offers[0], offers[2]]; // 2nd, 1st, 3rd
  };
  
  const podiumOffers = arrangePodium(topOffers);
  
  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return Trophy;
      case 2: return Medal;
      case 3: return Award;
      default: return Award;
    }
  };
  
  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return '#FFD700'; // Gold
      case 2: return '#C0C0C0'; // Silver
      case 3: return '#CD7F32'; // Bronze
      default: return '#4A90E2';
    }
  };

  return (
    <AbsoluteFill>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-orange-100" />
      
      {/* Header */}
      <Header />
      
      {/* Title */}
      <div className="absolute top-32 left-0 right-0 text-center z-20">
        <div className="flex items-center justify-center mb-6">
          <Trophy className="mr-4 text-[#FFD700]" size={48} />
          <h2 
            className="text-6xl font-bold text-[#150056]"
            style={{ opacity: titleOpacity }}
          >
            Top 3 Offers
          </h2>
          <Trophy className="ml-4 text-[#FFD700]" size={48} />
        </div>
        <p 
          className="text-2xl text-gray-600 mb-4"
          style={{ opacity: fadeIn(frame, 20, 30) }}
        >
          Batch 2023-25
        </p>
        <div 
          className="w-40 h-1 bg-gradient-to-r from-[#FFD700] to-[#FF8C00] mx-auto rounded-full"
          style={{ opacity: fadeIn(frame, 30, 30) }}
        />
      </div>
      
      {/* Podium Cards */}
      <div className="absolute inset-0 flex items-center justify-center pt-80 pb-16">
        <div className="flex items-end justify-center space-x-8 max-w-6xl mx-auto px-8">
          {podiumOffers.map((student, index) => {
            const startFrame = 50 + (index * 20);
            const cardOpacity = fadeIn(frame, startFrame, 30);
            const cardScale = scaleIn(frame, startFrame, 30);
            const RankIcon = getRankIcon(student.rank);
            const rankColor = getRankColor(student.rank);
            
            // Adjust height for podium effect
            const heights = {
              0: 'h-96', // 2nd place - medium height
              1: 'h-[28rem]', // 1st place - tallest
              2: 'h-80' // 3rd place - shortest
            };

            return (
              <Card
                key={student.rank}
                className={`${heights[index]} w-80 flex flex-col items-center justify-center text-center relative`}
                style={{
                  opacity: cardOpacity,
                  transform: `scale(${cardScale})`,
                  backgroundColor: student.rank === 1 ? '#FFF9E6' : 'white',
                  border: student.rank === 1 ? '3px solid #FFD700' : '1px solid #e0e0e0',
                }}
              >
                {/* Rank Badge */}
                <div 
                  className="absolute -top-6 w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: rankColor }}
                >
                  <RankIcon color="white" size={32} />
                </div>
                
                {/* Student Photo */}
                <img 
                  src={student.image}
                  alt={student.name}
                  className="w-28 h-28 rounded-full object-cover border-4 mb-6"
                  style={{ borderColor: rankColor }}
                />
                
                {/* Student Info */}
                <h3 className="text-2xl font-bold text-[#150056] mb-3">
                  {student.name}
                </h3>
                
                <div 
                  className="text-4xl font-bold mb-3"
                  style={{ color: rankColor }}
                >
                  {student.package}
                </div>
                
                <p className="text-xl text-gray-700 mb-2">
                  {student.company}
                </p>
                
                <p className="text-lg text-gray-600">
                  {student.batch}
                </p>
                
                {/* Rank Number */}
                <div 
                  className="absolute bottom-4 right-4 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
                  style={{ backgroundColor: rankColor }}
                >
                  {student.rank}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default TopOffersSlide;