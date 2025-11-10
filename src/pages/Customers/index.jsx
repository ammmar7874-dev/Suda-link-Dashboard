import React, { useState } from "react";
import DashboardLayout from "../DashboardLayout";
import Sidebar from "../../components/Sidebar";
import CustomerManagement from "./components/CustomerManagement";
import LoyaltyLevels from "./components/LoyaltyLevels";
import CustomerDetails from "./components/CustomerDetails";
import AssignCouponModal from "./components/AssignCouponModal";
import { useNavigate } from "react-router-dom";

// Sample customers data
const sampleCustomers = [
  {
    id: 1,
    rank: 1,
    name: "Youssef Omer",
    email: "youssef.omer@email.com",
    phone: "+249 94 678 9012",
    memberSince: "2/28/2023",
    loyaltyLevel: "Platinum",
    totalPurchases: "4120.90",
    totalOrders: 32,
    activeCoupons: 0,
  },
  {
    id: 2,
    rank: 2,
    name: "Amina Hassan",
    email: "amina.hassan@email.com",
    phone: "+249 91 234 5678",
    memberSince: "3/15/2023",
    loyaltyLevel: "Gold",
    totalPurchases: "2150.50",
    totalOrders: 18,
    activeCoupons: 2,
  },
  {
    id: 3,
    rank: 3,
    name: "Mohamed Ali",
    email: "mohamed.ali@email.com",
    phone: "+249 92 345 6789",
    memberSince: "4/10/2023",
    loyaltyLevel: "Silver",
    totalPurchases: "850.75",
    totalOrders: 12,
    activeCoupons: 1,
  },
  {
    id: 4,
    rank: 4,
    name: "Fatima Ahmed",
    email: "fatima.ahmed@email.com",
    phone: "+249 93 456 7890",
    memberSince: "5/22/2023",
    loyaltyLevel: "Silver",
    totalPurchases: "650.25",
    totalOrders: 8,
    activeCoupons: 0,
  },
  {
    id: 5,
    rank: 5,
    name: "Omar Khalil",
    email: "omar.khalil@email.com",
    phone: "+249 94 567 8901",
    memberSince: "6/5/2023",
    loyaltyLevel: "Silver",
    totalPurchases: "420.30",
    totalOrders: 6,
    activeCoupons: 1,
  },
  {
    id: 6,
    rank: 6,
    name: "Sarah Mohamed",
    email: "sarah.mohamed@email.com",
    phone: "+249 95 678 9012",
    memberSince: "7/18/2023",
    loyaltyLevel: "Silver",
    totalPurchases: "320.15",
    totalOrders: 4,
    activeCoupons: 0,
  },
];

const Customers = () => {
  const [selected, setSelected] = useState("customers");
  const [selectedCustomer, setSelectedCustomer] = useState(sampleCustomers[0]);
  const [openAssign, setOpenAssign] = useState(false);
  const navigate = useNavigate();

  const handleSelect = (tab) => {
    setSelected(tab);
    if (tab === "dashboard") navigate("/dashboard");
    else if (tab === "products") navigate("/products");
    else if (tab === "orders") navigate("/orders");
    else if (tab === "customers") navigate("/customers");
  };

  const handleOpenAssign = (customer) => {
    setSelectedCustomer(customer);
    setOpenAssign(true);
  };

  const handleAssign = (payload) => {
    // Here you can call API to create coupon; we just log for now
    console.log("Assign coupon:", payload);
  };

  return (
    <DashboardLayout
      sidebar={<Sidebar selected={selected} onSelect={handleSelect} />}
    >
      <div className="p-2 md:p-6">
        {/* Customer Management Header */}
        <CustomerManagement totalCustomers={sampleCustomers.length} />

        {/* Loyalty Levels */}
        <LoyaltyLevels />

        {/* Customers List */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-700 mb-4">
            All Customers ({sampleCustomers.length})
          </h2>
        </div>

        {/* Customer Details Cards */}
        <div className="space-y-6">
          {sampleCustomers.map((customer) => (
            <CustomerDetails
              key={customer.id}
              customer={customer}
              onAssign={() => handleOpenAssign(customer)}
            />
          ))}
        </div>
      </div>

      <AssignCouponModal
        open={openAssign}
        onClose={() => setOpenAssign(false)}
        onAssign={handleAssign}
        customer={selectedCustomer}
      />
    </DashboardLayout>
  );
};

export default Customers;
