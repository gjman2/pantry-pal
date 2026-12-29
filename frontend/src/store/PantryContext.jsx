import { createContext, useContext, useEffect, useState } from "react";
import {
  getPantryItems,
  addPantryItem as apiAddPantryItem,
  updatePantryItem as apiUpdatePantryItem,
  deletePantryItem as apiDeletePantryItem,
} from "../services/pantryService";

const PantryContext = createContext({});

function getExpiryStatus(expiryDate) {
  const [year, month, day] = expiryDate.split("-").map(Number);

  const expiryTime = Date.UTC(year, month - 1, day);
  const today = new Date();
  const todayTime = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const daysUntilExpiry = Math.round(
    (expiryTime - todayTime) / (1000 * 60 * 60 * 24),
  );

  if (daysUntilExpiry < 0) {
    return "Expired";
  }

  if (daysUntilExpiry <= 7) {
    return "Expiring Soon";
  }

  return "Fresh";
}

export function PantryProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  //listing - run after render
  useEffect(() => {
    async function loadPantryItems() {
      try {
        const data = await getPantryItems();

        const itemsWithStatus = data.map((item) => {
          return { ...item, status: getExpiryStatus(item.expiry_date) };
        });

        setItems(itemsWithStatus);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadPantryItems();
  }, []);

  // add new item
  async function addItem(newItem) {
    const savedItem = await apiAddPantryItem(newItem);
    
    const itemWithStatus = {
      ...savedItem,
      status: getExpiryStatus(savedItem.expiry_date),
    };

    setItems((currentItems) => {
      const existingItem = currentItems.some(
        (item) => item.id === itemWithStatus.id,
      );

      if (existingItem) {
        // Update the existing record
        return currentItems.map((item) =>
          item.id === itemWithStatus.id ? itemWithStatus : item,
        );
      }

      // Add a genuinely new record
      return [...currentItems, itemWithStatus];
    });

    return itemWithStatus;
  }

  // update item
  async function updateItem(id, updatedItem) {
    const savedItem = await apiUpdatePantryItem(id, updatedItem);

    const itemWithStatus = {
      ...savedItem,
      status: getExpiryStatus(savedItem.expiry_date),
    };

    setItems((currentItems) => [
      ...currentItems.filter(
        (item) => item.id !== id && item.id !== itemWithStatus.id,
      ),
      itemWithStatus,
    ]);

    return itemWithStatus;
  }
  // delete item
  async function deleteItem(id) {
    await apiDeletePantryItem(id);

    setItems((currentItems) => {
      return currentItems.filter((item) => item.id !== id);
    });
  }

  const contextValue = {
    items,
    addItem,
    updateItem,
    deleteItem,
    isLoading,
    error,
  };

  return (
    <PantryContext.Provider value={contextValue}>
      {children}
    </PantryContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePantry() {
  const context = useContext(PantryContext);

  if (!context) {
    throw new Error("usePantry must be used within PantryProvider");
  }

  return context;
}
