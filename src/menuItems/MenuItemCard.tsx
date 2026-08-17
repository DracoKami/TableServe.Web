// src/menuItems/MenuItemCard.tsx
import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { type IMenuItem } from "./IMenuItem";
import { menuItemAPI } from "./MenuItemAPI";

interface IMenuItemCardProps {
  menuItem: IMenuItem;
  onRemove: (id: number) => void; 
}

function MenuItemCard({ menuItem, onRemove }: IMenuItemCardProps) {
  return (
    <div className="card p-4" style={{ width: "23rem" }}>
      <div className="d-flex justify-content-between align-items-start">
        <div className="d-flex flex-column gap-1">
          <span className="fs-4 fw-medium">{menuItem.name}</span>
          <span className="text-secondary small">
            ${menuItem.price ? menuItem.price.toFixed(2) : "0.00"}
          </span>
          <div className="badge bg-secondary text-white">
            {menuItem.category?.name}
          </div>
        </div>

        {/* 3-dots Action Dropdown */}
        <Dropdown className="d-inline">
          <Dropdown.Toggle
            className="btn btn-light border-0 p-1"
            style={{ background: "none" }}
          >
            <svg className="bi pe-none" width={20} height={20} fill="#fd7e14">
              <use xlinkHref={`${bootstrapIcons}#three-dots-vertical`} />
            </svg>
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item as={Link} to={`/menuitems/detail/${menuItem.id}`}>
              View
            </Dropdown.Item>
            <Dropdown.Item as={Link} to={`/menuitems/edit/${menuItem.id}`}>
              Edit
            </Dropdown.Item>
            <Dropdown.Item
              as="a"
              href="#"
              onClick={async (event) => {
                event.preventDefault();
                if (
                  confirm("Are you sure you want to delete this menu item?") &&
                  menuItem.id
                ) {
                  try {
                    await menuItemAPI.delete(menuItem.id);
                    onRemove(menuItem.id); // Pass just the ID
                    toast.success("Successfully deleted.");
                  } catch (error: any) {
                    toast.error(
                      error.message || "Failed to delete menu item.",
                      {
                        duration: 6000,
                      },
                    );
                  }
                }
              }}
            >
              Delete
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </div>
  );
}

export default MenuItemCard;
