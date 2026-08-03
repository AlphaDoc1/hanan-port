export type ProjectCategory =
  | 'photography'
  | 'video'
  | 'editing'
  | 'content'
  | 'campaign'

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
  category: ProjectCategory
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

export interface ProjectFormValues {
  title: string
  slug: string
  client_id: string | null
  category: ProjectCategory
  short_description: string
  full_description: string
  cover_image_url: string
  tools_used: string[]
  results: string
  is_published: boolean
  is_featured: boolean
  display_order: number
}

export interface MessageInput {
  name: string
  email: string
  message: string
}
