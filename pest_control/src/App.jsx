import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Lnvoice from "./Invoice/layouts/Lnvoice"; 
import ParentTable from "./Invoice/layouts/ParentTable";
import CreateParent from "./Invoice/layouts/CreateParent";
import Child from "./Invoice/layouts/child"; 
import CreateChild from "./Invoice/layouts/CreateChild"; 
import InvoiceRiport from "./Invoice/layouts/InvoiceRiport";
import CreateInvoice from "./Invoice/layouts/CreateInvoice";
import PaymentTable from "./Invoice/layouts/PaymentTable";
import PaymentForm from "./Invoice/layouts/PaymentForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ Layout Wrapper */}
        <Route path="/" element={<Lnvoice />}>

          {/* Parent */}
          <Route index element={<ParentTable />} />
          <Route path="parent" element={<ParentTable />} />
          <Route path="parent/create" element={<CreateParent />} />
          <Route path="parent/edit/:id" element={<CreateParent />} />

          {/* Child */}
          <Route path="child" element={<Child />} />
          <Route path="child/create" element={<CreateChild />} />
          <Route path="child/edit/:id" element={<CreateChild />} />

          {/* Invoice */}
          <Route path="invoice" element={<InvoiceRiport />} />
          <Route path="invoice/create" element={<CreateInvoice />} />
          <Route path="invoice/edit/:id" element={<CreateInvoice />} />

          {/* Payment */}
          <Route path="payment" element={<PaymentTable />} />
          <Route path="payment/create" element={<PaymentForm />} />
          <Route path="payment/edit/:id" element={<PaymentForm />} />

        </Route>

        {/* Default */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;