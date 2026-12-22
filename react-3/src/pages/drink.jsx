const DRINK_ITEMS = [
  { id: 1, name: "Iced Latte", price: "$5" },
  { id: 2, name: "Fresh Lemonade", price: "$4" },
  { id: 3, name: "Espresso", price: "$3" },
];

export default function Drink() {
  return (
    <section className="w-full max-w-2xl bg-white p-6 rounded-2xl shadow-md border border-gray-200 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Drinks Menu</h2>
      <ul className="divide-y divide-gray-200">
        {DRINK_ITEMS.map((item) => (
          <li key={item.id} className="py-3 flex items-center justify-between">
            <span className="font-medium text-gray-800">{item.name}</span>
            <span className="text-blue-600 font-semibold">{item.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}