import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import Header from '../shared/Header';
import { fadeIn } from '../../utils/animations';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList, Legend } from 'recharts';

const data = [
    { year: '2020-21', students: 119, eligible: 119, placed: 101, percentage: 85 },
    { year: '2021-22', students: 227, eligible: 227, placed: 211, percentage: 93 },
    { year: '2022-23', students: 115, eligible: 115, placed: 102, percentage: 89 },
    { year: '2023-24', students: 113, eligible: 113, placed: 92, percentage: 82 },
    { year: '2024-25*', students: 118, eligible: 108, placed: 77, percentage: 71 },
];

const colors = ['#1E3A8A', '#15803D', '#B91C1C', '#6B7280']; // Minimal palette: navy, green, red, gray

const PlacementStatsSlide = () => {
    const frame = useCurrentFrame();
    const opacity = fadeIn(frame, 0, 30);

    return (
        <AbsoluteFill>
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200" />
            <Header />
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-36 pb-20" style={{ opacity }}>
                <h2 className="text-7xl font-bold text-gray-800 mb-8 text-center">
                    MCA Placement Statistics (2020-2025)
                </h2>
                <div className="flex justify-center space-x-8 mb-8">
                    <span style={{ color: colors[0], fontSize: '20px', fontWeight: 'bold' }}>■ Total Students</span>
                    <span style={{ color: colors[1], fontSize: '20px', fontWeight: 'bold' }}>■ Eligible Students</span>
                    <span style={{ color: colors[2], fontSize: '20px', fontWeight: 'bold' }}>■ Students Placed</span>
                    <span style={{ color: colors[3], fontSize: '20px', fontWeight: 'bold' }}>■ Placement %</span>
                </div>
                <div className="w-full max-w-7xl mx-auto px-12">
                    <ResponsiveContainer width="100%" height={500}>
                        <BarChart data={data} margin={{ top: 40, right: 40, left: 60, bottom: 40 }}>
                            <XAxis
                                dataKey="year"
                                fontSize={24}
                                stroke="#374151"
                                tick={{ fill: '#374151' }}
                                label={{
                                    value: 'Year',
                                    position: 'insideBottom',
                                    offset: -20,
                                    fontSize: 28,
                                    fill: '#374151',
                                    fontWeight: 'bold',
                                }}
                            />
                            <YAxis
                                fontSize={24}
                                stroke="#374151"
                                tick={{ fill: '#374151' }}
                                label={{
                                    value: 'Students / Placement %',
                                    angle: -90,
                                    position: 'insideBottom',
                                    offset: 200,
                                    dx: -40,
                                    fontSize: 28,
                                    fill: '#374151',
                                    fontWeight: 'bold',
                                }}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#fff',
                                    borderRadius: '8px',
                                    border: '1px solid #E5E7EB',
                                    fontSize: '20px',
                                    padding: '10px',
                                }}
                            />

                            <Bar dataKey="students" name="Total Students">
                                {data.map((entry, index) => (
                                    <Cell key={`students-${index}`} fill={colors[0]} />
                                ))}
                                <LabelList
                                    dataKey="students"
                                    position="top"
                                    fill={colors[0]}
                                    fontSize={20}
                                    offset={10}
                                    fontWeight="bold"
                                />
                            </Bar>
                            <Bar dataKey="eligible" name="Eligible Students">
                                {data.map((entry, index) => (
                                    <Cell key={`eligible-${index}`} fill={colors[1]} />
                                ))}
                                <LabelList
                                    dataKey="eligible"
                                    position="top"
                                    fill={colors[1]}
                                    fontSize={20}
                                    offset={10}
                                    fontWeight="bold"
                                />
                            </Bar>
                            <Bar dataKey="placed" name="Students Placed">
                                {data.map((entry, index) => (
                                    <Cell key={`placed-${index}`} fill={colors[2]} />
                                ))}
                                <LabelList
                                    dataKey="placed"
                                    position="top"
                                    fill={colors[2]}
                                    fontSize={20}
                                    offset={10}
                                    fontWeight="bold"
                                />
                            </Bar>
                            <Bar dataKey="percentage" name="Placement %">
                                {data.map((entry, index) => (
                                    <Cell key={`percentage-${index}`} fill={colors[3]} />
                                ))}
                                <LabelList
                                    dataKey="percentage"
                                    position="top"
                                    fill={colors[3]}
                                    fontSize={20}
                                    offset={10}
                                    fontWeight="bold"
                                    formatter={(value) => `${value}%`}
                                />
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </AbsoluteFill>
    );
};

export default PlacementStatsSlide;