'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error('Home page error:', error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-12 bg-gray-50">
      <div className="max-w-md text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Something went wrong!
        </h1>

        <p className="mt-4 text-gray-600">
          We&apos;re sorry, but something unexpected happened. Please try again.
        </p>

        <button
          onClick={() => reset()}
          className="mt-8 rounded-lg bg-gray-900 px-6 py-3 text-white font-semibold hover:bg-gray-700 transition-all cursor-pointer duration-300 ease-in-out hover:-translate-y-2"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
