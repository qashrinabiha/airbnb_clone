export interface Listing {
  id: string;
  name: string;
  title: string;
  type: string;
  city: string;
  price: {
    rate: number;
    currency: string;
  };
  rating: number;
  images: string[];
  lat: number;
  lng: number;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  category: string;
}

// Category 1: Popular homes in Kuala Lumpur
export const kualaLumpurListings: Listing[] = [
  {
    id: 'kl-1',
    name: 'Modern Studio in Bukit Bintang',
    title: 'Cozy apartment with city views',
    type: 'Apartment',
    city: 'Bukit Bintang',
    price: {
      rate: 260,
      currency: 'RM'
    },
    rating: 4.87,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop'
    ],
    lat: 3.1478,
    lng: 101.7013,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    category: 'Popular homes in Kuala Lumpur'
  },
  {
    id: 'kl-2',
    name: 'Place to stay in Cheras',
    title: 'Spacious home with modern amenities',
    type: 'Entire home',
    city: 'Cheras',
    price: {
      rate: 181,
      currency: 'RM'
    },
    rating: 4.92,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop', 
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=600&fit=crop' 
    ],
    lat: 3.1073,
    lng: 101.7390,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    category: 'Popular homes in Kuala Lumpur'
  },
  {
    id: 'kl-3',
    name: 'Apartment in Chan Sow Lin',
    title: 'Bright and airy apartment',
    type: 'Apartment',
    city: 'Chan Sow Lin',
    price: {
      rate: 235,
      currency: 'RM'
    },
    rating: 4.84,
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop'
    ],
    lat: 3.1192,
    lng: 101.7066,
    bedrooms: 2,
    bathrooms: 1,
    guests: 3,
    category: 'Popular homes in Kuala Lumpur'
  },
  {
    id: 'kl-4',
    name: 'Luxury Loft in KLCC',
    title: 'Stylish loft in the heart of KL',
    type: 'Apartment',
    city: 'Kuala Lumpur',
    price: {
      rate: 376,
      currency: 'RM'
    },
    rating: 4.94,
    images: [
      'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&h=600&fit=crop', 
      'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=800&h=600&fit=crop'
    ],
    lat: 3.1390,
    lng: 101.6869,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    category: 'Popular homes in Kuala Lumpur'
  },
  {
    id: 'kl-5',
    name: 'Apartment with Pool Access',
    title: 'Contemporary apartment with pool access',
    type: 'Apartment',
    city: 'Kuala Lumpur',
    price: {
      rate: 289,
      currency: 'RM'
    },
    rating: 4.86,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop', 
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&h=600&fit=crop'
    ],
    lat: 3.1570,
    lng: 101.7123,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    category: 'Popular homes in Kuala Lumpur'
  },
  {
    id: 'kl-6',
    name: 'Private Room in Bukit Bintang',
    title: 'Private room in shared apartment',
    type: 'Private room',
    city: 'Bukit Bintang',
    price: {
      rate: 181,
      currency: 'RM'
    },
    rating: 4.88,
    images: [
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&h=600&fit=crop', 
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop'
    ],
    lat: 3.1466,
    lng: 101.7072,
    bedrooms: 1,
    bathrooms: 1,
    guests: 1,
    category: 'Popular homes in Kuala Lumpur'
  }
];

// Category 2: Available in Petaling District
export const petalingListings: Listing[] = [
  {
    id: 'pt-1',
    name: 'Loft in Petaling Jaya',
    title: 'Industrial-style loft with high ceilings',
    type: 'Loft',
    city: 'Petaling Jaya',
    price: {
      rate: 468,
      currency: 'RM'
    },
    rating: 4.91,
    images: [
      'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&h=600&fit=crop'
    ],
    lat: 3.1073,
    lng: 101.6067,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    category: 'Available in Petaling District'
  },
  {
    id: 'pt-2',
    name: 'Apartment in Shah Alam',
    title: 'Modern apartment with city view',
    type: 'Apartment',
    city: 'Shah Alam',
    price: {
      rate: 294,
      currency: 'RM'
    },
    rating: 5.0,
    images: [
      'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&h=600&fit=crop'
    ],
    lat: 3.0733,
    lng: 101.5185,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    category: 'Available in Petaling District'
  },
  {
    id: 'pt-3',
    name: 'Cozy Apartment in Shah Alam',
    title: 'Comfortable stay near shopping district',
    type: 'Apartment',
    city: 'Shah Alam',
    price: {
      rate: 261,
      currency: 'RM'
    },
    rating: 4.92,
    images: [
      'https://images.unsplash.com/photo-1565183928294-7883b0363655?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=800&h=600&fit=crop'
    ],
    lat: 3.0685,
    lng: 101.5195,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    category: 'Available in Petaling District'
  },
  {
    id: 'pt-4',
    name: 'Apartment in Petaling Jaya',
    title: 'Spacious apartment with balcony',
    type: 'Apartment',
    city: 'Petaling Jaya',
    price: {
      rate: 391,
      currency: 'RM'
    },
    rating: 5.0,
    images: [
      'https://images.unsplash.com/photo-1574643156929-51fa098b0394?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop'
    ],
    lat: 3.1019,
    lng: 101.6067,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    category: 'Available in Petaling District'
  },
  {
    id: 'pt-5',
    name: 'Apartment in Subang Jaya',
    title: 'Modern living in Subang',
    type: 'Apartment',
    city: 'Subang Jaya',
    price: {
      rate: 629,
      currency: 'RM'
    },
    rating: 5.0,
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop'
    ],
    lat: 3.0435,
    lng: 101.5861,
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    category: 'Available in Petaling District'
  },
  {
    id: 'pt-6',
    name: 'Apartment in Petaling Jaya',
    title: 'Stylish apartment near LRT',
    type: 'Apartment',
    city: 'Petaling Jaya',
    price: {
      rate: 320,
      currency: 'RM'
    },
    rating: 4.93,
    images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&h=600&fit=crop'
    ],
    lat: 3.1143,
    lng: 101.6077,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    category: 'Available in Petaling District'
  }
];

