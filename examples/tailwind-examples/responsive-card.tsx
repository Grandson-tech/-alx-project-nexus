// TailwindCSS Responsive Card Component Example
// File: components/ResponsiveCard.tsx

import { ReactNode } from 'react';

interface ResponsiveCardProps {
  title: string;
  description: string;
  image?: string;
  children?: ReactNode;
  className?: string;
}

export default function ResponsiveCard({
  title,
  description,
  image,
  children,
  className = '',
}: ResponsiveCardProps) {
  return (
    <div className={`
      bg-white rounded-lg shadow-md overflow-hidden
      hover:shadow-lg transition-shadow duration-300
      w-full max-w-sm mx-auto
      sm:max-w-md
      md:max-w-lg
      lg:max-w-xl
      xl:max-w-2xl
      ${className}
    `}>
      {/* Image Section */}
      {image && (
        <div className="relative h-48 sm:h-56 md:h-64 lg:h-72">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        </div>
      )}
      
      {/* Content Section */}
      <div className="p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2">
          {title}
        </h3>
        
        <p className="text-gray-600 text-sm sm:text-base mb-4 line-clamp-3">
          {description}
        </p>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <button className="
            w-full sm:w-auto
            px-4 py-2
            bg-blue-500 text-white
            rounded-md
            hover:bg-blue-600
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
            transition-colors duration-200
            font-medium
          ">
            Learn More
          </button>
          
          <button className="
            w-full sm:w-auto
            px-4 py-2
            border border-gray-300 text-gray-700
            rounded-md
            hover:bg-gray-50
            focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
            transition-colors duration-200
            font-medium
          ">
            Share
          </button>
        </div>
        
        {/* Additional Content */}
        {children && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

// Usage Example Component
export function CardGrid() {
  const cards = [
    {
      title: "Modern Web Development",
      description: "Learn the latest technologies and best practices for building modern web applications with React, Next.js, and TypeScript.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop",
    },
    {
      title: "Responsive Design",
      description: "Master the art of creating beautiful, responsive designs that work perfectly on all devices and screen sizes.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
    },
    {
      title: "Performance Optimization",
      description: "Optimize your applications for speed and performance using modern techniques and tools.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    },
  ];

  return (
    <div className="
      container mx-auto px-4 py-8
      grid grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-3
      gap-6
    ">
      {cards.map((card, index) => (
        <ResponsiveCard
          key={index}
          title={card.title}
          description={card.description}
          image={card.image}
        >
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>5 min read</span>
            <span>•</span>
            <span>Frontend</span>
          </div>
        </ResponsiveCard>
      ))}
    </div>
  );
}
