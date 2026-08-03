// src/staff/StaffForm.tsx
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm, SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { type IStaff } from "./IStaff";
import { staffAPI } from "./StaffAPI";

const emptyStaff: IStaff = {
  id: undefined,
  firstName: "",
  lastName: "",
  username: "",
  password: "",
  email: "",
  phone: "",
  isManager: false,
  isAdmin: false,
};

function StaffForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IStaff>({
    defaultValues: async () => {
      if (!id) return emptyStaff;
      return await staffAPI.find(Number(id));
    },
  });

  const save: SubmitHandler<IStaff> = async (staff) => {
    try {
      if (!staff.id) {
        await staffAPI.post(staff);
        toast.success("Staff member created successfully.");
      } else {
        await staffAPI.put(staff);
        toast.success("Staff profile updated successfully.");
      }
      navigate("/staff");
    } catch (error: any) {
      toast.error(error.message || "Failed to save staff member.");
      console.error("Error saving staff:", error);
    }
  };

  return (
    <form className="d-flex flex-wrap w-75 gap-2" onSubmit={handleSubmit(save)}>
      {/* First Name */}
      <div className="mb-3 w-50">
        <label htmlFor="firstName" className="form-label">
          First Name
        </label>
        <input
          id="firstName"
          type="text"
          {...register("firstName", { required: "First name is required" })}
          className={`form-control ${errors?.firstName && "is-invalid"}`}
        />
        <div className="invalid-feedback">{errors?.firstName?.message}</div>
      </div>

      {/* Last Name */}
      <div className="mb-3 w-50">
        <label htmlFor="lastName" className="form-label">
          Last Name
        </label>
        <input
          id="lastName"
          type="text"
          {...register("lastName", { required: "Last name is required" })}
          className={`form-control ${errors?.lastName && "is-invalid"}`}
        />
        <div className="invalid-feedback">{errors?.lastName?.message}</div>
      </div>

      {/* Username */}
      <div className="mb-3 w-50">
        <label htmlFor="username" className="form-label">
          Username
        </label>
        <input
          id="username"
          type="text"
          {...register("username", {
            required: "Username is required",
            maxLength: { value: 50, message: "Username is too long" },
          })}
          className={`form-control ${errors?.username && "is-invalid"}`}
        />
        <div className="invalid-feedback">{errors?.username?.message}</div>
      </div>

      {/* Password */}
      <div className="mb-3 w-50">
        <label htmlFor="password" className="form-label">
          Password
        </label>
        <input
          id="password"
          type="password"
          {...register("password", {
            required: "Password is required",
            maxLength: { value: 60, message: "Password is too long" },
          })}
          className={`form-control ${errors?.password && "is-invalid"}`}
        />
        <div className="invalid-feedback">{errors?.password?.message}</div>
      </div>

      {/* Email */}
      <div className="mb-3 w-50">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          id="email"
          type="text"
          {...register("email", {
            pattern: {
              value: /^$|^\S+@\S+\.\S+$/,
              message: "Enter a valid email",
            },
          })}
          className={`form-control ${errors?.email && "is-invalid"}`}
        />
        <div className="invalid-feedback">{errors?.email?.message}</div>
      </div>

      {/* Phone */}
      <div className="mb-3 w-50">
        <label htmlFor="phone" className="form-label">
          Phone
        </label>
        <input
          id="phone"
          type="text"
          {...register("phone")}
          className="form-control"
        />
      </div>

      {/* Roles (Checkboxes) */}
      <div className="mb-3 w-100">
        <label className="form-label d-block">Roles</label>
        <div className="form-check form-check-inline">
          <input
            id="isManager"
            type="checkbox"
            {...register("isManager")}
            className="form-check-input"
          />
          <label htmlFor="isManager" className="form-check-label">
            Manager
          </label>
        </div>
        <div className="form-check form-check-inline">
          <input
            id="isAdmin"
            type="checkbox"
            {...register("isAdmin")}
            className="form-check-input"
          />
          <label htmlFor="isAdmin" className="form-check-label">
            Admin
          </label>
        </div>
      </div>

      {/* Buttons */}
      <div className="d-flex justify-content-end w-100 mt-4">
        <Link to="/staff" className="btn btn-outline-primary me-2">
          Cancel
        </Link>
        <button type="submit" className="btn btn-primary">
          <svg className="bi pe-none me-2" width={16} height={16} fill="#FFFFFF">
            <use xlinkHref={`${bootstrapIcons}#save`} />
          </svg>
          Save staff member
        </button>
      </div>
    </form>
  );
}

export default StaffForm;