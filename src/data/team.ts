import { assetPath } from '@/lib/assetPath'

/**
 * The people on the Team page.
 *
 * A Youth Advisor Board member who is under 18, or still in high school, is
 * listed by role only: no name, school, grade or picture. Add those only for
 * an adult who has agreed to it.
 */

export type Founder = { name: string; role: string }

export type YouthAdvisor = {
  role: string
  duration: string
  /** Adults only. Leave out for a high school student. */
  adult?: { name: string; school: string; grade: string }
}

export type Instructor = {
  name: string
  role: string
  image: string
  instagram?: string
}

export const founders: readonly Founder[] = [
  { name: 'Siva Chagarlamudi', role: 'President & Treasurer' },
  { name: 'Sridhar', role: 'Vice President' },
  { name: 'Vamsi', role: 'Secretary' },
]

export const youthAdvisors: readonly YouthAdvisor[] = [
  {
    role: 'Fundraising & Development',
    duration: '2025-Current',
    adult: {
      name: 'Akshat',
      school: 'OSU, Max M. Fisher College of Business',
      grade: 'Freshman',
    },
  },
  {
    role: 'Research & Analysis',
    duration: '2025-Current',
    adult: { name: 'Tanya', school: 'UMD', grade: 'Freshman' },
  },
  { role: 'Outreach Coordinator', duration: '2025-Current' },
  { role: 'Youth Programs Coordinator', duration: '2025-Current' },
  { role: 'Event Coordinator', duration: '2025-Current' },
  { role: 'Social Media Coordinator', duration: '2026-Current' },
]

export const instructors: readonly Instructor[] = [
  {
    name: 'Elizabeth Higgins (Lizzy)',
    role: 'Professor and Coordinator of Dance at Howard Community College',
    image: assetPath('/Images/instructors/elizabeth-higgins.webp'),
  },
  {
    name: 'Carlen Bowie',
    role: 'Certified Pilates Instructor',
    image: assetPath('/Images/instructors/carlen-bowie.webp'),
  },
  {
    name: 'Pon Thirunathan (Ramya)',
    role: 'Certified Yoga Instructor',
    image: assetPath('/Images/instructors/pon-thirunathan.webp'),
  },
  {
    name: 'Githanjali Stalin',
    role: 'Certified Zumba Instructor',
    image: assetPath('/Images/instructors/githanjali-stalin.webp'),
    instagram: 'https://www.instagram.com/groovithaa',
  },
  {
    name: 'Sruthi Thippireddy',
    role: 'Certified BollyX Instructor',
    image: assetPath('/Images/instructors/sruthi-thippireddy.webp'),
  },
  {
    name: 'Cindy Cheung',
    role: 'Certified Zumba Instructor',
    image: assetPath('/Images/instructors/cindy-cheung.webp'),
  },
  {
    name: 'Maria Stewart',
    role: 'Certified Zumba Instructor',
    image: assetPath('/Images/instructors/maria-stewart.webp'),
  },
]
