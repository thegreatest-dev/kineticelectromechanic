import {client} from './client'

import {
  PROJECTS_QUERY,
  FEATURED_PROJECTS_QUERY,
  PROJECT_BY_SLUG_QUERY,
  PROJECTS_BY_CATEGORY_QUERY,
} from './queries'

export type ProjectCategory =
  | 'hvac'
  | 'electrical'
  | 'mechanical'
  | 'plumbing'
  | 'facility'
  | 'other'

export interface ProjectImage {
  _key?: string
  alt?: string
  caption?: string
  asset?: {
    _id: string
    url: string
    metadata?: {
      dimensions?: {
        width: number
        height: number
        aspectRatio: number
      }
      lqip?: string
    }
  } | null
}

export interface Project {
  _id: string
  _createdAt: string
  title: string
  slug: string
  category: ProjectCategory
  location?: string
  projectDate?: string
  status?: 'completed' | 'ongoing'
  description?: string
  featured: boolean
  coverImage?: ProjectImage
  gallery?: ProjectImage[]
}

export async function getProjects() {
  return await client.fetch<Project[]>(PROJECTS_QUERY)
}

export async function getFeaturedProjects() {
  return await client.fetch<Project[]>(FEATURED_PROJECTS_QUERY)
}

export async function getProjectBySlug(slug: string) {
  return await client.fetch<Project | null>(PROJECT_BY_SLUG_QUERY, {slug})
}

export async function getProjectsByCategory(category: ProjectCategory) {
  return await client.fetch<Project[]>(PROJECTS_BY_CATEGORY_QUERY, {category})
}
