import React, { useState, useEffect } from "react";
import { Form, Button, Row, Col, Card, Spinner } from "react-bootstrap"; 
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const PaymentForm: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const editData = location.state?.editData; // टेबल से आया हुआ डेटा

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [invoices, setInvoices] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    parent_name: "",
    child_name: "",
    invoice_no: "",
    total_amount: "",
    paid_amount: "",
    payment_mode: "Cash",
    payment_date: new Date().toISOString().split("T")[0],
  });

  // 1. अगर Edit Mode है, तो डेटा फॉर्म में भरें
  useEffect(() => {
    if (editData) {
      setFormData({
        parent_name: editData.parent_name || "",
        child_name: editData.child_name || "",
        invoice_no: editData.invoice_no || "",
        total_amount: editData.invoice_amount?.toString() || "",
        paid_amount: editData.paid_amount?.toString() || "",
        payment_mode: editData.payment_mode || "Cash",
        payment_date: editData.payment_date ? editData.payment_date.split("T")[0] : new Date().toISOString().split("T")[0],
      });
    }
  }, [editData]);

  // 2. ड्रॉपडाउन के लिए इनवॉइस लोड करें
  useEffect(() => {
    axios.get("http://localhost:5000/api/invoices")
      .then(res => setInvoices(res.data))
      .catch(() => toast.error("Failed to load invoice list"));
  }, []);

  const handleInvoiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedInvNo = e.target.value;
    const selectedInv = invoices.find(inv => inv.invoice_no === selectedInvNo);
    if (selectedInv) {
      setFormData({
        ...formData,
        invoice_no: selectedInv.invoice_no,
        parent_name: selectedInv.parent_name,
        child_name: selectedInv.child_name,
        total_amount: selectedInv.invoice_amount.toString(),
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editData) {
        // Update Logic
        await axios.put(`http://localhost:5000/api/payments/${editData._id}`, formData);
        toast.success("Payment updated successfully!");
      } else {
        // Create Logic
        await axios.post("http://localhost:5000/api/payments/direct", formData);
        toast.success("Payment recorded successfully!");
      }
      setTimeout(() => navigate(-1), 1500); 
    } catch (err: any) {
      toast.error("Operation failed!");
      setSubmitting(false);
    }
  };

  return (
    <div className="container mt-5 pb-5">
      <ToastContainer />
      <h3 className="fw-bold mb-4">{editData ? "Edit Payment Entry" : "Direct Payment Entry"}</h3>

      <Card className="shadow-sm border-0 rounded-3">
        <Card.Body className="p-4">
          <Form onSubmit={handleSubmit}>
            <Row className="g-4">
              {!editData && (
                <Col md={12}>
                  <Form.Label className="fw-bold text-primary">Select Invoice (Auto-fill)</Form.Label>
                  <Form.Select onChange={handleInvoiceChange} className="border-primary">
                    <option value="">-- Select Existing Invoice --</option>
                    {invoices.map((inv) => (
                      <option key={inv._id} value={inv.invoice_no}>
                        {inv.invoice_no} | {inv.parent_name}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
              )}

              <Col md={6}>
                <Form.Label className="fw-bold">Parent Name</Form.Label>
                <Form.Control type="text" value={formData.parent_name} onChange={(e) => setFormData({...formData, parent_name: e.target.value})} required />
              </Col>
              <Col md={6}>
                <Form.Label className="fw-bold">Child Name</Form.Label>
                <Form.Control type="text" value={formData.child_name} onChange={(e) => setFormData({...formData, child_name: e.target.value})} required />
              </Col>
              <Col md={4}>
                <Form.Label className="fw-bold">Invoice No</Form.Label>
                <Form.Control type="text" value={formData.invoice_no} readOnly={!!editData} onChange={(e) => setFormData({...formData, invoice_no: e.target.value})} />
              </Col>
              <Col md={4}>
                <Form.Label className="fw-bold text-primary">Total Amount</Form.Label>
                <Form.Control type="number" value={formData.total_amount} onChange={(e) => setFormData({...formData, total_amount: e.target.value})} required />
              </Col>
              <Col md={4}>
                <Form.Label className="fw-bold text-success">Amount Paid Now</Form.Label>
                <Form.Control type="number" value={formData.paid_amount} onChange={(e) => setFormData({...formData, paid_amount: e.target.value})} required />
              </Col>
              <Col md={6}>
                <Form.Label className="fw-bold">Payment Mode</Form.Label>
                <Form.Select value={formData.payment_mode} onChange={(e) => setFormData({...formData, payment_mode: e.target.value})}>
                  <option value="Cash">Cash</option>
                  <option value="UPI">UPI</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Cheque">Cheque</option>
                </Form.Select>
              </Col>
              <Col md={6}>
                <Form.Label className="fw-bold">Payment Date</Form.Label>
                <Form.Control type="date" value={formData.payment_date} onChange={(e) => setFormData({...formData, payment_date: e.target.value})} required />
              </Col>
            </Row>

            <div className="d-flex gap-3 justify-content-end mt-5">
              <Button variant="outline-secondary" onClick={() => navigate(-1)}>Cancel</Button>
              <Button variant={editData ? "warning" : "primary"} type="submit" disabled={submitting}>
                {submitting ? <Spinner size="sm" animation="border" /> : (editData ? "Update Payment" : "Save Payment")}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default PaymentForm;