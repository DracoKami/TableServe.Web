// src/orders/OrderRow.tsx
import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { type IOrder } from "./IOrder";
import { orderAPI } from "./OrderAPI";
import { getTextBackgroundByStatus } from "../utility/formatUtilities";

interface IOrderRowProps {
  order: IOrder;
  onRemove: (id: number) => void;
}

function OrderRow({ order, onRemove }: IOrderRowProps) {
  return (
    <tr>
      <th scope="row">{order.id}</th>
      <td>{order.tableNumber}</td>
      <td className="text-body-secondary small text-wrap">
        {order.notes || "—"}
      </td>
      <td>
        <span className={`badge ${getTextBackgroundByStatus(order.status)}`}>
          {order.status}
        </span>
      </td>
      <td>${order.total}</td>
      <td>
        {order.staff?.firstName} {order.staff?.lastName}
      </td>
      <td>
        {new Date(order.orderedAt).toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        })}
      </td>

      {/* Action Dropdown Column */}
      <td>
        <Dropdown className="d-inline">
          <Dropdown.Toggle
            className="btn btn-light"
            style={{ background: "none", border: "none" }}
          >
            <svg className="bi pe-none" width={20} height={20} fill="#007AFF">
              <use xlinkHref={`${bootstrapIcons}#three-dots-vertical`} />
            </svg>
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item as={Link} to={`/orders/detail/${order.id}`}>
              View
            </Dropdown.Item>
            <Dropdown.Item as={Link} to={`/orders/edit/${order.id}`}>
              Edit
            </Dropdown.Item>
            <Dropdown.Item
              as="a"
              href="#"
              onClick={async (event) => {
                event.preventDefault();
                if (
                  confirm("Are you sure you want to delete this order?") &&
                  order.id
                ) {
                  try {
                    await orderAPI.delete(order.id);
                    onRemove(order.id);
                    toast.success("Successfully deleted.");
                  } catch (error: any) {
                    toast.error(
                      error.message || "Failed to delete order.",
                      { duration: 6000 }
                    );
                  }
                }
              }}
            >
              Delete
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </td>
    </tr>
  );
}

export default OrderRow;