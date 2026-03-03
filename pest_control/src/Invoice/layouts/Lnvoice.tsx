import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { NavLink, useLocation, Outlet } from 'react-router-dom';

const Lnvoice: React.FC = () => {
  const location = useLocation();

  const getNavLinkClass = (path: string) => {
    const isActive = location.pathname === path;

    return isActive 
      ? "nav-link active fw-bold px-3 py-2 rounded-3 bg-light text-success" 
      : "nav-link px-3 py-2 text-secondary fw-semibold";
  };

  return (
    <>
      <Navbar expand="lg" bg="white" className="border-bottom shadow-sm sticky-top py-3">
        <Container>

          <Navbar.Brand as={NavLink} to="/" className="fw-bold fs-4 text-dark">
            INVOICE <span className="text-success">SYSTEM</span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="invoice-nav" className="border-0 shadow-none" />

          <Navbar.Collapse id="invoice-nav">
            <Nav className="ms-auto align-items-center gap-2">

              {/* ✅ FIXED ROUTES */}
              <Nav.Link 
                as={NavLink} 
                to="/parent" 
                className={getNavLinkClass('/parent')}
              >
                Parent
              </Nav.Link>

              <Nav.Link 
                as={NavLink} 
                to="/child" 
                className={getNavLinkClass('/child')}
              >
                Child
              </Nav.Link>

              <Nav.Link 
                as={NavLink} 
                to="/invoice" 
                className={getNavLinkClass('/invoice')}
              >
                Invoice Report
              </Nav.Link>

              <Nav.Link 
                as={NavLink} 
                to="/payment" 
                className={getNavLinkClass('/payment')}
              >
                Payment Tracking
              </Nav.Link>

              {/* Profile */}
              <div className="ms-lg-3 ps-lg-3 border-start d-none d-lg-block">
                <div 
                  className="bg-success text-white rounded-3 d-flex align-items-center justify-content-center fw-bold shadow-sm"
                  style={{ width: '40px', height: '40px' }}
                >
                  AD
                </div>
              </div>

            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ✅ VERY IMPORTANT */}
      <Outlet />
    </>
  );
};

export default Lnvoice;