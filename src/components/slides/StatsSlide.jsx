import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { TrendingUp, Building, Users, DollarSign } from 'lucide-react';
import Header from '../shared/Header';
import Card from '../shared/Card';
import AnimatedCounter from '../shared/AnimatedCounter';
import { fadeIn, slideInLeft, slideInRight } from '../../utils/animations';
import studentsData from '../../data/students.json';

/**
 * Placement statistics slide component
 */
const StatsSlide = () => {
  const frame = useCurrentFrame();
  const stats = studentsData.placement_stats;
  
  const cardOpacity = fadeIn(frame, 0, 20);
  const card1X = slideInLeft(frame, 10, 40);
  const card2X = slideInRight(frame, 20, 40);
  const card3X = slideInLeft(frame, 30, 40);
  const card4X = slideInRight(frame, 40, 40);

  const statsConfig = [
    {
      icon: TrendingUp,
      title: 'Highest Package',
      value: parseInt(stats.highest_package.replace(' LPA', '')),
      suffix: ' LPA',
      color: '#FFD700',
      delay: 50,
      position: { x: card1X, y: 0 }
    },
    {
      icon: Building,
      title: 'Total Companies',
      value: stats.total_companies,
      suffix: '',
      color: '#4A90E2',
      delay: 60,
      position: { x: card2X, y: 0 }
    },
    {
      icon: Users,
      title: 'Students Placed',
      value: stats.students_placed,
      suffix: '',
      color: '#27ae60',
      delay: 70,
      position: { x: card3X, y: 0 }
    },
    {
      icon: DollarSign,
      title: 'Average Package',
      value: parseInt(stats.average_package.replace(' LPA', '')),
      suffix: ' LPA',
      color: '#e74c3c',
      delay: 80,
      position: { x: card4X, y: 0 }
    }
  ];

  return (
    <AbsoluteFill>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100" />
      
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <div className="absolute inset-0 flex items-center justify-center pt-32 pb-16">
        <div className="grid grid-cols-2 gap-16 max-w-6xl mx-auto px-8">
          {statsConfig.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card
                key={index}
                className="text-center min-h-80 flex flex-col justify-center"
                style={{
                  opacity: cardOpacity,
                  transform: `translateX(${stat.position.x}px)`,
                }}
              >
                <div 
                  className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
                  style={{ backgroundColor: stat.color + '20' }}
                >
                  <IconComponent 
                    size={40} 
                    style={{ color: stat.color }}
                  />
                </div>
                
                <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                  {stat.title}
                </h3>
                
                <div 
                  className="text-6xl font-bold mb-2"
                  style={{ color: stat.color }}
                >
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    startFrame={stat.delay}
                    duration={60}
                  />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default StatsSlide;