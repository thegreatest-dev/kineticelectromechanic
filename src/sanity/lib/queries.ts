import {groq} from 'next-sanity'

const projectFields = groq`
  _id,
  _createdAt,
  title,
  "slug": slug.current,
  category,
  location,
  projectDate,
  status,
  description,
  featured,
  coverImage {
    ...,
    asset-> {
      _id,
      url,
      metadata {
        dimensions,
        lqip
      }
    }
  },
  gallery[] {
    ...,
    asset-> {
      _id,
      url,
      metadata {
        dimensions,
        lqip
      }
    }
  }
`

export const PROJECTS_QUERY = groq`
  *[
    _type == "project" &&
    defined(slug.current)
  ]
  | order(projectDate desc) {
    ${projectFields}
  }
`

export const FEATURED_PROJECTS_QUERY = groq`
  *[
    _type == "project" &&
    featured == true &&
    defined(slug.current)
  ]
  | order(projectDate desc) {
    ${projectFields}
  }
`

export const PROJECT_BY_SLUG_QUERY = groq`
  *[
    _type == "project" &&
    slug.current == $slug
  ][0] {
    ${projectFields}
  }
`

export const PROJECTS_BY_CATEGORY_QUERY = groq`
  *[
    _type == "project" &&
    category == $category &&
    defined(slug.current)
  ]
  | order(projectDate desc) {
    ${projectFields}
  }
`
