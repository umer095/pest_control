import React, { useState, useEffect, useCallback } from "react";
import { Table, Button, Badge, Spinner, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { Form, InputGroup } from "react-bootstrap";

const PaymentTable: React.FC = () => {
  const navigate = useNavigate();
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const fetchAllPayments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/payments`);
      if (res.data && Array.isArray(res.data)) {
        setPayments(res.data);
      } else {
        setPayments([]); 
      }
    } catch (err: any) {
      toast.error("Error loading data!");
      setPayments([]); 
    } finally {
      setTimeout(() => setLoading(false), 300);
    }
  }, []);

  useEffect(() => {
    fetchAllPayments();
  }, [fetchAllPayments]);

  const handleDelete = async (payId: string) => {
    try {
      await axios.delete(`http://localhost:5000/api/payments/${payId}`);
      toast.success("Payment record deleted successfully!");
      fetchAllPayments(); 
    } catch (err: any) {
      toast.error("Failed to delete the record.");
    }
  };

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = payments.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(payments.length / rowsPerPage);

  return (
    <div className="container mt-4 pb-5">
      <ToastContainer position="top-right" autoClose={2000} />
      
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-0">Payment History</h3>
          <p className="text-muted small">Viewing all recorded transactions</p>
        </div>
    
        <div className="d-flex gap-2">
           <Button variant="outline-secondary" onClick={() => navigate(-1)}>Back</Button>
           <Button variant="success" onClick={() => navigate(`/payment/create`)}>
             + Record New Payment
           </Button>
        </div>
      </div>
   <div className="py-4">
      <InputGroup>
        <Form.Control
          type="text"
          placeholder="Search here..."
        />
      </InputGroup>
    </div>
      <Card className="shadow-sm border-0 rounded-3">
        <Card.Body className="p-0">
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="primary" />
              <div className="mt-2 text-muted">Loading records...</div>
            </div>
          ) : (
            <>
              <Table responsive hover className="text-center align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Invoice No</th>
                    <th>Parent Name</th>
                    <th>Child Name</th>
                    <th>Total Amt</th>
                    <th>Paid Now</th>
                    <th>Pending</th>
                    <th>Date</th>
                    <th>Mode</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {currentRows.length > 0 ? (
                    currentRows.map((item, index) => (
                      <tr key={item._id}>
                        <td className="text-muted">{indexOfFirstRow + index + 1}</td>
                        <td className="fw-bold text-primary">{item.invoice_no || "N/A"}</td>
                        <td className="fw-semibold">{item.parent_name}</td>
                        <td>{item.child_name}</td>
                        <td>₹{item.invoice_amount}</td>
                        <td className="text-success fw-bold">₹{item.paid_amount}</td>
                        <td className="text-danger fw-bold">₹{item.pending_amount}</td>
                        <td>{new Date(item.payment_date).toLocaleDateString("en-GB")}</td>
                        <td><Badge bg="info" className="text-dark">{item.payment_mode}</Badge></td>
                        <td>
                          <Badge bg={item.status === "Paid" ? "success" : "warning"}>
                            {item.status}
                          </Badge>
                        </td>
                        <td>
                          <div className="d-flex justify-content-center gap-3">
                            <i className="bi bi-pencil-square text-primary fs-5" 
                               style={{cursor:'pointer'}} 
                               onClick={() => navigate(`/payment/edit/:id`, { state: { editData: item } })}></i>
                            <i className="bi bi-trash text-danger fs-5" 
                               style={{cursor:'pointer'}} 
                               onClick={() => handleDelete(item._id)}></i>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan={11} className="py-5 text-center text-muted">No records found.</td></tr>
                  )}
                </tbody>
              </Table>

              <div className="d-flex justify-content-between align-items-center p-3 border-top">
                <small className="text-muted">Showing {currentRows.length} of {payments.length} entries</small>
                <div className="d-flex align-items-center gap-3">
                  <span className="text-muted small">Page {currentPage} of {totalPages || 1}</span>
                  <div className="btn-group">
                    <Button variant="outline-primary" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>
                      <i className="bi bi-chevron-left"></i> Previous
                    </Button>
                    <Button variant="outline-primary" size="sm" disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage(currentPage + 1)}>
                      Next <i className="bi bi-chevron-right"></i>
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default PaymentTable;