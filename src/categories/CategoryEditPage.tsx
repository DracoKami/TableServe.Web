import CategoryForm from "./CategoryForm";

function CategoryEditPage() {
  return (
    <section className="content container-fluid px-4 py-4">
      <div className="d-flex justify-content-between pb-4 mb-5 border-bottom border-2">
        <h2>Edit Category</h2>
      </div>
      <CategoryForm />
    </section>
  );
}

export default CategoryEditPage;