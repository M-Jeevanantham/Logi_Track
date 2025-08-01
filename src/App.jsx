import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Register_login from './Register_login';
import ProtectedRoute from './ProtectedRoute';
import BusinessPage from './BusinessPage';
import DriverPage from './DriverPage';
import CustomerPage from './CustomerPage';

const Unauthorized = () => <div>Unauthorized Access</div>;

// Define routes as objects
const routes = [
  { path: "/", element: <Register_login /> },
  {
    path: "/customer",
    element: (
      <ProtectedRoute allowedRoles={["CUSTOMER"]}>
        <CustomerPage/>
      </ProtectedRoute>
    ),
  },
  {
    path: "/business",
    element: (
      <ProtectedRoute allowedRoles={["BUSINESS"]}>
        <BusinessPage/>
      </ProtectedRoute>
    ),
  },
  {
    path: "/driver",
    element: (
      <ProtectedRoute allowedRoles={["DRIVER"]}>
        <DriverPage/>
      </ProtectedRoute>
    ),
  },
  { path: "/unauthorized", element: <Unauthorized /> },
];

const App = () => {
  return (
    <Routes>
      {routes.map(({ path, element }) => (
        <Route key={path} path={path} element={element} />
      ))}
    </Routes>
  );
};

export default App;