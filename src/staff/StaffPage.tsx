import { useEffect, useState } from "react";
import { type IStaff } from "./IStaff";
import { staffAPI } from "./StaffAPI";
import StaffCard from "./StaffCard";
import StaffCardSkeleton from "./StaffCardSkeleton";
import { Link } from "react-router-dom";

export default function StaffPage() {
  const [loading, setLoading] = useState(false);
  const [staff, setStaff] = useState<IStaff[]>([]);

  async function loadStaff() {
    setLoading(true);
    try {
      const data = await staffAPI.list();
      setStaff(data);
    } catch (error) {
      console.error("Failed to load staff:", error);
    } finally {
      setLoading(false);
    }
  }

  // Removes deleted staff member from state immediately
  function removeStaff(deletedStaff: IStaff) {
    setStaff((prevStaff) => prevStaff.filter((s) => s.id !== deletedStaff.id));
  }

  useEffect(() => {
    loadStaff();
  }, []);

  // Generates 12 skeleton card placeholders
  const staffCardSkeletons = Array.from(Array(12), (_v, i) => (
    <StaffCardSkeleton key={i} />
  ));

  // Buttons and cards
  return (
    <section className="content container-fluid px-4 py-4">
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
        <h2>Staff</h2>
        <Link to="/staff/create" className="btn btn-primary">
          Add New Staff Member
        </Link>
      </div>
      <section className="list d-flex flex-row flex-wrap justify-content-center gap-4 p-4 bg-light rounded-4">
        {loading && staffCardSkeletons}
        {!loading &&
          staff.map((staffMember) => (
            <StaffCard
              key={staffMember.id}
              staff={staffMember}
              onRemove={removeStaff}
            />
          ))}
      </section>
    </section>
  );
}