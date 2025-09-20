import Image from 'next/image'
import React from 'react'

function Hero() {
  return (
    <section className="bg-gray-50 flex items-center flex-col">
  <div className="mx-auto w-screen max-w-screen-xl px-4 py-32 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
    <div className="mx-auto max-w-prose text-center">
      <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
        Manage Your Expenses <br></br>
        <strong className="text-primary"> Master your </strong>
        <strong className='text-green-500' >Budget</strong>
      </h1>

      <p className="mt-4 text-base text-pretty text-gray-700 sm:text-lg/relaxed">
        <b>Begin your budgeting journey and save more with confidence.</b>
      </p>

      <div className="mt-4 flex justify-center gap-4 sm:mt-6">
        <a
          className="inline-block rounded border border-primary bg-primary px-5 py-3 font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
          href="/sign-up"
        >
          Get Started
        </a>

    
      </div>
    </div>
  </div>    
  <Image src={"/dashboard.png"} alt="dashboard"
  width={1000}
  height={700}
  className='-mt-9 rounded-xl border-2'
  />   
</section>   


  )
}

 {/* This dashboard is copied from library Hyper UI - prebuilt components of Tailwind CSS */}

export default Hero