
// src/components/slides/StudentShowcase.jsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Users, GraduationCap } from 'lucide-react';
import Header from '../shared/Header';
import Card from '../shared/Card';
import { fadeIn, slideInLeft, slideInRight } from '../../utils/animations';
import studentsData from '../../data/students.json';

/**
 * StudentShowcase component for displaying individual student achievements
 * @param {Object} props - Component props
 * @param {number} [props.startIndex=0] - Starting index for students to show
 * @param {number} [props.studentsPerSlide=2] - Number of students per slide
 * @returns {JSX.Element} Full-screen slide with student showcase cards
 */
const StudentShowcase = ({
  startIndex = 0,
  studentsPerSlide = 2
}) => {
  const frame = useCurrentFrame();
  const allStudents = studentsData.all_students;

  // Get students for this slide
  const students = allStudents.slice(startIndex, startIndex + studentsPerSlide);

  const titleOpacity = fadeIn(frame, 0, 30);

  return (
    <AbsoluteFill>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-purple-100" />

      {/* Header */}
      <Header />

      {/* Title */}
      <div className="absolute top-24 left-0 right-0 text-center z-20">
        <div className="flex items-center justify-center mb-8">
          <GraduationCap className="mr-4 text-[#150056]" size={64} />
          <h2
            className="text-8xl font-bold text-[#150056]"
            style={{ opacity: titleOpacity }}
          >
            Our Achievers
          </h2>
          <Users className="ml-4 text-[#4A90E2]" size={64} />
        </div>
        <div
          className="w-64 h-1.5 bg-gradient-to-r from-[#150056] to-[#4A90E2] mx-auto rounded-full"
          style={{ opacity: fadeIn(frame, 20, 30) }}
        />
      </div>

      {/* Students Grid */}
      <div className="absolute inset-0 flex items-center justify-center pt-56 pb-24">
        <div className="grid grid-cols-2 gap-16 max-w-7xl w-full mx-auto px-12">
          {students.map((student, index) => {
            const startFrame = 40 + (index * 30);
            const isLeft = index % 2 === 0;
            const slideDirection = isLeft ? slideInLeft : slideInRight;
            const cardOpacity = fadeIn(frame, startFrame, 30);
            const cardX = slideDirection(frame, startFrame, 40);

            return (
              <Card
                key={student.usn}
                className="flex items-center space-x-8 p-12 min-h-64 shadow-lg"
                style={{
                  opacity: cardOpacity,
                  transform: `translateX(${cardX}px)`,
                }}
              >
                {/* Student Photo */}
                <div className="flex-shrink-0">
                  <img
                    src={student.image_path}
                    alt={student.name}
                    className="w-36 h-36 rounded-full object-cover border-6 border-[#4A90E2]"
                  />
                </div>

                {/* Student Info */}
                <div className="flex-1">
                  <div className="mb-4">
                    <p className="text-lg font-medium text-gray-500 mb-2">
                      USN: {student.usn}
                    </p>
                    <h3 className="text-4xl font-bold text-[#150056]">
                      {student.name}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <p className="text-2xl text-gray-700">
                      <span className="font-semibold">Company:</span>
                      <span className="text-[#4A90E2] font-medium ml-2">
                        {student.company}
                      </span>
                    </p>
                    <p className="text-2xl text-gray-700">
                      <span className="font-semibold">Package:</span>
                      <span className="text-[#27ae60] font-bold ml-2">
                        {student.package}
                      </span>
                    </p>
                    <p className="text-xl text-gray-600">
                      <span className="font-semibold">Batch:</span> {student.batch}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default StudentShowcase;
