import { useState } from "react";

const CATEGORIES = [
  { id: 1, name: "Vegetables" },
  { id: 2, name: "Fruits" },
  { id: 3, name: "Meat and Seafood" },
  { id: 4, name: "Eggs" },
  { id: 5, name: "Dairy" },
  { id: 6, name: "Beverages" },
  { id: 7, name: "Bakery" },
  { id: 8, name: "Snacks" },
  { id: 9, name: "Others" },
];

const UNITS = [
  "Piece",
  "Pack",
  "Packet",
  "Bottle",
  "Carton",
  "Box",
  "Can",
  "Jar",
  "Loaf",
  "Kg",
  "Cup",
  "Gram (g)",
  "Litre (L)",
  "Millilitre (ml)",
];

const STORAGE_LOCATIONS = [
  "Refrigerator",
  "Freezer",
  "Pantry",
  "Room Temperature",
];

function getInitialFormData(initialData) {
  const matchedCategory = CATEGORIES.find((category) => {
    return category.name === initialData?.category;
  });

  return {
    item_name: initialData?.item_name ?? "",
    category_id: String(initialData?.category_id ?? matchedCategory?.id ?? ""),
    quantity: String(initialData?.quantity ?? "1"),
    unit: initialData?.unit ?? "Piece",
    minimum_stock: String(initialData?.minimum_stock ?? "2"),
    storage_location: initialData?.storage_location ?? "Pantry",
    purchase_date: initialData?.purchase_date ?? "",
    expiry_date: initialData?.expiry_date ?? "",
    notes: initialData?.notes ?? "",
  };
}

export default function PantryItemForm({ onSave, onCancel, initialData }) {
  const [error, setError] = useState("");
  const [formData, setFormData] = useState(() =>
    getInitialFormData(initialData),
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => {
      return { ...currentData, [name]: value };
    });

    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (formData.expiry_date < formData.purchase_date) {
      setError("Expiry date cannot be earlier than purchase date.");
      return;
    }

    const payLoad = {
      item_name: formData.item_name.trim(),

      category_id: Number(formData.category_id),

      quantity: Number(formData.quantity),

      unit: formData.unit,

      minimum_stock: Number(formData.minimum_stock),

      storage_location: formData.storage_location,

      purchase_date: formData.purchase_date,

      expiry_date: formData.expiry_date,

      notes: formData.notes.trim() || null,

      image_path: initialData?.image_path ?? null,
    };

    onSave(payLoad);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-1 block text-sm font-medium">Item Name *</label>
        <input
          type="text"
          name="item_name"
          value={formData.item_name}
          onChange={handleChange}
          placeholder="e.g. Fresh Milk"
          maxLength={100}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Category *</label>
        <select
          name="category_id"
          value={formData.category_id}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2"
        >
          <option value="">Select category</option>
          {CATEGORIES.map((category) => {
            return (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            );
          })}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Quantity *</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="0.01"
            step="0.01"
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Unit *</label>
          <select
            name="unit"
            value={formData.unit}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          >
            {UNITS.map((unit) => {
              return (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Mininum Stock</label>
        <input
          type="number"
          name="minimum_stock"
          value={formData.minimum_stock}
          onChange={handleChange}
          min="0"
          step="0.01"
          className="w-full rounded-lg border border-gray-300 px-3 py-2"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Storage Location *
        </label>
        <select
          name="storage_location"
          value={formData.storage_location}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2"
        >
          {STORAGE_LOCATIONS.map((location) => {
            return (
              <option key={location} value={location}>
                {location}
              </option>
            );
          })}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium">
            Purchase Date *
          </label>
          <input
            type="date"
            name="purchase_date"
            value={formData.purchase_date}
            onChange={handleChange}
            max={formData.expiry_date || undefined}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Expiry Date *
          </label>
          <input
            type="date"
            name="expiry_date"
            value={formData.expiry_date}
            onChange={handleChange}
            min={formData.purchase_date || undefined}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={3}
          placeholder="Notes (optional)"
          className="w-full rounded-lg border border-gray-300 px-3 py-2"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex justify-end gap-3 border-t pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-lg bg-green-600 px-5 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          Save Item
        </button>
      </div>
    </form>
  );
}
