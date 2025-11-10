import React, { useState } from "react";
import DashboardLayout from "../DashboardLayout";
import Sidebar from "../../components/Sidebar";
import WelcomeSection from "./components/WelcomeSection";
import StatsCards from "./components/StatsCards";
import NoOfUsersCard from "./components/NoOfUsersCard";
import InventoryValuesCard from "./components/InventoryValuesCard";
import TopStoresCard from "./components/TopStoresCard";
import ExpenseVsProfitChart from "./components/ExpenseVsProfitChart";
import TopSellingProductsChart from "./components/TopSellingProductsChart";

const Dashboard = () => {
  const [selected, setSelected] = useState("dashboard");
  return (
    <DashboardLayout
      sidebar={<Sidebar selected={selected} onSelect={setSelected} />}
    >
      <div className="p-2 md:p-6">
        <WelcomeSection />
        <StatsCards />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4 mb-6">
          <NoOfUsersCard />
          <InventoryValuesCard />
          <TopStoresCard />
        </div>
        <ExpenseVsProfitChart />
        <TopSellingProductsChart />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
