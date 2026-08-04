// src/staff/StaffPage.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { type IStaff } from "./IStaff";
import { staffAPI } from "./StaffAPI";
import StaffCard from "./StaffCard";
import toast from "react-hot-toast";

function StaffPage() {
  const [loading, setLoading] = useState(false);
  const [staffList, setStaffList] = useState<IStaff[]>([]);

  function loadStaff() {
    setLoading(true);
    staffAPI
      .list()
      .then((data) => {
        setStaffList(data);
      })
      .catch((error) => {
        toast.error(error.message, { duration: 6000 });
      })
      .finally(() => {
        setLoading(false);
      });
  }

  function removeStaff(deletedId: number) {
    setStaffList((prevStaff) =>
      prevStaff.filter((staff) => staff.id !== deletedId)
    );
  }

  useEffect(() => {
    loadStaff();
  }, []);

  return (
    <section className="content container-fluid px-4 py-4">
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
        <h2>Staff</h2>
        <Link
          to="/staff/create"
          className="btn btn-primary d-inline-flex align-items-center justify-content-center"
        >
          Add Staff
        </Link>
      </div>

      <section className="list d-flex flex-row flex-wrap justify-content-center bg-light gap-4 p-4 rounded-4">
        {loading && <p>Loading staff members…</p>}
        {!loading &&
          staffList.map((staffMember) => (
            <StaffCard
              key={staffMember.id}
              staffMember={staffMember}
              onRemove={removeStaff}
            />
          ))}
      </section>
    </section>
  );
}

export default StaffPage;