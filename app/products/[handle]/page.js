import { getProductByHandle } from '@/app/_lib/shopify';

export default async function ProductPage({ params }) {
  const { handle } = await params;

  const product = await getProductByHandle(handle);

  return (
    <main className="w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-8 p-8">
      <div className="w-full md:w-1/2 bg-gray-100 rounded-2xl p-6  transition duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl cursor-pointer">
        <img
          src={product.featuredImage.url}
          alt={product.title}
          className="w-full h-auto object-contain max-h-[550px]"
        />
      </div>
      <div className="w-full md:w-1/2 flex flex-col justify-center space-y-4">
        <h1 className="text-3xl font-bold">{product.title}</h1>

        <p className="text-2xl font-semibold mt-4">
          {product.priceRange.minVariantPrice.amount}{' '}
          {product.priceRange.minVariantPrice.currencyCode}
        </p>
        <p className="text-gray-600 mt-4 leading-7">{product.description}</p>
      </div>
    </main>
  );
}
