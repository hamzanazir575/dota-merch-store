import { cookies } from 'next/headers';
import { getCartById } from '../_lib/shopify';
import Link from 'next/link';

export default async function CartPage() {
  const cookieStore = await cookies();

  const cartId = cookieStore.get('shopify_cart_id')?.value;

  const cart = cartId ? await getCartById(cartId) : null;

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
        Your Shopping Cart
      </h1>

      {!cart ? (
        <p className="mt-8 text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="mt-8">
          <p className="mt-8 text-gray-600">
            You have {cart.totalQuantity} items in your cart.
          </p>
          <ul>
            {cart.lines.nodes.map((line) => {
              return (
                <li key={line.id}>
                  <h2>{line.merchandise.product.title}</h2>
                  <p>Size: {line.merchandise.title}</p>
                  <p>Quantity: {line.quantity}</p>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </main>
  );
}
