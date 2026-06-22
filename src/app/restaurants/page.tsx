'use client'
import React from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '@/lib/store'
import Header from '@/components/Header'
import RestaurantCard from '@/components/RestaurantCard'
import FilterSidebar from '@/components/FilterSidebar'

const RestaurantsPage = () => {
    const { items, filters } = useSelector((state: RootState) => state.restaurants)

    const filteredRestaurants = items.filter((restaurant) => {
        if (filters.cuisine && !restaurant.cuisines.includes(filters.cuisine)) return false
        if (filters.minRating && restaurant.rating < filters.minRating) return false
        if (filters.maxPrice && restaurant.priceRange > filters.maxPrice) return false
        return true
    })

    return (
        <div className="min-h-screen bg-[#fcfcfc]">
            <Header />

            <main className="container mx-auto py-8 px-4 md:px-8">
                <div className="flex flex-col gap-8 md:flex-row">
                    {/* Sidebar */}
                    <div className="md:sticky md:top-24 md:h-fit">
                        <FilterSidebar />
                    </div>

                    {/* Restaurant Grid */}
                    <div className="flex-1">
                        <div className="mb-6 flex items-center justify-between">
                            <h1 className="text-2xl font-bold text-[#333]">
                                Restaurants in Yangon
                            </h1>
                            <span className="text-sm font-medium text-muted-foreground">
                                {filteredRestaurants.length} restaurants found
                            </span>
                        </div>

                        {filteredRestaurants.length > 0 ? (
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {filteredRestaurants.map((restaurant) => (
                                    <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                                ))}
                            </div>
                        ) : (
                            <div className="flex h-64 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-white">
                                <p className="text-lg font-medium text-muted-foreground">No restaurants found matching your filters.</p>
                                <button
                                    className="mt-4 text-primary font-bold hover:underline"
                                    onClick={() => window.location.reload()}
                                >
                                    Clear all filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="mt-16 border-t bg-white py-12">
                <div className="container mx-auto px-4 md:px-8 text-center text-muted-foreground text-sm">
                    <p>© {new Date().getFullYear()} foodpanda clone. All rights reserved.</p>
                </div>
            </footer>
        </div>
    )
}

export default RestaurantsPage
