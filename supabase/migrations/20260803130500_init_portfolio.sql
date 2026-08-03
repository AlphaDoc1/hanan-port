create extension if not exists "pgcrypto";

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  website_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  client_id uuid references public.clients(id) on delete set null,
  category text not null check (category in ('photography', 'video', 'editing', 'content', 'campaign')),
  short_description text,
  full_description text,
  cover_image_url text,
  tools_used text[] default '{}',
  results text,
  is_published boolean not null default true,
  is_featured boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  media_type text not null check (media_type in ('image', 'video')),
  storage_path text not null,
  public_url text not null,
  caption text,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.clients enable row level security;
alter table public.projects enable row level security;
alter table public.project_media enable row level security;
alter table public.messages enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.clients, public.projects, public.project_media to anon;
grant insert on public.messages to anon;
grant all privileges on public.clients, public.projects, public.project_media, public.messages to authenticated;

drop policy if exists "Public read clients" on public.clients;
create policy "Public read clients"
on public.clients
for select
to anon, authenticated
using (true);

drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects"
on public.projects
for select
to anon, authenticated
using (is_published = true);

drop policy if exists "Public read media" on public.project_media;
create policy "Public read media"
on public.project_media
for select
to anon, authenticated
using (true);

drop policy if exists "Public insert messages" on public.messages;
create policy "Public insert messages"
on public.messages
for insert
to anon, authenticated
with check (char_length(trim(name)) > 0 and char_length(trim(email)) > 0 and char_length(trim(message)) > 0);

drop policy if exists "Admin manage clients" on public.clients;
create policy "Admin all clients"
on public.clients for all to authenticated
using (auth.uid() is not null)
with check (auth.uid() is not null);

drop policy if exists "Admin manage projects" on public.projects;
create policy "Admin all projects"
on public.projects for all to authenticated
using (auth.uid() is not null)
with check (auth.uid() is not null);

drop policy if exists "Admin manage media" on public.project_media;
create policy "Admin all media"
on public.project_media for all to authenticated
using (auth.uid() is not null)
with check (auth.uid() is not null);

drop policy if exists "Admin manage messages" on public.messages;
create policy "Admin messages"
on public.messages for all to authenticated
using (auth.uid() is not null)
with check (auth.uid() is not null);

insert into storage.buckets (id, name, public)
values
  ('project-images', 'project-images', true),
  ('project-videos', 'project-videos', true)
on conflict (id) do nothing;

drop policy if exists "Public read project-images" on storage.objects;
create policy "Public read project-images"
on storage.objects
for select
to public
using (bucket_id = 'project-images');

drop policy if exists "Public read project-videos" on storage.objects;
create policy "Public read project-videos"
on storage.objects
for select
to public
using (bucket_id = 'project-videos');

drop policy if exists "Authenticated upload project-images" on storage.objects;
create policy "Authenticated upload project-images"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'project-images');

drop policy if exists "Authenticated upload project-videos" on storage.objects;
create policy "Authenticated upload project-videos"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'project-videos');

drop policy if exists "Authenticated update project-images" on storage.objects;
create policy "Authenticated update project-images"
on storage.objects
for update
to authenticated
using (bucket_id = 'project-images')
with check (bucket_id = 'project-images');

drop policy if exists "Authenticated update project-videos" on storage.objects;
create policy "Authenticated update project-videos"
on storage.objects
for update
to authenticated
using (bucket_id = 'project-videos')
with check (bucket_id = 'project-videos');

drop policy if exists "Authenticated delete project-images" on storage.objects;
create policy "Authenticated delete project-images"
on storage.objects
for delete
to authenticated
using (bucket_id = 'project-images');

drop policy if exists "Authenticated delete project-videos" on storage.objects;
create policy "Authenticated delete project-videos"
on storage.objects
for delete
to authenticated
using (bucket_id = 'project-videos');

insert into public.clients (id, name, logo_url, website_url)
values
  ('11111111-1111-1111-1111-111111111111', 'Inventure Academy', null, null),
  ('22222222-2222-2222-2222-222222222222', 'Schneider Electric Pvt Ltd', null, 'https://www.se.com'),
  ('33333333-3333-3333-3333-333333333333', 'Nurture Careers', null, null),
  ('44444444-4444-4444-4444-444444444444', 'Axis Bank Limited', null, 'https://www.axisbank.com')
on conflict (id) do nothing;

