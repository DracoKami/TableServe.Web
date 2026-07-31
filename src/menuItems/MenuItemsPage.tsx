// src/menuItems/MenuItemsPage.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { type IMenuItem } from "./IMenuItem";
import { menuItemAPI } from "./MenuItemAPI";
import MenuItemCard from "./MenuItemCard";

function MenuItemsPage() {
  const [loading, setLoading] = useState(false);
  const [menuItems, setMenuItems] = useState<IMenuItem[]>([]);

  function loadMenuItems() {
    setLoading(true);
    menuItemAPI
      .list()
      .then((data) => {
        setMenuItems(data);
      })
      .catch((error) => {
        console.error("Failed to load menu items:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  function removeMenuItem(deletedItem: IMenuItem) {
    setMenuItems((prevItems) =>
      prevItems.filter((item) => item.id !== deletedItem.id)
    );
  }

  useEffect(() => {
    loadMenuItems();
  }, []);

  return (
    <section className="content container-fluid px-4 py-4">
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
        <h2>Menu Items</h2>
        <Link to="/menuitems/create" className="btn btn-primary d-inline-flex align-items-center justify-content-center">
          Add Menu Item
        </Link>
      </div>

      <section className="list d-flex flex-row flex-wrap justify-content-center bg-light gap-4 p-4 rounded-4">
        {loading && <p>Loading menu items…</p>}
        {!loading &&
          menuItems.map((item) => (
            <MenuItemCard
              key={item.id}
              menuItem={item}
              onRemove={removeMenuItem}
            />
          ))}
      </section>
    </section>
  );
}

export default MenuItemsPage;