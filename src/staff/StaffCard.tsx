// src/staff/StaffCard.tsx
import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { type IStaff } from "./IStaff";
import { staffAPI } from "./StaffAPI";
import { formatPhoneNumber } from "../utility/formatUtilities";

interface IStaffCardProps {
  staff: IStaff;
  onRemove: (staff: IStaff) => void;
}

function StaffCard({ staff, onRemove }: IStaffCardProps) {
  return (
    <div className="card p-4" style={{ width: "23rem" }}>
      <div className="d-flex justify-content-between align-items-start">
        <div className="d-flex flex-column gap-1">
          <span className="fs-4 fw-medium">
            {staff.firstName} {staff.lastName}
          </span>
          <span className="text-secondary">@{staff.username}</span>
        </div>

        {/* 3-dots Action Dropdown */}
        <Dropdown className="d-inline">
          <Dropdown.Toggle
            className="btn btn-light border-0 p-1"
            style={{ background: "none" }}
          >
            <svg className="bi pe-none" width={20} height={20} fill="#007AFF">
              <use xlinkHref={`${bootstrapIcons}#three-dots-vertical`} />
            </svg>
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item as={Link} to={`/staff/edit/${staff.id}`}>
              Edit
            </Dropdown.Item>
            <Dropdown.Item
              as="a"
              href="#"
              onClick={async (event) => {
                event.preventDefault();
                if (confirm("Delete this staff member?") && staff.id) {
                  await staffAPI.delete(staff.id);
                  onRemove(staff);
                }
              }}
            >
              Delete
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>

      {/* Phone and Email */}
      <div className="d-flex flex-column gap-1 mt-2 text-body-secondary small">
        {staff.phone && <span>{formatPhoneNumber(staff.phone)}</span>}
        {staff.email && <span>{staff.email}</span>}
      </div>

      {/* Role Badges */}
      <div className="d-flex gap-2 mt-3">
        {staff.isManager && (
          <span className="badge text-bg-primary">Manager</span>
        )}
        {staff.isAdmin && <span className="badge text-bg-dark">Admin</span>}
      </div>
    </div>
  );
}

export default StaffCard;