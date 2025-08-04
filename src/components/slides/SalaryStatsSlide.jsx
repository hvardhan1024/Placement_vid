import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import Header from '../shared/Header';
import { fadeIn } from '../../utils/animations';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList, Legend } from 'recharts';

const data = [
    { year: '2020-21', minimum: 4, maximum: 24, average: 6 },
    { year: '2021-22', minimum: 4, maximum: 20, average: 7.5 },
    { year: '2022-23', minimum: 4, maximum: 28, average: 10 },
    { year: '2023-24', minimum: 4, maximum: 25, average: 8.29 },
    { year: '2024-25*', minimum: 4, maximum: 23, average: 9 },
];

const colors = ['#1E3A8A', '#15803D', '#B91C1C']; // Minimal palette: navy, green, red

const SalaryStatsSlide = () => {
    const frame = useCurrentFrame();
    const opacity = fadeIn(frame, 0, 30);

    return (
        <AbsoluteFill>
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200" />
            <Header />
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-36 pb-20" style={{ opacity }}>
                <h2 className="text-7xl font-bold text-gray-800 mb-8 text-center">
                    MCA Salary Statistics (2020-2025)
                </h2>
                <div className="flex justify-center space-x-8 mb-8">
                    <span style={{ color: colors[0], fontSize: '20px', fontWeight: 'bold' }}>■ Minimum Salary</span>
                    <span style={{ color: colors[1], fontSize: '20px', fontWeight: 'bold' }}>■ Average Salary</span>
                    <span style={{ color: colors[2], fontSize: '20px', fontWeight: 'bold' }}>■ Maximum Salary</span>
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
                                    offset: -40, // 15px margin below the axis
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
                                    value: 'Salary (Lakhs)',
                                    angle: -90,
                                    position: 'insideBottom',
                                    offset: 200,
                                    dx: -30,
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
                            <Bar dataKey="minimum" name="Minimum Salary">
                                {data.map((entry, index) => (
                                    <Cell key={`minimum-${index}`} fill={colors[0]} />
                                ))}
                                <LabelList
                                    dataKey="minimum"
                                    position="top"
                                    fill={colors[0]}
                                    fontSize={20}
                                    offset={10}
                                    fontWeight="bold"
                                />
                            </Bar>
                            <Bar dataKey="average" name="Average Salary">
                                {data.map((entry, index) => (
                                    <Cell key={`average-${index}`} fill={colors[1]} />
                                ))}
                                <LabelList
                                    dataKey="average"
                                    position="top"
                                    fill={colors[1]}
                                    fontSize={20}
                                    offset={10}
                                    fontWeight="bold"
                                />
                            </Bar>
                            <Bar dataKey="maximum" name="Maximum Salary">
                                {data.map((entry, index) => (
                                    <Cell key={`maximum-${index}`} fill={colors[2]} />
                                ))}
                                <LabelList
                                    dataKey="maximum"
                                    position="top"
                                    fill={colors[2]}
                                    fontSize={20}
                                    offset={10}
                                    fontWeight="bold"
                                />
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </AbsoluteFill>
    );
};

export default SalaryStatsSlide;