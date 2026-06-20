"use client";
import dbConnect from "@/app/lib/dbConnect";
import Order, { iOrder } from "@/app/lib/models/Orders";
import OrderRow from "./OrderRow";
import { useEffect, useState } from "react";
import { fetchUserDetails } from "@/app/lib/utils/fetchUserDetails";
import { Loader2, Search, SlidersHorizontal, ArrowDownAZ, X } from "lucide-react";
import { getUserSession } from "@/lib/utils/auth/session";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import OrderFilters from "./OrderFilters";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<iOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Filter and Sort states
  const [showFilters, setShowFilters] = useState(false);
  const [filter, setFilter] = useState({
    search: "",
    paymentStatus: "all",
    deliveryStatus: "all",
    deliveryMethod: "all",
    region: "",
    userId: "",
    dateStart: "",
    dateEnd: "",
  });

  const [sort, setSort] = useState({
    field: "createdAt",
    direction: "desc",
  });

  useEffect(() => {
    const fetchOrders = async () => {
      const user = await getUserSession();
      if (user.accountRole === "admin" || user.accountRole === "superAdmin") {
        // authorized
      } else if (user.accountRole === "user") {
        toast.error("You are not authorized to view this page");
        router.push("/panasonic");
        return;
      } else {
        toast.error("Sorry, you have to sign in first");
        router.push("/api/auth/signin");
        return;
      }

      const guestId = localStorage.getItem("guestId");
      const userId = localStorage.getItem("userId");

      let identifier = userId ? `userId=${userId}` : guestId ? `guestId=${guestId}` : "";
      if (!identifier) return;

      const params = new URLSearchParams(identifier);
      if (filter.search) params.append("search", filter.search);
      if (filter.paymentStatus !== "all") params.append("paymentStatus", filter.paymentStatus);
      if (filter.deliveryStatus !== "all") params.append("deliveryStatus", filter.deliveryStatus);
      if (filter.deliveryMethod !== "all") params.append("deliveryMethod", filter.deliveryMethod);
      if (filter.region) params.append("region", filter.region);
      if (filter.userId) params.append("filterUserId", filter.userId);
      if (filter.dateStart) params.append("dateStart", filter.dateStart);
      if (filter.dateEnd) params.append("dateEnd", filter.dateEnd);
      
      params.append("sortField", sort.field);
      params.append("sortDir", sort.direction);

      try {
        setLoading(true);
        const res = await fetch(`/api/orders?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          if (data) setOrders(data);
        }
      } catch (err) {
        console.error("Failed to load orders", err);
      } finally {
        setLoading(false);
      }
    };

    const handler = setTimeout(() => {
      fetchOrders();
    }, 400); // Debounce to prevent excessive API calls on keystrokes

    return () => clearTimeout(handler);
  }, [router, filter, sort]);

  const handleClearFilters = () => {
    setFilter({
      search: "",
      paymentStatus: "all",
      deliveryStatus: "all",
      deliveryMethod: "all",
      region: "",
      userId: "",
      dateStart: "",
      dateEnd: "",
    });
  };

  const activeFiltersCount = Object.entries(filter).filter(([key, val]) => {
    if (key === 'search') return false; // don't count search as a toggled filter
    if (val === 'all' || val === '') return false;
    return true;
  }).length;

  // We only show loading spinner on initial load, not during debounced refetches
  if (loading && orders.length === 0)
    return (
      <div className="w-full h-dvh flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    );

  return (
    <div className="p-4 md:p-8 bg-gray-100 min-h-screen pt-28">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 px-2 md:px-0">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
              Order Management
            </h1>
            <p className="text-sm md:text-base text-gray-500 mt-1">
              Monitor customer deliveries and update fulfillment status.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2 bg-black border border-gray-100 px-4 py-2 rounded-xl shadow-sm">
            <div className={`w-2 h-2 rounded-full ${loading ? 'bg-yellow-500 animate-pulse' : 'bg-green-500'}`} />
            <span className="text-sm font-bold text-gray-200">
              {orders.length} Orders Found
            </span>
          </div>
        </header>

        {/* Filters and Controls Section */}
        <OrderFilters
          filter={filter}
          setFilter={setFilter}
          sort={sort}
          setSort={setSort}
          activeFiltersCount={activeFiltersCount}
          handleClearFilters={handleClearFilters}
        />

        {/* Main Table Container */}
        <div className={`w-full md:bg-black md:rounded-2xl md:border md:border-gray-100 md:shadow-sm md:overflow-hidden transition-opacity duration-200 ${loading ? 'opacity-60' : 'opacity-100'}`}>
          {/* Unified Desktop Header */}
          <div className="hidden md:grid md:grid-cols-12 border-b border-gray-100 px-6 py-4">
            <span className="col-span-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-200">
              Order Details
            </span>
            <span className="col-span-3 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-200">
              Customer
            </span>
            <span className="col-span-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-200">
              Total
            </span>
            <span className="col-span-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-200">
              Payment
            </span>
            <span className="col-span-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-200">
              Delivery Status
            </span>
            <span className="col-span-1 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-200 text-right">
              Date
            </span>
          </div>

          {/* List Section */}
          <div className="flex flex-col relative">
            {orders.length > 0 ? (
              orders.map((order) => (
                <OrderRow
                  key={order.orderId}
                  // Ensure data is plain object for Client Component
                  order={JSON.parse(JSON.stringify(order))}
                />
              ))
            ) : (
              <div className="py-20 text-center bg-white rounded-2xl md:rounded-none">
                <div className="bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl">📦</span>
                </div>
                <p className="text-gray-500 font-medium mb-2">
                  No orders found.
                </p>
                {activeFiltersCount > 0 && (
                  <button 
                    onClick={handleClearFilters}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile-only Footer Stats */}
        <div className="mt-6 md:hidden px-2">
          <p className="text-[10px] text-center font-bold uppercase tracking-widest text-gray-200">
            End of List • {orders.length} Orders
          </p>
        </div>
      </div>
    </div>
  );
}

