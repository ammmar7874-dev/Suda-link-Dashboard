import { Gift } from "lucide-react";
import React, { useMemo, useState } from "react";

const CATEGORIES = [
  "Electronics",
  "Accessories",
  "Home & Living",
  "Fashion",
  "Sports",
  "Books",
  "Toys",
];

const TabButton = ({ active, children, onClick }) => (
  <button
    onClick={onClick}
    className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium border transition-colors ${
      active
        ? "bg-emerald-100 border-emerald-200 text-emerald-700"
        : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
    }`}
  >
    {children}
  </button>
);

const AssignCouponModal = ({ open, onClose, onAssign, customer }) => {
  const [type, setType] = useState("percentage");
  const [value, setValue] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const canAssign = useMemo(() => {
    const num = Number(value);
    if (!value || Number.isNaN(num)) return false;
    if (type === "percentage") return num > 0 && num <= 100;
    return num > 0;
  }, [type, value]);

  const handleAssign = () => {
    if (!canAssign) return;
    onAssign?.({
      customer,
      type,
      value: Number(value),
      categories: selectedCategories,
    });
    onClose?.();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-xl mx-4">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <div className="text-base font-semibold text-gray-800">
              Assign Discount Coupon
            </div>
            {customer && (
              <div className="text-xs text-gray-500 mt-0.5">
                For: {customer.name} • {customer.email}
              </div>
            )}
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
        <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* Discount Type */}
          <div>
            <div className="text-sm text-gray-600 mb-2">Discount Type</div>
            <div className="grid grid-cols-2 gap-3">
              <TabButton
                active={type === "percentage"}
                onClick={() => setType("percentage")}
              >
                <span className="flex flex-col items-center justify-center gap-1">
                  <span className="text-base leading-none">%</span>
                  <span>Percentage</span>
                </span>
              </TabButton>
              <TabButton
                active={type === "fixed"}
                onClick={() => setType("fixed")}
              >
                <span className="flex flex-col items-center justify-center gap-1">
                  <span className="leading-none">
                    <Gift />
                  </span>
                  <span>Fixed Amount</span>
                </span>
              </TabButton>
            </div>
          </div>

          {/* Value */}
          <div>
            <div className="text-sm text-gray-600 mb-2">
              {type === "percentage"
                ? "Discount Percentage"
                : "Discount Amount"}
            </div>
            <input
              type="number"
              min="0"
              max={type === "percentage" ? 100 : undefined}
              placeholder={
                type === "percentage"
                  ? "Enter percentage (e.g., 15)"
                  : "Enter amount (e.g., 10)"
              }
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
            {type === "percentage" && (
              <div className="text-xs text-gray-500 mt-1">0 - 100%</div>
            )}
          </div>

          {/* Categories */}
          <div>
            <div className="text-sm text-gray-600 mb-2">
              Applicable Categories
            </div>
            <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3 space-y-2">
              {CATEGORIES.map((cat) => (
                <label key={cat} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Selected: {selectedCategories.length} categories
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
            disabled={!canAssign}
            onClick={handleAssign}
            className={`px-4 py-2 rounded-lg text-white bg-emerald-600 cursor-pointer ${
              canAssign
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-emerald-300 cursor-not-allowed"
            }`}
          >
            Assign Coupon
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignCouponModal;
