export function createAiImageUrl(prompt: string, imageSize: string) {
  return `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${imageSize}`
}

export const siteAssets = {
  hero: createAiImageUrl(
    'cinematic dark editorial photography of a creative marketing studio desk with camera gear laptop moody amber lighting premium realistic website hero background no people',
    'landscape_16_9',
  ),
  headshot: createAiImageUrl(
    'professional portrait of a young South Asian digital marketer in a dark editorial studio with warm amber rim lighting realistic premium website headshot',
    'portrait_4_3',
  ),
  caseStudyFallback: createAiImageUrl(
    'luxury cinematic campaign still with dark background warm amber highlight modern brand storytelling realistic portfolio image',
    'landscape_4_3',
  ),
}

export const profile = {
  name: 'Peerzada Abdul Hanan',
  role: 'Marketing Associate - Digital & Content',
  email: 'abhanan6262@gmail.com',
  linkedin: 'https://www.linkedin.com/in/peerzada-abdul-hanan-8189aa306',
  location: 'Bengaluru, Karnataka',
  tagline: 'Digital Marketer. Content Creator. Visual Storyteller.',
  cvUrl: '/peerzada-abdul-hanan-cv.txt',
}

export const homeStats = [
  { value: '1.5M+', label: 'Views' },
  { value: '1M+', label: 'Impressions' },
  { value: '150+', label: 'Videos Produced' },
  { value: '7000+', label: 'Followers Grown' },
]

export const brandNames = [
  'Inventure Academy',
  'Schneider Electric',
  'Nurture Careers',
  'Axis Bank',
]

export const aboutBio = [
  'Digital Marketing & Content Professional with experience building high-engagement content across education, enterprise, and growth-focused brands.',
  'He blends campaign thinking, visual storytelling, and performance tracking to turn brand goals into content that travels across reels, social calendars, and executive communication.',
  'His work spans video editing, copy direction, analytics, audience growth, and day-to-day content systems that help brands stay visible and consistent.',
]

export const achievements = [
  '1.5M+ total views across digital platforms',
  '1M+ impressions through content strategy',
  '150+ videos produced across campaigns and brand storytelling work',
  '7000+ followers grown',
  'Built creative systems across education, enterprise, and career-focused brands',
]

export const experiences = [
  { role: 'Marketing Associate', company: 'Inventure Academy', period: 'Aug 2025–Present' },
  { role: 'Marketing Specialist Global', company: 'Schneider Electric', period: 'Mar 2024–Jul 2025' },
  { role: 'Marketing Executive', company: 'Nurture Careers', period: 'Jun 2021–Apr 2022' },
  { role: 'Business Development Intern', company: 'Axis Bank', period: 'Jul 2023–Aug 2023' },
]

export const skills = [
  'Canva',
  'Adobe Premiere Pro',
  'Filmora',
  'Clipchamp',
  'Camtasia',
  'Meta Ads Manager',
  'Google Analytics',
  'Sprinklr',
  'HootSuite',
  'MS Excel',
  'PowerPoint',
]

export const education = [
  'MBA Marketing & Finance — Chandigarh University (2022–2024)',
  'BBA — Cluster University of Srinagar (2018–2021)',
]

export const certifications = [
  'Google Digital Garage',
  'NPTEL',
  'LinkedIn Learning',
  'GDPR Schneider',
  'NISM',
  'NVIDIA GTC 2023',
]

export const languages = ['English', 'Urdu', 'Hindi', 'Kashmiri']
