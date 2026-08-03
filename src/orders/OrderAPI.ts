import { type IOrder } from "./IOrder";

const url = "http://localhost:5135/api/orders"; // Adjust port if needed

export const orderAPI = {
  async list(status?: string): Promise<IOrder[]> {
    const query = status ? `?status=${status}` : "";
    const response = await fetch(`${url}${query}`);
    return response.json();
  },

  async find(id: number): Promise<IOrder> {
    const response = await fetch(`${url}/${id}`);
    return response.json();
  },

  async post(order: IOrder): Promise<IOrder> {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });
    if (!response.ok) throw new Error("Failed to create order");
    return response.json();
  },

  async put(order: IOrder): Promise<IOrder> {
    const response = await fetch(`${url}/${order.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });
    if (!response.ok) throw new Error("Failed to update order");
    return response.json();
  },

  async delete(id: number): Promise<void> {
    await fetch(`${url}/${id}`, {
      method: "DELETE",
    });
  },

  startPreparing(id: number) {
    return fetch(`${url}/${id}/startpreparing`, { method: "PUT" });
  },

  markReady(id: number) {
    return fetch(`${url}/${id}/markready`, { method: "PUT" });
  },

  markServed(id: number) {
    return fetch(`${url}/${id}/markserved`, { method: "PUT" });
  },

  cancel(id: number, cancellationReason: string) {
    return fetch(`${url}/${id}/cancel`, {
      method: "PUT",
      body: JSON.stringify(cancellationReason),
      headers: { "Content-Type": "application/json" },
    });
  },

  async deleteOrderItem(orderId: number, orderItemId: number): Promise<void> {
    await fetch(`${url}/${orderId}/orderitems/${orderItemId}`, {
      method: "DELETE",
    });
  },
};

export default orderAPI;