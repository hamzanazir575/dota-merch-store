import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="max-w-lg px-6 text-center">
        <h1 className="text-[96px] font-extrabold text-gray-900">404</h1>
        <h2 className="mt-4 text-3xl font-bold text-gray-800">
          Collection Not Found
        </h2>
        <p className="mt-4 text-gray-500">
          Requested collection doesn&apos;t exist or is unavailable
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white hover:bg-gray-700 transition-all cursor-pointer duration-300 ease-in-out hover:-translate-y-2"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
