import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../DashboardLayout";
import Sidebar from "../../components/Sidebar";
import { Upload, Check, AlertTriangle, Trash2, Printer } from "lucide-react";

const initialProducts = [
  {
    id: "P-001",
    name: "Wireless Headphones Pro",
    price: 89.99,
    category: "Electronics",
    inStock: false,
  },
  {
    id: "P-002",
    name: "Smart Watch Series 5",
    price: 199.99,
    category: "Electronics",
    inStock: true,
  },
  {
    id: "P-003",
    name: "Leather Wallet",
    price: 45.99,
    category: "Accessories",
    inStock: true,
  },
  {
    id: "P-004",
    name: "Bluetooth Speaker Mini",
    price: 59.99,
    category: "Electronics",
    inStock: false,
  },
  {
    id: "P-005",
    name: "Running Shoes Pro",
    price: 129.99,
    category: "Fashion",
    inStock: true,
  },
  {
    id: "P-006",
    name: "Gaming Mouse",
    price: 79.99,
    category: "Electronics",
    inStock: true,
  },
  {
    id: "P-007",
    name: "Sunglasses Classic",
    price: 35.99,
    category: "Accessories",
    inStock: true,
  },
  {
    id: "P-008",
    name: "Portable Power Bank",
    price: 49.99,
    category: "Electronics",
    inStock: false,
  },
  {
    id: "P-009",
    name: "Wireless Mouse",
    price: 24.99,
    category: "Electronics",
    inStock: true,
  },
  {
    id: "P-010",
    name: "Keyboard Mechanical",
    price: 79.99,
    category: "Electronics",
    inStock: true,
  },
  {
    id: "P-011",
    name: "Monitor Stand",
    price: 29.99,
    category: "Accessories",
    inStock: true,
  },
  {
    id: "P-012",
    name: "Webcam HD",
    price: 49.99,
    category: "Electronics",
    inStock: false,
  },
];

