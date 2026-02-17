type Mango = {
  id: number;
  name: string;
  price: number;
  image: string;
  reviews: number;
};

const MangoCard: React.FC<{ mango: Mango; onAddToCart: (mango: Mango) => void }> = ({ mango, onAddToCart }) => (
  <div className="bg-white p-4 rounded-lg shadow-md">
    <img src={mango.image} alt={mango.name} className="h-40 w-full object-cover rounded" />
    <h2 className="mt-2 font-bold text-lg">{mango.name}</h2>
    <p className="text-orange-600 font-semibold">${mango.price.toFixed(2)}</p>
    <p className="text-sm text-gray-500">⭐ {mango.reviews} reviews</p>
    <button
      onClick={() => onAddToCart(mango)}
      className="mt-2 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
    >
      Add to Cart
    </button>
  </div>
);
