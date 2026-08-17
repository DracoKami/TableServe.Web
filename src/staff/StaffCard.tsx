// src/staff/StaffCard.tsx
import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { type IStaff } from "./IStaff";
import { staffAPI } from "./StaffAPI";
import { formatPhoneNumber } from "../utility/formatUtilities"; // adjust import path if needed

interface IStaffCardProps {
  staffMember: IStaff;
  onRemove: (id: number) => void;
}

function StaffCard({ staffMember, onRemove }: IStaffCardProps) {
  return (
    <div
      className="card p-4 d-flex flex-column justify-content-between"
      style={{ width: "23rem" }}
    >
      <div>
        {/* Top Header Row: Name & Action Menu */}
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div className="d-flex flex-column gap-1">
            <span className="fs-4 fw-medium">
              {staffMember.firstName} {staffMember.lastName}
            </span>
            <span className="text-secondary small">
              @{staffMember.username}
            </span>
          </div>

          {/* 3-dots Action Dropdown */}
          <Dropdown className="d-inline">
            <Dropdown.Toggle
              className="btn btn-light border-0 p-1"
              style={{ background: "none" }}
            >
              <svg className="bi pe-none" width={20} height={20} fill="#fd7e14">
                <use xlinkHref={`${bootstrapIcons}#three-dots-vertical`} />
              </svg>
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item as={Link} to={`/staff/edit/${staffMember.id}`}>
                Edit
              </Dropdown.Item>
              <Dropdown.Item
                as="a"
                href="#"
                onClick={async (event) => {
                  event.preventDefault();
                  if (
                    confirm(
                      "Are you sure you want to delete this staff member?",
                    ) &&
                    staffMember.id
                  ) {
                    try {
                      await staffAPI.delete(staffMember.id);
                      onRemove(staffMember.id);
                      toast.success("Successfully deleted.");
                    } catch (error: any) {
                      toast.error(
                        error.message || "Failed to delete staff member.",
                        { duration: 6000 },
                      );
                    }
                  }
                }}
              >
                Delete
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>

        {/* Email & Phone Contact Details */}
        <div className="d-flex flex-column gap-1 mt-2 pt-2 border-top text-secondary small">
          <div>
            <strong className="text-dark">Email: </strong>
            {staffMember.email || "—"}
          </div>
          <div>
            <strong className="text-dark">Phone: </strong>
            {staffMember.phone ? formatPhoneNumber(staffMember.phone) : "—"}
          </div>
        </div>
      </div>

      {/* Bottom Left Badges */}
      {(staffMember.isAdmin || staffMember.isManager) && (
        <div className="d-flex align-items-center gap-2 mt-3 pt-2">
          {staffMember.isAdmin && <span className="badge bg-dark">Admin</span>}
          {staffMember.isManager && (
            <span className="badge bg-primary">Manager</span>
          )}
        </div>
      )}
    </div>
  );
}

export default StaffCard;
