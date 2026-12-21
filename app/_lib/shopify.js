const endpoint = `https://${process.env.SHOPIFY_STORE_DOMAIN}/api/2026-10/graphql.json`;

export async function shopifyFetch(query, variables = {}) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Shopify-Storefront-Private-Token': process.env.SHOPIFY_PRIVATE_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`Shopify request failed: ${response.status}`);
  }

  const { data, errors } = await response.json();
  if (errors?.length > 0) {
    throw new Error(errors.map((e) => e.message).join(', '));
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Invalid response data from Shopify');
  }

  return data;
}

export async function createCart(variantId, quantity = 1) {
  const mutation = `
  mutation cartCreate($input: CartInput!) {
  cartCreate(input: $input) {
    cart {
      id
      checkoutUrl
      totalQuantity
    }
    userErrors {
      field
      message
    }
  }
}
  `;
  const data = await shopifyFetch(mutation, {
    input: {
      lines: [
        {
          merchandiseId: variantId,
          quantity,
        },
      ],
    },
  });

  const { cart, userErrors } = data.cartCreate;

  if (userErrors.length > 0) {
    throw new Error(userErrors.map((error) => error.message).join(', '));
  }

  if (!cart) {
    throw new Error('Shopify did not return a cart');
  }

  return cart;
}

export async function addToExistingCart(cartId, variantId, quantity = 1) {
  const mutation = `
  mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        checkoutUrl
        totalQuantity
      }
      userErrors {
        field
        message
      }
    }
  }
`;

  const data = await shopifyFetch(mutation, {
    cartId,
    lines: [
      {
        merchandiseId: variantId,
        quantity,
      },
    ],
  });

  const { cart, userErrors } = data.cartLinesAdd;

  if (userErrors.length > 0) {
    throw new Error(userErrors.map((error) => error.message).join(', '));
  }

  if (!cart) {
    throw new Error('Shopify did not return updated cart');
  }

  return cart;
}

export async function getCartById(cartId) {
  const query = `
    query getCart($cartId: ID!) {
      cart(id: $cartId) {
        id
        checkoutUrl
        totalQuantity

        lines(first: 100) {
          nodes {
            id
            quantity
            merchandise {
              ... on ProductVariant {
                id
                title
                selectedOptions {
                  name
                  value
                }
                price {
                  amount
                  currencyCode
                }
                product {
                  title
                  handle
                  featuredImage {
                    url
                    altText
                  }
                }
              }
            }
          }
        }

        cost {
          subtotalAmount {
            amount
            currencyCode
          }
          totalAmount {
            amount
            currencyCode
          }
        }
      }
    }
  `;

  const data = await shopifyFetch(query, { cartId });

  return data.cart;
}

export async function removeCartLine(cartId, lineId) {
  const mutation = `
    mutation cartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart {
          id
          checkoutUrl
          totalQuantity
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const data = await shopifyFetch(mutation, { cartId, lineIds: [lineId] });

  const { cart, userErrors } = data.cartLinesRemove;

  if (userErrors.length > 0) {
    throw new Error(userErrors.map((error) => error.message).join(', '));
  }

  if (!cart) {
    throw new Error('Shopify did not return updated cart');
  }

  return cart;
}

export async function updateCartLine(cartId, lineId, quantity) {
  const mutation = `
mutation cartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
  cartLinesUpdate(cartId: $cartId, lines: $lines) {
    cart{
    id
    checkoutUrl
    totalQuantity
    }
    userErrors {
    field 
    message
    }
  }
}
`;

  const data = await shopifyFetch(mutation, {
    cartId,
    lines: [
      {
        id: lineId,
        quantity,
      },
    ],
  });

  const { cart, userErrors } = data.cartLinesUpdate;

  if (userErrors.length > 0) {
    throw new Error(userErrors.map((error) => error.message).join(', '));
  }

  if (!cart) {
    throw new Error('Shopify did not return updated cart');
  }

  return cart;
}

export async function getCollections() {
  const query = `
    {
    collections(first: 10) {
    nodes {
    title 
    handle
    image{
    url
    altText
    }
    }
    }
    }
    `;

  const data = await shopifyFetch(query);
  const collections = data?.collections?.nodes;

  if (!Array.isArray(collections)) {
    throw new Error('Invalid collections response from Shopify');
  }

  const validCollections = collections.filter((collection) => {
    return (
      collection !== null &&
      typeof collection === 'object' &&
      typeof collection.title === 'string' &&
      collection.title.trim() !== '' &&
      typeof collection.handle === 'string' &&
      collection.handle.trim() !== '' &&
      typeof collection.image?.url === 'string' &&
      collection.image.url.trim() !== ''
    );
  });

  if (collections.length > 0 && validCollections.length === 0) {
    throw new Error('No valid collections returned from Shopify');
  }
  return validCollections;
}

export async function getCollectionByHandle(handle) {
  const query = `
