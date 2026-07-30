// src/categories/CategoryCard.tsx
import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { type ICategory } from "./ICategory";
import { categoryAPI } from "./CategoryAPI";

interface ICategoryCardProps {
  category: ICategory;
  onRemove: (category: ICategory) => void;
}

function CategoryCard({ category, onRemove }: ICategoryCardProps) {
  return (
    <div className="card p-4" style={{ width: "23rem" }}>
      <div className="d-flex justify-content-between align-items-start">
        <div className="d-flex flex-column gap-1">
          <span className="fs-4 fw-medium">{category.name}</span>
          <span className="text-secondary small">
            Sort Order: {category.sortOrder ?? "—"}
          </span>
        </div>

        {/* 3-dots Action Dropdown */}
        <Dropdown className="d-inline">
          <Dropdown.Toggle
            className="btn btn-light border-0 p-1"
            style={{ background: "none" }}
          >
            <svg className="bi pe-none" width={20} height={20} fill="#007AFF">
              <use xlinkHref={`${bootstrapIcons}#three-dots-vertical`} />
            </svg>
          </Dropdown.Toggle>

          

          <Dropdown.Menu>
            <Dropdown.Item as={Link} to={`/categories/detail/${category.id}`}>
              View
            </Dropdown.Item>
            <Dropdown.Item as={Link} to={`/categories/edit/${category.id}`}>
              Edit
            </Dropdown.Item>
            <Dropdown.Item
              as="a"
              href="#"
              onClick={async (event) => {
                event.preventDefault();
                if (confirm("Delete this category?") && category.id) {
                  await categoryAPI.delete(category.id);
                  onRemove(category);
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