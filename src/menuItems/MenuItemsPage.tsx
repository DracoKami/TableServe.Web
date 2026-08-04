// src/menuItems/MenuItemsPage.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { type IMenuItem } from "./IMenuItem";
import { menuItemAPI } from "./MenuItemAPI";
import MenuItemCard from "./MenuItemCard";
import toast from "react-hot-toast";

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
        toast.error(error.message, { duration: 6000 });
      })
      .finally(() => {
        setLoading(false);
      });
  }

  // Expects just the ID (number) instead of the full IMenuItem object
  function removeMenuItem(deletedId: number) {
    setMenuItems((prevItems) =>
      prevItems.filter((item) => item.id !== deletedId)
    );
  }

  useEffect(() => {
    loadMenuItems();
  }, []);

  return (
    <section className="content container-fluid px-4 py-4">
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
        <h2>Menu Items</h2>
        <Link
          to="/menuitems/create"
          className="btn btn-primary d-inline-flex align-items-center justify-content-center"
        >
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