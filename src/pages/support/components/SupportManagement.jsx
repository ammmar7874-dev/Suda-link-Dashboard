import React from "react";

const SupportManagement = ({ unreadCount, readCount, repliedCount }) => {
  return (
    <div className="rounded-xl bg-white/70 shadow flex flex-col md:flex-row justify-between items-start md:items-center px-6 py-5 mb-5 gap-4 min-h-[75px]">
      <div>
        <div className="font-semibold text-base text-slate-800 mb-0.5">
          Customer Support
        </div>
        <div className="text-sm text-gray-500">
          View and respond to customer messages and complaints
        </div>
      </div>
      <div className="flex items-center gap-4">
        {/* Status Cards */}
        <div className="flex gap-3">
          <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-center">
            <div className="text-xs text-amber-600 font-medium">Unread</div>
            <div className="text-lg font-bold text-amber-600">
              {unreadCount}
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg px-3 py-2 text-center">
            <div className="text-xs text-blue-600 font-medium">Read</div>
            <div className="text-lg font-bold text-blue-600">{readCount}</div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-2 text-center">
            <div className="text-xs text-green-600 font-medium">Replied</div>
            <div className="text-lg font-bold text-green-600">
              {repliedCount}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportManagement;


