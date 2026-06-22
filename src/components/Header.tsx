'use client'
import React from 'react'
import Link from 'next/link'
import { ShoppingBasket, User, Menu, Search, MapPin } from 'lucide-react'
import { Button } from './ui/button'
import { useSelector } from 'react-redux'
import { RootState } from '@/lib/store'

const Header = () => {
    const cartItems = useSelector((state: RootState) => state.cart.items) as any[]
    const cartCount = cartItems.reduce((acc: number, item: any) => acc + item.quantity, 0)

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between px-4 md:px-8">
                <div className="flex items-center gap-4 md:gap-8">
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-primary">foodpanda</span>
                    </Link>

                    <div className="hidden items-center gap-2 md:flex">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">Yangon, Myanmar</span>
                    </div>
                </div>

                <div className="flex flex-1 items-center justify-center px-4 md:max-w-md">
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                            placeholder="Search for restaurants, cuisines..."
                            className="h-10 w-full rounded-full border bg-secondary pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-2 md:gap-4">
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Menu className="h-5 w-5" />
                    </Button>

                    <Button variant="ghost" className="hidden md:flex gap-2">
                        <User className="h-5 w-5" />
                        <span>Login</span>
                    </Button>

                    <Link href="/cart">
                        <Button variant="outline" size="icon" className="relative">
                            <ShoppingBasket className="h-5 w-5" />
                            {cartCount > 0 && (
                                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                                    {cartCount}
                                </span>
                            )}
                        </Button>
                    </Link>
                </div>
            </div>
        </header>
    )
}

export default Header
