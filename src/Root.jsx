import React from 'react';
import { Composition } from 'remotion';
import { SLIDE_DURATIONS } from './utils/constants';
import studentsData from './data/students.json';

// Import all slide components
import TitleSlide from './components/slides/TitleSlide';
import StatsSlide from './components/slides/StatsSlide';
import RecruitersSlide from './components/slides/RecruitersSlide';
import InternationalSlide from './components/slides/InternationalSlide';
import TopOffersSlide from './components/slides/TopOffersSlide';
import StudentShowcase from './components/slides/StudentShowcase';

// Calculate total duration based on content
const calculateTotalDuration = () => {
  const allStudents = studentsData.all_students;
  const studentsPerSlide = 2;
  const studentSlides = Math.ceil(allStudents.length / studentsPerSlide);
  
  // Add interlude slides (Stats and Recruiters) every 10 students
  const interludeSlides = Math.floor(allStudents.length / 10) * 2;
  
  return (
    SLIDE_DURATIONS.TITLE +
    SLIDE_DURATIONS.STATS +
    SLIDE_DURATIONS.RECRUITERS +
    SLIDE_DURATIONS.INTERNATIONAL +
    SLIDE_DURATIONS.TOP_OFFERS +
    (studentSlides * SLIDE_DURATIONS.STUDENT_PAIR) +
    (interludeSlides * (SLIDE_DURATIONS.STATS + SLIDE_DURATIONS.RECRUITERS))
  );
};

/**
 * Main video composition component
 */
const MainComposition = () => {
  return (
    <>
      {/* Title Slide */}
      <TitleSlide />
      
      {/* You can add logic here to sequence all slides with proper timing */}
      {/* This is a simplified version - in a full implementation, 
          you would use Sequence components to control timing */}
    </>
  );
};

export const RemotionRoot = () => {
  const totalDuration = calculateTotalDuration();
  
  return (
    <>
      <Composition
        id="MCAPlacementShowcase"
        component={MainComposition}
        durationInFrames={totalDuration}
        fps={30}
        width={1920}
        height={1080}
      />
      
      {/* Individual slide compositions for testing */}
      <Composition
        id="TitleSlide"
        component={TitleSlide}
        durationInFrames={SLIDE_DURATIONS.TITLE}
        fps={30}
        width={1920}
        height={1080}
      />
      
      <Composition
        id="StatsSlide"
        component={StatsSlide}
        durationInFrames={SLIDE_DURATIONS.STATS}
        fps={30}
        width={1920}
        height={1080}
      />
      
      <Composition
        id="RecruitersSlide"
        component={RecruitersSlide}
        durationInFrames={SLIDE_DURATIONS.RECRUITERS}
        fps={30}
        width={1920}
        height={1080}
      />
      
      <Composition
        id="InternationalSlide"
        component={InternationalSlide}
        durationInFrames={SLIDE_DURATIONS.INTERNATIONAL}
        fps={30}
        width={1920}
        height={1080}
      />
      
      <Composition
        id="TopOffersSlide"
        component={TopOffersSlide}
        durationInFrames={SLIDE_DURATIONS.TOP_OFFERS}
        fps={30}
        width={1920}
        height={1080}
      />
      
      <Composition
        id="StudentShowcase"
        component={() => <StudentShowcase startIndex={0} />}
        durationInFrames={SLIDE_DURATIONS.STUDENT_PAIR}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};