insert into public.projects (
  id,
  slug,
  title,
  client_id,
  category,
  short_description,
  full_description,
  cover_image_url,
  tools_used,
  results,
  is_published,
  is_featured,
  display_order
)
values
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'inventure-reels-2024',
    'Weekly Reels - Inventure Academy',
    '11111111-1111-1111-1111-111111111111',
    'video',
    'A high-frequency reel engine designed to keep the school brand visible, polished, and culturally relevant.',
    'Built and delivered a weekly short-form video cadence focused on school culture, student stories, and event visibility.' || chr(10) || chr(10) ||
    'The content mix balanced speed and polish, helping the brand maintain a regular presence while staying visually premium and easy to consume.',
    'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=cinematic%20school%20campus%20social%20media%20reel%20cover%20with%20students%20activity%20warm%20amber%20highlight%20realistic%20premium%20marketing%20portfolio%20image&image_size=landscape_4_3',
    array['Adobe Premiere Pro', 'Canva', 'Meta Ads Manager'],
    '1M+ views across campaigns',
    true,
    true,
    1
  ),
  (
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'schneider-linkedin-strategy',
    'Executive LinkedIn Strategy - Schneider Electric',
    '22222222-2222-2222-2222-222222222222',
    'campaign',
    'A leadership visibility program built around executive storytelling, content distribution, and audience trust.',
    'Developed and executed a LinkedIn-first executive content strategy for a global corporate environment.' || chr(10) || chr(10) ||
    'The approach combined topical messaging, brand-safe storytelling, and performance analysis to raise reach, engagement quality, and follower growth.',
    'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=executive%20linkedin%20strategy%20cover%20image%20dark%20corporate%20editorial%20style%20warm%20amber%20lighting%20realistic%20premium%20portfolio%20shot&image_size=landscape_4_3',
    array['Sprinklr', 'Google Analytics', 'Canva', 'HootSuite'],
    '1M+ impressions, 4000+ followers',
    true,
    true,
    2
  ),
  (
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    'nurture-social-campaigns',
    'Social Media Campaigns - Nurture Careers',
    '33333333-3333-3333-3333-333333333333',
    'content',
    'Campaign concepts and branded social assets tailored for career-focused digital audiences.',
    'Produced social content designed to increase clarity, trust, and conversion-friendly engagement for a career development brand.' || chr(10) || chr(10) ||
    'The work covered messaging, campaign rollouts, and content design optimized for regular publishing.',
    'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20cinematic%20campaign%20still%20with%20dark%20background%20warm%20amber%20highlight%20modern%20brand%20storytelling%20realistic%20portfolio%20image&image_size=landscape_4_3',
    array['Canva', 'Clipchamp', 'Filmora'],
    null,
    true,
    false,
    3
  )
on conflict (id) do nothing;

insert into public.project_media (
  id,
  project_id,
  media_type,
  storage_path,
  public_url,
  caption,
  display_order
)
values
  (
    'dddddddd-dddd-dddd-dddd-dddddddddddd',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'image',
    'seed/inventure-1.jpg',
    'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=premium%20social%20media%20campaign%20still%20for%20a%20school%20event%20cinematic%20dark%20aesthetic%20warm%20highlights%20realistic&image_size=portrait_4_3',
    'Event-led reel campaign visual',
    1
  ),
  (
    'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'image',
    'seed/inventure-2.jpg',
    'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=creative%20education%20marketing%20image%20with%20camera%20framing%20cinematic%20realistic%20modern%20school%20branding&image_size=portrait_16_9',
    'Student story format',
    2
  ),
  (
    'ffffffff-ffff-ffff-ffff-ffffffffffff',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'image',
    'seed/schneider-1.jpg',
    'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=dark%20premium%20corporate%20social%20campaign%20dashboard%20visual%20cinematic%20amber%20accent%20realistic&image_size=portrait_4_3',
    'Performance-led social creative',
    1
  ),
  (
    '12121212-1212-1212-1212-121212121212',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'image',
    'seed/schneider-2.jpg',
    'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=executive%20thought%20leadership%20campaign%20creative%20dark%20corporate%20editorial%20style%20realistic%20warm%20amber%20accent&image_size=landscape_16_9',
    'Executive storytelling visual system',
    2
  ),
  (
    '34343434-3434-3434-3434-343434343434',
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    'image',
    'seed/nurture-1.jpg',
    'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=career%20brand%20social%20media%20post%20mockup%20cinematic%20dark%20design%20warm%20amber%20realism&image_size=portrait_4_3',
    'Campaign poster treatment',
    1
  )
on conflict (id) do nothing;

-- ──────────────────────────────────────────────────────────
-- SITE SETTINGS TABLE (Full CRUD for Site Assets & Profile)
-- ──────────────────────────────────────────────────────────
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

grant select on public.site_settings to anon, authenticated;
grant all privileges on public.site_settings to authenticated;

drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings"
on public.site_settings
for select
to anon, authenticated
using (true);

drop policy if exists "Admin all site_settings" on public.site_settings;
create policy "Admin all site_settings"
on public.site_settings
for all
to authenticated
using (auth.uid() is not null)
with check (auth.uid() is not null);

insert into public.site_settings (key, value)
values
  (
    'site_assets',
    '{"hero": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=cinematic%20dark%20editorial%20photography%20of%20a%20creative%20marketing%20studio%20desk%20with%20camera%20gear%20laptop%20moody%20amber%20lighting%20premium%20realistic%20website%20hero%20background%20no%20people&image_size=landscape_16_9", "headshot": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=professional%20portrait%20of%20a%20young%20South%20Asian%20digital%20marketer%20in%20a%20dark%20editorial%20studio%20with%20warm%20amber%20rim%20lighting%20realistic%20premium%20website%20headshot&image_size=portrait_4_3"}'::jsonb
  ),
  (
    'profile',
    '{"name": "Peerzada Abdul Hanan", "role": "Marketing Associate - Digital & Content", "email": "abhanan6262@gmail.com", "linkedin": "https://www.linkedin.com/in/peerzada-abdul-hanan-8189aa306", "location": "Bengaluru, Karnataka", "tagline": "Digital Marketer. Content Creator. Visual Storyteller."}'::jsonb
  )
on conflict (key) do nothing;

