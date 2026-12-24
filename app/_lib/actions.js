'use server';

import { cookies } from 'next/headers';
import {
  addToExistingCart,
  createCart,
  getCartById,
  removeCartLine,
  updateCartLine,
} from './shopify';
import { revalidatePath } from 'next/cache';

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

  const cookieStore = await cookies();

  const existingCartId = cookieStore.get('shopify_cart_id')?.value;

  const existingCart = existingCartId
    ? await getCartById(existingCartId)
    : null;

  let cart;

  if (existingCart) {
    cart = await addToExistingCart(existingCart.id, variantId, quantity);
  } else {
    cart = await createCart(variantId, quantity);
  }

  cookieStore.set('shopify_cart_id', cart.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  return cart;
}

export async function removeCartLineAction(lineId) {
  const cookieStore = await cookies();
  const cartId = cookieStore.get('shopify_cart_id')?.value;

  if (!cartId) {
    throw new Error('No cart found');
  }

  const cart = await removeCartLine(cartId, lineId);
  revalidatePath('/cart');
  return cart;
}

export async function updateCartLineAction(lineId, quantity) {
  if (typeof lineId !== 'string' || lineId.trim() === '') {
    throw new Error('Invalid cart line ID');
  }

  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    throw new Error('Quantity must be a positive integer');
  }
  const cookieStore = await cookies();
  const cartId = cookieStore.get('shopify_cart_id')?.value;

  if (!cartId) {
    throw new Error('No cart found');
  }
  const cart = await updateCartLine(cartId, lineId, quantity);
  revalidatePath('/cart');
  return cart;
}
