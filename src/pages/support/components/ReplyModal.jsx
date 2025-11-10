import { Send } from "lucide-react";
import React, { useMemo, useState } from "react";

const ReplyModal = ({ open, onClose, ticket, onSend }) => {
  const [reply, setReply] = useState("");

  const templates = useMemo(
    () => ({
      standard:
        "Thank you for reaching out. We are looking into your request and will update you shortly.",
      apology:
        "We’re sorry for the inconvenience. We are reviewing this now and will resolve it as quickly as possible.",
      resolved:
        "Your request has been resolved. Please let us know if you need any further assistance.",
    }),
    []
  );

  const applyTemplate = (key) => setReply(templates[key]);

  const handleSend = () => {
    if (!reply.trim()) return;
    onSend?.({ ticket, message: reply.trim() });
    setReply("");
    onClose?.();
  };

  if (!open || !ticket) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="text-base font-semibold text-gray-800">
            Reply to Message
          </div>
          <button
            aria-label="Close"
            className="text-gray-500 hover:text-gray-700"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Original Message */}
          <div>
            <div className="text-sm text-gray-600 mb-2">Original Message</div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-700">
              <div className="mb-1 font-medium">
                {ticket.customerName} • {ticket.customerEmail}
              </div>
              <div className="text-gray-600">{ticket.message}</div>
            </div>
          </div>

          {/* Reply Box */}
          <div>
            <div className="text-sm text-gray-600 mb-2">Your Reply</div>
            <textarea
              rows={6}
              placeholder="Type your reply here..."
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          {/* Quick Templates */}
          <div>
            <div className="text-sm text-gray-600 mb-2">Quick Templates:</div>
            <div className="flex flex-wrap gap-3">
              <button
                className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm"
                onClick={() => applyTemplate("standard")}
              >
                Standard Response
              </button>
              <button
                className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm"
                onClick={() => applyTemplate("apology")}
              >
                Apology
              </button>
              <button
                className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm"
                onClick={() => applyTemplate("resolved")}
              >
                Resolved
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-200 flex items-center justify-end gap-3">
          <button
            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 flex items-center gap-5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
            onClick={handleSend}
          >
            <span className="w-3">< Send/></span>Send Reply
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReplyModal;

