'use server';

import { createCart } from './shopify';

export async function addToCartAction(variantId, quantity = 1) {
  if (
    typeof variantId !== 'string' ||
    !/^gid:\/\/shopify\/ProductVariant\/\d+$/.test(variantId)
  ) {
    throw new Error('Invalid product variant ID');
  }

  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    throw new Error('Quantity must be a positive integer');
  }

  return createCart(variantId, quantity);
}
