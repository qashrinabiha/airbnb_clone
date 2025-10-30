import { useState, useEffect } from 'react';
import { listingsByCategory, Listing } from '../data/mockListings';

// Property data interface (defines the structure/type of data each property card)
interface PropertyCardProps {
  id: string;
  images: string[];
  title: string;
  location: string;
  price: number;
  nights: number;
  rating: number;
  isGuestFavorite?: boolean;
}

// Individual Property Card Component - Using Tailwind Card Template
const PropertyCard = ({ 
  images, 
  title, 
  location, 
  price, 
  nights, 
  rating,
  isGuestFavorite = false 
}: PropertyCardProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({});

  // Fallback image if Unsplash fails
  const fallbackImage = `https://placehold.co/800x800/e2e8f0/64748b?text=${encodeURIComponent(title.substring(0, 20))}`;

  // Handle image load error
  const handleImageError = () => {
    setImageError(true);
  };

  // Handle successful image load
  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => ({ ...prev, [index]: true }));
  };

  // Get current image with fallback
  const getCurrentImage = () => {
    if (imageError || !images || images.length === 0) {
      return fallbackImage;
    }
    // Add proper Unsplash parameters for better loading
    const baseUrl = images[currentImageIndex];
    if (baseUrl.includes('unsplash.com')) {
      return `${baseUrl}&auto=format&fit=crop&q=80`;
    }
    return baseUrl;
  };

  // Show next images
  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  // Show previous images
  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Loops back to first image
  const goToImage = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentImageIndex(index);
  };

  return (
    // Card Container
    <div className="max-w-sm rounded-xl overflow-hidden transition-shadow cursor-pointer group">
      
      {/* Image Container */}
      <div className="relative w-full aspect-square bg-gray-200">
        
        {/* Guest Favorite Badge */}
        {isGuestFavorite && (
          <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-semibold z-10 shadow-md">
            Guest favorite
          </div>
        )}

        {/* Heart/Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-3 right-3 z-10 p-2 hover:scale-110 transition"
        >
          <svg 
            className={`w-6 h-6 ${
              isFavorite
                ? 'fill-red-500 stroke-red-500'
                : 'fill-black/50 stroke-white'
            }`}
            fill="none" 
            stroke="currentColor" 
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
            />
          </svg>
        </button>

        {/* Main Image */}
        <img
          src={getCurrentImage()}
          alt={title}
          className="w-full h-full object-cover"
          onError={handleImageError}
          onLoad={() => handleImageLoad(currentImageIndex)}
          loading="lazy"
        />

        {/* Loading indicator for images that haven't loaded yet */}
        {!loadedImages[currentImageIndex] && !imageError && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-400"></div>
          </div>
        )}

        {/* Navigation Buttons */}
        {images.length > 1 && !imageError && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition shadow-md"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition shadow-md"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Image Indicators (Dots) */}
        {images.length > 1 && !imageError && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => goToImage(index, e)}
                className={`w-1.5 h-1.5 rounded-full transition ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content section */}
      <div className="px-4 py-3">
        {/* Property Information */}
        <div className="flex items-start justify-between mb-1">
          <div className="font-semibold text-base">{title}</div>
          <div className="flex items-center gap-1 flex-shrink-0 ml-2">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            <span className="text-sm">{rating.toFixed(2)}</span>
          </div>
        </div>

        {/* Location */}
        <p className="text-gray-600 text-sm mb-1">{location}</p>

        {/* Price */}
        <p className="text-sm">
          <span className="font-semibold">RM{price}</span> for {nights} nights
        </p>
      </div>

    </div>
  );
};

// Category Section Component
interface CategorySectionProps {
  title: string;
  properties: PropertyCardProps[];
}

const CategorySection = ({ title, properties }: CategorySectionProps) => {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          {title}
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </h2>
      </div>
      
      <div className="overflow-x-auto -mx-6 px-6">
        <div className="flex gap-5 pb-4">
          {properties.map((property) => (
            <div key={property.id} className="flex-shrink-0 w-[210px]">
              <PropertyCard {...property} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Main Home Component with Multiple Categories
export default function Home() {
  const [categorizedProperties, setCategorizedProperties] = useState<{
    [key: string]: PropertyCardProps[];
  }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API loading for realistic feel
    setTimeout(() => {
      // Transform all categories
      const transformed: { [key: string]: PropertyCardProps[] } = {};
      
      Object.entries(listingsByCategory).forEach(([categoryName, listings]) => {
        transformed[categoryName] = listings.map((listing: Listing) => ({
          id: listing.id,
          images: listing.images,
          title: `${listing.type} in ${listing.city}`,
          location: listing.city,
          price: listing.price.rate,
          nights: 2,
          rating: listing.rating,
          isGuestFavorite: true,
        }));
      });
      
      setCategorizedProperties(transformed);
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading amazing places...</p>
        </div>
      </div>
    );
  }

  // Layout Structure
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1760px] mx-auto px-6 py-8">
        {/* Render each category */}
        {Object.entries(categorizedProperties).map(([categoryName, properties]) => (
          <CategorySection 
            key={categoryName}
            title={categoryName}
            properties={properties}
          />
        ))}
      </div>
    </div>
  );
}