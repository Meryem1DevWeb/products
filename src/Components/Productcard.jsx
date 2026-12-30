export default function ProductCard({ name, price, image, inStock, onSale }) {
  return (
    <div className="mx-auto flex w-full max-w-56 flex-col rounded-lg border border-gray-200 bg-white p-3 text-gray-900 shadow-sm">
      <img src={image} alt={name} className="h-32 w-full object-contain" />

      {onSale && <span className="mt-2 self-start rounded bg-red-600 px-2 py-1 text-xs font-bold text-white">SALE</span>}

      {!inStock && (
        <span className="mt-2 self-start rounded bg-gray-800 px-2 py-1 text-xs font-bold text-white">OUT OF STOCK</span>
      )}

      <h3 className="mt-2 text-base font-semibold">{name}</h3>
      <p className="text-lg font-bold">{price} MAD</p>

      <p className={inStock ? "text-sm text-green-600" : "text-sm text-red-600"}>
        {inStock ? "In stock" : "Currently unavailable"}
      </p>

      <button
        disabled={!inStock}
        className="mt-auto w-full rounded bg-blue-600 py-2 text-sm text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        {inStock ? "Add to cart" : "Sold out"}
      </button>
    </div>
  );
}