// src/categories/CategoryForm.tsx
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm, SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { type ICategory } from "./ICategory";
import { categoryAPI } from "./CategoryAPI";

const emptyCategory: ICategory = {
  id: undefined,
  name: "",
  sortOrder: 0, // 👈 Added default sortOrder
};

function CategoryForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ICategory>({
    defaultValues: async () => {
      if (!id) return emptyCategory;
      return await categoryAPI.find(Number(id));
    },
  });

  const save: SubmitHandler<ICategory> = async (category) => {
    try {
      if (!category.id) {
        await categoryAPI.post(category);
        toast.success("Category created successfully.");
      } else {
        await categoryAPI.put(category);
        toast.success("Category updated successfully.");
      }
      navigate("/categories");
    } catch (error: any) {
      toast.error(error.message || "Failed to save category.");
      console.error("Error saving category:", error);
    }
  };

  return (
    <form className="w-50" onSubmit={handleSubmit(save)}>
      <div className="card p-4">
        <h5 className="card-title mb-4">
          <strong>Category Details</strong>
        </h5>

        {/* Category Name */}
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Category Name
          </label>
          <input
            id="name"
            type="text"
            {...register("name", {
              required: "Category name is required",
              maxLength: { value: 50, message: "Name is too long" },
            })}
            className={`form-control ${errors?.name && "is-invalid"}`}
          />
          <div className="invalid-feedback">{errors?.name?.message}</div>
        </div>

        {/* Sort Order */}
        <div className="mb-3">
          <label htmlFor="sortOrder" className="form-label">
            Sort Order
          </label>
          <input
            id="sortOrder"
            type="number"
            {...register("sortOrder", {
              required: "Sort order is required",
              valueAsNumber: true,
            })}
            className={`form-control ${errors?.sortOrder && "is-invalid"}`}
          />
          <div className="invalid-feedback">{errors?.sortOrder?.message}</div>
        </div>

        {/* Action Buttons */}
        <div className="d-flex justify-content-end gap-2 mt-4">
          <Link to="/categories" className="btn btn-outline-primary">
            Cancel
          </Link>
          <button type="submit" className="btn btn-primary">
            <svg
              className="bi pe-none me-2"
              width={16}
              height={16}
              fill="#FFFFFF"
            >
              <use xlinkHref={`${bootstrapIcons}#save`} />
            </svg>
            Save category
          </button>
        </div>
      </div>
    </form>
  );
}

export default CategoryForm;