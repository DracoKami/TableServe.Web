// src/staff/StaffCardSkeleton.tsx
export default function StaffCardSkeleton() {
  return (
    <div className="card p-4 placeholder-glow" style={{ width: "23rem" }}>
      <div className="d-flex justify-content-between align-items-start">
        <div className="d-flex flex-column gap-2 w-75">
          <span className="placeholder col-8 fs-4 rounded"></span>
          <span className="placeholder col-5 text-secondary rounded"></span>
        </div>
        <span className="placeholder col-2 p-3 rounded"></span>
      </div>

      <div className="d-flex flex-column gap-1 mt-3">
        <span className="placeholder col-7 rounded"></span>
        <span className="placeholder col-9 rounded"></span>
      </div>

      <div className="d-flex gap-2 mt-3">
        <span className="placeholder col-3 p-2 rounded-pill"></span>
        <span className="placeholder col-3 p-2 rounded-pill"></span>
      </div>
    </div>
  );
}