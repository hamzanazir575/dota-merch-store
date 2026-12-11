'use client';

import { useState } from 'react';
import Price from './Price';
import { addToCartAction } from '../_lib/actions';

export default function VariantSelector({ variants }) {
  const [selectedVariant, setSelectedVariant] = useState(
    variants.find((variant) => variant.availableForSale || null),
  );
  const [isAdding, setIsAdding] = useState(false);
  const [cart, setCart] = useState(null);
  const [addError, setAddError] = useState('');

  async function handleAddToCart() {
    if (!selectedVariant) return;

    setIsAdding(true);
    setCart(null);
    setAddError('');

    try {
      const createdCart = await addToCartAction(selectedVariant.id, 1);
      setCart(createdCart);
    } catch (error) {
      setAddError(
        error instanceof Error
          ? error.message
          : 'Unable to add this item. Please try again.',
      );
    } finally {
      setIsAdding(false);
    }
  }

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
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!selectedVariant || isAdding}
        className="mt-4 rounded-lg bg-gray-900 px-6 py-3 font-semibold  cursor-pointer text-white transition-colors hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isAdding ? 'Adding...' : 'Add to Cart'}
      </button>
      {addError && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {addError}
        </p>
      )}

      {cart && (
        <div role="status" className="mt-4 space-y-2">
          <p className="text-sm font-medium text-green-700">
            Cart created successfully! Items: {cart.totalQuantity}
          </p>

          <a
            href={cart.checkoutUrl}
            className="inline-block font-semibold text-gray-900 underline underline-offset-4"
          >
            Proceed to checkout
          </a>
        </div>
      )}
    </div>
  );
}
