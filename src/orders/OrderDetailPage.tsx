// src/orders/OrderDetailPage.tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Modal } from "react-bootstrap";
import { useForm, SubmitHandler } from "react-hook-form";
import { type IOrder } from "./IOrder";
import { orderAPI } from "./OrderAPI";
import { getTextBackgroundByStatus } from "../utility/formatUtilities";

interface ICancelForm {
  cancellationReason: string | undefined;
}

function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<IOrder | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  // Modal State
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const openCancel = () => setIsCancelOpen(true);
  const closeCancel = () => setIsCancelOpen(false);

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

      {/* Heading Row with Conditional Status-Driven Buttons */}
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
        <h2>Order #{order?.id ?? ""}</h2>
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
              <button className="btn btn-outline-danger" onClick={openCancel}>
                Cancel Order
              </button>
            </>
          )}
          {order?.status === "READY" && (
            <button className="btn btn-primary" onClick={markServed}>
              Mark Served
            </button>
          )}
          {/* SERVED and CANCELLED are terminal */}
        </div>
      </div>

      {loading && <p>Loading…</p>}

      {!loading && order && (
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
      )}
    </section>
  );
}

export default OrderDetailPage;