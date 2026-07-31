import { useForm, SubmitHandler } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import { type ICategory } from "./ICategory";
import { categoryAPI } from "./CategoryAPI";

function CategoryForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const emptyCategory: ICategory = {
    id: undefined,
    name: "",
    sortOrder: 0,
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ICategory>({
    defaultValues: async () => {
      if (!id) {
        return emptyCategory;
      } else {
        const category = await categoryAPI.find(Number(id));
        return category;
      }
    },
  });

  const save: SubmitHandler<ICategory> = async (category) => {
    try {
      if (!category.id) {
        await categoryAPI.post(category);
      } else {
        await categoryAPI.put(category);
      }
      navigate("/categories");
    } catch (error) {
      console.error("Failed to save category:", error);
    }
  };

  return (
    <form className="form w-50" onSubmit={handleSubmit(save)}>
      <div className="card p-4">
        <h5 className="card-title mb-4">
          <strong>{id ? "Edit Category" : "New Category"}</strong>
        </h5>

        {/* Name Field */}
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            id="name"
            type="text"
            {...register("name", {
              required: "Name is required",
            })}
            className={`form-control ${errors?.name && "is-invalid"}`}
          />
          <div className="invalid-feedback">{errors?.name?.message}</div>
        </div>

        {/* Sort Order Field */}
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

        {/* Buttons */}
        <div className="d-flex justify-content-end gap-2 mt-4">
          <Link to="/categories" className="btn btn-outline-primary">
            Cancel
          </Link>
          <button type="submit" className="btn btn-primary">
            Save
          </button>
        </div>
      </div>
    </form>
  );
}

export default CategoryForm;