import { useState } from "react";
import CategoryIcon from "./CategoryIcon";

function isLowStock(item) {
  return Number(item.quantity) <= Number(item.minimum_stock ?? 0);
}

function toTitleCase(text) {
  return text.toLowerCase().replace(/\b[a-z]/g, (char) => char.toUpperCase());
}

export default function PantryItemList({ items, onEdit, onDelete }) {
  const statusStyles = {
    Fresh: "bg-green-100 text-green-700",
    "Expiring Soon": "bg-orange-100 text-orange-700",
    Expired: "bg-red-100 text-red-700",
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("expiry_asc");

  //get the categories
  const categories = [
    ...new Set(items.map((item) => item.category).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.item_name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  //sorting
  const displayedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case "expiry_asc":
        return a.expiry_date.localeCompare(b.expiry_date);

      case "expiry_desc":
        return b.expiry_date.localeCompare(a.expiry_date);

      case "name_asc":
        return a.item_name.localeCompare(b.item_name);

      default:
        return 0;
    }
  });

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-xl font-semibold text-gray-800">Pantry Items</h2>

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Search */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-600">
            Search Items
          </label>

          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search pantry items..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none"
          />
        </div>

        {/* Category Filter */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-600">
            Category
          </label>

          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="all">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Sorting */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-600">
            Sort By
          </label>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="expiry_asc">Expiry Date (Soonest)</option>

            <option value="expiry_desc">Expiry Date (Latest)</option>

            <option value="name_asc">Item Name (A-Z)</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-gray-50 text-gray-500">
            <tr>
              <th className="p-3">Item Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Expiry Date</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayedItems.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  {items.length === 0
                    ? "No pantry items added yet."
                    : "No matching pantry items found."}
                </td>
              </tr>
            ) : (
              displayedItems.map((item) => {
                return (
                  <tr key={item.id} className="border-b">
                    <td className="p-3 font-medium text-gray-800">
                      {toTitleCase(item.item_name)}
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <CategoryIcon code={item.category_code} />
                        <span className="text-gray-700">{item.category}</span>
                      </div>
                    </td>
                    <td className="p-3 text-gray-600">{item.expiry_date}</td>
                    <td className="p-3">
                      <div className="flex flex-col items-start gap-1">
                        <span className="text-gray-700">
                          {item.quantity} {item.unit}
                        </span>

                        {isLowStock(item) && (
                          <span className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-700">
                            Low Stock
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          statusStyles[item.status] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onEdit(item)}
                          className="font-medium text-green-600 hover:text-green-800"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(item)}
                          className="font-medium text-red-600 hover:text-red-800"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
