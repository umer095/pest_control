import React, { useState, useEffect } from "react";
import { Button, Form, Row, Col, Card } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CreateParent: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // URL se ID nikalne ke liye
  const isEditMode = Boolean(id); // Agar ID hai toh Edit mode hai

  const [formData, setFormData] = useState({
    name: "",
    contactPerson: "",
    mobile: "",
    city: "",
    address: ""
  });

  const [loading, setLoading] = useState(false);
  const API_URL = "http://localhost:5000/api/parents";

  // 1. Agar Edit mode hai, toh purana data fetch karo
  useEffect(() => {
    if (isEditMode) {
      const fetchSingleParent = async () => {
        try {
          const response = await axios.get(`${API_URL}/${id}`);
          setFormData(response.data); // Form mein purana data bhar jayega
        } catch (error) {
          toast.error("Data load karne mein fail!");
        }
      };
      fetchSingleParent();
    }
  }, [id, isEditMode]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 2. Submit Logic (Create + Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEditMode) {
        // UPDATE API call
        await axios.put(`${API_URL}/${id}`, formData);
        toast.success("Parent update ho gaya!");
      } else {
        // CREATE API call
        await axios.post(API_URL, formData);
        toast.success("Naya parent save ho gaya!");
      }
      setTimeout(() => navigate("/"), 2000);
    } catch (error: any) {
      toast.error("Process fail ho gaya!");
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { backgroundColor: "#f8f9fa", minHeight: "100vh", paddingTop: "40px" },
    card: { border: "none", borderRadius: "12px", maxWidth: "900px", margin: "0 auto" },
    header: { fontWeight: "800", color: "#1a2b3c", borderBottom: "1px solid #eee", paddingBottom: "15px" },
    label: { fontWeight: "600", fontSize: "0.9rem", color: "#344767" },
    input: { borderRadius: "8px", padding: "10px 15px", border: "1px solid #d2d6da" },
    saveBtn: { backgroundColor: isEditMode ? "#00a239" : "#00a651", border: "none", color: "white", padding: "10px 30px", fontWeight: "bold" },
    cancelBtn: { backgroundColor: "white", color: "#1a2b3c", border: "1px solid #d2d6da", padding: "10px 30px", fontWeight: "bold" }
  };

  return (
    <div style={styles.container as any}>
      <ToastContainer position="top-right" />
      <Card style={styles.card} className="shadow-sm">
        <Card.Body className="p-5">
          <h2 style={styles.header} className="mb-5">
            {isEditMode ? "EDIT PARENT DETAILS" : "CREATE NEW PARENT"}
          </h2>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-4">
              <Form.Label style={styles.label}>Parent Name *</Form.Label>
              <Form.Control 
                type="text" name="name" value={formData.name}
                onChange={handleChange} placeholder="Enter Parent Name" 
                style={styles.input} required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label style={styles.label}> Person Name*</Form.Label>
                  <Form.Control 
                    type="text" name="contactPerson" value={formData.contactPerson}
                    onChange={handleChange} placeholder="Enter Contact Person" 
                    style={styles.input} required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label style={styles.label}>Mobile *</Form.Label>
                  <Form.Control 
                    type="text" name="mobile" value={formData.mobile}
                    onChange={handleChange} placeholder="Enter Mobile Number" 
                    style={styles.input} required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label style={styles.label}>City *</Form.Label>
                  <Form.Control 
                    type="text" name="city" value={formData.city}
                    onChange={handleChange} placeholder="Enter City" 
                    style={styles.input} required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label style={styles.label}>Address *</Form.Label>
                  <Form.Control 
                    as="textarea" rows={1} name="address" value={formData.address}
                    onChange={handleChange} placeholder="Enter Address" 
                    style={styles.input} required
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="d-flex justify-content-end mt-5">
              <Button style={styles.cancelBtn as any} className="me-3" onClick={() => navigate("/")} disabled={loading}>
                Cancel
              </Button>
              <Button style={styles.saveBtn as any} type="submit" disabled={loading}>
                {loading ? "Processing..." : isEditMode ? "Update Changes" : "Save Parent"}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default CreateParent;


