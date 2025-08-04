import React from 'react';
import { Sequence } from 'remotion';
import { SLIDE_DURATIONS } from './utils/constants';
import OverviewSlide from './components/slides/OverviewSlide';
import PlacementStatsSlide from './components/slides/PlacementStatsSlide';
import SalaryStatsSlide from './components/slides/SalaryStatsSlide';
import RecruitersSlide from './components/slides/RecruitersSlide';

const Video = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={SLIDE_DURATIONS.STATS}>
        <OverviewSlide />
      </Sequence>
      <Sequence from={SLIDE_DURATIONS.STATS} durationInFrames={SLIDE_DURATIONS.STATS}>
        <PlacementStatsSlide />
      </Sequence>
      <Sequence from={SLIDE_DURATIONS.STATS * 2} durationInFrames={SLIDE_DURATIONS.STATS}>
        <SalaryStatsSlide />
      </Sequence>
      <Sequence from={SLIDE_DURATIONS.STATS * 3} durationInFrames={SLIDE_DURATIONS.STATS}>
        <RecruitersSlide />
      </Sequence>
    </>
  );
};

export default Video; 