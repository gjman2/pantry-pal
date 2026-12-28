import { useEffect, useState } from "react";
import PantryItemList from "../components/PantryItemList";
import SummaryCard from "../components/SummaryCard";
import { usePantry } from "../store/PantryContext";
import PantryItemModal from "../components/PantryItemModal";
import { getDashboardSummary } from "./../services/dashboardService";
import Toast from "../components/Toast";
import { AlertTriangle, Clock, Package } from "lucide-react";

export default function Dashboard() {
  const { items, addItem, updateItem, deleteItem, isLoading, error } =
    usePantry();

  const [toast, setToast] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [summary, setSummary] = useState(null);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [summaryError, setSummaryError] = useState("");
  const [summaryRefreshKey, setSummaryRefreshKey] = useState(0);

  useEffect(() => {
    async function loadDashboardSummary() {
      try {
        setSummaryLoading(true);
        setSummaryError("");
        const data = await getDashboardSummary();
        setSummary(data);
      } catch (error) {
        setSummaryError(error.message);
      } finally {
        setSummaryLoading(false);
      }
    }
    loadDashboardSummary();
  }, [summaryRefreshKey]);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  function showToast(message, type = "success") {
    setToast({ message, type });
  }

  function handleOpenAdd() {
    setSelectedItem(null);
    setIsModalOpen(true);
  }

  function handleOpenEdit(item) {
    setSelectedItem(item);
    setIsModalOpen(true);
  }

  async function handleSaveItem(formData) {
    const isEditing = Boolean(selectedItem);

    try {
      if (isEditing) {
        await updateItem(selectedItem.id, formData);
      } else {
        await addItem(formData);
      }

      setSummaryRefreshKey((current) => current + 1);
      setIsModalOpen(false);
      setSelectedItem(null);
      showToast(
        isEditing
          ? "Pantry item updated successfully!"
          : "Pantry item added successfully",
      );
    } catch (error) {
      showToast(`Unable to save pantry item: ${error.message}`, "error");
    }
  }

  async function handleDeleteItem(item) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.item_name}"?`,
    );

    if (!confirmed) {
      return;
    }
    try {
      await deleteItem(item.id);
      setSummaryRefreshKey((current) => current + 1);
      showToast("Pantry item deleted successfully", "success");
    } catch (error) {
      showToast(`Unable to delete pantry item: ${error.message}`, "error");
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading pantry items...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-600">Unable to load pantry items: {error}</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">PantryPal</h1>
          <p className="mt-2 text-gray-500">
            Manage your household pantry items.
          </p>
        </header>

        {summaryLoading && (
          <p className="mb-3 text-sm text-gray-500">
            Loading dashboard summary...
          </p>
        )}

        {summaryError && (
          <p className="mb-3 text-sm text-red-600">
            Unable to load dashboard summary: {summaryError}
          </p>
        )}

        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <SummaryCard
            title="Total Items"
            value={summary?.total_items ?? "—"}
            textColour="text-gray-800"
            icon={Package}
            iconColor="text-blue-600"
            iconBgColor="bg-blue-50"
          />

          <SummaryCard
            title="Expiring Soon"
            value={summary?.expiring_soon_items ?? "—"}
            textColour="text-orange-500"
            icon={Clock}
            iconColor="text-orange-600"
            iconBgColor="bg-orange-50"
          />

          <SummaryCard
            title="Expired"
            value={summary?.expired_items ?? "—"}
            textColour="text-red-500"
            icon={AlertTriangle}
            iconColor="text-red-600"
            iconBgColor="bg-red-50"
          />
        </section>

        <div className="mb-5 flex justify-end">
          <button
            onClick={handleOpenAdd}
            className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-700"
          >
            + New Item
          </button>
        </div>

        {/* Listing */}
        <PantryItemList
          items={items}
          onEdit={handleOpenEdit}
          onDelete={handleDeleteItem}
        />
      </div>

      {isModalOpen && (
        <PantryItemModal
          key={selectedItem?.id ?? "new"}
          initialData={selectedItem}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedItem(null);
          }}
          onSave={handleSaveItem}
        />
      )}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </main>
  );
}
