import { Search, SlidersHorizontal, ArrowDownAZ, X, Check } from "lucide-react";
import { useState, useEffect } from "react";

interface OrderFiltersProps {
  filter: {
    search: string;
    paymentStatus: string;
    deliveryStatus: string;
    deliveryMethod: string;
    region: string;
    userId: string;
    dateStart: string;
    dateEnd: string;
  };
  setFilter: (filter: any) => void;
  sort: {
    field: string;
    direction: string;
  };
  setSort: (sort: any) => void;
  activeFiltersCount: number;
  handleClearFilters: () => void;
}

export default function OrderFilters({
  filter,
  setFilter,
  sort,
  setSort,
  activeFiltersCount,
  handleClearFilters,
}: OrderFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [draftFilter, setDraftFilter] = useState(filter);

  // Sync draft filter when the actual filter is reset (e.g., via handleClearFilters in page.tsx)
  useEffect(() => {
    setDraftFilter(filter);
  }, [filter]);

  const handleApply = () => {
    setFilter(draftFilter);
    setShowFilters(false);
  };

  return (
    <div className="mb-6 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search Bar */}
        <div className="flex items-center w-full md:flex-1 border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-black bg-white px-3 py-2">
          <Search className="text-gray-400 w-5 h-5 min-w-[20px]" style={{ marginRight: '10px' }} />
          <input
            type="text"
            placeholder="Search by name, email, phone, or order ID..."
            className="w-full focus:outline-none bg-transparent"
            value={draftFilter.search}
            onChange={(e) => setDraftFilter({ ...draftFilter, search: e.target.value })}
            onKeyDown={(e) => { if (e.key === 'Enter') handleApply(); }}
          />
        </div>

        {/* Sort Dropdown */}
        <div className="flex w-full md:w-auto items-center gap-2">
          <ArrowDownAZ className="text-gray-500 w-5 h-5 hidden md:block" />
          <select
            className="w-full md:w-auto border border-gray-200 py-2 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-black appearance-none bg-white"
            style={{ paddingLeft: '12px' }}
            value={`${sort.field}-${sort.direction}`}
            onChange={(e) => {
              const [field, direction] = e.target.value.split('-');
              setSort({ field, direction });
            }}
          >
            <option value="createdAt-desc">Newest First</option>
            <option value="createdAt-asc">Oldest First</option>
            <option value="subTotal-desc">Highest Amount</option>
            <option value="subTotal-asc">Lowest Amount</option>
            <option value="updatedAt-desc">Recently Updated</option>
          </select>
        </div>

        {/* Filter Toggle Button */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex w-full md:w-auto items-center justify-center gap-2 px-4 py-2 rounded-xl border transition-colors ${showFilters || activeFiltersCount > 0
            ? 'bg-black text-white border-black'
            : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
            }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
        </button>
      </div>

      {/* Expandable Filters Panel */}
      {showFilters && (
        <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in slide-in-from-top-2">
          {/* Payment Status */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Payment Status</label>
            <select
              className="border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-black"
              value={draftFilter.paymentStatus}
              onChange={(e) => setDraftFilter({ ...draftFilter, paymentStatus: e.target.value })}
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          {/* Delivery Status */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Delivery Status</label>
            <select
              className="border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-black"
              value={draftFilter.deliveryStatus}
              onChange={(e) => setDraftFilter({ ...draftFilter, deliveryStatus: e.target.value })}
            >
              <option value="all">All Statuses</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
              <option value="awaiting pickup">Awaiting Pickup</option>
              <option value="picked up">Picked Up</option>
            </select>
          </div>

          {/* Delivery Method */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Delivery Method</label>
            <select
              className="border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-black"
              value={draftFilter.deliveryMethod}
              onChange={(e) => setDraftFilter({ ...draftFilter, deliveryMethod: e.target.value })}
            >
              <option value="all">All Methods</option>
              <option value="homeDelivery">Home Delivery</option>
              <option value="pickup">Pickup</option>
            </select>
          </div>

          {/* Region */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Region</label>
            <input
              type="text"
              placeholder="Filter by Region"
              className="border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-black"
              value={draftFilter.region}
              onChange={(e) => setDraftFilter({ ...draftFilter, region: e.target.value })}
            />
          </div>

          {/* User ID */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">User ID</label>
            <input
              type="text"
              placeholder="Filter by User ID"
              className="border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-black"
              value={draftFilter.userId}
              onChange={(e) => setDraftFilter({ ...draftFilter, userId: e.target.value })}
            />
          </div>

          {/* Date Start */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">From Date</label>
            <input
              type="date"
              className="border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-black"
              value={draftFilter.dateStart}
              onChange={(e) => setDraftFilter({ ...draftFilter, dateStart: e.target.value })}
            />
          </div>

          {/* Date End */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">To Date</label>
            <input
              type="date"
              className="border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-black"
              value={draftFilter.dateEnd}
              onChange={(e) => setDraftFilter({ ...draftFilter, dateEnd: e.target.value })}
            />
          </div>

          {/* Clear, Apply, and Close Actions */}
          <div className="flex items-end gap-2 lg:col-start-4">
            <button
              onClick={() => setShowFilters(false)}
              style={{ backgroundColor: '#dc2626' }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-white hover:opacity-90 rounded-lg transition-colors font-medium"
            >
              Close
            </button>
            <button
              onClick={handleApply}
              style={{ backgroundColor: '#2563eb' }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-white hover:opacity-90 rounded-lg transition-colors font-medium"
            >
              <Check className="w-4 h-4" />
              Apply
            </button>
            <button
              onClick={handleClearFilters}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-white bg-black hover:bg-gray-800 rounded-lg transition-colors font-medium"
            >
              <X className="w-4 h-4" />
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
