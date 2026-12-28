import PantryItemForm from "./PantryItemForm";

export default function PantryItemModal({ onClose, onSave, initialData }) {
  const isEditMode = Boolean(initialData);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">
            {isEditMode ? "Edit Pantry Item" : "Add Pantry Item"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-gray-700"
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        <p className="text-sm text-gray-500">
          <PantryItemForm
            initialData={initialData}
            onSave={onSave}
            onCancel={onClose}
          />
        </p>
      </div>
    </div>
  );
}
