import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { type ICategory } from "./ICategory";
import { categoryAPI } from "./CategoryAPI";

function CategoryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [category, setCategory] = useState<ICategory | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    async function loadCategory() {
      if (!id) return;
      setLoading(true);
      try {
        const data = await categoryAPI.find(Number(id));
        setCategory(data);
      } catch (error) {
        console.error("Failed to fetch category:", error);
      } finally {
        setLoading(false);
      }
    }

    loadCategory();
  }, [id]);

  return (
    <section className="content container-fluid px-4 py-4">
      {/* Heading Row */}
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
        <h2>Category</h2>
        {category && (
          <Link
            to={`/categories/edit/${category.id}`}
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

      {/* Category Details */}
      {!loading && category && (
        <dl className="d-flex flex-wrap gap-4 row">
          <div className="col-auto">
            <dt className="text-secondary small">Name</dt>
            <dd className="fs-5">{category.name}</dd>
          </div>
          <div className="col-auto">
            <dt className="text-secondary small">Sort Order</dt>
            <dd className="fs-5">{category.sortOrder ?? "—"}</dd>
          </div>
        </dl>
      )}
    </section>
  );
}

export default CategoryDetailPage;