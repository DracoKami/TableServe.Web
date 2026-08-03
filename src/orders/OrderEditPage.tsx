import OrderForm from "./OrderForm";

function OrderEditPage() {
  return (
    <section className="content container-fluid px-4 py-4">
      <h2 className="mb-4">Edit Order</h2>
      <OrderForm />
    </section>
  );
}

export default OrderEditPage;