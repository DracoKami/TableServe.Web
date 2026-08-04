// src/categories/CategoriesPage.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { type ICategory } from "./ICategory";
import { categoryAPI } from "./CategoryAPI";
import CategoryCard from "./CategoryCard";
import toast from "react-hot-toast";

function CategoriesPage() {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<ICategory[]>([]);

  function loadCategories() {
    setLoading(true);
    categoryAPI
      .list()
      .then((data) => {
        setCategories(data);
      })
      .catch((error) => {
        toast.error(error.message, { duration: 6000 });
      })
      .finally(() => {
        setLoading(false);
      });
  }

  function removeCategory(deletedId: number) {
    setCategories((prevCategories) =>
      prevCategories.filter((category) => category.id !== deletedId)
    );
  }

  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <section className="content container-fluid px-4 py-4">
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
        <h2>Categories</h2>
        <Link
          to="/categories/create"
          className="btn btn-primary d-inline-flex align-items-center justify-content-center"
        >
          Add Category
        </Link>
      </div>

      <section className="list d-flex flex-row flex-wrap justify-content-center bg-light gap-4 p-4 rounded-4">
        {loading && <p>Loading categories…</p>}
        {!loading &&
          categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onRemove={removeCategory}
            />
          ))}
      </section>
    </section>
  );
}

export default CategoriesPage;