// Category 3: Stay in Johor Bahru District
export const johorBahruListings: Listing[] = [
  {
    id: 'jb-1',
    name: 'Apartment in Johor Bahru',
    title: 'Modern apartment near CIQ',
    type: 'Apartment',
    city: 'Johor Bahru',
    price: {
      rate: 427,
      currency: 'RM'
    },
    rating: 4.87,
    images: [
      'https://images.unsplash.com/photo-1515263487990-61b07816b324?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop'
    ],
    lat: 1.4927,
    lng: 103.7414,
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    category: 'Stay in Johor Bahru District'
  },
  {
    id: 'jb-2',
    name: 'Apartment in Johor Bahru',
    title: 'Cozy stay with modern amenities',
    type: 'Apartment',
    city: 'Johor Bahru',
    price: {
      rate: 411,
      currency: 'RM'
    },
    rating: 4.87,
    images: [
     'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop'
    ],
    lat: 1.4851,
    lng: 103.7618,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    category: 'Stay in Johor Bahru District'
  },
  {
    id: 'jb-3',
    name: 'Apartment in Johor Bahru',
    title: 'Spacious apartment with city view',
    type: 'Apartment',
    city: 'Johor Bahru',
    price: {
      rate: 565,
      currency: 'RM'
    },
    rating: 4.91,
    images: [
      'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop'
    ],
    lat: 1.4655,
    lng: 103.7578,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    category: 'Stay in Johor Bahru District'
  },
  {
    id: 'jb-4',
    name: 'Condo in Johor Bahru',
    title: 'Luxury condo with premium facilities',
    type: 'Condo',
    city: 'Johor Bahru',
    price: {
      rate: 451,
      currency: 'RM'
    },
    rating: 4.82,
    images: [
      'https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&h=600&fit=crop'
    ],
    lat: 1.4927,
    lng: 103.7414,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    category: 'Stay in Johor Bahru District'
  },
  {
    id: 'jb-5',
    name: 'Apartment in Johor Bahru',
    title: 'Comfortable stay near attractions',
    type: 'Apartment',
    city: 'Johor Bahru',
    price: {
      rate: 290,
      currency: 'RM'
    },
    rating: 4.76,
    images: [
     'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600563438938-a9a27216b4f5?w=800&h=600&fit=crop'
    ],
    lat: 1.4854,
    lng: 103.7618,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    category: 'Stay in Johor Bahru District'
  },
  {
    id: 'jb-6',
    name: 'Apartment in Johor Bahru',
    title: 'Stylish apartment with great views',
    type: 'Apartment',
    city: 'Johor Bahru',
    price: {
      rate: 434,
      currency: 'RM'
    },
    rating: 4.9,
    images: [
      'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&h=600&fit=crop'
    ],
    lat: 1.4927,
    lng: 103.7414,
    bedrooms: 2,
    bathrooms: 1,
    guests: 3,
    category: 'Stay in Johor Bahru District'
  },
  {
    id: 'jb-7',
    name: 'Condo in Johor Bahru',
    title: 'Premium condo with ocean view',
    type: 'Condo',
    city: 'Johor Bahru',
    price: {
      rate: 392,
      currency: 'RM'
    },
    rating: 4.98,
    images: [
      'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600566752229-250ed79470c5?w=800&h=600&fit=crop'
    ],
    lat: 1.4558,
    lng: 103.7618,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    category: 'Stay in Johor Bahru District'
  }
];

// Combined array of all listings
export const allListings: Listing[] = [
  ...kualaLumpurListings,
  ...petalingListings,
  ...johorBahruListings
];

// Export by category for easy access
export const listingsByCategory = {
  'Popular homes in Kuala Lumpur': kualaLumpurListings,
  'Available in Petaling District': petalingListings,
  'Stay in Johor Bahru District': johorBahruListings
};

// For backward compatibility
export const mockListings = kualaLumpurListings;