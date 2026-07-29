// src/staff/StaffCreatePage.tsx
import StaffForm from "./StaffForm";

function StaffCreatePage() {
  return (
    <section className="content container-fluid mx-5 px-4 py-4">
      <div className="d-flex justify-content-between pb-4 mb-5 border-bottom border-2">
        <h2>New Staff Member</h2>
      </div>
      <StaffForm />
    </section>
  );
}

export default StaffCreatePage;