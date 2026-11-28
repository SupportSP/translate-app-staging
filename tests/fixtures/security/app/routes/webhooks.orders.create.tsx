// TEST ONLY: unverified webhook, remove after the security check test
// Isolated scanner fixture. All order data is synthetic.
const db = { order: { id: "fixture-order" } };

export function action() {
  return Response.json(db.order.id);
}
