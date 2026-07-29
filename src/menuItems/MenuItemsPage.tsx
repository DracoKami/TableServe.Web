import { useEffect, useState } from "react";
import { type IMenuItem } from "./IMenuItem";
import { menuItemAPI } from "./MenuItemAPI";
import MenuItemCard from "./MenuItemCard";
import MenuItemCardSkeleton from "./MenuItemCardSkeleton";
import { Link } from "react-router-dom";

function MenuItemsPage() {
  const [loading, setLoading] = useState(false);
  const [menuItems, setMenuItems] = useState<IMenuItem[]>([]);
  const menuItemCardSkeletons = Array.from(Array(12), (_value, index) => (
    <MenuItemCardSkeleton key={index} />
  ));

  async function loadMenuItems() {
    setLoading(true);
    try {
      const data = await menuItemAPI.list();
      setMenuItems(data);
    } catch (error: any) {
      console.error("Failed to load menu items:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMenuItems();
  }, []);

  return (
    <section className="content container-fluid px-4 py-4">
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
        <h2>Menu</h2>
        <Link to="/menuitems/create" className="btn btn-primary">
          Add Item
        </Link>
      </div>
      <section className="list d-flex flex-row flex-wrap justify-content-center bg-light gap-4 p-4 rounded-4">
        {loading && menuItemCardSkeletons}
        {!loading &&
          menuItems.map((menuItem) => (
            <MenuItemCard key={menuItem.id} menuItem={menuItem} />
          ))}
      </section>
    </section>
  );
}

export default MenuItemsPage;
