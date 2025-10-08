// src/app/page.js
'use client'; // This tells Next.js this is a Client Component

import { signIn } from 'next-auth/react';

export default function Home() {
  return (
    <div className="font-sans flex flex-col items-center justify-center min-h-screen p-8 gap-16">
      <h1 className="text-3xl font-bold">Sign In</h1>
      <p className="mb-8">Choose a provider to sign in:</p>

      <div className="flex flex-col gap-4 items-center">
        <button
          onClick={() => signIn('google')}
          className="rounded-full border bg-blue-600 text-white font-semibold px-6 py-2"
        >
          Sign in with Google
        </button>

        <button
          onClick={() => signIn('github')}
          className="rounded-full border bg-gray-800 text-white font-semibold px-6 py-2"
        >
          Sign in with GitHub
        </button>
      </div>
    </div>
  );
}
