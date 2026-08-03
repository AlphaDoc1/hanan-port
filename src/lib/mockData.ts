import type { Client, Message, Project } from '@/types'
import { createAiImageUrl, siteAssets } from '@/lib/siteContent'

export const mockClients: Client[] = [
  { id: 'client-1', name: 'Inventure Academy', logo_url: null, website_url: null },
  { id: 'client-2', name: 'Schneider Electric Pvt Ltd', logo_url: null, website_url: 'https://www.se.com' },
  { id: 'client-3', name: 'Nurture Careers', logo_url: null, website_url: null },
  { id: 'client-4', name: 'Axis Bank Limited', logo_url: null, website_url: 'https://www.axisbank.com' },
]

export const mockProjects: Project[] = [
  {
    id: 'project-1',
    slug: 'inventure-reels-2024',
    title: 'Weekly Reels - Inventure Academy',
    client_id: 'client-1',
    client: mockClients[0],
    category: 'video',
    short_description: 'A high-frequency reel engine designed to keep the school brand relevant, polished, and consistently visible.',
    full_description:
      'Built and delivered a weekly short-form video cadence focused on school culture, student stories, and event visibility.\n\nThe content mix balanced speed and polish, helping the brand maintain a regular presence while staying visually premium and easy to consume.',
    cover_image_url: createAiImageUrl(
      'cinematic school campus social media reel cover with students activity warm amber highlight realistic premium marketing portfolio image',
      'landscape_4_3',
    ),
    tools_used: ['Adobe Premiere Pro', 'Canva', 'Meta Ads Manager'],
    results: '1M+ views across campaigns',
    is_published: true,
    is_featured: true,
    display_order: 1,
    created_at: '2026-01-14T08:30:00.000Z',
    project_media: [
      {
        id: 'media-1',
        project_id: 'project-1',
        media_type: 'image',
        storage_path: 'mock/inventure-1.jpg',
        public_url: createAiImageUrl(
          'premium social media campaign still for a school event cinematic dark aesthetic warm highlights realistic',
          'portrait_4_3',
        ),
        caption: 'Event-led reel campaign visual',
        display_order: 1,
      },
      {
        id: 'media-2',
        project_id: 'project-1',
        media_type: 'image',
        storage_path: 'mock/inventure-2.jpg',
        public_url: createAiImageUrl(
          'creative education marketing image with camera framing cinematic realistic modern school branding',
          'portrait_16_9',
        ),
        caption: 'Student story format',
        display_order: 2,
      },
    ],
  },
  {
    id: 'project-2',
    slug: 'schneider-linkedin-strategy',
    title: 'Executive LinkedIn Strategy - Schneider Electric',
    client_id: 'client-2',
    client: mockClients[1],
    category: 'campaign',
    short_description: 'A leadership visibility program built around executive storytelling, content distribution, and audience trust.',
    full_description:
      'Developed and executed a LinkedIn-first executive content strategy for a global corporate environment.\n\nThe approach combined topical messaging, brand-safe storytelling, and performance analysis to raise reach, engagement quality, and follower growth.',
    cover_image_url: createAiImageUrl(
      'executive linkedin strategy cover image dark corporate editorial style warm amber lighting realistic premium portfolio shot',
      'landscape_4_3',
    ),
    tools_used: ['Sprinklr', 'Google Analytics', 'Canva', 'HootSuite'],
    results: '1M+ impressions, 4000+ followers',
    is_published: true,
    is_featured: true,
    display_order: 2,
    created_at: '2026-02-11T10:00:00.000Z',
    project_media: [
      {
        id: 'media-3',
        project_id: 'project-2',
        media_type: 'image',
        storage_path: 'mock/schneider-1.jpg',
        public_url: createAiImageUrl(
          'dark premium corporate social campaign dashboard visual cinematic amber accent realistic',
          'portrait_4_3',
        ),
        caption: 'Performance-led social creative',
        display_order: 1,
      },
      {
        id: 'media-4',
        project_id: 'project-2',
        media_type: 'image',
        storage_path: 'mock/schneider-2.jpg',
        public_url: createAiImageUrl(
          'executive thought leadership campaign creative dark corporate editorial style realistic warm amber accent',
          'landscape_16_9',
        ),
        caption: 'Executive storytelling visual system',
        display_order: 2,
      },
    ],
  },
  {
    id: 'project-3',
    slug: 'nurture-social-campaigns',
    title: 'Social Media Campaigns - Nurture Careers',
    client_id: 'client-3',
    client: mockClients[2],
    category: 'content',
    short_description: 'Campaign concepts and branded social assets tailored for career-focused digital audiences.',
    full_description:
      'Produced social content designed to increase clarity, trust, and conversion-friendly engagement for a career development brand.\n\nThe work covered messaging, campaign rollouts, and content design optimized for regular publishing.',
    cover_image_url: siteAssets.caseStudyFallback,
    tools_used: ['Canva', 'Clipchamp', 'Filmora'],
    results: null,
    is_published: true,
    is_featured: false,
    display_order: 3,
    created_at: '2026-03-08T09:15:00.000Z',
    project_media: [
      {
        id: 'media-5',
        project_id: 'project-3',
        media_type: 'image',
        storage_path: 'mock/nurture-1.jpg',
        public_url: createAiImageUrl(
          'career brand social media post mockup cinematic dark design warm amber realism',
          'portrait_4_3',
        ),
        caption: 'Campaign poster treatment',
        display_order: 1,
      },
    ],
  },
]

export const mockMessages: Message[] = [
  {
    id: 'message-1',
    name: 'Demo Recruiter',
    email: 'recruiter@example.com',
    message: 'Loved the Schneider Electric case study. Would like to discuss a content lead role.',
    is_read: false,
    created_at: '2026-07-30T11:30:00.000Z',
  },
]
