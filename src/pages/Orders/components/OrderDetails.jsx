import React from "react";
import { Share2, Clock, CircleCheck, CircleX, Info, User, MapPin, Phone, Package } from "lucide-react";

const OrderDetails = ({ order }) => {
  if (!order) {
    return (
      <div className="rounded-xl bg-white shadow-lg p-6">
        <div className="text-center text-gray-500">
          Select an order to view details
        </div>
      </div>
    );
  }

  // Choose badge colors by status
  const getStatusClasses = (status) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-50 border border-emerald-200 text-emerald-700";
      case "Processing":
        return "bg-indigo-50 border border-indigo-200 text-indigo-700";
      case "Canceled":
      case "Cancelled":
        return "bg-red-50 border border-red-200 text-red-700";
      case "Pending":
      default:
        return "bg-amber-50 border border-amber-200 text-amber-600";
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case "Processing":
        return <Clock size={16} />;
      case "Completed":
        return <CircleCheck size={16} />;
      case "Canceled":
      case "Cancelled":
        return <CircleX size={16} />;
      case "Pending":
      default:
        return <Info size={16} />;
    }
  };

  return (
    <div className="rounded-xl bg-white shadow-lg p-6">
      {/* Order Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-gray-800">{order.id}</h3>
            <span
              className={`px-3 py-1 flex items-center rounded-full text-xs font-medium ${getStatusClasses(
                order.status
              )}`}
            >
              <span className="mr-1">{getStatusIcon(order.status)}</span>
              {order.status}
            </span>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <span className="mr-2"><Clock size={16} /></span>
            {order.date} {order.time}
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Total Amount</div>
          <div className="text-xl font-bold text-gray-800">
            ${order.totalAmount}
          </div>
        </div>
      </div>

      {/* Order Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-4">
          {/* Customer Information */}
          <div className="rounded-lg bg-white border border-gray-200 p-4">
            <div className="flex items-center mb-3">
              <span className="mr-2 text-gray-600"><User size={16} /></span>
              <h4 className="font-medium text-gray-700">
                Customer Information
              </h4>
            </div>
            <div className="space-y-2">
              <div>
                <div className="font-semibold text-gray-800 text-base">
                  {order.customer.name}
                </div>
              </div>
              <div>
                <div className="text-gray-600 flex items-center">
                  <span className="mr-2"><Phone size={16} /></span>
                  {order.customer.phone}
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Location */}
          <div className="rounded-lg bg-white border border-gray-200 p-4">
            <div className="flex items-center mb-3">
              <span className="mr-2 text-gray-600"><MapPin size={16} /></span>
              <h4 className="font-medium text-gray-700">Delivery Location</h4>
            </div>
            <div className="text-gray-800">{order.deliveryLocation}</div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          {/* Order Items */}
          <div className="rounded-lg bg-white border border-gray-200 p-4">
            <div className="flex items-center mb-3">
              <span className="mr-2 text-gray-600"><Package size={16} /></span>
              <h4 className="font-medium text-gray-700">Order Items</h4>
            </div>
            <div className="space-y-3 ml-6">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between items-start">
                  <div className="flex items-start">
                    <span className="mr-2 text-gray-600 mt-1"><Package size={16} /></span>
                    <div>
                      <div className="font-medium text-gray-800">
                        {item.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </div>
                    </div>
                  </div>
                  <div className="font-medium text-gray-800">${item.price}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-6">
        <button className="bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-md text-sm">
          <span>
            <Share2 size={14} />
          </span>
          Share Order
        </button>
      </div>
    </div>
  );
};

export default OrderDetails;
