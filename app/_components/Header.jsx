'use client'

import { Button } from '@/components/ui/button'
// import { Butterfly_Kids } from 'next/font/google'
import Image from 'next/image'
import React from 'react'
import { useUser,UserButton } from '@clerk/nextjs'
import Link from 'next/link'

function Header() {
  
  const{user, isSignedIn} = useUser();
  return (
    <div className='p-5 flex justify-between items-center border shadow-sm'>
        <Image src={"./logo.svg"} 
        alt="logo"
        height={40}
        width={60}
        />
        {isSignedIn? 
        <UserButton /> : 
        <Link href={'/sign-in'}>
        <Button>Get Started</Button>  
        </Link>
        }
         {/* Shadowcn button component is used in get started */}
    </div>
  )
}

export default Header