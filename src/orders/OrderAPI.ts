import { type IOrder } from "./IOrder";
import { BASE_URL, checkStatus, parseJSON } from "../utility/fetchUtilities";

const url = `${BASE_URL}/orders`;

export const orderAPI = {
  list(status?: string): Promise<IOrder[]> {
    const query = status ? `?status=${status}` : "";
    return fetch(`${url}${query}`).then(checkStatus).then(parseJSON);
  },

  find(id: number): Promise<IOrder> {
    return fetch(`${url}/${id}`).then(checkStatus).then(parseJSON);
  },

  post(order: IOrder): Promise<IOrder> {
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    })
      .then(checkStatus)
      .then(parseJSON);
  },

  put(order: IOrder): Promise<IOrder> {
    return fetch(`${url}/${order.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    })
      .then(checkStatus)
      .then(parseJSON);
  },

  delete(id: number): Promise<void> {
    return fetch(`${url}/${id}`, {
      method: "DELETE",
    })
      .then(checkStatus)
      .then(() => undefined);
  },

  startPreparing(id: number): Promise<IOrder> {
    return fetch(`${url}/${id}/startpreparing`, { method: "PUT" })
      .then(checkStatus)
      .then(parseJSON);
  },

  markReady(id: number): Promise<IOrder> {
    return fetch(`${url}/${id}/markready`, { method: "PUT" })
      .then(checkStatus)
      .then(parseJSON);
  },

  markServed(id: number): Promise<IOrder> {
    return fetch(`${url}/${id}/markserved`, { method: "PUT" })
      .then(checkStatus)
      .then(parseJSON);
  },

  cancel(id: number, cancellationReason: string): Promise<IOrder> {
    return fetch(`${url}/${id}/cancel`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cancellationReason),
    })
      .then(checkStatus)
      .then(parseJSON);
  },

  deleteOrderItem(orderId: number, orderItemId: number): Promise<void> {
    return fetch(`${url}/${orderId}/orderitems/${orderItemId}`, {
      method: "DELETE",
    })
      .then(checkStatus)
      .then(() => undefined);
  },
};

export default orderAPI;