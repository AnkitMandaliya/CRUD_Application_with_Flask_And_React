import {
  Navbar,
  Container,
  Button,
  Row,
  Col,
  Form,
  Table,
  Pagination,
} from "react-bootstrap";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import {
  loadUsers,
  addUserThunk,
  deleteUserThunk,
  updateUserThunk,
} from "../redux/action";

export function Home() {
  const dispatch = useDispatch();
  const { users, msg, totalCount } = useSelector((state) => state.app);

  const initialState = { name: "", email: "", contact: "", address: "" };
  const [formData, setFormData] = useState(initialState);
  const { name, email, contact, address } = formData;

  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    dispatch(loadUsers(currentPage, usersPerPage, searchQuery));
  }, [dispatch, currentPage, usersPerPage, searchQuery]);

  useEffect(() => {
    if (msg) {
      if (msg.includes("success")) {
        toast.success(msg);
      } else {
        toast.error(msg);
      }
    }
  }, [msg]);

  const handleDelete = (id) => {
    dispatch(deleteUserThunk(id));
  };

  const handleUpdate = (user) => {
    // Correct the dispatch to use the thunk
    dispatch(updateUserThunk(user));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !contact || !address) {
      toast.error("Please fill all fields");
      return;
    }
    dispatch(addUserThunk(formData));
    setFormData(initialState);
  };

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const totalPages = Math.ceil(totalCount / usersPerPage);
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <>
      <Navbar
        bg="primary"
        variant="dark"
        className="justify-content-center shadow-sm mb-4"
      >
        <Navbar.Brand className="fw-semibold fs-4">
          Python Flask MongoDB React Redux CRUD Application
        </Navbar.Brand>
      </Navbar>

      <Container fluid className="vh-100 d-flex flex-column">
        <Row className="flex-grow-1">
          <Col md={4} className="p-4">
            <h2>Add User</h2>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={name}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={email}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Contact</Form.Label>
                <Form.Control
                  type="text"
                  name="contact"
                  placeholder="Contact"
                  value={contact}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={address}
                  onChange={handleChange}
                />
              </Form.Group>
              <Button
                type="submit"
                variant="primary"
                className="w-100 fw-semibold"
              >
                Submit
              </Button>
            </Form>
          </Col>

          <Col md={8} className="p-4">
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </Form.Group>
            <Table striped bordered hover className="shadow-sm">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Address</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users && users.length > 0 ? (
                  users.map((user, index) => (
                    <tr key={user.id || index}>
                      <td>{(currentPage - 1) * usersPerPage + index + 1}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.contact}</td>
                      <td>{user.address}</td>
                      <td>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDelete(user.id)}
                          className="me-2"
                        >
                          Delete
                        </Button>
                        <Button
                          variant="info"
                          size="sm"
                          onClick={() => handleUpdate(user)}
                        >
                          Update
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center text-muted">
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
            {totalPages > 1 && (
              <Pagination className="justify-content-center">
                <Pagination.Prev
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                />
                {pageNumbers.map((number) => (
                  <Pagination.Item
                    key={number}
                    active={number === currentPage}
                    onClick={() => paginate(number)}
                  >
                    {number}
                  </Pagination.Item>
                ))}
                <Pagination.Next
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  disabled={currentPage === totalPages}
                />
              </Pagination>
            )}
          </Col>
        </Row>
      </Container>
    </>
  );
}