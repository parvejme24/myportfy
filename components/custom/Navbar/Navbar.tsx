import { Button } from '@/components/ui/button'
import { LucidePhone } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function Navbar() {
  return (
    <div className='flex justify-between items-center gap-5 py-4'>
      <div>
        <h3 className='text-2xl font-bold'>MyPortfy</h3>
      </div>
      <div>
        <ul className='flex justify-between items-center gap-4'>
          <li><Link href={"/"}>Home</Link></li>
          <li><Link href={"/"}>About Us</Link></li>
          <li><Link href={"/"}>Services</Link></li>
          <li><Link href={"/"}>Project</Link></li>
          <li><Link href={"/"}>Blog</Link></li>
        </ul>
      </div>
      <div>
        <Button><LucidePhone/> Let's Talk</Button>
      </div>
    </div>
  )
}
