import { Routes, Route, Navigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { selectCurrentUser } from "./store/slices/authSlice"
import AppLayout from "./components/AppLayout"
import Dashboard from "./pages/Dashboard"
import Login from "./pages/Login"
import EntryGate from "./pages/EntryGate"
import ExitGate from "./pages/ExitGate"
import CameraFeed from "./pages/CameraFeed"
import Payments from "./pages/Payments"
import AdminDashboard from "./pages/AdminDashboard"
import OwnerDashboard from "./pages/OwnerDashboard"
import ProtectedRoute from "./components/ProtectedRoute"

function App() {
  const currentUser = useSelector(selectCurrentUser)

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<AppLayout />}>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/entry-gate"
          element={
            <ProtectedRoute>
              <EntryGate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/exit-gate"
          element={
            <ProtectedRoute>
              <ExitGate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/camera-feed"
          element={
            <ProtectedRoute>
              <CameraFeed />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payments"
          element={
            <ProtectedRoute>
              <Payments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/owner"
          element={
            <ProtectedRoute requiredRole="owner">
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
