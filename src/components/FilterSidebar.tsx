'use client'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/lib/store'
import { setCuisineFilter, setRatingFilter, setPriceFilter, clearFilters } from '@/lib/features/restaurantSlice'
import { Button } from './ui/button'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const cuisines = ['All', 'Burgers', 'Pizza', 'Sushi', 'Thai', 'Italian', 'Salads', 'Fast Food', 'Asian']

const FilterSidebar = () => {
    const dispatch = useDispatch()
    const { filters } = useSelector((state: RootState) => state.restaurants)

    return (
        <aside className="w-full space-y-8 md:w-64">
            <div>
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-bold text-[#333]">Filters</h3>
                    <button
                        onClick={() => dispatch(clearFilters())}
                        className="text-xs font-medium text-primary hover:underline"
                    >
                        Clear all
                    </button>
                </div>

                <div className="space-y-6">
                    {/* Cuisine Filter */}
                    <section>
                        <h4 className="mb-3 text-sm font-bold text-[#333]">Cuisine</h4>
                        <div className="flex flex-wrap gap-2">
                            {cuisines.map((cuisine) => (
                                <button
                                    key={cuisine}
                                    onClick={() => dispatch(setCuisineFilter(cuisine === 'All' ? null : cuisine))}
                                    className={cn(
                                        "rounded-full px-3 py-1.5 text-xs font-medium transition-all border",
                                        (filters.cuisine === cuisine || (cuisine === 'All' && !filters.cuisine))
                                            ? "bg-primary text-white border-primary"
                                            : "bg-white text-[#333] border-gray-200 hover:border-primary/50"
                                    )}
                                >
                                    {cuisine}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Rating Filter */}
                    <section>
                        <h4 className="mb-3 text-sm font-bold text-[#333]">Rating</h4>
                        <div className="space-y-2">
                            {[4, 3, 2].map((rating) => (
                                <button
                                    key={rating}
                                    onClick={() => dispatch(setRatingFilter(rating))}
                                    className={cn(
                                        "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all border",
                                        filters.minRating === rating
                                            ? "bg-primary/5 border-primary text-primary"
                                            : "bg-white border-gray-100 text-[#333] hover:border-primary/30"
                                    )}
                                >
                                    <div className="flex items-center gap-1">
                                        <Star className={cn("h-3.5 w-3.5", filters.minRating === rating ? "fill-primary" : "fill-gray-300 text-gray-300")} />
                                        <span className="font-bold">{rating}+ stars</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Price Range Filter */}
                    <section>
                        <h4 className="mb-3 text-sm font-bold text-[#333]">Price Range</h4>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4].map((price) => (
                                <button
                                    key={price}
                                    onClick={() => dispatch(setPriceFilter(price))}
                                    className={cn(
                                        "flex flex-1 items-center justify-center rounded-lg border py-2 text-xs font-bold transition-all",
                                        filters.maxPrice === price
                                            ? "bg-primary border-primary text-white"
                                            : "bg-white border-gray-200 text-[#333] hover:border-primary/50"
                                    )}
                                >
                                    {'$'.repeat(price)}
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </aside>
    )
}

export default FilterSidebar
