import Header from '@/components/Header'
import { Button } from '@/components/ui/button'
import { Search, MapPin } from 'lucide-react'
import Link from 'next/link'
import Game from '../../tool-tip'

export default function Home() {
  return (
    // <div className="min-h-screen">
    //   <Header />

    //   {/* Hero Section */}
    //   <section className="relative h-[500px] w-full bg-[#f7f7f7] overflow-hidden">
    //     <div className="container mx-auto flex h-full items-center justify-between px-4 md:px-8">
    //       <div className="z-10 max-w-xl">
    //         <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl text-[#333]">
    //           It's the food you love, delivered
    //         </h1>

    //         <div className="flex flex-col gap-4 rounded-xl bg-white p-6 shadow-xl md:flex-row md:items-center">
    //           <div className="relative flex-1">
    //             <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" />
    //             <input
    //               type="text"
    //               placeholder="Enter your street and house number"
    //               className="h-12 w-full rounded-md border border-gray-200 pl-10 pr-4 focus:border-primary focus:outline-none text-sm"
    //             />
    //           </div>
    //           <Link href="/restaurants" className="w-full md:w-auto">
    //             <Button className="h-12 w-full px-8 font-bold">Find restaurants</Button>
    //           </Link>
    //         </div>
    //       </div>

    //       <div className="hidden lg:block relative h-full w-1/2">
    //         <img
    //           src="/hero.png"
    //           alt="Delicious Food"
    //           className="absolute right-0 top-1/2 -translate-y-1/2 h-[90%] w-auto object-contain rounded-2xl"
    //         />
    //       </div>
    //     </div>
    //   </section>

    //   {/* Featured Section */}
    //   <section className="container mx-auto py-16 px-4 md:px-8">
    //     <h2 className="mb-8 text-2xl font-bold">Popular cuisines</h2>
    //     <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
    //       {[
    //         { name: 'Pizza', icon: '🍕' },
    //         { name: 'Burgers', icon: '🍔' },
    //         { name: 'Sushi', icon: '🍣' },
    //         { name: 'Thai', icon: '🍜' },
    //         { name: 'Indian', icon: '🍛' },
    //         { name: 'Desserts', icon: '🍰' },
    //       ].map((item) => (
    //         <div
    //           key={item.name}
    //           className="group cursor-pointer overflow-hidden rounded-xl border bg-white p-4 transition-all hover:shadow-md"
    //         >
    //           <div className="mb-4 aspect-square rounded-lg bg-secondary flex items-center justify-center overflow-hidden">
    //             <span className="text-4xl transition-transform group-hover:scale-110">{item.icon}</span>
    //           </div>
    //           <p className="text-center font-medium group-hover:text-primary transition-colors">{item.name}</p>
    //         </div>
    //       ))}
    //     </div>
    //   </section>

    //   {/* App Promotion */}
    //   <section className="bg-primary py-16 text-white">
    //     <div className="container mx-auto px-4 md:px-8">
    //       <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
    //         <div className="max-w-md text-center md:text-left">
    //           <h2 className="mb-4 text-3xl font-bold">Put us in your pocket</h2>
    //           <p className="mb-8 text-lg opacity-90">
    //             Download the app for the fastest way to order food and groceries.
    //           </p>
    //           <div className="flex flex-wrap justify-center gap-4 md:justify-start">
    //             <Button variant="secondary" className="h-12 w-40 font-bold bg-black text-white hover:bg-black/80">App Store</Button>
    //             <Button variant="secondary" className="h-12 w-40 font-bold bg-black text-white hover:bg-black/80">Google Play</Button>
    //           </div>
    //         </div>
    //         <div className="h-64 w-64 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-inner">
    //           <span className="text-6xl">📱</span>
    //         </div>
    //       </div>
    //     </div>
    //   </section>

    //   {/* Footer */}
    //   <footer className="border-t bg-white py-12">
    //     <div className="container mx-auto px-4 md:px-8 text-center text-muted-foreground text-sm">
    //       <p>© {new Date().getFullYear()} foodpanda clone. All rights reserved.</p>
    //     </div>
    //   </footer>
    // </div>
    <div>
      <Game />
    </div>
  )
}
