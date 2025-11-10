import React, { useState, useMemo, useEffect } from "react";
import DashboardLayout from "../DashboardLayout";
import Sidebar from "../../components/Sidebar";
import OrderManagement from "./components/OrderManagement";
import OrderDetails from "./components/OrderDetails";
import { useNavigate } from "react-router-dom";
import { ChevronDown, ChevronUp, MapPin } from "lucide-react";

// Sample orders data with ZIP codes in shipping details
const sampleOrders = [
  {
    id: "ORD-001",
    status: "Pending",
    date: "2024-01-15",
    time: "10:30 AM",
    totalAmount: "121.97",
    customer: {
      name: "Ahmed Hassan",
      phone: "+249 91 234 5678",
    },
    deliveryLocation: "Al-Riyadh Street, Block 5, Khartoum",
    shipping: {
      city: "Khartoum",
      zipCode: "11111",
      address: "Al-Riyadh Street, Block 5",
    },
    items: [
      {
        name: "Wireless Headphones",
        quantity: 1,
        price: "89.99",
      },
      {
        name: "Phone Case",
        quantity: 2,
        price: "31.98",
      },
    ],
  },
  {
    id: "ORD-002",
    status: "Completed",
    date: "2024-01-14",
    time: "2:15 PM",
    totalAmount: "67.50",
    customer: {
      name: "Fatima Ali",
      phone: "+249 92 345 6789",
    },
    deliveryLocation: "Al-Manshiya, Building 12, Khartoum",
    shipping: {
      city: "Khartoum",
      zipCode: "11112",
      address: "Al-Manshiya, Building 12",
    },
    items: [
      {
        name: "Smart Watch Pro",
        quantity: 1,
        price: "67.50",
      },
    ],
  },
  {
    id: "ORD-003",
    status: "Processing",
    date: "2024-01-13",
    time: "9:45 AM",
    totalAmount: "45.99",
    customer: {
      name: "Omar Mohamed",
      phone: "+249 93 456 7890",
    },
    deliveryLocation: "Al-Sahafa, Street 8, Khartoum",
    shipping: {
      city: "Khartoum",
      zipCode: "11113",
      address: "Al-Sahafa, Street 8",
    },
    items: [
      {
        name: "Cotton T-Shirt Pack",
        quantity: 3,
        price: "45.99",
      },
    ],
  },
  {
    id: "ORD-004",
    status: "Cancelled",
    date: "2024-01-13",
    time: "9:45 AM",
    totalAmount: "48.99",
    customer: {
      name: "Ali Mohamed",
      phone: "+249 93 456 7890",
    },
    deliveryLocation: "Al-Sahafa, Street 8, Khartoum",
    shipping: {
      city: "Khartoum",
      zipCode: "11113",
      address: "Al-Sahafa, Street 8",
    },
    items: [
      {
        name: "Cotton T-Shirt Pack",
        quantity: 3,
        price: "45.99",
      },
    ],
  },
  {
    id: "ORD-005",
    status: "Pending",
    date: "2024-01-12",
    time: "11:20 AM",
    totalAmount: "89.50",
    customer: {
      name: "Sara Ibrahim",
      phone: "+249 94 567 8901",
    },
    deliveryLocation: "Main Street, Area 15, Port Sudan",
    shipping: {
      city: "Port Sudan",
      zipCode: "22221",
      address: "Main Street, Area 15",
    },
    items: [
      {
        name: "Laptop Stand",
        quantity: 1,
        price: "89.50",
      },
    ],
  },
  {
    id: "ORD-006",
    status: "Completed",
    date: "2024-01-11",
    time: "3:45 PM",
    totalAmount: "125.00",
    customer: {
      name: "Mohamed Ahmed",
      phone: "+249 95 678 9012",
    },
    deliveryLocation: "Coastal Road, Zone 3, Port Sudan",
    shipping: {
      city: "Port Sudan",
      zipCode: "22222",
      address: "Coastal Road, Zone 3",
    },
    items: [
      {
        name: "Gaming Mouse",
        quantity: 2,
        price: "125.00",
      },
    ],
  },
];

// Utility function to extract City and ZIP from order shipping details
const getCityAndZip = (order) => {
  // If order has shipping object with city and zipCode, use those
  if (order.shipping && order.shipping.city && order.shipping.zipCode) {
    return {
      city: order.shipping.city,
      zipCode: order.shipping.zipCode,
    };
  }
  
  // Fallback: try to parse from deliveryLocation
  // Format: "Address, City" or "Address, ZIP, City"
  const location = order.deliveryLocation || "";
  const parts = location.split(",").map((p) => p.trim());
  
  // Last part is usually the city
  const city = parts[parts.length - 1] || "Unknown";
  
  // Try to find ZIP code (usually numeric 5-digit code)
  const zipMatch = location.match(/\b\d{5}\b/);
  const zipCode = zipMatch ? zipMatch[0] : "N/A";
  
  return { city, zipCode };
};

