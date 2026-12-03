import Link from 'next/link';
import { getCollections } from '../_lib/shopify';
import SectionError from '../components/SectionError';

export default async function CollectionsPage() {
  let collections = [];
  let collectionsError = false;

  try {
    collections = await getCollections();
  } catch (error) {
    console.error('Failed to load collections', error);
    collectionsError = true;
  }

  const displayCollections = collections.filter(
    (collection) => collection.handle !== 'frontpage',
  );

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Discover your style
        </p>

        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          Explore Our Collections
        </h1>

        <p className="mt-4 text-base leading-relaxed text-gray-500 sm:text-lg">
          From jerseys to gaming accessories, discover something you&apos;ll
          love. Explore our collections and find your favourites.
        </p>
      </div>
      {collectionsError && (
        <SectionError message="Could not load collections. Please try again" />
      )}
      {!collectionsError && displayCollections.length === 0 && (
        <p className="mt-10 text-center text-gray-500">
          No collections available right now.
        </p>
      )}
      {!collectionsError && (
        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayCollections.map((collection) => (
            <li key={collection.handle}>
              <Link
                href={`/collections/${collection.handle}`}
                className="group block overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
              >
                <img
                  className="w-full aspect-[4/3] rounded-lg object-cover transition-transform duration-500 group-hover:scale-105"
                  src={collection.image?.url}
                  alt={collection.image?.altText || collection.title}
                />
                <div className="mt-4 flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold tracking-tight text-gray-900 transition-colors group-hover:text-gray-600">
                    {collection.title}
                  </h2>

                  <span
                    aria-hidden="true"
                    className="text-xl text-gray-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gray-900"
                  >
                    →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
