import OrderForm from "./OrderForm";

function OrderCreatePage() {
  return (
    <section className="content container-fluid px-4 py-4">
      <h2 className="mb-4">Create Order</h2>
      <OrderForm />
    </section>
  );
}

export default OrderCreatePage;