export const movies = [
  {
    id: 'mv_1',
    title: 'Nairobi Nights',
    releaseDate: '2024-11-10',
    rating: 7.8,
    genre: ['Drama'],
    poster: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=800&auto=format&fit=crop',
    streaming: 'Netflix',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    cast: ['A. Mwangi', 'L. Otieno'],
    overview: 'A gripping tale set in Nairobi about dreams and sacrifice.'
  },
  {
    id: 'mv_2',
    title: 'Savannah Chase',
    releaseDate: '2025-03-05',
    rating: 8.2,
    genre: ['Action'],
    poster: 'https://images.unsplash.com/photo-1526178612533-4a77aede3f0c?q=80&w=800&auto=format&fit=crop',
    streaming: 'Showmax',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    cast: ['J. Njeri', 'K. Kiptoo'],
    overview: 'High-octane pursuit across the Kenyan savannah.'
  },
  {
    id: 'mv_3',
    title: 'Coastline Dreams',
    releaseDate: '2023-08-21',
    rating: 7.1,
    genre: ['Romance'],
    poster: 'https://images.unsplash.com/photo-1523419409543-8f8d340d5311?q=80&w=800&auto=format&fit=crop',
    streaming: 'Netflix',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    cast: ['M. Wambui', 'S. Hassan'],
    overview: 'Love and culture along the Swahili coast.'
  },
  {
    id: 'mv_4',
    title: 'Lake Victoria Mystery',
    releaseDate: '2025-12-01',
    rating: 7.5,
    genre: ['Thriller'],
    poster: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop',
    streaming: 'Netflix',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    cast: ['B. Ochieng', 'D. Achieng'],
    overview: 'A detective uncovers secrets on the shores of Lake Victoria.'
  },
  {
    id: 'mv_5',
    title: 'Matatu Hustle',
    releaseDate: '2024-06-18',
    rating: 7.9,
    genre: ['Comedy'],
    poster: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=900&auto=format&fit=crop',
    streaming: 'Showmax',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    cast: ['T. Kamau', 'Z. Amina'],
    overview: 'Life and laughs in Nairobi’s vibrant transport scene.'
  },
  {
    id: 'mv_6',
    title: 'Rift Valley Riders',
    releaseDate: '2023-02-11',
    rating: 8.0,
    genre: ['Adventure'],
    poster: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=900&auto=format&fit=crop',
    streaming: 'Netflix',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    cast: ['P. Kipchoge', 'J. Cherono'],
    overview: 'A cross-country ride that tests friendship and grit.'
  },
  {
    id: 'mv_7',
    title: 'Urban Legends',
    releaseDate: '2022-09-14',
    rating: 7.2,
    genre: ['Horror'],
    poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=900&auto=format&fit=crop',
    streaming: 'Showmax',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    cast: ['S. Naliaka', 'M. Barasa'],
    overview: 'Chilling tales from the city streets.'
  },
]

export const nowShowing = movies
export const comingSoon = [ { ...movies[1], id: 'mv_8', title: 'The Highlands Heist' } ]
export const streaming = movies
export const kenyanFilms = movies


