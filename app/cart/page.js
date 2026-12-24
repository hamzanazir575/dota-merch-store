import { cookies } from 'next/headers';
import { getCartById } from '../_lib/shopify';
import Price from '../components/Price';
import { removeCartLineAction, updateCartLineAction } from '../_lib/actions';

export default async function CartPage() {
  const cookieStore = await cookies();

  const cartId = cookieStore.get('shopify_cart_id')?.value;

  const cart = cartId ? await getCartById(cartId) : null;

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
        Your Shopping Cart
      </h1>

      {!cart || cart.lines.nodes.length === 0 ? (
        <p className="mt-8 text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="mt-8">
          <p className="mt-8 text-gray-600">
            You have {cart.totalQuantity} items in your cart.
          </p>
          <ul>
            {cart.lines.nodes.map((line) => {
              const lineSubtotal =
                Number(line.merchandise.price.amount) * line.quantity;
              return (
                <li key={line.id}>
                  {line.merchandise.product.featuredImage?.url ? (
                    <img
                      src={line.merchandise.product.featuredImage.url}
                      alt={
                        line.merchandise.product.featuredImage.altText ||
                        line.merchandise.product.title
                      }
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="w-20 h-20 flex items-center justify-center bg-gray-200 rounded-xl">
                      <p className="text-gray-500">Image unavailable</p>
                    </div>
                  )}
                  <h2>{line.merchandise.product.title}</h2>
                  <p>Size: {line.merchandise.title}</p>
                  <p>Quantity: {line.quantity}</p>
                  <form
                    action={updateCartLineAction.bind(
                      null,
                      line.id,
                      line.quantity + 1,
                    )}
                  >
                    <button
                      type="submit"
                      className="font-bold border border-gray-300 py-1 px-8 cursor-pointer bg-gray-900 text-white rounded-lg"
                    >
                      +
                    </button>
                  </form>
                  <form
                    action={updateCartLineAction.bind(
                      null,
                      line.id,
                      line.quantity - 1,
                    )}
                  >
                    <button
                      type="submit"
                      disabled={line.quantity === 1}
                      className="font-bold border border-gray-300 py-1 px-8 cursor-pointer bg-gray-900 text-white rounded-lg disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      -
                    </button>
                  </form>
                  <p className="text-sm text-gray-500">Unit price</p>
                  <Price
                    amount={line.merchandise.price.amount}
                    currencyCode={line.merchandise.price.currencyCode}
                    className="text-sm font-semibold text-gray-900"
                  />
                  <p>Line subtotal</p>
                  <Price
                    amount={lineSubtotal}
                    currencyCode={line.merchandise.price.currencyCode}
                    className="text-sm font-semibold text-gray-900"
                  />
                  <form action={removeCartLineAction.bind(null, line.id)}>
                    <button
                      type="submit"
                      className="mt-3 rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 cursor-pointer"
                    >
                      Remove
                    </button>
                  </form>
                </li>
              );
            })}
          </ul>
          <Price
            amount={cart.cost.subtotalAmount.amount}
            currencyCode={cart.cost.subtotalAmount.currencyCode}
            className="text-sm font-semibold text-gray-900"
          />
          <a
            href={cart.checkoutUrl}
            className="mt-6 inline-block rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-gray-700"
          >
            Proceed to Checkout
          </a>
        </div>
      )}
    </main>
  );
}
