## 1. Architecture Design
```mermaid
flowchart LR
    A["React Client"] --> B["React Router"]
    A --> C["Framer Motion UI Layer"]
    A --> D["Tailwind + CSS Variables"]
    A --> E["Supabase JS Client"]
    E --> F["Supabase Auth"]
    E --> G["Postgres Database"]
    E --> H["Storage Buckets"]
    G --> I["clients"]
    G --> J["projects"]
    G --> K["project_media"]
    G --> L["messages"]
```

## 2. Technology Description
- Frontend: React 18 + TypeScript + Vite
- Styling: Tailwind CSS v3 + custom CSS variables in `src/index.css`
- Routing: React Router v6
- Animation: Framer Motion
- Masonry Layout: `react-masonry-css`
- Backend Platform: Supabase managed services only, no custom Node server
- Database: Supabase Postgres with Row Level Security
- File Storage: Supabase Storage buckets `project-images` and `project-videos`
- Authentication: Supabase Auth with email/password for admin access
- Deployment: Vercel for frontend, Supabase for data/auth/storage

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| `/` | Home page with hero, metrics, featured work, about snippet, clients, and CTA |
| `/work` | Filterable masonry portfolio listing |
| `/work/:slug` | Public case study detail page |
| `/about` | Full biography, timeline, skills, education, certifications, and CV download |
| `/contact` | Contact form writing to Supabase messages |
| `/admin` | Admin login page |
| `/admin/dashboard` | Protected admin dashboard for projects and messages |
| `/admin/projects/new` | Protected create-project flow |
| `/admin/projects/:id` | Protected edit-project flow |

## 4. Client-Side Data Definitions
```ts
export interface Client {
  id: string
  name: string
  logo_url: string | null
  website_url: string | null
}

export interface ProjectMedia {
  id: string
  project_id: string
  media_type: 'image' | 'video'
  storage_path: string
  public_url: string
  caption: string | null
  display_order: number
}

export interface Project {
  id: string
  slug: string
  title: string
  client_id: string | null
  client?: Client
  category: 'photography' | 'video' | 'editing' | 'content' | 'campaign'
  short_description: string | null
  full_description: string | null
  cover_image_url: string | null
  tools_used: string[] | null
  results: string | null
  is_published: boolean
  is_featured: boolean
  display_order: number
  created_at: string
  project_media?: ProjectMedia[]
}

export interface Message {
  id: string
  name: string
  email: string
  message: string
  is_read: boolean
  created_at: string
}
```

## 5. Frontend Module Architecture
| Layer | Responsibility |
|-------|----------------|
| `src/lib` | Supabase client initialization and shared helpers |
| `src/types` | Shared TypeScript models and form payload types |
| `src/hooks` | Data access hooks for auth, projects, single project fetches, and reusable async state |
| `src/components` | Shared UI primitives, animated sections, uploader, filters, cursor, protected route |
| `src/pages` | Route-level pages for public and admin flows |
| `supabase/migrations` | SQL schema and policies |

## 6. Data Model
### 6.1 Entity Relationship Diagram
```mermaid
erDiagram
    clients ||--o{ projects : "has"
    projects ||--o{ project_media : "contains"
    messages {
        uuid id PK
        text name
        text email
        text message
        boolean is_read
        timestamptz created_at
    }
    clients {
        uuid id PK
        text name
        text logo_url
        text website_url
        timestamptz created_at
    }
    projects {
        uuid id PK
        text slug
        text title
        uuid client_id FK
        text category
        text short_description
        text full_description
        text cover_image_url
        text[] tools_used
        text results
        boolean is_published
        boolean is_featured
        int display_order
        timestamptz created_at
    }
    project_media {
        uuid id PK
        uuid project_id FK
        text media_type
        text storage_path
        text public_url
        text caption
        int display_order
        timestamptz created_at
    }
```

### 6.2 Data Definition Language
```sql
create extension if not exists "pgcrypto";

create table clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  website_url text,
  created_at timestamptz default now()
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  client_id uuid references clients(id) on delete set null,
  category text not null check (category in ('photography','video','editing','content','campaign')),
  short_description text,
  full_description text,
  cover_image_url text,
  tools_used text[],
  results text,
  is_published boolean default true,
  is_featured boolean default false,
  display_order int default 0,
  created_at timestamptz default now()
);

create table project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  media_type text not null check (media_type in ('image','video')),
  storage_path text not null,
  public_url text not null,
  caption text,
  display_order int default 0,
  created_at timestamptz default now()
);

create table messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

alter table clients enable row level security;
alter table projects enable row level security;
alter table project_media enable row level security;
alter table messages enable row level security;

create policy "Public read projects" on projects for select using (is_published = true);
create policy "Public read media" on project_media for select using (true);
create policy "Public read clients" on clients for select using (true);
create policy "Public insert messages" on messages for insert with check (true);
create policy "Admin all projects" on projects for all using (auth.uid() is not null);
create policy "Admin all media" on project_media for all using (auth.uid() is not null);
create policy "Admin all clients" on clients for all using (auth.uid() is not null);
create policy "Admin messages" on messages for all using (auth.uid() is not null);
```

## 7. Storage and Upload Strategy
- Bucket `project-images`: public read, authenticated write, used for cover images and image galleries
- Bucket `project-videos`: public read, authenticated write, used for uploaded project videos
- Upload flow: admin selects files, client infers bucket by MIME type, uploads with unique timestamped path, retrieves public URL, then persists `project_media` row
- Thumbnails use transformed public image URLs with width and quality query params for listing pages

## 8. Security and Access Control
- Public pages use anonymous Supabase client credentials and rely on RLS for safe reads
- Admin UI checks session state through `useAuth` and `ProtectedRoute`
- Contact page only inserts into `messages`
- Admin-only tables/actions depend on authenticated session checks plus RLS policies

## 9. Seed and Deployment Notes
- Seed default clients and starter projects during initial environment setup
- Frontend expects `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Vercel deployment serves static Vite build; Supabase handles persistent data, auth, and file delivery
