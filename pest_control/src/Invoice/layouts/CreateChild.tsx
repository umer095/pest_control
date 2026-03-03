import React, { useState, useEffect } from "react";
import { Button, Form, Row, Col, Card } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const CreateChild: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [parents, setParents] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    parent_id: "",
    child_name: "",
    contact_person: "",
    service_type: "",
    service_charge: "",
    create_date: new Date().toISOString().split("T")[0],
    final_date: ""
  });

  const styles = {
    container: { backgroundColor: "#f8f9fa", minHeight: "100vh", padding: "40px 20px" },
    card: {
      border: "none",
      borderRadius: "15px",
      maxWidth: "900px",
      margin: "0 auto",
      boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
    },
    header: {
      fontWeight: "800",
      color: "#1a2b3c",
      fontSize: "1.8rem",
      marginBottom: "30px",
      textTransform: "uppercase" as "uppercase"
    },
    label: { fontWeight: "600", fontSize: "0.95rem", color: "#344767", marginBottom: "8px" },
    input: {
      borderRadius: "8px",
      padding: "12px 15px",
      border: "1px solid #d2d6da",
      fontSize: "0.95rem"
    },
    saveBtn: {
      backgroundColor: "#00a651",
      border: "none",
      color: "white",
      padding: "12px 40px",
      fontWeight: "bold",
      borderRadius: "8px"
    },
    cancelBtn: {
      borderRadius: "8px",
      padding: "12px 40px",
      fontWeight: "bold",
      border: "1px solid #d2d6da",
      backgroundColor: "white",
      color: "#344767"
    }
  };

  useEffect(() => {
    axios.get("http://localhost:5000/api/parents")
      .then(res => setParents(res.data))
      .catch(() => toast.error("Parent data load failed!"));

    if (isEdit) {
      axios.get(`http://localhost:5000/api/children/${id}`)
        .then(res => {
          const data = res.data;

          setFormData({
            ...data,
            parent_id: typeof data.parent_id === "object"
              ? data.parent_id._id
              : data.parent_id
          });
        });
    }
  }, [id, isEdit]);

  const handleParentSelect = (e: any) => {
    const selectedId = e.target.value;

    const selectedParent = parents.find(p => p._id === selectedId);

    setFormData(prev => ({
      ...prev,
      parent_id: selectedId,
      contact_person: selectedParent?.contactPerson || ""
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/children/${id}`, formData);
      } else {
        await axios.post("http://localhost:5000/api/children", formData);
      }
      toast.success("Child data saved!");
      setTimeout(() => navigate("/child"), 1500);
    } catch (err) {
      toast.error("Error saving data!");
    }
  };

  return (
    <div style={styles.container}>
      <ToastContainer position="top-right" />
      <Card style={styles.card}>
        <Card.Body className="p-5">
          <h2 style={styles.header}>
            {isEdit ? "EDIT CHILD ENTRY" : "CREATE NEW CHILD"}
          </h2>

          <Form onSubmit={handleSubmit}>

            <Row>
              <Col md={12}>
                <Form.Group className="mb-4">
                  <Form.Label style={styles.label}>Flat / Shop / Branch Name *</Form.Label>
                  <Form.Control
                    name="child_name"
                    value={formData.child_name}
                    onChange={(e) => setFormData({ ...formData, child_name: e.target.value })}
                    style={styles.input}
                    placeholder="Enter Branch Name"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label style={styles.label}>Person Name *</Form.Label>

                  <Form.Control
                    as="select"
                    value={formData.parent_id}
                    onChange={handleParentSelect}
                    style={styles.input}
                    required
                  >
                    <option value="">Select Person</option>

                    {parents.map((parent) => (
                      <option key={parent._id} value={parent._id}>
                        {parent.contactPerson}
                      </option>
                    ))}
                  </Form.Control>

                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label style={styles.label}>Service Type *</Form.Label>
                  <Form.Control
                    name="service_type"
                    value={formData.service_type}
                    onChange={(e) => setFormData({ ...formData, service_type: e.target.value })}
                    style={styles.input}
                    placeholder="e.g. Termite / Cockroach"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label style={styles.label}>Service Charge *</Form.Label>
                  <Form.Control
                    type="number"
                    name="service_charge"
                    value={formData.service_charge}
                    onChange={(e) => setFormData({ ...formData, service_charge: e.target.value })}
                    style={styles.input}
                    placeholder="Enter Amount"
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label style={styles.label}>Create Date *</Form.Label>
                  <Form.Control
                    type="date"
                    name="create_date"
                    value={formData.create_date}
                    onChange={(e) => setFormData({ ...formData, create_date: e.target.value })}
                    style={styles.input}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label style={styles.label}>Final Date *</Form.Label>
                  <Form.Control
                    type="date"
                    name="final_date"
                    value={formData.final_date}
                    onChange={(e) => setFormData({ ...formData, final_date: e.target.value })}
                    style={styles.input}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="d-flex justify-content-end mt-5">
              <Button style={styles.cancelBtn} className="me-3" onClick={() => navigate("/child")}>
                Cancel
              </Button>
              <Button style={styles.saveBtn} type="submit">
                {isEdit ? "Update Details" : "Save Child"}
              </Button>
            </div>

          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default CreateChild;