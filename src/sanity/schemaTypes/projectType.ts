import {defineArrayMember, defineField, defineType} from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Projects',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Project URL',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Project Category',
      type: 'string',
      options: {
        list: [
          {title: 'HVAC & Air Conditioning', value: 'hvac'},
          {title: 'Electrical Engineering', value: 'electrical'},
          {title: 'Mechanical Installation', value: 'mechanical'},
          {title: 'Plumbing & Piping', value: 'plumbing'},
          {title: 'Facility Management', value: 'facility'},
          {title: 'Other', value: 'other'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'location', title: 'Project Location', type: 'string'}),
    defineField({name: 'projectDate', title: 'Project Date', type: 'date'}),
    defineField({
      name: 'status',
      title: 'Project Status',
      type: 'string',
      options: {
        list: [
          {title: 'Completed', value: 'completed'},
          {title: 'Ongoing', value: 'ongoing'},
        ],
        layout: 'radio',
      },
      initialValue: 'completed',
    }),
    defineField({
      name: 'description',
      title: 'Project Description',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({name: 'alt', title: 'Alternative Text', type: 'string'}),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Project Gallery',
      type: 'array',
      options: {layout: 'grid'},
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({name: 'caption', title: 'Image Caption', type: 'string'}),
            defineField({name: 'alt', title: 'Alternative Text', type: 'string'}),
          ],
        }),
      ],
    }),
    defineField({
      name: 'featured',
      title: 'Featured Project',
      type: 'boolean',
      initialValue: false,
      description: 'Show this project first in the gallery.',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      status: 'status',
      location: 'location',
      media: 'coverImage',
    },
    prepare({title, status, location, media}) {
      return {
        title,
        subtitle: [status, location].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
