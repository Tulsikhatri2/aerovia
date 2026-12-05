export type Course = {
  id: number
  title: string
  category: string
  level: string
  rating: number
  students: string
  duration: string
  price: number
  instructor: string
  image: string
  progress?: number
}

export const courses: Course[] = [
  {
    id: 1,
    title: 'Product Design from Zero to Launch',
    category: 'Design',
    level: 'Beginner',
    rating: 4.9,
    students: '18.2k',
    duration: '18h',
    price: 64,
    instructor: 'Maya Chen',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 2,
    title: 'The Complete AI Product Builder',
    category: 'Development',
    level: 'Intermediate',
    rating: 4.8,
    students: '12.7k',
    duration: '24h',
    price: 79,
    instructor: 'Noah Williams',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 3,
    title: 'Data Storytelling with Real Impact',
    category: 'Data',
    level: 'Intermediate',
    rating: 4.9,
    students: '9.4k',
    duration: '15h',
    price: 59,
    instructor: 'Amara Okafor',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 4,
    title: 'Brand Strategy for Modern Teams',
    category: 'Marketing',
    level: 'All levels',
    rating: 4.7,
    students: '7.8k',
    duration: '12h',
    price: 49,
    instructor: 'Theo Martins',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 5,
    title: 'Build a Business That Lasts',
    category: 'Business',
    level: 'Beginner',
    rating: 4.8,
    students: '6.3k',
    duration: '10h',
    price: 54,
    instructor: 'Priya Kapoor',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 6,
    title: 'JavaScript for Creative Builders',
    category: 'Development',
    level: 'Beginner',
    rating: 4.9,
    students: '14.1k',
    duration: '20h',
    price: 69,
    instructor: 'Jordan Lee',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 7,
    title: 'Research That Reveals What Matters',
    category: 'Design',
    level: 'Intermediate',
    rating: 4.8,
    students: '5.2k',
    duration: '9h',
    price: 45,
    instructor: 'Sofia Alvarez',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 8,
    title: 'Marketing Analytics Made Clear',
    category: 'Marketing',
    level: 'All levels',
    rating: 4.7,
    students: '4.9k',
    duration: '11h',
    price: 52,
    instructor: 'Ethan Brooks',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85',
  },
]
