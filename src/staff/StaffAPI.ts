// src/staff/StaffAPI.ts
import { type IStaff } from "./IStaff";

const url = "http://localhost:5135/api/Staff"; // Adjust port/URL if needed

export const staffAPI = {
  async list(): Promise<IStaff[]> {
    const response = await fetch(url);
    return response.json();
  },

  async find(id: number): Promise<IStaff> {
    const response = await fetch(`${url}/${id}`);
    return response.json();
  },

  async post(staff: IStaff): Promise<IStaff> {
    const response = await fetch(url, {
      method: "POST",
      body: JSON.stringify(staff),
      headers: { "Content-Type": "application/json" },
    });
    return response.json();
  },

  async put(staff: IStaff): Promise<IStaff> {
    const response = await fetch(`${url}/${staff.id}`, {
      method: "PUT",
      body: JSON.stringify(staff),
      headers: { "Content-Type": "application/json" },
    });
    return response.json();
  },

  async delete(id: number): Promise<void> {
    await fetch(`${url}/${id}`, {
      method: "DELETE",
    });
  },
};

export default staffAPI;