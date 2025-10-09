"use client";
import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left side - Illustration / branding */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="z-10 text-center p-8">
          <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
            Create Your Account ✨
          </h1>
          <p className="text-lg text-white/90">
            Start managing your budgets and track every expense effortlessly.
          </p>
        </div>
      </div>

      {/* Right side - Clerk SignUp */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-50 dark:bg-gray-900">
        
            <SignUp
              appearance={{
                elements: {
                  formButtonPrimary:
                    "bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition",
                  card: "shadow-none",
                },
                layout: {
                  socialButtonsVariant: "iconButton",
                },
              }}
            />
          
      </div>
    </div>
  );
}
