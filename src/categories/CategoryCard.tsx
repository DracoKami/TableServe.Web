// src/categories/CategoryCard.tsx
import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { type ICategory } from "./ICategory";
import { categoryAPI } from "./CategoryAPI";

interface ICategoryCardProps {
  category: ICategory;
  onRemove: (id: number) => void;
}

function CategoryCard({ category, onRemove }: ICategoryCardProps) {
  return (
    <div className="card p-4" style={{ width: "23rem" }}>
      <div className="d-flex justify-content-between align-items-start">
        <span className="fs-4 fw-medium">{category.name}</span>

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
            <Dropdown.Item as={Link} to={`/categories/edit/${category.id}`}>
              Edit
            </Dropdown.Item>
            <Dropdown.Item
              as="a"
              href="#"
              onClick={async (event) => {
                event.preventDefault();
                if (
                  confirm("Are you sure you want to delete this category?") &&
                  category.id
                ) {
                  try {
                    await categoryAPI.delete(category.id);
                    onRemove(category.id);
                    toast.success("Successfully deleted.");
                  } catch (error: any) {
                    toast.error(
                      error.message || "Failed to delete category.",
                      { duration: 6000 }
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

export default CategoryCard;