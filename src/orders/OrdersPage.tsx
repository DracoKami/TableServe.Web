// src/orders/OrdersPage.tsx
import { useEffect, useState, SyntheticEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { IOrder } from "./IOrder";
import { orderAPI } from "./OrderAPI";
import OrderRow from "./OrderRow";

function OrdersPage() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();

  async function loadOrders() {
    try {
      const data = await orderAPI.list(searchParams.get("status") ?? undefined);
      setOrders(data);
    } catch (error: any) {
      toast.error(error.message || "Failed to load orders.", { duration: 6000 });
    }
  }

  function removeOrder(deletedId: number) {
    setOrders((prevOrders) => prevOrders.filter((o) => o.id !== deletedId));
  }

  useEffect(() => {
    loadOrders();
  }, [searchParams.get("status")]);

  function handleStatusChange(event: SyntheticEvent) {
    setSearchParams({ status: (event.target as HTMLSelectElement).value });
  }

  return (
    <section className="content container-fluid px-4 py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Orders</h2>
        <Link to="/orders/create" className="btn btn-primary">
          Add Order
        </Link>
      </div>

      <select
        id="status"
        className="form-select w-auto mb-3"
        value={searchParams.get("status") ?? ""}
        onChange={handleStatusChange}
      >
        <option value="">All</option>
        <option value="PLACED">Placed</option>
        <option value="PREPARING">Preparing</option>
        <option value="READY">Ready</option>
        <option value="SERVED">Served</option>
        <option value="CANCELLED">Cancelled</option>
      </select>

      <table className="table table-hover w-100 rounded-4">
        <thead>
          <tr>
            <th scope="col">Order #</th>
            <th scope="col">Table</th>
            <th scope="col">Notes</th>
            <th scope="col">Status</th>
            <th scope="col">Total</th>
            <th scope="col">Staff</th>
            <th scope="col">Ordered At</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <OrderRow key={order.id} order={order} onRemove={removeOrder} />
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default OrdersPage;