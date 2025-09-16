import { Button } from '@/components/ui/button'
import { Butterfly_Kids } from 'next/font/google'
import Image from 'next/image'
import React from 'react'

function Header() {
  return (
    <div className='p-5 flex justify-between items-center border shadow-sm'>
        <Image src={"./logo.svg"} 
        alt="logo"
        height={40}
        width={60}
        />
        <Button>Get Started</Button>   {/* Shadowcn button component is used */}
    </div>
  )
}

export default Header