// Group orders by City, then by ZIP code
const groupOrdersByCityAndZip = (orders) => {
  const grouped = {};
  
  orders.forEach((order) => {
    const { city, zipCode } = getCityAndZip(order);
    
    if (!grouped[city]) {
      grouped[city] = {};
    }
    
    if (!grouped[city][zipCode]) {
      grouped[city][zipCode] = [];
    }
    
    grouped[city][zipCode].push(order);
  });
  
  return grouped;
};

const Orders = () => {
  const [selected, setSelected] = useState("orders");
  const [selectedOrder, setSelectedOrder] = useState(sampleOrders[0]);
  const navigate = useNavigate();
  
  // State for managing expanded/collapsed sections
  const [expandedCities, setExpandedCities] = useState({});
  const [expandedZips, setExpandedZips] = useState({});

  // Group orders by City and ZIP
  const groupedOrders = useMemo(() => {
    return groupOrdersByCityAndZip(sampleOrders);
  }, []);

  // Initialize all cities and ZIPs as expanded by default
  useEffect(() => {
    const cities = {};
    const zips = {};
    
    Object.keys(groupedOrders).forEach((city) => {
      cities[city] = true;
      Object.keys(groupedOrders[city]).forEach((zip) => {
        zips[`${city}-${zip}`] = true;
      });
    });
    
    setExpandedCities(cities);
    setExpandedZips(zips);
  }, [groupedOrders]);

  const handleSelect = (tab) => {
    setSelected(tab);
    if (tab === "dashboard") navigate("/dashboard");
    else if (tab === "products") navigate("/products");
    else if (tab === "orders") navigate("/orders");
    else if (tab === "customers") navigate("/customers");
  };

  const handleManageOrders = () => {
    console.log("Manage orders clicked");
    // Add your order management logic here
  };

  const toggleCity = (city) => {
    setExpandedCities((prev) => ({
      ...prev,
      [city]: !prev[city],
    }));
  };

  const toggleZip = (city, zip) => {
    const key = `${city}-${zip}`;
    setExpandedZips((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Calculate total orders count
  const totalOrdersCount = sampleOrders.length;

  return (
    <DashboardLayout
      sidebar={<Sidebar selected={selected} onSelect={handleSelect} />}
    >
      <div className="p-2 md:p-6">
        {/* Order Management Header */}
        <OrderManagement
          totalOrders={totalOrdersCount}
          onManageOrders={handleManageOrders}
        />

        {/* Orders List */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-700 mb-4">
            All Orders ({totalOrdersCount}) - Grouped by City & ZIP Code
          </h2>
        </div>

        {/* Grouped Order Details Cards */}
        <div className="space-y-4">
          {Object.keys(groupedOrders)
            .sort()
            .map((city) => {
              const cityOrders = groupedOrders[city];
              const cityOrderCount = Object.values(cityOrders).reduce(
                (sum, zipOrders) => sum + zipOrders.length,
                0
              );
              const isCityExpanded = expandedCities[city] !== false;

              return (
                <div
                  key={city}
                  className="rounded-xl bg-white shadow-lg border border-gray-200 overflow-hidden"
                >
                  {/* City Header */}
                  <button
                    onClick={() => toggleCity(city)}
                    className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className="text-indigo-600" size={20} />
                      <div className="text-left">
                        <h3 className="text-lg font-bold text-gray-800">
                          {city}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {cityOrderCount} order{cityOrderCount !== 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                    {isCityExpanded ? (
                      <ChevronUp className="text-gray-600" size={20} />
                    ) : (
                      <ChevronDown className="text-gray-600" size={20} />
                    )}
                  </button>

                  {/* ZIP Code Groups */}
                  {isCityExpanded && (
                    <div className="p-4 space-y-4">
                      {Object.keys(cityOrders)
                        .sort()
                        .map((zip) => {
                          const zipOrders = cityOrders[zip];
                          const zipKey = `${city}-${zip}`;
                          const isZipExpanded = expandedZips[zipKey] !== false;

                          return (
                            <div
                              key={zip}
                              className="rounded-lg border border-gray-200 bg-gray-50 overflow-hidden"
                            >
                              {/* ZIP Header */}
                              <button
                                onClick={() => toggleZip(city, zip)}
                                className="w-full flex items-center justify-between p-3 bg-white hover:bg-gray-50 transition-colors"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium text-gray-500">
                                    ZIP Code:
                                  </span>
                                  <span className="text-base font-semibold text-gray-800">
                                    {zip}
                                  </span>
                                  <span className="text-sm text-gray-500">
                                    ({zipOrders.length} order
                                    {zipOrders.length !== 1 ? "s" : ""})
                                  </span>
                                </div>
                                {isZipExpanded ? (
                                  <ChevronUp className="text-gray-600" size={18} />
                                ) : (
                                  <ChevronDown className="text-gray-600" size={18} />
                                )}
                              </button>

                              {/* Orders in this ZIP */}
                              {isZipExpanded && (
                                <div className="p-4 space-y-4 bg-white">
                                  {zipOrders.map((order) => (
                                    <OrderDetails key={order.id} order={order} />
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Orders;
