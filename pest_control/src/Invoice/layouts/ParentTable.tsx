import React, { useState, useEffect } from "react";
import { Table, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface ParentData {
  _id: string; 
  name: string;
  contactPerson: string;
  mobile: string;
  city: string;
  address: string;
}

const ParentTable: React.FC = () => {
  const navigate = useNavigate();
  // शुरुआत में खाली Array [] रखा है ताकि slice काम करे
  const [data, setData] = useState<ParentData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const API_URL = "http://localhost:5000/api/parents";

  const fetchParents = async () => {
    try {
      const response = await axios.get(API_URL);
      // ✅ Safety Check: अगर Backend से array नहीं आता, तो इसे [] सेट करेगा
      const result = Array.isArray(response.data) ? response.data : [];
      setData(result);
    } catch (error) {
      toast.error("Data load karne mein error aaya!");
      setData([]); // Error आने पर खाली array सेट करें
    }
  };

  useEffect(() => {
    fetchParents();
  }, []);

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;

  // ✅ Safe Slice Logic: यहाँ check लगा दिया है ताकि "slice is not a function" न आये
  const currentRows = Array.isArray(data) ? data.slice(indexOfFirstRow, indexOfLastRow) : [];
  const totalPages = Math.ceil((data?.length || 0) / rowsPerPage);

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      const updatedData = data.filter((item) => item._id !== id);
      setData(updatedData);
      
      toast.success("Parent successfully deleted!", {
        position: "top-right",
        autoClose: 3000,
      });

      if (currentRows.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    } catch (error) {
      toast.error("Delete karne mein dikkat aayi!");
    }
  };

  const handleEdit = (id: string) => {
    navigate(`/create-parent/${id}`);
  };

  return (
    <div className="container mt-4">
      <ToastContainer position="top-right" />

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Parent List</h3>
        <Button variant="success" onClick={() => navigate("/create-parent")}>
          + Parent Create
        </Button>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <Table bordered hover responsive>
            <thead className="table-light">
              <tr>
                <th style={{ width: "50px" }}>ID</th> 
                <th>Parent Name</th>
                <th>Person Name</th>
                <th>Mobile</th>
                <th>City</th>
                <th>Address</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {/* ✅ यहाँ currentRows की लंबाई चेक कर रहे हैं */}
              {currentRows && currentRows.length > 0 ? (
                currentRows.map((item, index) => (
                  <tr key={item._id}>
                    <td>{indexOfFirstRow + index + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.contactPerson}</td>
                    <td>{item.mobile}</td>
                    <td>{item.city}</td>
                    <td>{item.address}</td>
                    <td>
                      <span
                        style={{ cursor: "pointer" }}
                        onClick={() => handleEdit(item._id)}
                      >
                        <i className="bi bi-pencil-square text-primary me-3 fs-5"></i>
                      </span>
                      <span
                        style={{ cursor: "pointer" }}
                        onClick={() => handleDelete(item._id)}
                      >
                        <i className="bi bi-trash text-danger fs-5"></i>
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center">No Data Found</td>
                </tr>
              )}
            </tbody>
          </Table>

          {/* Pagination Buttons */}
          <div className="d-flex justify-content-end mt-3">
            <Button
              variant="secondary"
              className="me-2"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </Button>
            <Button
              variant="secondary"
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentTable;