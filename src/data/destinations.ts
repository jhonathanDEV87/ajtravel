import { Destination } from '../types';

export const destinations: Destination[] = [
  {
    id: '1',
    title: 'Burj Khalifa Heights',
    location: 'Downtown Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800',
      'https://images.unsplash.com/photo-1523496927382-33e93ba463e8?w=800',
      'https://images.unsplash.com/photo-1507240111660-939ff25242ce?w=800'
    ],
    price: 1299,
    rating: 4.9,
    reviewCount: 2841,
    tags: ['Luxury', 'City'],
    featured: true,
    slug: 'skyscrapers-dubai',
    shortDescription: 'The pinnacle of modern luxury and architectural marvels.',
    description: 'Experience the future of urban living in the heart of Dubai. From the world’s tallest building to private desert safaris, this destination offers an unparalleled blend of ultra-luxury and Middle Eastern tradition.',
    amenities: ['Wifi', 'Coffee', 'Plane', 'Waves'],
    bestTime: 'Winter (Nov - Mar)',
    duration: '5 Days'
  },
  {
    id: '2',
    title: 'Eternal Rome Heritage',
    location: 'Historic Center',
    country: 'Italy',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800',
      'https://images.unsplash.com/photo-1531572753726-0ff349f2a436?w=800'
    ],
    price: 899,
    rating: 4.8,
    reviewCount: 3102,
    tags: ['Heritage', 'Culture'],
    slug: 'colosseum-rome',
    shortDescription: 'Walk through history in the cradle of Western civilization.',
    description: 'Rome is not just a city; it’s an open-air museum. Stay in boutique hotels overlooking the Pantheon and enjoy private tours of the Vatican and the Colosseum, followed by authentic Michelin-star dining.',
    amenities: ['Wifi', 'Coffee', 'Users'],
    bestTime: 'Spring & Autumn',
    duration: '4 Days'
  },
  {
    id: '3',
    title: 'Zen Kyoto Retreat',
    location: 'Higashiyama',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800',
      'https://images.unsplash.com/photo-1522850959013-3286c2e77ba8?w=800'
    ],
    price: 1599,
    rating: 4.9,
    reviewCount: 1876,
    tags: ['Nature', 'Culture'],
    featured: true,
    slug: 'sakura-season-kyoto',
    shortDescription: 'Ancient traditions and serene landscapes in Japan’s heart.',
    description: 'Immerse yourself in the tranquility of Kyoto’s bamboo forests and historic shrines. Experience an authentic tea ceremony and stay in a luxury Ryokan for a true taste of Japanese hospitality (Omotenashi).',
    amenities: ['Wifi', 'Coffee', 'ShieldCheck'],
    bestTime: 'Spring (Cherry Blossoms)',
    duration: '7 Days'
  },
  {
    id: '4',
    title: 'Oia Luxury Villas',
    location: 'Santorini',
    country: 'Greece',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800'
    ],
    price: 1099,
    rating: 4.7,
    reviewCount: 2214,
    tags: ['Island', 'Romance'],
    slug: 'santorini-cliffs',
    shortDescription: 'Breathtaking sunsets over the azure Aegean Sea.',
    description: 'Perched on the edge of a volcanic caldera, Santorini offers the most iconic sunsets in the world. Our curated villas provide private infinity pools and 270-degree views of the sea.',
    amenities: ['Wifi', 'Waves', 'Plane'],
    bestTime: 'Summer (June - Sept)',
    duration: '3 Days'
  },
  {
    id: '5',
    title: 'Ubud Jungle Sanctuary',
    location: 'Ubud, Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1552671080-d091a7c83f9c?w=800',
      'https://images.unsplash.com/photo-1501177847970-9cd71ba040ee?w=800'
    ],
    price: 749,
    rating: 4.8,
    reviewCount: 4103,
    tags: ['Spiritual', 'Nature'],
    slug: 'bali-temples',
    shortDescription: 'Reconnect with nature in a spiritual paradise.',
    description: 'Discover the lush greenery of Ubud, where private villas meet terraced rice fields. Enjoy daily yoga, traditional Balinese spa treatments, and hidden waterfall treks.',
    amenities: ['Wifi', 'Waves', 'Coffee'],
    bestTime: 'Dry Season (April - Oct)',
    duration: '10 Days'
  },
  {
    id: '6',
    title: 'Arctic Aurora Lodge',
    location: 'Tromsø',
    country: 'Norway',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=800',
      'https://images.unsplash.com/photo-1517154594247-497dfb9159d4?w=800'
    ],
    price: 1899,
    rating: 5.0,
    reviewCount: 987,
    tags: ['Adventure', 'Nature'],
    featured: true,
    slug: 'northern-lights-tromso',
    shortDescription: 'Witness the dance of the spirits in the Arctic sky.',
    description: 'Experience the magic of the Aurora Borealis from the comfort of a glass-roof lodge. This Arctic adventure includes husky sledding, fjord cruises, and gourmet Nordic cuisine.',
    amenities: ['Wifi', 'Plane', 'ShieldCheck'],
    bestTime: 'Winter (Oct - March)',
    duration: '6 Days'
  },
];

export const popularTags = ['All', 'Luxury', 'Adventure', 'Culture', 'Island', 'City', 'Nature'];