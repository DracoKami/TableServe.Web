import { IStaff } from "../staff/IStaff";
import { IOrderItem } from "./IOrderItem"

export interface IOrder {
  id: number | undefined;
  tableNumber: number | undefined;
  notes: string | undefined;
  status: string;
  total: number;
  orderedAt: string;
  staffId: number | undefined;
  staff?: IStaff;
  cancellationReason?: string | undefined;
  orderItems?: IOrderItem[];
}