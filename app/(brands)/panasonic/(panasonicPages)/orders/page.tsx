// import Order, { iOrder } from "@/models/Order";
// import dbConnect from "@/lib/dbConnect";
import dbConnect from "@/app/lib/dbConnect";
import Order, { iOrder } from "@/app/lib/models/Orders";
import OrderRow from "./components/OrderRow";
// import OrderRow from "./OrderRow";

export default async function AdminOrdersPage() {
  await dbConnect();
  // Fetch orders, sorted by most recent
  const orders: iOrder[] = await Order.find({}).sort({ createdAt: -1 }).lean();
  console.log(orders);

  return (
    <div className="p-6 bg-gray-50 min-h-screen pt-24">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Order Management</h1>
          <p className="text-gray-600">
            Monitor and update customer deliveries
          </p>
        </header>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                  <th className="px-6 py-4 font-semibold">Order Details</th>
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold">Total</th>
                  <th className="px-6 py-4 font-semibold">Payment</th>
                  <th className="px-6 py-4 font-semibold">Delivery Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <OrderRow
                    key={order.orderId}
                    order={JSON.parse(JSON.stringify(order))}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
