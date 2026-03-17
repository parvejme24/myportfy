"use client"

import Link from "next/link"
import { Menu, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"


export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-4 px-0">
      
      {/* Logo */}
      <h3 className="text-2xl font-bold">MyPortfy</h3>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-6 font-medium">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/">About Us</Link></li>
        <li><Link href="/">Services</Link></li>
        <li><Link href="/">Project</Link></li>
        <li><Link href="/">Blog</Link></li>
      </ul>

      {/* Desktop Button */}
      <div className="hidden md:block">
        <Button className="flex items-center gap-2 cursor-pointer">
          <Phone size={18} />
          Let's Talk
        </Button>
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu />
            </Button>
          </SheetTrigger>

          <SheetContent side="left" className="w-[250px] px-5 py-2">
            <div className="mt-6 flex flex-col gap-6">
              <h3 className="text-xl font-bold">MyPortfy</h3>

              <ul className="flex flex-col gap-4 text-lg">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/">About Us</Link></li>
                <li><Link href="/">Services</Link></li>
                <li><Link href="/">Project</Link></li>
                <li><Link href="/">Blog</Link></li>
              </ul>

              <Button className="flex items-center gap-2 mt-4">
                <Phone size={18} />
                Let's Talk
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

    </nav>
  )
}