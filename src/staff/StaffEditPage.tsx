// src/staff/StaffEditPage.tsx
import StaffForm from "./StaffForm";

function StaffEditPage() {
  return (
    <section className="content container-fluid mx-5 px-4 py-4">
      <div className="d-flex justify-content-between pb-4 mb-5 border-bottom border-2">
        <h2>Edit Staff Member</h2>
      </div>
      <StaffForm />
    </section>
  );
}

export default StaffEditPage;