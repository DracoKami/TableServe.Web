// src/staff/StaffCard.tsx
import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { type IStaff } from "./IStaff";
import { staffAPI } from "./StaffAPI";

interface IStaffCardProps {
  staffMember: IStaff;
  onRemove: (id: number) => void;
}

function StaffCard({ staffMember, onRemove }: IStaffCardProps) {
  return (
    <div className="card p-4" style={{ width: "23rem" }}>
      <div className="d-flex justify-content-between align-items-start">
        <div className="d-flex flex-column gap-1">
          <span className="fs-4 fw-medium">
            {staffMember.firstName} {staffMember.lastName}
          </span>
          <span className="text-secondary small">{staffMember.username}</span>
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
    </div>
  );
}

export default StaffCard;
