import { UserButton } from "@clerk/nextjs";
import React from "react";

function DashboardHeader() {
  return (
    <div className="p-5 border-b rounded-md shadow-sm flex items-center justify-between">
      <div className="m-auto">
        <h2 className="relative inline-block text-5xl font-extrabold text-center text-slate-900 dark:text-white after:content-[''] after:block after:w-2/3 after:h-[3px] after:mx-auto after:bg-gradient-to-r after:from-primary after:to-blue-400 after:rounded-full after:mt-2">
          Fin<span className="text-primary drop-shadow-[0_0_10px_rgba(56,189,248,0.6)]">Sight</span>
        </h2>
      </div>
      <div>
        <UserButton />
      </div>
    </div>
  );
}

export default DashboardHeader;
