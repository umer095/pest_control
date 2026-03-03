import React, { useState, useEffect } from "react";
import { Table, Button, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

interface InvoiceData {
  _id: string;
  invoice_no: string;
  invoice_date: string;
  parent_name: string;
  child_name: string;
  service_type: string;
  invoice_amount: number;
  paid_amount: number;
  pending_amount: number;
  status: "Paid" | "Partial" | "Pending";
}

const InvoiceRiport: React.FC = () => {
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState<InvoiceData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/invoices");
      setInvoices(res.data);
    } catch (err) {
      toast.error("Failed to load invoice reports!");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this invoice?")) {
      try {
        await axios.delete(`http://localhost:5000/api/invoices/${id}`);
        setInvoices(invoices.filter((inv) => inv._id !== id));
        toast.success("Invoice deleted successfully!");
      } catch (err) {
        toast.error("Error while deleting invoice.");
      }
    }
  };

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentInvoices = invoices.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(invoices.length / itemsPerPage);

  // Print Logic with Fixed Calculation
  const handlePrint = (inv: InvoiceData, calculatedPaid: number) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice - ${inv.invoice_no}</title>
          <style>
            body { font-family: sans-serif; padding: 40px; line-height: 1.6; }
            .header { display: flex; justify-content: space-between; border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px;}
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
            .total-section { margin-top: 30px; text-align: right; border-top: 1px solid #eee; padding-top: 10px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div><h2>INVOICE</h2><p>No: ${inv.invoice_no}</p></div>
            <div style="text-align: right;"><h3>Pest Control Service</h3><p>Date: ${new Date(inv.invoice_date).toLocaleDateString("en-GB")}</p></div>
          </div>
          <p><strong>Billed To:</strong> ${inv.parent_name}</p>
          <p><strong>Site/Flat:</strong> ${inv.child_name}</p>
          <table>
            <tr style="background: #f8f9fa;"><th>Service Description</th><th>Amount</th></tr>
            <tr><td>${inv.service_type}</td><td>₹${inv.invoice_amount}</td></tr>
          </table>
          <div class="total-section">
            <p>Paid Amount: ₹${calculatedPaid}</p>
            <h3 style="color: #d9534f;">Pending Balance: ₹${inv.pending_amount}</h3>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="container mt-4">
      <ToastContainer position="top-right" autoClose={2000} />
      
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-dark">Invoice Report</h3>
        <Button 
          variant="success" 
          onClick={() => navigate("/invoice/create")}
          style={{ backgroundColor: "#198754", border: "none" }}
        >
          + Create New Invoice
        </Button>
      </div>

      <div className="card shadow-sm border-0 rounded-3">
        <div className="card-body">
          <Table bordered hover responsive className="align-middle text-center mb-0">
            <thead className="table-light">
              <tr>
                <th>Invoice No</th>
                <th>Date</th>
                <th>Parent Name</th>
                <th>Child Name</th>
                <th>Service</th>
                <th>Total</th>
                <th>Paid</th>
                <th>Pending</th>
                <th>Status</th>
                <th>Print</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentInvoices.map((inv) => {
                // ✅ Logic Fix: Agar paid_amount 0 hai toh calculate karein
                const displayPaid = inv.paid_amount > 0 
                  ? inv.paid_amount 
                  : (inv.invoice_amount - inv.pending_amount);

                return (
                  <tr key={inv._id}>
                    <td className="fw-bold">{inv.invoice_no}</td>
                    <td>{new Date(inv.invoice_date).toLocaleDateString("en-GB")}</td>
                    <td className="fw-semibold">{inv.parent_name}</td>
                    <td>{inv.child_name}</td>
                    <td><span className="badge bg-light text-dark border">{inv.service_type}</span></td>
                    <td className="fw-bold">₹{inv.invoice_amount}</td>
                    
                    {/* ✅ Paid Amount ab sahi dikhayega */}
                    <td className="text-success fw-bold">₹{displayPaid}</td>
                    
                    <td className="text-danger fw-bold">₹{inv.pending_amount}</td>
                    <td>
                      <Badge bg={inv.status === "Paid" ? "success" : inv.status === "Partial" ? "warning" : "danger"}>
                        {inv.status}
                      </Badge>
                    </td>
                    <td>
                      <Button variant="outline-dark" size="sm" onClick={() => handlePrint(inv, displayPaid)}>
                        <i className="bi bi-printer-fill"></i>
                      </Button>
                    </td>
                    <td>
                      <div className="d-flex justify-content-center gap-3">
                        <i 
                          className="bi bi-pencil-square text-primary"
                          style={{ fontSize: "1.2rem", cursor: "pointer" }}
                          onClick={() => navigate(`/invoice/edit/${inv._id}`)}
                        ></i>
                        <i 
                          className="bi bi-trash text-danger"
                          style={{ fontSize: "1.2rem", cursor: "pointer" }}
                          onClick={() => handleDelete(inv._id)}
                        ></i>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>

          {/* Pagination */}
          <div className="d-flex justify-content-end mt-3 gap-2">
            <Button 
              variant="outline-secondary" size="sm" 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </Button>
            <span className="align-self-center mx-2 text-muted">
              Page {currentPage} of {totalPages || 1}
            </span>
            <Button 
              variant="outline-secondary" size="sm" 
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </Button>
          </div>

          {invoices.length === 0 && (
            <p className="text-center py-4 text-muted">No data available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvoiceRiport;