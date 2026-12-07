import { getProductByHandle } from '@/app/_lib/shopify';
import Price from '@/app/components/Price';
import VariantSelector from '@/app/components/VariantSelector';
import { notFound } from 'next/navigation';

export default async function ProductPage({ params }) {
  const { handle } = await params;

  const product = await getProductByHandle(handle);

  if (!product) {
    notFound();
  }

  console.log(JSON.stringify(product.variants.nodes, null, 2));

  return (
    <main className="w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-8 p-8">
      <div className="w-full md:w-1/2 bg-gray-100 rounded-2xl p-6  transition duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl cursor-pointer">
        {product.featuredImage?.url ? (
          <img
            src={product.featuredImage.url}
            alt={product.title}
            className="w-full h-auto object-contain max-h-[550px]"
          />
        ) : (
          <div className="w-full h-[550px] flex items-center justify-center bg-gray-200 rounded-xl">
            <p className="text-gray-500">Image unavailable</p>
          </div>
        )}
      </div>
      <div className="w-full md:w-1/2 flex flex-col justify-center space-y-4">
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <VariantSelector variants={product.variants.nodes} />
        {product.availableForSale ? (
          <p className="text-green-700 text-sm font-medium">Available</p>
        ) : (
          <p className="text-red-600 text-sm font-medium">
            Currently Unavailable
          </p>
        )}
        <p className="text-gray-600 mt-4 leading-7">{product.description}</p>
      </div>
    </main>
  );
}
