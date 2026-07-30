// src/menuItems/MenuItemDetailPage.tsx
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { type IMenuItem } from "./IMenuItem";
import { menuItemAPI } from "./MenuItemAPI";

function MenuItemDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [menuItem, setMenuItem] = useState<IMenuItem | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    function loadMenuItem() {
      if (!id) return;
      setLoading(true);
      menuItemAPI
        .find(Number(id))
        .then((data) => {
          setMenuItem(data);
        })
        .catch((error) => {
          console.error("Failed to fetch menu item:", error);
        })
        .finally(() => {
          setLoading(false);
        });
    }

    loadMenuItem();
  }, [id]);

  return (
    <section className="content container-fluid px-4 py-4">
      {/* Heading Row */}
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
        <h2>Menu Item</h2>
        {menuItem && (
          <Link
            to={`/menuitems/edit/${menuItem.id}`}
            className="btn btn-outline-secondary"
          >
            <svg
              className="bi pe-none me-2"
              width={16}
              height={16}
              fill="currentColor"
            >
              <use xlinkHref={`${bootstrapIcons}#pencil`} />
            </svg>
            Edit
          </Link>
        )}
      </div>

      {/* Loading state */}
      {loading && <p>Loading…</p>}

{/* Menu Item Details */}
      {!loading && menuItem && (
        <dl className="d-flex flex-wrap gap-4 row">
          <div className="col-auto">
            <dt className="text-secondary small">Name</dt>
            <dd className="fs-5">{menuItem.name}</dd>
          </div>

          <div className="col-auto">
            <dt className="text-secondary small">Price</dt>
            <dd className="fs-5">
              ${menuItem.price ? menuItem.price.toFixed(2) : "0.00"}
            </dd>
          </div>

          <div className="col-auto">
            <dt className="text-secondary small">Category ID</dt>
            <dd className="fs-5">
              {menuItem.categoryId ?? menuItem.category?.id ?? "—"}
            </dd>
          </div>

          <div className="col-auto">
            <dt className="text-secondary small">Category</dt>
            <dd className="fs-5">{menuItem.category?.name ?? "—"}</dd>
          </div>
        </dl>
      )}
    </section>
  );
}

export default MenuItemDetailPage;