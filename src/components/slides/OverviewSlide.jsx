import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Building, Briefcase, Users } from 'lucide-react';
import Header from '../shared/Header';
import Card from '../shared/Card';
import AnimatedCounter from '../shared/AnimatedCounter';
import { fadeIn, slideInLeft, slideInRight } from '../../utils/animations';

const OverviewSlide = () => {
    const frame = useCurrentFrame();
    const cardOpacity = fadeIn(frame, 0, 20); // Faster fade-in (20 frames)
    const card1Transform = `${slideInLeft(frame, 5, 30)} scale(${frame < 30 ? 0.9 + frame / 150 : 1})`; // Faster slide, smaller initial scale
    const card2Transform = `${slideInRight(frame, 10, 30)} scale(${frame < 30 ? 0.9 + frame / 150 : 1})`;
    const card3Transform = `${slideInLeft(frame, 15, 30)} scale(${frame < 30 ? 0.9 + frame / 150 : 1})`;

    const statsConfig = [
        {
            icon: Building,
            title: 'Companies Visited',
            value: 34,
            suffix: '',
            color: '#1E3A8A', // Minimal navy blue
            delay: 30, // Reduced delay for faster counter start
            position: { x: card1Transform }
        },
        {
            icon: Briefcase,
            title: 'Offers Made',
            value: 80,
            suffix: '',
            color: '#15803D', // Minimal green
            delay: 35,
            position: { x: card2Transform }
        },
        {
            icon: Users,
            title: 'Students Selected',
            value: 73,
            suffix: '',
            color: '#B91C1C', // Minimal red
            delay: 40,
            position: { x: card3Transform }
        }
    ];

    return (
        <AbsoluteFill>
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200" />
            <Header />
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-36 pb-20">
                <h2 className="text-7xl font-bold text-gray-800 mb-16 text-center">
                    MCA Placement Overview 2024-25
                </h2>
                <div className="grid grid-cols-3 gap-12 max-w-7xl mx-auto px-12">
                    {statsConfig.map((stat, index) => {
                        const IconComponent = stat.icon;
                        return (
                            <Card
                                key={index}
                                className="text-center min-h-80 flex flex-col justify-center"
                                style={{
                                    opacity: cardOpacity,
                                    transform: stat.position.x,
                                    width: '360px', // Larger cards
                                    padding: '2.5rem',
                                }}
                                hover={true}
                            >
                                <div
                                    className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
                                    style={{ backgroundColor: stat.color + '20' }}
                                >
                                    <IconComponent
                                        size={48} // Larger icons
                                        style={{ color: stat.color }}
                                    />
                                </div>
                                <h3 className="text-3xl font-semibold text-gray-700 mb-4">
                                    {stat.title}
                                </h3>
                                <div
                                    className="text-6xl font-bold"
                                    style={{ color: stat.color }}
                                >
                                    <AnimatedCounter
                                        target={stat.value}
                                        suffix={stat.suffix}
                                        startFrame={stat.delay}
                                        duration={60} // Faster counter animation
                                        className="text-6xl"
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

export default OverviewSlide;