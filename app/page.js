import Link from 'next/link';
import { getCollections, getProducts } from './_lib/shopify';
import SectionError from './components/SectionError';

export default async function HomePage() {
  const [collectionsResult, productsResult] = await Promise.allSettled([
    getCollections(),
    getProducts(),
  ]);

  const collections =
    collectionsResult.status === 'fulfilled' ? collectionsResult.value : [];

  const products =
    productsResult.status === 'fulfilled' ? productsResult.value : [];

  const collectionsError =
    collectionsResult.status === 'rejected'
      ? 'Could not load collections. Please try again'
      : '';

  const productsError =
    productsResult.status === 'rejected'
      ? 'Could not load products. Please try again'
      : '';

  const displayCollections = collections.filter(
    (collection) => collection.handle !== 'frongpage',
  );

  return (
    <main className="min-h-screen max-w-7xl mx-auto px-8 py-12">
      <h2 className="text-3xl font-bold mb-8">Explore Collections</h2>
      {collectionsError && <SectionError message={collectionsError} />}
      {collectionsResult.status === 'fulfilled' &&
        displayCollections.length === 0 && (
          <p className="text-gray-500 mb-4">
            No collections available right now.
          </p>
        )}
      <div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {displayCollections.map((collection) => (
            <li key={collection.handle}>
              <Link
                href={`/collections/${collection.handle}`}
                className="group block p-4 bg-white border border-gray-200 rounded-xl text-lg font-semibold text-gray-900 no-underline shadow-sm hover:shadow-xl transition duration-300 ease-in-out hover:-translate-y-2 cursor-pointer hover:border-gray-500 hover:bg-gray-50 hover:scale-[1.02] overflow-hidden"
              >
                <img
                  className="w-full h-48 rounded-lg object-cover transition-transform duration-500 group-hover:scale-105"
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
      </div>
      <h2 className="text-3xl font-bold my-8 ">Our Products</h2>
      {productsError && <SectionError message={productsError} />}
      {productsResult.status === 'fulfilled' && products.length === 0 && (
        <p className="text-gray-500 mb-4">No products available right now.</p>
      )}
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <li key={product.handle}>
            <Link
              href={`/products/${product.handle}`}
              className="block p-4 bg-white border border-gray-200 rounded-xl text-lg font-semibold text-gray-900 no-underline shadow-sm hover:shadow-xl transition duration-300 ease-in-out hover:-translate-y-2 cursor-pointer hover:border-gray-500 hover:bg-gray-50 hover:scale-[1.02] overflow-hidden group"
            >
              <img
                src={product.featuredImage?.url}
                alt={product.featuredImage?.altText || product.title}
                className="w-full h-56 object-cover rounded-lg mb-4 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="font-semibold text-base mt-2">
                {product.title}
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-lg font-bold">
                  {product.priceRange.minVariantPrice.amount}
                </span>
                <span className="text-sm text-gray-500">
                  {product.priceRange.minVariantPrice.currencyCode}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
