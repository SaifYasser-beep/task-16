const FOOD_ITEMS = [
  { id: 1, name: "Margherita Pizza", price: "$12" },
  { id: 2, name: "Classic Burger", price: "$10" },
  { id: 3, name: "Caesar Salad", price: "$8" },
];

export default function Food() {
  return (
    <section className="w-full max-w-2xl bg-white p-6 rounded-2xl shadow-md border border-gray-200 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Food Menu</h2>
      <ul className="divide-y divide-gray-200">
        {FOOD_ITEMS.map((item) => (
          <li key={item.id} className="py-3 flex items-center justify-between">
            <span className="font-medium text-gray-800">{item.name}</span>
            <span className="text-blue-600 font-semibold">{item.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}