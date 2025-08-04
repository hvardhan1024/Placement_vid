import { renderMedia } from '@remotion/renderer';
import { bundle } from '@remotion/bundler';
import Video from './src/Video';
import { SLIDE_DURATIONS } from './src/utils/constants';

const totalDuration = SLIDE_DURATIONS.STATS * 4; // 4 slides

async function render() {
  try {
    const bundled = await bundle({
      entryPoint: './src/Video.jsx',
      webpackOverride: (config) => config,
    });

    await renderMedia({
      composition: {
        id: 'MCA-Placement-Video',
        component: Video,
        durationInFrames: totalDuration,
        width: 1920,
        height: 1080,
        fps: 30,
      },
      serveUrl: bundled,
      codec: 'h264',
      outputLocation: 'out/mca-placement-video.mp4',
    });
    console.log('Video rendered successfully! Check the "out" folder.');
  } catch (error) {
    console.error('Rendering failed:', error);
  }
}

render();