query($handle: String!){
collection(handle: $handle){
title
handle
products(first: 10) {
nodes{
title
handle
featuredImage{
url
altText
}
priceRange {
minVariantPrice{
amount
currencyCode
}
}
}
}
}
}
`;
  const data = await shopifyFetch(query, { handle });
  const collection = data.collection;

  if (collection === null) {
    return null;
  }

  if (
    !collection ||
    typeof collection !== 'object' ||
    Array.isArray(collection)
  ) {
    throw new Error('Invalid collection response from Shopify');
  }

  const products = collection?.products?.nodes;

  if (!Array.isArray(products)) {
    throw new Error('Invalid products response from Shopify collection');
  }

  const validProducts = products.filter((product) => {
    return (
      product !== null &&
      typeof product === 'object' &&
      !Array.isArray(product) &&
      typeof product.title === 'string' &&
      product.title.trim() !== '' &&
      typeof product.handle === 'string' &&
      product.handle.trim() !== '' &&
      typeof product.featuredImage?.url === 'string' &&
      product.featuredImage.url.trim() !== '' &&
      typeof product.priceRange?.minVariantPrice?.amount === 'string' &&
      product.priceRange.minVariantPrice.amount.trim() !== '' &&
      typeof product.priceRange?.minVariantPrice?.currencyCode === 'string' &&
      product.priceRange.minVariantPrice.currencyCode.trim() !== '' &&
      Number.isFinite(Number(product.priceRange.minVariantPrice.amount))
    );
  });
  if (products.length > 0 && validProducts.length === 0) {
    throw new Error('No valid products returned from Shopify collection');
  }
  return {
    ...collection,
    products: {
      ...collection.products,
      nodes: validProducts,
    },
  };
}

export async function getProductByHandle(handle) {
  const query = `
query($handle: String!){
product(handle: $handle){
title
handle
description
availableForSale
variants(first: 100) {
nodes {
id
title
availableForSale
selectedOptions {
name
value
}
price {
amount
currencyCode
}
}
}
featuredImage{
url
altText
}
priceRange{
minVariantPrice{
amount
currencyCode
}
}
}
}
`;
  const data = await shopifyFetch(query, { handle });
  const product = data.product;
  if (product === null) {
    return null;
  }
  if (!product || typeof product !== 'object' || Array.isArray(product)) {
    throw new Error('Invalid product response from Shopify');
  }
  return product;
}

export async function getProducts() {
  const query = `
  {
  products(first: 12) {
  nodes {
    title
    handle
    featuredImage {
      url
      altText
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
  }
}
}
  `;
  const data = await shopifyFetch(query);
  const products = data?.products?.nodes;

  if (!Array.isArray(products)) {
    throw new Error('Invalid products response from Shopify');
  }

  const validProducts = products.filter((product) => {
    return (
      product !== null &&
      typeof product === 'object' &&
      typeof product.title === 'string' &&
      product.title.trim() !== '' &&
      typeof product.handle === 'string' &&
      product.handle.trim() !== '' &&
      typeof product.featuredImage?.url === 'string' &&
      product.featuredImage.url.trim() !== '' &&
      typeof product.priceRange?.minVariantPrice?.amount === 'string' &&
      product.priceRange.minVariantPrice.amount.trim() !== '' &&
      typeof product.priceRange?.minVariantPrice?.currencyCode === 'string' &&
      product.priceRange.minVariantPrice.currencyCode.trim() !== '' &&
      Number.isFinite(Number(product.priceRange.minVariantPrice.amount))
    );
  });

  if (products.length > 0 && validProducts.length === 0) {
    throw new Error('No valid products returned from Shopify');
  }
  return validProducts;
}
