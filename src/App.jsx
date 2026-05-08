import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import TestCases from "./pages/TestCases";
import Bugs from "./pages/Bugs";

import Layout from "./components/layout/Layout";
import PrivateRoute from "./components/common/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </PrivateRoute>
          }
        />

        {/* Test Cases */}
        <Route
          path="/test-cases"
          element={
            <PrivateRoute>
              <Layout>
                <TestCases />
              </Layout>
            </PrivateRoute>
          }
        />

        {/* Bugs */}
        <Route
          path="/bugs"
          element={
            <PrivateRoute>
              <Layout>
                <Bugs />
              </Layout>
            </PrivateRoute>
          }
        />

        {/* Settings */}
        <Route
          path="/settings"
          element={
            <PrivateRoute>
              <Layout>
                <Settings />
              </Layout>
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;