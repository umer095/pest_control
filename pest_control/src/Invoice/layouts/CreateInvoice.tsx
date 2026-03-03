import React, { useState, useEffect } from "react";
import { Form, Button, Row, Col, Card, Container } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom"; 
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

interface InvoiceFormState {
  invoice_no: string;
  invoice_date: string;
  parent_name: string;
  child_name: string;
  service_type: string;
  invoice_amount: number;
  paid_amount: number;
  pending_amount: number;
  status: string;
}

const CreateInvoice: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 

  const [formData, setFormData] = useState<InvoiceFormState>({
    invoice_no: "",
    invoice_date: new Date().toISOString().split("T")[0],
    parent_name: "",
    child_name: "",
    service_type: "",
    invoice_amount: 0,
    paid_amount: 0,
    pending_amount: 0,
    status: "Pending",
  });

  // State for Dropdown data
  const [childBranches, setChildBranches] = useState<any[]>([]);

  // 1. Fetch all Child Branches for the dropdown
  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/children");
        setChildBranches(res.data);
      } catch (err) {
        console.error("Error fetching branches", err);
      }
    };
    fetchBranches();
  }, []);

  // 2. Edit Mode logic
  useEffect(() => {
    if (id && id !== ":id") {
      const fetchInvoiceDetails = async () => {
        try {
          const res = await axios.get(`http://localhost:5000/api/invoices/${id}`);
          if (res.data) {
            const data = res.data;
            setFormData({
              ...data,
              invoice_date: data.invoice_date ? new Date(data.invoice_date).toISOString().split("T")[0] : "",
              invoice_amount: Number(data.invoice_amount),
              paid_amount: Number(data.paid_amount),
              pending_amount: Number(data.invoice_amount) - Number(data.paid_amount),
            });
          }
        } catch (err) {
          toast.error("Data load karne mein dikkat hui!");
        }
      };
      fetchInvoiceDetails();
    }
  }, [id]);

  // 3. AUTO-FILL LOGIC: Jab Branch select ho
  const handleBranchChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedBranchName = e.target.value;
    const branchInfo = childBranches.find(b => b.child_name === selectedBranchName);

    if (branchInfo) {
      // Auto-fill values from the child/parent relationship
      const parentName = branchInfo.parent_id?.contactPerson || branchInfo.contact_person || "";
      const amount = Number(branchInfo.service_charge) || 0;

      setFormData(prev => ({
        ...prev,
        child_name: selectedBranchName,
        parent_name: parentName,
        service_type: branchInfo.service_type || "",
        invoice_amount: amount,
        pending_amount: amount - prev.paid_amount,
        status: (amount - prev.paid_amount) <= 0 ? "Paid" : (prev.paid_amount > 0 ? "Partial" : "Pending")
      }));
    } else {
      setFormData(prev => ({ ...prev, child_name: selectedBranchName }));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setFormData((prev) => {
      const updated: any = { ...prev, [name]: value };

      if (name === "invoice_amount" || name === "paid_amount") {
        const total = name === "invoice_amount" ? Number(value) : prev.invoice_amount;
        const paid = name === "paid_amount" ? Number(value) : prev.paid_amount;
        const pending = total - paid;
        
        updated.pending_amount = pending;
        if (pending <= 0 && total > 0) updated.status = "Paid";
        else if (paid > 0) updated.status = "Partial";
        else updated.status = "Pending";
      }
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (id && id !== ":id") {
        await axios.put(`http://localhost:5000/api/invoices/${id}`, formData);
        toast.success("Invoice updated!");
      } else {
        await axios.post("http://localhost:5000/api/invoices", formData);
        toast.success("Invoice saved!");
      }
      setTimeout(() => navigate("/invoice-report"), 1500);
    } catch (err: any) {
      toast.error("Server Error!");
    }
  };

  return (
    <Container className="py-5">
      <ToastContainer position="top-right" autoClose={2000} />
      <Card className="shadow-lg border-0 rounded-4">
        <Card.Body className="p-4">
          <h2 className="fw-bold mb-4">{id && id !== ":id" ? "Edit Invoice" : "Create New Invoice"}</h2>
          <hr />
          <Form onSubmit={handleSubmit}>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-bold">Invoice No</Form.Label>
                  <Form.Control type="text" name="invoice_no" value={formData.invoice_no} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-bold">Invoice Date</Form.Label>
                  <Form.Control type="date" name="invoice_date" value={formData.invoice_date} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-bold">Flat / Shop / Branch Name (Select)</Form.Label>
                  <Form.Select 
                    name="child_name" 
                    value={formData.child_name} 
                    onChange={handleBranchChange} 
                    required
                  >
                    <option value="">-- Select Branch --</option>
                    {childBranches.map((branch) => (
                      <option key={branch._id} value={branch.child_name}>
                        {branch.child_name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-bold">Parent Name (Auto)</Form.Label>
                  <Form.Control 
                    type="text" 
                    name="parent_name" 
                    value={formData.parent_name} 
                    readOnly 
                    className="bg-light" 
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col md={12}>
                <Form.Group>
                  <Form.Label className="fw-bold">Service Description (Auto)</Form.Label>
                  <Form.Control 
                    type="text" 
                    name="service_type" 
                    value={formData.service_type} 
                    readOnly 
                    className="bg-light"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-4">
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="fw-bold text-primary">Total Amount (₹)</Form.Label>
                  <Form.Control type="number" name="invoice_amount" value={formData.invoice_amount} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="fw-bold text-success">Paid Amount (₹)</Form.Label>
                  <Form.Control type="number" name="paid_amount" value={formData.paid_amount} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="fw-bold text-danger">Pending Balance (₹)</Form.Label>
                  <Form.Control type="number" value={formData.pending_amount} readOnly className="bg-light fw-bold" />
                </Form.Group>
              </Col>
            </Row>

            <div className="d-grid gap-2 d-md-flex justify-content-md-end pt-3 border-top">
              <Button variant="success" type="submit" className="px-5 py-2 fw-bold">
                {id && id !== ":id" ? "UPDATE" : "SAVE"}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default CreateInvoice;