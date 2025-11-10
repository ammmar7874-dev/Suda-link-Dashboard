import React from "react";
import { Info, CheckCheck, User, MessageSquare } from "lucide-react";

const SupportTicket = ({ ticket, onReply }) => {
  if (!ticket) {
    return (
      <div className="rounded-xl bg-white shadow-lg p-6">
        <div className="text-center text-gray-500">
          No support tickets available
        </div>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    const badges = {
      Unread: {
        bgColor: "bg-amber-50",
        borderColor: "border border-amber-200",
        textColor: "text-amber-600",
        icon: <Info size={16} />,
      },
      Read: {
        bgColor: "bg-blue-50",
        borderColor: "border border-blue-200",
        textColor: "text-blue-600",
        icon: <CheckCheck size={16} />,
      },
      Replied: {
        bgColor: "bg-green-100",
        borderColor: "border border-green-200",
        textColor: "text-green-800",
        icon: <CheckCheck size={16} />,
      },
    };

    const badge = badges[status] || badges.Unread;

    return (
      <span
        className={`px-3 py-1 flex items-center rounded-lg text-xs font-medium 
        ${badge.bgColor} ${badge.textColor} ${badge.borderColor}`}
      >
        <span className="mr-1">{badge.icon}</span>
        {status}
      </span>
    );
  };

  return (
    <div className="rounded-xl bg-white shadow-lg p-6 transition-all duration-200 hover:shadow-xl">
      <div className="flex items-start gap-4 mb-4">
        {/* Customer Avatar */}
        <div className="bg-linear-to-r from-cyan-400 to-blue-500 rounded-full w-12 h-12 flex items-center justify-center shadow-sm">
          <User size={18} className="text-white" />
        </div>

        {/* Customer Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-bold text-gray-800">
              {ticket.customerName}
            </h3>
            {getStatusBadge(ticket.status)}
          </div>

          <div className="space-y-1 mb-3">
            <div className="text-gray-600">{ticket.customerEmail}</div>
            <div className="text-sm text-gray-500">
              {ticket.date} {ticket.time}
            </div>
          </div>
        </div>
      </div>

      {/* Message Content */}
      <div className="mb-4">
        <h4 className="font-semibold text-gray-800 mb-2">{ticket.subject}</h4>
        <div className="text-gray-700 leading-relaxed">{ticket.message}</div>
      </div>

      {/* Action Button */}
      <div className="flex justify-start">
        <button
          onClick={onReply}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-md hover:shadow-lg"
        >
          <MessageSquare size={16} />
          Reply
        </button>
      </div>
    </div>
  );
};

export default SupportTicket;
