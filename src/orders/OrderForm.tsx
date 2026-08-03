import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { IOrder } from "./IOrder";
import { IStaff } from "../staff/IStaff";
import { staffAPI } from "../staff/StaffAPI";
import { orderAPI } from "./OrderAPI";
import { useStaffContext } from "../App";

function OrderForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { staff } = useStaffContext();
  const [staffList, setStaffList] = useState<IStaff[]>([]);
  const isEdit = Boolean(id);

  async function loadStaff() {
    const list = await staffAPI.list();
    setStaffList(list);
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IOrder>({
    defaultValues: async () => {
      await loadStaff();

      let emptyOrder: IOrder = {
        id: undefined,
        tableNumber: undefined,
        notes: undefined,
        status: "PLACED",
        cancellationReason: undefined,
        total: 0,
        orderedAt: new Date().toISOString(),
        staffId: staff?.id,
        orderItems: [],
      };

      if (!id) {
        return emptyOrder;
      } else {
        return await orderAPI.find(Number(id));
      }
    },
  });

  const save: SubmitHandler<IOrder> = async (order) => {
    try {
      if (!order.id) {
        const newOrder = await orderAPI.post(order);
        toast.success("Order created successfully.");
        navigate(`/orders/detail/${newOrder.id}`);
      } else {
        await orderAPI.put(order);
        toast.success("Order updated successfully.");
        navigate(`/orders/detail/${order.id}`);
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to save order.");
    }
  };

  return (
    <form className="form w-75" onSubmit={handleSubmit(save)}>
      <div className="card p-4">
        <h5 className="card-title mb-4">
          <strong>Order Details</strong>
        </h5>

        <div className="d-flex flex-wrap gap-4 mb-3">
          {/* Table Number */}
          <div className="flex-fill">
            <label htmlFor="tableNumber" className="form-label">
              Table Number
            </label>
            <input
              id="tableNumber"
              type="number"
              {...register("tableNumber", {
                required: "Table number is required",
                valueAsNumber: true,
                min: { value: 1, message: "Table number must be at least 1" },
              })}
              className={`form-control ${errors?.tableNumber && "is-invalid"}`}
            />
            <div className="invalid-feedback">
              {errors?.tableNumber?.message}
            </div>
          </div>

          {/* Staff (Disabled) */}
          <div className="flex-fill">
            <label htmlFor="staffId" className="form-label">
              Staff
            </label>
            <select
              id="staffId"
              {...register("staffId", { required: "Staff is required" })}
              disabled
              className="form-select"
            >
              {staffList.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.firstName} {s.lastName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-4 mb-3">
          {/* Status (Disabled on Create) */}
          <div className="flex-fill">
            <label htmlFor="status" className="form-label">
              Status
            </label>
            <select
              id="status"
              defaultValue="PLACED"
              {...register("status")}
              disabled={!isEdit}
              className="form-select"
            >
              <option value="PLACED">PLACED</option>
              <option value="PREPARING">PREPARING</option>
              <option value="READY">READY</option>
              <option value="SERVED">SERVED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
          </div>
        </div>

        {/* Notes */}
        <div className="mb-3">
          <label htmlFor="notes" className="form-label">
            Notes
          </label>
          <textarea
            id="notes"
            rows={3}
            {...register("notes")}
            className="form-control"
            placeholder="Special instructions or customer notes (optional)"
          />
        </div>

        {/* Action Buttons */}
        <div className="d-flex justify-content-end gap-2 mt-4">
          <Link to="/orders" className="btn btn-outline-primary">
            Cancel
          </Link>
          <button type="submit" className="btn btn-primary">
            Save order
          </button>
        </div>
      </div>
    </form>
  );
}

export default OrderForm;