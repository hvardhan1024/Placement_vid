
// src/Video.jsx
import React from 'react';
import { Sequence } from 'remotion';
import { SLIDE_DURATIONS } from './utils/constants';
import studentsData from './data/students.json';

// Import all slide components
import TitleSlide from './components/slides/TitleSlide';
import StatsSlide from './components/slides/StatsSlide';
import RecruitersSlide from './components/slides/RecruitersSlide';
import InternationalSlide from './components/slides/InternationalSlide';
import TopOffersSlide from './components/slides/TopOffersSlide';
import StudentShowcase from './components/slides/StudentShowcase';

/**
 * Main video composition with proper sequencing
 * @returns {JSX.Element} Sequenced slide components
 */
const Video = () => {
  const allStudents = studentsData.all_students;
  const studentsPerSlide = 2;

  // Initialize currentFrame after fixed slides
  let currentFrame =
    SLIDE_DURATIONS.TITLE +
    SLIDE_DURATIONS.STATS +
    SLIDE_DURATIONS.RECRUITERS +
    SLIDE_DURATIONS.INTERNATIONAL +
    SLIDE_DURATIONS.TOP_OFFERS;

  /**
   * Create student showcase sequences with interlude slides
   * @returns {JSX.Element[]} Array of Sequence components for student slides
   */
  const createStudentSequences = () => {
    const sequences = [];
    let studentIndex = 0;

    while (studentIndex < allStudents.length) {
      // Add student showcase
      sequences.push(
        <Sequence
          key={`students-${studentIndex}`}
          from={currentFrame}
          durationInFrames={SLIDE_DURATIONS.STUDENT_PAIR}
        >
          <StudentShowcase
            startIndex={studentIndex}
            studentsPerSlide={studentsPerSlide}
          />
        </Sequence>
      );

      currentFrame += SLIDE_DURATIONS.STUDENT_PAIR;
      studentIndex += studentsPerSlide;

      // Add interlude slides every 10 students
      if (studentIndex % 10 === 0 && studentIndex < allStudents.length) {
        // Stats interlude
        sequences.push(
          <Sequence
            key={`stats-interlude-${studentIndex}`}
            from={currentFrame}
            durationInFrames={SLIDE_DURATIONS.STATS}
          >
            <StatsSlide />
          </Sequence>
        );
        currentFrame += SLIDE_DURATIONS.STATS;

        // Recruiters interlude
        sequences.push(
          <Sequence
            key={`recruiters-interlude-${studentIndex}`}
            from={currentFrame}
            durationInFrames={SLIDE_DURATIONS.RECRUITERS}
          >
            <RecruitersSlide />
          </Sequence>
        );
        currentFrame += SLIDE_DURATIONS.RECRUITERS;
      }
    }

    return sequences;
  };

  return (
    <>
      {/* Title Slide */}
      <Sequence from={0} durationInFrames={SLIDE_DURATIONS.TITLE}>
        <TitleSlide />
      </Sequence>

      {/* Stats Slide */}
      <Sequence from={SLIDE_DURATIONS.TITLE} durationInFrames={SLIDE_DURATIONS.STATS}>
        <StatsSlide />
      </Sequence>

      {/* Recruiters Slide */}
      <Sequence
        from={SLIDE_DURATIONS.TITLE + SLIDE_DURATIONS.STATS}
        durationInFrames={SLIDE_DURATIONS.RECRUITERS}
      >
        <RecruitersSlide />
      </Sequence>

      {/* International Offers Slide */}
      <Sequence
        from={SLIDE_DURATIONS.TITLE + SLIDE_DURATIONS.STATS + SLIDE_DURATIONS.RECRUITERS}
        durationInFrames={SLIDE_DURATIONS.INTERNATIONAL}
      >
        <InternationalSlide />
      </Sequence>

      {/* Top Offers Slide */}
      <Sequence
        from={
          SLIDE_DURATIONS.TITLE +
          SLIDE_DURATIONS.STATS +
          SLIDE_DURATIONS.RECRUITERS +
          SLIDE_DURATIONS.INTERNATIONAL
        }
        durationInFrames={SLIDE_DURATIONS.TOP_OFFERS}
      >
        <TopOffersSlide />
      </Sequence>

      {/* Student Showcase Sequences */}
      {createStudentSequences()}
    </>
  );
};

export default Video;
