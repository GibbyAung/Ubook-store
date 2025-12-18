import React from 'react';

const BookCardSkeleton: React.FC = () => {
  return (
    <div className="glass-card rounded-2xl p-4 flex flex-col relative overflow-hidden border border-white/5">
        {/* Image Placeholder */}
        <div className="aspect-[2/3] w-full rounded-xl bg-white/5 animate-pulse mb-4 relative overflow-hidden">
             {/* Shimmer effect overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]"></div>
        </div>

        <div className="flex-1 flex flex-col space-y-3">
            {/* Title Placeholder */}
            <div className="h-6 bg-white/5 rounded-md w-3/4 animate-pulse"></div>
            
            {/* Author Placeholder */}
            <div className="h-4 bg-white/5 rounded-md w-1/2 animate-pulse mb-2"></div>
            
            {/* Rating Placeholder */}
            <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-white/5 animate-pulse"></div>
                <div className="h-3 bg-white/5 rounded-md w-8 animate-pulse"></div>
            </div>

            <div className="mt-auto flex items-center justify-between pt-2">
                {/* Price Placeholder */}
                <div className="h-6 bg-white/5 rounded-md w-24 animate-pulse"></div>
                {/* Button Placeholder */}
                <div className="w-10 h-10 rounded-full bg-white/5 animate-pulse"></div>
            </div>
        </div>
    </div>
  );
};

export default BookCardSkeleton;