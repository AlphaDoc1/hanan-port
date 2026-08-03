## 1. Product Overview
Peerzada Abdul Hanan's portfolio is a cinematic dark-themed website that showcases digital marketing, content creation, campaign, and video work while providing a private admin CMS for ongoing updates.
- The product solves two goals: present a strong personal brand for recruiters/clients and provide a simple internal workflow for managing projects, uploads, and contact inquiries.
- Its value is a polished, memorable portfolio with measurable proof points, responsive presentation, and a Supabase-backed content system that can be maintained without code changes.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Public Visitor | None | Browse portfolio, read case studies, submit contact form |
| Admin | Supabase email + password login | Manage clients, projects, media gallery, publication state, and messages |

### 2.2 Feature Module
1. **Home page**: cinematic hero, stats, featured work sticky stack, about snippet, client marquee, contact CTA
2. **Work page**: category filters, masonry grid, animated portfolio cards, route to case study pages
3. **Case study page**: hero banner, project metadata, tools, results, full description, gallery, previous/next navigation
4. **About page**: biography, achievements, experience timeline, skills, education, certifications, languages, CV download
5. **Contact page**: contact form writing to Supabase, success feedback, direct contact links
6. **Admin login page**: email/password authentication via Supabase Auth
7. **Admin dashboard page**: project management table, featured/published toggles, delete flow, messages list with unread count
8. **Project form page**: create/edit project, slug generation, client selection/creation, media uploads, gallery management

### 2.3 Page Details
| Page Name | Module Name | Feature Description |
|-----------|-------------|---------------------|
| Home | Hero | Full-height cinematic header with parallax background, headline, CTA buttons, and animated scroll cue |
| Home | Stats Bar | Four high-contrast metrics emphasizing reach and production output |
| Home | Featured Work | Sticky-stacked case study cards sourced from featured published projects |
| Home | About Snippet | Headshot, short professional bio, key stats, and route to full about page |
| Home | Clients Marquee | Auto-scrolling strip of partner brands with graceful fallback to text pills |
| Home | Contact CTA | Strong closing section linking visitors to contact form |
| Work | Category Filter | Pills for all supported categories with animated active state and smooth layout transitions |
| Work | Masonry Grid | Responsive grid with hover overlays, thumbnail optimization, and deep links to case studies |
| Case Study | Hero Banner | Cover image with dark overlay, title, client, and amber accent treatment |
| Case Study | Metadata | Client, category, tool tags, and results badge rendered from project fields |
| Case Study | Description | Multi-paragraph rich text rendered from newline-separated content |
| Case Study | Media Gallery | Mixed image/video masonry gallery with lightbox for images and embedded playback for videos |
| Case Study | Project Navigation | Previous/next published project navigation based on display order |
| About | Intro | Personal brand hero and headshot presentation |
| About | Achievements | Quantified wins presented with amber accent bullets |
| About | Timeline | Vertical experience timeline with dates and role history |
| About | Skills & Education | Skills grid, education records, certifications, languages, and CV link |
| Contact | Contact Form | Name, email, and message submission to Supabase messages table |
| Contact | Direct Contact | Email and LinkedIn quick actions |
| Admin Login | Auth Form | Email/password sign-in with success redirect and failure messaging |
| Admin Dashboard | Projects Tab | List, toggle, edit, and delete projects; direct route to create new entries |
| Admin Dashboard | Messages Tab | Review submissions, unread badge, and mark-as-read action |
| Project Form | Core Fields | Title, slug, client, category, descriptions, tools, results, ordering, publish flags |
| Project Form | Media Uploads | Drag-and-drop cover upload, gallery upload, storage bucket routing, preview list |

## 3. Core Process
Public visitors land on the homepage, review selected work, browse the full portfolio, open detailed case studies, and contact Hanan through the contact page. Admin users authenticate through the login page, manage portfolio content and media inside the dashboard, and publish updates that are instantly reflected on the public site.

```mermaid
flowchart TD
    A["Visitor opens portfolio"] --> B["Browse home and featured work"]
    B --> C["Open work grid"]
    C --> D["Filter projects by category"]
    D --> E["Open case study detail"]
    E --> F["Navigate to contact page"]
    F --> G["Submit message to Supabase"]

    H["Admin opens login page"] --> I["Sign in with Supabase Auth"]
    I --> J["Open dashboard"]
    J --> K["Create or edit project"]
    K --> L["Upload cover and gallery media"]
    L --> M["Publish featured work"]
    M --> N["Review inbound messages"]
```

## 4. User Interface Design
### 4.1 Design Style
- Visual direction: dark cinematic editorial portfolio with refined amber highlights and immersive media-first layouts
- Primary colors: `#0A0A0A`, `#111111`, `#1A1A1A`, `#2A2A2A`, `#F5A623`, `#F5F5F5`, `#888888`
- Button styles: filled amber CTA, outlined amber secondary button, rounded-full pills, strong hover contrast
- Typography: Playfair Display for headings, Inter for body copy, large hero scale with deliberate spacing
- Layout style: desktop-first, asymmetric editorial sections, sticky feature stack, masonry media layouts, spacious negative space
- Motion style: subtle cinematic scroll reveals, hero parallax on desktop, animated marquee, interactive hover scaling, polished page transitions
- Cursor treatment: custom amber cursor on desktop only with contextual enlargement on interactive elements

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home | Hero | Full-screen background treatment, overlay gradients, oversized heading, dual CTAs, bounce indicator |
| Home | Featured Work | Sticky cards, split media/text panels, category pill, directional link treatment |
| Work | Grid | Masonry columns, hover overlays, animated image scaling, category badges |
| Case Study | Gallery | Mixed media cards, lightbox overlay, keyboard navigation, responsive masonry |
| About | Timeline | Vertical rule, amber dots, alternating spacing, editorial section headings |
| Contact | Form | Dark card form shell, amber focus states, inline validation, toast confirmation |
| Admin | Dashboard | Clean dark utility UI, tables, toggles, tabs, uploader previews, protected route shell |

### 4.3 Responsiveness
- Desktop-first layout with strong cinematic compositions above 1024px
- Tablet layout reduces column density, sticky behavior intensity, and media heights for comfortable scanning
- Mobile layout collapses to single-column flows, disables parallax and custom cursor, preserves large-touch targets and readable typography
- Images use lazy loading and optimized thumbnail URLs where applicable

### 4.4 Content and Media Guidance
- Public media should come from Supabase Storage buckets with upload support in the admin experience
- When branded assets or portraits are unavailable, the UI should gracefully degrade to elegant placeholders that preserve layout integrity
- Video handling must support both direct uploaded files and external video URLs when present
