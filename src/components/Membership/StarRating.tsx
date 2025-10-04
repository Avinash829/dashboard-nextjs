"use client";
import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
    rating: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating }) => {
    const totalStars = 5;
    const filledStars = Math.round(rating);

    return (
        <div className="flex items-center">
            {[...Array(totalStars)].map((_, index) => (
                <Star
                    key={index}
                    size={16}
                    className={index < filledStars ? 'text-yellow-400 fill-current' : 'text-gray-600'}
                />
            ))}
        </div>
    );
};

export default StarRating;
