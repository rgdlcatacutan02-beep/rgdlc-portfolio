import { VideoItem } from './types';

/**
 * Video types used as filter tabs / folders, in display order. Every type here is
 * always shown, even with no videos yet (it reads "Coming soon"). Any other type
 * used on a video also gets a tab, after these.
 */
export const VIDEO_TYPES: { id: string; label: string; hint: string }[] = [
  { id: 'Short-form', label: 'Short-form', hint: 'Reels, TikTok & YouTube Shorts (under 90s)' },
  { id: 'Long-form', label: 'Long-form', hint: 'YouTube videos, vlogs & full episodes' },
  { id: 'UGC', label: 'UGC', hint: 'Creator-style, user-generated content' },
  { id: 'Ad', label: 'Ads', hint: 'Paid social & performance ads' },
  { id: 'Talking Head', label: 'Talking Head', hint: 'Speaker-led edits with captions & b-roll' },
  { id: 'Podcast Clip', label: 'Podcast Clips', hint: 'Clips cut from long conversations' },
  { id: 'Motion Graphics', label: 'Motion Graphics', hint: 'Kinetic type, animated graphics & titles' },
  { id: 'Cinematic', label: 'Cinematic', hint: 'Product, car & travel showcases' },
  { id: 'Motivational', label: 'Motivational', hint: 'Quote, commentary & motivation edits' },
  { id: 'AI-Generated', label: 'AI-Generated', hint: 'Edits built with AI voice, visuals or automation' },
];

/**
 * The videos shown on the site. Web copies live in public/videos/ (H.264, 720p, under ~8 MB)
 * with a poster JPG beside each; YouTube and Google Drive links also work in videoUrl.
 */
export const defaultVideos: VideoItem[] = [
  {
    id: 'boomer-business-flip',
    title: 'How to Buy Boomer Businesses',
    types: ['Short-form', 'Motion Graphics', 'Talking Head'],
    description:
      'Kinetic hook over a parallax wall of real business listings, speaker cut-out, animated 10,000 counter, a 3-step framework with a picture per step, a 5X slam payoff, word-by-word captions and full sound design.',
    tools: ['HyperFrames', 'GSAP', 'FFmpeg', 'AI cut-out'],
    videoUrl: '/videos/alex-boomer-flip-combo.mp4',
    posterUrl: '/videos/alex-boomer-flip-combo.jpg',
    aspect: '9:16',
    duration: '0:54',
    featured: true,
  },
  {
    id: 'coaching-masterclass-intro',
    title: 'Coaching Masterclass Intro',
    types: ['Short-form', 'Motion Graphics', 'Ad'],
    description:
      'Kinetic-type captions with script accents, a host name tag, punch-in zooms, animated icons and a 3D growth chart, full sound design and a progress bar, ending on a CTA card with a glowing, tapped button.',
    tools: ['AI editing', 'Motion graphics', 'HyperFrames', 'GSAP'],
    videoUrl: '/videos/coaching-kinetic-type.mp4',
    posterUrl: '/videos/coaching-kinetic-type.jpg',
    aspect: '9:16',
    duration: '0:33',
    featured: true,
  },
  {
    id: 'three-ways-traders-blow-accounts',
    title: 'Three Ways Traders Blow Accounts',
    types: ['Short-form', 'Talking Head', 'Motion Graphics'],
    description:
      'Kinetic "3 ways" hook, numbered reason badges, punch-in zooms, big word-by-word captions (re-captioned and corrected), sound design and a recap end card.',
    tools: ['HyperFrames', 'GSAP', 'FFmpeg'],
    videoUrl: '/videos/trader-talking-head-captions.mp4',
    posterUrl: '/videos/trader-talking-head-captions.jpg',
    aspect: '9:16',
    duration: '0:42',
  },
];
