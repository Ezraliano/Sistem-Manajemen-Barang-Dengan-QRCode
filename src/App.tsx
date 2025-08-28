import React, { useState, useEffect } from "react";
import axios from "axios";
import ItemList from "./components/ItemList";
import ItemForm from "./components/ItemForm";
import { useTranslation } from "react-i18next";
import "./i18n";

interface Item {
  id: number;
  name: string;
  description: string;
  stock: number;
  unit_price: any;
  price_type: "unit" | "pack";
  location: string;
}

const API_URL = "http://localhost:4000/item";

const App: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [items, setItems] = useState<Item[]>([]);
  const [selectedItem, setSelectedItem] = useState<Item | undefined>(undefined);
  const [isFormVisible, setIsFormVisible] = useState(false);

  const fetchItems = async () => {
    try {
      const response = await axios.get(`${API_URL}/items`);
      setItems(response.data.items);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSave = async (item: Item) => {
    try {
      if (item.id) {
        await axios.put(`${API_URL}/items/${item.id}`, item);
      } else {
        await axios.post(`${API_URL}/items`, item);
      }
      fetchItems();
      setIsFormVisible(false);
      setSelectedItem(undefined);
    } catch (error) {
      console.error("Error saving item:", error);
    }
  };

  const handleEdit = (item: Item) => {
    setSelectedItem(item);
    setIsFormVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`${API_URL}/items/${id}`);
      fetchItems();
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  const handleAddNew = () => {
    setSelectedItem(undefined);
    setIsFormVisible(true);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">{t("Inventory Management")}</h1>
      <div className="flex justify-end mb-4">
        <button
          onClick={handleAddNew}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          {t("Add Item")}
        </button>
        <button
          onClick={() => i18n.changeLanguage(i18n.language === "en" ? "id" : "en")}
          className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded ml-2"
        >
          {i18n.language === "en" ? "Indonesia" : "English"}
        </button>
      </div>
      {isFormVisible && (
        <div className="mb-4">
          <ItemForm item={selectedItem} onSave={handleSave} />
        </div>
      )}
      <ItemList items={items} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};

export default App;
