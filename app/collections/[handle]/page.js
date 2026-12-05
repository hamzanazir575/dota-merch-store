import { getCollectionByHandle } from '@/app/_lib/shopify';
import Link from 'next/link';
import { notFound } from 'next/navigation';

function formatPrice(amount, currencyCode) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(Number(amount));
}

export default async function CollectionPage({ params }) {
  const { handle } = await params;

  const collection = await getCollectionByHandle(handle);
  if (!collection) {
    notFound();
  }

  return (
    <main className="min-h-screen max-w-7xl mx-auto px-6 py-12">
      <div className="max-w-2xl mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Our Collection
        </p>

        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          {collection.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-gray-500 sm:text-lg">
          Explore the products in our {collection.title} collection.
        </p>
      </div>
      {collection.products.nodes.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 px-6 py-16 text-center">
          <h2 className="text-xl font-semibold text-gray-900">
            No products available
          </h2>

          <p className="mt-3 text-gray-500">
            There are currently no products in this collection. Please check
            back later.
          </p>

          <Link
            href="/collections"
            className="mt-6 inline-block rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition-all hover:-translate-y-1 duration-300 hover:bg-gray-700"
          >
            Browse Other Collections
          </Link>
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {collection.products.nodes.map((product) => (
            <li key={product.handle}>
              <Link
                href={`/products/${product.handle}`}
                className="group block overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
              >
                <img
                  src={product.featuredImage.url}
                  alt={product.featuredImage.altText || product.title}
                  className="w-full aspect-[4/5] rounded-lg object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <h2 className="mt-4 text-base font-semibold tracking-tight text-gray-900 transition-colors group-hover:text-gray-600">
                  {product.title}
                </h2>
                <p className="mt-2 text-lg font-bold text-gray-900">
                  {formatPrice(
                    product.priceRange.minVariantPrice.amount,
                    product.priceRange.minVariantPrice.currencyCode,
                  )}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
