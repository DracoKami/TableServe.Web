import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { type ICategory } from "./ICategory";
import { categoryAPI } from "./CategoryAPI";
import CategoryCard from "./CategoryCard";
import CategoryCardSkeleton from "./CategoryCardSkeleton";

function CategoriesPage() {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<ICategory[]>([]);

  const categoryCardSkeletons = Array.from(Array(12), (_value, index) => (
    <CategoryCardSkeleton key={index} />
  ));

  async function loadCategories() {
    setLoading(true);
    try {
      const data = await categoryAPI.list();
      setCategories(data);
    } catch (error: any) {
      console.error("Failed to load categories:", error);
    } finally {
      setLoading(false);
    }
  }

  function removeCategory(deletedCategory: ICategory) {
    setCategories((prevCategories) =>
      prevCategories.filter((c) => c.id !== deletedCategory.id)
    );
  }

  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <section className="content container-fluid px-4 py-4">
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
        <h2>Categories</h2>
        <Link to="/categories/create" className="btn btn-primary d-inline-flex align-items-center justify-content-center">
          Add Category
        </Link>
      </div>

      <section className="list d-flex flex-row flex-wrap justify-content-center bg-light gap-4 p-4 rounded-4">
        {loading && categoryCardSkeletons}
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