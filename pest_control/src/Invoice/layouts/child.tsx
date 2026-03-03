import React, { useState, useEffect } from "react";
import { Table, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

interface ChildData {
  _id: string;
  parent_id: any; // 👈 important change
  child_name: string;
  contact_person: string;
  service_type: string;
  service_charge: number;
  create_date: string;
  final_date: string;
}

const Child: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<ChildData[]>([]);
  const API_URL = "http://localhost:5000/api/children";

  useEffect(() => {
    fetchChildren();
  }, []);

  const fetchChildren = async () => {
    try {
      const res = await axios.get(API_URL);
      setData(res.data);
    } catch (err) {
      toast.error("Data not load !");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setData(data.filter(item => item._id !== id));
      toast.success("Entry deleted successfully!");
    } catch (err) {
      toast.error("Error occurred while deleting the entry.");
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB");
  };

  return (
    <div className="container mt-4">
      <ToastContainer position="top-right" />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-dark">Child / Branch List</h3>

        <Button
          variant="success"
          onClick={() => navigate("/child/create")}
          className="fw-bold px-4"
        >
          + Add New Child
        </Button>
      </div>

      <div className="card shadow-sm border-0 rounded-3">
        <div className="card-body">
          <Table bordered hover responsive className="align-middle text-center">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Parent ID</th>
                <th>Branch Name</th>
                <th>Person Name</th>
                <th>Service</th>
                <th>Charge</th>
                <th>Create Date</th>
                <th>Final Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {data.length > 0 ? (
                data.map((item, index) => (
                  <tr key={item._id}>
                    <td className="fw-bold text-muted">{index + 1}</td>

                    <td className="text-primary small">
                      {typeof item.parent_id === "string"
                        ? `#${item.parent_id.slice(-6)}`
                        : item.parent_id?._id
                        ? `#${item.parent_id._id.slice(-6)}`
                        : "N/A"}
                    </td>

                    <td className="fw-semibold">{item.child_name}</td>
                    <td>{item.contact_person}</td>

                    <td>
                      <span className="badge bg-info text-dark">
                        {item.service_type}
                      </span>
                    </td>

                    <td className="fw-bold text-success">
                      ₹{item.service_charge}
                    </td>

                    <td>{formatDate(item.create_date)}</td>

                    <td className="text-danger fw-bold">
                      {formatDate(item.final_date)}
                    </td>

                    <td>
                      <div className="d-flex justify-content-center">
                        <span
                          style={{ cursor: "pointer" }}
                          onClick={() =>
                            navigate(`/child/edit/${item._id}`)
                          }
                        >
                          <i className="bi bi-pencil-square text-primary me-3 fs-5"></i>
                        </span>

                        <span
                          style={{ cursor: "pointer" }}
                          onClick={() => handleDelete(item._id)}
                        >
                          <i className="bi bi-trash text-danger fs-5"></i>
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="text-center text-muted py-4">
                    No Data Found
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default Child;