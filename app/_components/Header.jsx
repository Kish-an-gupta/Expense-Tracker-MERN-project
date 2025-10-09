"use client";

import { Button } from "@/components/ui/button";
// import { Butterfly_Kids } from 'next/font/google'
import Image from "next/image";
import React from "react";
import { useUser, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Wallet } from "lucide-react";

function Header() {
  const { user, isSignedIn } = useUser();
  return (
    <div className="p-5 flex justify-between items-center border shadow-sm">
      <Image src={"./logo.svg"} alt="logo" height={40} width={60} />
      <h2 className="relative inline-block text-5xl font-extrabold text-center text-slate-900 dark:text-white after:content-[''] after:block after:w-2/3 after:h-[3px] after:mx-auto after:bg-gradient-to-r after:from-primary after:to-blue-400 after:rounded-full after:mt-2">
        Fin<span className="text-primary drop-shadow-[0_0_10px_rgba(56,189,248,0.6)]">Sight</span>
      </h2>

      {isSignedIn ? (
        <UserButton />
      ) : (
        <Link href={"/sign-in"}>
          <Button>Get Started</Button>
        </Link>
      )}
      {/* Shadowcn button component is used in get started */}
    </div>
  );
}

export default Header;
