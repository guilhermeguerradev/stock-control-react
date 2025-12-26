import { createContext, useEffect, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const StockContext = createContext();

export function StockProvider({ children }) {
  const [items, setItems] = useState(() => {
    const storedItems = localStorage.getItem("stock-items");
    if (!storedItems) return [];

    try {
      const parsedItems = JSON.parse(storedItems);
      return parsedItems.map((item) => ({
        ...item,
        createdAt: new Date(item.createdAt),
        updatedAt: new Date(item.updatedAt),
      }));
    } catch (error) {
      console.error(error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("stock-items", JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems((current) => {
      const updatedItems = [item, ...current];
      return updatedItems;
    });
  };

  const deleteItem = (itemId) => {
    setItems((current) => {
      return current.filter((item) => item.id !== itemId)
    })
  }

  const getItem = (itemId) => {
    return items.find(i => i.id = itemId)
  }

  const updateItem = (itemId, updateFields) => {
    setItems((current) => {
      return current.map((item) => {
        if (item.id === itemId) {
          return { ...item, ...updateFields, updatedAt: new Date() };
        }
        return item;
      });
    });
  };

  const stock = {
    items,
    addItem,
    updateItem,
    deleteItem,
    getItem
  };

  return (
    <StockContext.Provider value={stock}>{children}</StockContext.Provider>
  );
}
