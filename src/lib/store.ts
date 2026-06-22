import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './features/cartSlice'
import restaurantReducer from './features/restaurantSlice'

export const makeStore = () => {
    return configureStore({
        reducer: {
            cart: cartReducer,
            restaurants: restaurantReducer,
        },
    })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
