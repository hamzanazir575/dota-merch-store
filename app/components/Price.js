export default function Price({ amount, currencyCode, className }) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(Number(amount));

  return <p className={className}>{formattedPrice}</p>;
}
