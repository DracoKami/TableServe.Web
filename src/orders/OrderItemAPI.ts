import { IOrderItem } from "./IOrderItem";
import { BASE_URL, checkStatus, parseJSON } from "../utility/fetchUtilities";

const url = `${BASE_URL}/orderitems`;

export const orderItemAPI = {
  find(id: number): Promise<IOrderItem> {
    return fetch(`${url}/${id}`)
      .then(checkStatus)
      .then(parseJSON);
  },

  post(orderItem: IOrderItem): Promise<IOrderItem> {
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderItem),
    })
      .then(checkStatus)
      .then(parseJSON);
  },

  put(orderItem: IOrderItem): Promise<IOrderItem> {
    return fetch(`${url}/${orderItem.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderItem),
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
};

export default orderItemAPI;