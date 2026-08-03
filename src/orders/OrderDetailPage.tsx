import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Modal } from "react-bootstrap";
import { useForm, SubmitHandler } from "react-hook-form";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { IOrder } from "./IOrder";
import { IOrderItem } from "./IOrderItem";
import { orderItemAPI } from "./OrderItemAPI";
import { orderAPI } from "./OrderAPI";
import { getTextBackgroundByStatus, money } from "../utility/formatUtilities";
import { useStaffContext } from "../App";

interface ICancelForm {
  cancellationReason: string | undefined;
}

function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<IOrder | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const { staff } = useStaffContext();

  const isOwnOrder = order?.staffId === staff?.id;
  const canCancel = isOwnOrder || staff?.isManager;

  // Cancel Modal State
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const openCancel = () => setIsCancelOpen(true);
  const closeCancel = () => setIsCancelOpen(false);

  // Delete Item Modal State
  const [itemToDelete, setItemToDelete] = useState<IOrderItem | undefined>(
    undefined
  );

  const handleShowDeleteItemModal = (orderItem: IOrderItem) => {
    setItemToDelete(orderItem);
  };

  const handleCloseDeleteItemModal = () => {
    setItemToDelete(undefined);
  };

  const handleConfirmDeleteItem = async () => {
    if (!itemToDelete?.id || !order?.id) return;
    try {
      setLoading(true);
      await orderItemAPI.delete(itemToDelete.id);
      handleCloseDeleteItemModal();
      await loadOrder();
    } catch (error) {
      console.error("Failed to delete order item:", error);
    } finally {
      setLoading(false);
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ICancelForm>({
    defaultValues: async () => ({ cancellationReason: undefined }),
  });

  async function loadOrder() {
    if (!id) return;
    setLoading(true);
    try {
      const data = await orderAPI.find(Number(id));
      setOrder(data);
    } catch (error) {
      console.error("Failed to load order:", error);
    } finally {
      setLoading(false);
    }
  }

  // Workflow Handlers
  async function startPreparing() {
    if (!order?.id) return;
    setLoading(true);
    try {
      await orderAPI.startPreparing(order.id);
      await loadOrder();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function markReady() {
    if (!order?.id) return;
    setLoading(true);
    try {
      await orderAPI.markReady(order.id);
      await loadOrder();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function markServed() {
    if (!order?.id) return;
    setLoading(true);
    try {
      await orderAPI.markServed(order.id);
      await loadOrder();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const saveCancel: SubmitHandler<ICancelForm> = async (form) => {
    if (!order?.id || !form.cancellationReason) return;
    try {
      await orderAPI.cancel(order.id, form.cancellationReason);
      setIsCancelOpen(false);
      await loadOrder();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadOrder();
  }, [id]);

  return (
    <section className="content container-fluid px-4 py-4">
      {/* Cancel Reason Modal */}
      <Modal show={isCancelOpen} onHide={closeCancel}>
        <Modal.Header closeButton>
          <Modal.Title>Cancel Order</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit(saveCancel)}>
            <div className="mb-3">
              <label className="form-label" htmlFor="cancellationReason">
                Cancellation Reason
              </label>
              <textarea
                {...register("cancellationReason", {
                  required: "Cancellation reason is required",
                })}
                className={`form-control ${
                  errors?.cancellationReason && "is-invalid"
                }`}
                id="cancellationReason"
                rows={6}
              ></textarea>
              <div className="invalid-feedback">
                {errors?.cancellationReason?.message}
              </div>
            </div>
            <div className="d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={closeCancel}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Confirm
              </button>
            </div>
          </form>
        </Modal.Body>
      </Modal>

      {/* Delete Item Confirmation Modal */}
      <Modal show={!!itemToDelete} onHide={handleCloseDeleteItemModal}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Item</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete{" "}
          <strong>{itemToDelete?.menuItem?.name || "this item"}</strong> from the order?
        </Modal.Body>
        <Modal.Footer>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={handleCloseDeleteItemModal}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleConfirmDeleteItem}
          >
            Delete
          </button>
        </Modal.Footer>
      </Modal>

      {/* Heading Row with Conditional Status-Driven Buttons */}
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
<div className="d-flex align-items-center gap-3">
          <h2>Order #{order?.id ?? ""}</h2>
          {order && (
            <Link
              to={`/orders/edit/${order.id}`}
              className="btn btn-outline-secondary btn-sm"
              title="Edit Order"
            >
              <svg className="bi pe-none" width={16} height={16} fill="currentColor">
                <use xlinkHref={`${bootstrapIcons}#pencil`} />
              </svg>
            </Link>
          )}
        </div>

        <div className="d-flex justify-content-end gap-2">
          {order?.status === "PLACED" && (
            <button className="btn btn-primary" onClick={startPreparing}>
              Start Preparing
            </button>
          )}
          {order?.status === "PREPARING" && (
            <>
              <button className="btn btn-primary" onClick={markReady}>
                Mark Ready
              </button>
              <button
                className="btn btn-outline-danger"
                onClick={openCancel}
                disabled={!canCancel}
              >
                Cancel Order
              </button>
            </>
          )}
          {order?.status === "READY" && (
            <button className="btn btn-primary" onClick={markServed}>
              Mark Served
            </button>
          )}
        </div>
      </div>

      {loading && <p>Loading…</p>}

      {!loading && order && (
        <>
          <div className="bg-light p-4 rounded-4">
            <div className="mb-3">
              <span
                className={`badge fs-6 ${getTextBackgroundByStatus(
                  order.status
                )}`}
              >
                {order.status}
              </span>
            </div>

            <dl className="row">
              <dt className="col-sm-3">Table</dt>
              <dd className="col-sm-9">{order.tableNumber}</dd>

              <dt className="col-sm-3">Staff</dt>
              <dd className="col-sm-9">
                {order.staff?.firstName} {order.staff?.lastName}
              </dd>

              <dt className="col-sm-3">Notes</dt>
              <dd className="col-sm-9">{order.notes || "—"}</dd>

              {order.cancellationReason && (
                <>
                  <dt className="col-sm-3 text-danger">Cancellation Reason</dt>
                  <dd className="col-sm-9 text-danger">
                    {order.cancellationReason}
                  </dd>
                </>
              )}
            </dl>
          </div>

          {/* Order Items Table */}
          <div className="card p-4 mt-5">
            <h5 className="card-title mb-3">Order Items</h5>
            <table className="table w-75 align-middle">
              <thead>
                <tr>
                  <th>Menu Item</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Notes</th>
                  <th>Amount</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {order.orderItems?.map((orderItem) => (
                  <tr key={orderItem.id}>
                    <td>{orderItem.menuItem?.name}</td>
                    <td>{money(orderItem.menuItem?.price ?? 0)}</td>
                    <td>{orderItem.quantity}</td>
                    <td className="text-body-secondary small">
                      {orderItem.notes || "—"}
                    </td>
                    <td>
                      {money(
                        (orderItem.menuItem?.price ?? 0) * orderItem.quantity
                      )}
                    </td>
                    <td>
                      <div className="d-flex gap-2 justify-content-end">
                        <Link
                          to={`/orders/detail/${order.id}/orderitem/edit/${orderItem.id}`}
                          className="btn btn-outline-secondary btn-sm border-0 p-1"
                          title="Edit"
                        >
                          <svg
                            className="bi pe-none"
                            width={16}
                            height={16}
                            fill="currentColor"
                          >
                            <use xlinkHref={`${bootstrapIcons}#pencil`} />
                          </svg>
                        </Link>

                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm border-0 p-1"
                          title="Delete"
                          onClick={() => handleShowDeleteItemModal(orderItem)}
                        >
                          <svg
                            className="bi pe-none"
                            width={16}
                            height={16}
                            fill="currentColor"
                          >
                            <use xlinkHref={`${bootstrapIcons}#trash`} />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>
                    <Link
                      to={`/orders/detail/${order.id}/orderitem/create`}
                      className="btn btn-outline-primary"
                    >
                      Add Order Item
                    </Link>
                  </td>
                  <td />
                  <td />
                  <td className="fw-bold">{money(order.total ?? 0)}</td>
                  <td />
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        </>
      )}
    </section>
  );
}

export default OrderDetailPage;