const ProductsManagement = () => {
  const [selected, setSelected] = useState("products");
  const [products, setProducts] = useState(initialProducts);
  const [filter, setFilter] = useState("all");
  const [showUpload, setShowUpload] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const uploadRef = useRef(null);
  const navigate = useNavigate();

  const filteredProducts =
    filter === "in-stock"
      ? products.filter((p) => p.inStock)
      : filter === "out-of-stock"
      ? products.filter((p) => !p.inStock)
      : products;

  const handleToggleStock = (productId) => {
    setProducts(
      products.map((p) =>
        p.id === productId ? { ...p, inStock: !p.inStock } : p
      )
    );
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== productId));
    }
  };

  const allProductsCount = products.length;
  const inStockCount = products.filter((p) => p.inStock).length;
  const outOfStockCount = products.filter((p) => !p.inStock).length;

  const handlePrint = () => {
    const title = "Product List";
    const generatedAt = new Date().toLocaleString();
    const rows = filteredProducts
      .map(
        (p, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>$${p.price}</td>
            <td>${p.inStock ? "In Stock" : "Out of Stock"}</td>
          </tr>`
      )
      .join("");

    const html = `
      <html>
        <head>
          <meta charset="utf-8" />
          <title>${title}</title>
          <style>
            /* Force clean, white print background with no app styling */
            html, body { background: #ffffff !important; }
            body { font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, "Apple Color Emoji", "Segoe UI Emoji"; margin: 24px; color: #0f172a; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            h1 { font-size: 20px; margin: 0 0 4px; }
            .sub { color: #64748b; margin-bottom: 16px; font-size: 12px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #e2e8f0; padding: 8px 10px; font-size: 12px; }
            th { background: #f1f5f9; text-align: left; }
            tfoot td { border: none; padding-top: 12px; font-size: 12px; color: #64748b; }
            @page { size: auto; margin: 12mm; }
            @media print { html, body { background: #ffffff !important; } }
          </style>
        </head>
        <body>
          <h1>${title}</h1>
          <div class="sub">Generated: ${generatedAt} • Showing ${
      filteredProducts.length
    } of ${allProductsCount} products</div>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Product ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${rows}
            </tbody>
            <tfoot>
              <tr><td colspan="6">Printed from SudaLink Dukkan • ${new Date().getFullYear()}</td></tr>
            </tfoot>
          </table>
        </body>
      </html>`;

    const printWindow = window.open("", "_blank", "width=900,height=650");
    if (!printWindow) return;
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
    // Give the browser a tick to render before printing
    printWindow.focus();
    printWindow.onload = () => {
      printWindow.print();
      printWindow.close();
    };
  };

  const openUploadSection = () => {
    setShowUpload(true);
    setTimeout(() => {
      if (uploadRef.current) {
        uploadRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 0);
  };

  const onFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) setSelectedFile(file);
  };

  return (
    <DashboardLayout
      sidebar={<Sidebar selected={selected} onSelect={setSelected} />}
    >
      <div className="p-2 md:p-6">
        {/* Main Title Card */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            {/* Left section: Button + Title + Subtitle */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <button
                onClick={() => navigate("/dashboard")}
                className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 font-sm"
              >
                ← Back to Dashboard
              </button>
              <div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-1">
                  All Products Management
                </h2>
                <p className="text-gray-600 text-sm">
                  Manage all products in your store
                </p>
              </div>
            </div>

            {/* Right section: Upload Product button */}
            <button
              onClick={openUploadSection}
              className="px-5 py-2.5 bg-teal-600 text-white font-medium rounded-lg flex items-center gap-2 transition-colors"
            >
              <Upload className="w-5 h-5" />
              Upload Product
            </button>
          </div>

          {/* Filter Buttons */}
          <div className="mt-6 flex flex-wrap gap-4">
            <button
              onClick={() => setFilter("all")}
              className={`px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                filter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-blue-50 border border-blue-200 text-blue-700"
              }`}
            >
              All Products
              <span
                className={`px-2 py-0.5 rounded text-xs ${
                  filter === "all"
                    ? "bg-blue-700 text-white"
                    : "bg-blue-200 text-blue-700"
                }`}
              >
                {allProductsCount}
              </span>
            </button>
            <button
              onClick={() => setFilter("in-stock")}
              className={`px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                filter === "in-stock"
                  ? "bg-emerald-600 text-white"
                  : "bg-emerald-50 border border-emerald-20 text-emerald-700"
              }`}
            >
              <Check className="w-5 h-5" />
              In Stock
              <span
                className={`px-2 py-0.5 rounded text-xs ${
                  filter === "in-stock"
                    ? "bg-emerald-700 text-white"
                    : "bg-emerald-200 text-emerald-700"
                }`}
              >
                {inStockCount}
              </span>
            </button>
            <button
              onClick={() => setFilter("out-of-stock")}
              className={`px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                filter === "out-of-stock"
                  ? "bg-orange-600 text-white"
                  : "bg-amber-50 border border-amber-200 text-amber-700"
              }`}
            >
              <AlertTriangle className="w-5 h-5" />
              Out of Stock
              <span
                className={`px-2 py-0.5 rounded text-xs ${
                  filter === "out-of-stock"
                    ? "bg-amber-700 text-white"
                    : "bg-amber-200 text-amber-700"
                }`}
              >
                {outOfStockCount}
              </span>
            </button>
          </div>
        </div>

        {/* Upload Products from Excel */}
        {showUpload && (
          <div
            ref={uploadRef}
            className="bg-white/60 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-sm text-gray-600">
                  Upload Products from Excel
                </div>
                <div className="text-xs text-gray-500">
                  Supports .xlsx, .xls, .csv files
                </div>
              </div>
              <button
                onClick={() => setShowUpload(false)}
                className="text-gray-500 hover:text-gray-700 rounded px-2"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <label className="block border-2 border-dashed border-cyan-200 rounded-xl bg-white/50 p-10 text-center cursor-pointer hover:border-cyan-300 transition-colors">
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                className="hidden"
                onChange={onFileChange}
              />
              <div className="mx-auto w-14 h-14 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center mb-3">
                <Upload className="w-6 h-6" />
              </div>
              <div className="text-gray-700 font-medium">
                Click to upload Excel file
              </div>
              <div className="text-xs text-gray-500 mt-1">Or drag and drop</div>
              {selectedFile && (
                <div className="mt-4 text-sm text-gray-700">
                  Selected file:{" "}
                  <span className="font-medium">{selectedFile.name}</span>
                </div>
              )}
            </label>
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white/60 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="mb-4 mr-3 px-2 py-4">
                <span
                  className={`px-3 py-1 float-right rounded-full text-xs font-medium ${
                    product.inStock
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1 w-fit"
                      : "bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1 w-fit"
                  }`}
                >
                  {product.inStock ? (
                    <>
                      <Check className="w-3 h-3" />
                      In Stock
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3 h-3" />
                      Out of Stock
                    </>
                  )}
                </span>
              </div>

              {/* Product Image Placeholder */}
              <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-gray-400"
                >
                  <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path>
                  <path d="M12 22V12"></path>
                  <polyline points="3.29 7 12 12 20.71 7"></polyline>
                  <path d="m7.5 4.27 9 5.15"></path>
                </svg>
              </div>

              {/* Product Details */}
              <div className="px-4 pt-2 pb-4">
                <h3 className="font-semibold text-lg text-gray-800">
                  {product.name}
                </h3>
                <div className="text-sm text-gray-500 mb-3">{product.id}</div>

                <div className="text-sm text-gray-600 flex items-center gap-26 mb-2 bg-white rounded-lg py-1.5 px-3">
                  <span className="font-medium">Price:</span> ${product.price}
                </div>
                <div className="text-sm text-gray-600 mb-3 flex items-center gap-14 bg-white rounded-lg py-1.5 px-3">
                  <span className="font-medium">Category:</span>{" "}
                  {product.category}
                </div>

                {/* Stock Toggle */}
                <div className="flex items-center justify-between mb-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">
                    {product.inStock ? "✓ In Stock" : "▲ Out of Stock"}
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={product.inStock}
                      onChange={() => handleToggleStock(product.id)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                </div>

                {/* Delete Button at Bottom */}
                <button
                  onClick={() => handleDeleteProduct(product.id)}
                  className="w-full py-2 px-4 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Product
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Export & Print Section */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl shadow-lg p-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-1">
                Export & Print
              </h3>
              <p className="text-sm text-gray-600">
                Showing {filteredProducts.length} of {allProductsCount} products
              </p>
            </div>
            <button
              onClick={handlePrint}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg flex items-center gap-2 transition-colors"
            >
              <Printer className="w-5 h-5" />
              Print Product List
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProductsManagement;
