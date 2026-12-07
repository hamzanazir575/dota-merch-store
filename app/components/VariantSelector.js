'use client';

import { useState } from 'react';
import Price from './Price';

export default function VariantSelector({ variants }) {
  const [selectedVariant, setSelectedVariant] = useState(
    variants.find((variant) => variant.availableForSale || null),
  );
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        {variants.map((variant) => (
          <button
            className={`min-w-12 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
              selectedVariant?.id === variant.id
                ? 'border-gray-900 bg-gray-900 text-white'
                : 'border-gray-300 bg-white text-gray-900 enabled:hover:border-gray-900'
            } disabled:cursor-not-allowed disabled:opacity-40 disabled:bg-gray-100 disabled:border-gray-200`}
            key={variant.id}
            type="button"
            onClick={() => setSelectedVariant(variant)}
            disabled={!variant.availableForSale}
          >
            {variant.title}
          </button>
        ))}
      </div>
      <p className="text-2xl font-bold text-gray-900">
        Selected size: {selectedVariant?.title || 'None'}
      </p>
      {selectedVariant && (
        <Price
          amount={selectedVariant.price.amount}
          currencyCode={selectedVariant.price.currencyCode}
          className="text-2xl font-bold text-gray-900"
        />
      )}
    </div>
  );
}
