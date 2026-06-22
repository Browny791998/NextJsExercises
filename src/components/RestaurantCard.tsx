import React from 'react'
import { Star, Clock } from 'lucide-react'
import { Restaurant } from '@/lib/features/restaurantSlice'

interface RestaurantCardProps {
    restaurant: Restaurant
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
    return (
        <div className="group cursor-pointer overflow-hidden rounded-xl bg-white transition-all hover:shadow-lg">
            <div className="relative aspect-video w-full overflow-hidden">
                <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {restaurant.discount && (
                    <div className="absolute left-0 top-4 rounded-r-full bg-primary px-3 py-1 text-xs font-bold text-white shadow-md">
                        {restaurant.discount}
                    </div>
                )}
            </div>

            <div className="p-4">
                <div className="mb-1 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-[#333] group-hover:text-primary transition-colors">
                        {restaurant.name}
                    </h3>
                    <div className="flex items-center gap-1 rounded bg-secondary px-1.5 py-0.5 text-xs font-bold">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>{restaurant.rating}</span>
                    </div>
                </div>

                <p className="mb-3 text-sm text-muted-foreground truncate">
                    {restaurant.cuisines.join(' • ')}
                </p>

                <div className="flex items-center gap-4 text-xs font-medium text-[#333]">
                    <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-primary" />
                        <span>{restaurant.deliveryTime}</span>
                    </div>
                    <div className="flex items-center gap-1 opacity-60">
                        <span>{'$'.repeat(restaurant.priceRange)}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RestaurantCard
