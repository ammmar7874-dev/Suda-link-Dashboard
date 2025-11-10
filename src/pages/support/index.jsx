import React, { useState } from "react";
import DashboardLayout from "../DashboardLayout";
import Sidebar from "../../components/Sidebar";
import SupportManagement from "./components/SupportManagement";
import SupportTicket from "./components/SupportTicket";
import ReplyModal from "./components/ReplyModal";
import { useNavigate } from "react-router-dom";

// Sample support tickets data
const sampleTickets = [
  {
    id: 1,
    customerName: "Ahmed Hassan",
    customerEmail: "ahmed.hassan@email.com",
    date: "2024-01-15",
    time: "10:30 AM",
    status: "Unread",
    subject: "Issue with recent order",
    message:
      "Hello, I placed an order yesterday (Order #ORD-001) but I haven't received any confirmation email yet. Can you please check the status of my order? Thank you.",
  },
  {
    id: 2,
    customerName: "Fatima Ali",
    customerEmail: "fatima.ali@email.com",
    date: "2024-01-14",
    time: "2:15 PM",
    status: "Read",
    subject: "Product quality concern",
    message:
      "Hi, I received my order today but the product quality is not as expected. The item seems damaged. Can you please help me with a return or exchange?",
  },
  {
    id: 3,
    customerName: "Omar Mohamed",
    customerEmail: "omar.mohamed@email.com",
    date: "2024-01-13",
    time: "9:45 AM",
    status: "Replied",
    subject: "Delivery delay inquiry",
    message:
      "Good morning, I ordered a product last week but it hasn't arrived yet. The estimated delivery date was yesterday. Could you please provide an update on the delivery status?",
  },
  {
    id: 4,
    customerName: "Amina Khalil",
    customerEmail: "amina.khalil@email.com",
    date: "2024-01-12",
    time: "4:20 PM",
    status: "Unread",
    subject: "Account login issue",
    message:
      "I'm having trouble logging into my account. I've tried resetting my password multiple times but haven't received any reset emails. Please help me resolve this issue.",
  },
  {
    id: 5,
    customerName: "Youssef Omer",
    customerEmail: "youssef.omer@email.com",
    date: "2024-01-11",
    time: "11:10 AM",
    status: "Read",
    subject: "Refund request",
    message:
      "I would like to request a refund for my recent purchase. The product doesn't meet my expectations and I would prefer to return it for a full refund.",
  },
  {
    id: 6,
    customerName: "Sarah Ahmed",
    customerEmail: "sarah.ahmed@email.com",
    date: "2024-01-10",
    time: "3:30 PM",
    status: "Replied",
    subject: "Payment method inquiry",
    message:
      "Hello, I'm trying to make a purchase but my payment method is not being accepted. I've verified with my bank that the card is active. Can you please help me with this?",
  },
];

const Support = () => {
  const [selected, setSelected] = useState("support");
  const [openReply, setOpenReply] = useState(false);
  const [activeTicket, setActiveTicket] = useState(null);
  const navigate = useNavigate();

  const handleSelect = (tab) => {
    setSelected(tab);
    if (tab === "dashboard") navigate("/dashboard");
    else if (tab === "products") navigate("/products");
    else if (tab === "orders") navigate("/orders");
    else if (tab === "customers") navigate("/customers");
    else if (tab === "support") navigate("/support");
  };

  // Calculate counts
  const unreadCount = sampleTickets.filter(
    (ticket) => ticket.status === "Unread"
  ).length;
  const readCount = sampleTickets.filter(
    (ticket) => ticket.status === "Read"
  ).length;
  const repliedCount = sampleTickets.filter(
    (ticket) => ticket.status === "Replied"
  ).length;

  return (
    <DashboardLayout
      sidebar={<Sidebar selected={selected} onSelect={handleSelect} />}
    >
      <div className="p-2 md:p-6">
        {/* Support Management Header */}
        <SupportManagement
          unreadCount={unreadCount}
          readCount={readCount}
          repliedCount={repliedCount}
        />

        {/* Support Tickets List */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-700 mb-4">
            All Support Tickets ({sampleTickets.length})
          </h2>
        </div>

        {/* Support Ticket Cards */}
        <div className="space-y-6">
          {sampleTickets.map((ticket) => (
            <SupportTicket
              key={ticket.id}
              ticket={ticket}
              onReply={() => {
                setActiveTicket(ticket);
                setOpenReply(true);
              }}
            />
          ))}
        </div>
      </div>
      <ReplyModal
        open={openReply}
        onClose={() => setOpenReply(false)}
        ticket={activeTicket}
        onSend={({ ticket, message }) => {
          console.log("Send reply:", ticket?.id, message);
        }}
      />
    </DashboardLayout>
  );
};

export default Support;
