import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Restaurant {
    id: string
    name: string
    image: string
    rating: number
    deliveryTime: string
    cuisines: string[]
    priceRange: 1 | 2 | 3 | 4
    discount?: string
}

interface RestaurantState {
    items: Restaurant[]
    filters: {
        cuisine: string | null
        minRating: number | null
        maxPrice: number | null
    }
}

const initialState: RestaurantState = {
    items: [
        {
            id: '1',
            name: 'Burger King',
            image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80',
            rating: 4.5,
            deliveryTime: '20-30 min',
            cuisines: ['Burgers', 'Fast Food'],
            priceRange: 2,
            discount: '20% OFF',
        },
        {
            id: '2',
            name: 'Pizza Hut',
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
            rating: 4.2,
            deliveryTime: '25-35 min',
            cuisines: ['Pizza', 'Italian'],
            priceRange: 3,
            discount: 'Buy 1 Get 1',
        },
        {
            id: '3',
            name: 'Sushi Zen',
            image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80',
            rating: 4.8,
            deliveryTime: '30-45 min',
            cuisines: ['Sushi', 'Japanese'],
            priceRange: 4,
        },
        {
            id: '4',
            name: 'Thai Express',
            image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&q=80',
            rating: 3.9,
            deliveryTime: '15-25 min',
            cuisines: ['Thai', 'Asian'],
            priceRange: 2,
            discount: 'Free Delivery',
        },
        {
            id: '5',
            name: 'The Pasta Bowl',
            image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=500&q=80',
            rating: 4.4,
            deliveryTime: '20-30 min',
            cuisines: ['Italian', 'Pasta'],
            priceRange: 3,
        },
        {
            id: '6',
            name: 'Healthy Greens',
            image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',
            rating: 4.6,
            deliveryTime: '10-20 min',
            cuisines: ['Salads', 'Vegetarian'],
            priceRange: 1,
            discount: '15% OFF',
        },
    ],
    filters: {
        cuisine: null,
        minRating: null,
        maxPrice: null,
    },
}

const restaurantSlice = createSlice({
    name: 'restaurants',
    initialState,
    reducers: {
        setCuisineFilter: (state, action: PayloadAction<string | null>) => {
            state.filters.cuisine = action.payload
        },
        setRatingFilter: (state, action: PayloadAction<number | null>) => {
            state.filters.minRating = action.payload
        },
        setPriceFilter: (state, action: PayloadAction<number | null>) => {
            state.filters.maxPrice = action.payload
        },
        clearFilters: (state) => {
            state.filters = initialState.filters
        },
    },
})

export const { setCuisineFilter, setRatingFilter, setPriceFilter, clearFilters } = restaurantSlice.actions
export default restaurantSlice.reducer
