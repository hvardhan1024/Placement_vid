// src/App.jsx
import React from 'react';
import { Player } from '@remotion/player';
import Video from './Video';
import { SLIDE_DURATIONS } from './utils/constants';
import studentsData from './data/students.json';

/**
 * Calculate total duration of the video in frames
 * @returns {number} Total duration in frames
 */
const calculateTotalDuration = () => {
  const allStudents = studentsData.all_students;
  const studentsPerSlide = 2;
  const studentSlides = Math.ceil(allStudents.length / studentsPerSlide);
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

function App() {
  const totalDuration = calculateTotalDuration();

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-8">
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            RVCE MCA Placement Showcase
          </h1>
          <p className="text-gray-300 text-lg">
            Professional Remotion-based video presentation
          </p>
          <div className="mt-4 text-sm text-gray-400">
            Total Duration: {Math.round(totalDuration / 30)} seconds | Students:{' '}
            {studentsData.all_students.length} | Companies:{' '}
            {studentsData.placement_stats.total_companies}
          </div>
        </div>

        <div className="bg-black rounded-lg overflow-hidden shadow-2xl aspect-video">
          <Player
            component={Video}
            durationInFrames={totalDuration}
            compositionWidth={1920}
            compositionHeight={1080}
            fps={30}
            controls={true}
            autoPlay={false}
            loop={true}
            style={{
              width: '100%',
              height: 'auto',
              aspectRatio: '16/9',
            }}
            className="remotion-player"
          />
        </div>

        <div className="mt-8 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-400">
                {studentsData.placement_stats.highest_package}
              </div>
              <div className="text-sm text-gray-300">Highest Package</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-400">
                {studentsData.placement_stats.students_placed}
              </div>
              <div className="text-sm text-gray-300">Students Placed</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="text-2xl font-bold text-yellow-400">
                {studentsData.placement_stats.total_companies}
              </div>
              <div className="text-sm text-gray-300">Companies</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-400">
                {studentsData.international_offers.length}
              </div>
              <div className="text-sm text-gray-300">International Offers</div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-gray-400">
          <p className="mb-4">
            <strong>How to use:</strong>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="bg-gray-800 p-4 rounded-lg">
              <h3 className="font-bold text-white mb-2">Current View</h3>
              <p>
                Interactive player with video controls. Click the play button to
                start the presentation.
              </p>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <h3 className="font-bold text-white mb-2">Remotion Studio</h3>
              <p>
                Run{' '}
                <code className="bg-gray-700 px-2 py-1 rounded">
                  npm run remotion:dev
                </code>{' '}
                for advanced editing
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;