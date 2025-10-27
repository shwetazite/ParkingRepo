import { Navigate, useLocation } from "react-router-dom"
import { useSelector } from "react-redux"
import { selectCurrentUser } from "../store/slices/authSlice"
import LoadingSpinner from "./LoadingSpinner"

export default function ProtectedRoute({ children, requiredRole }) {
  const currentUser = useSelector(selectCurrentUser)
  const location = useLocation()
  const loading = useSelector((state) => state.auth.loading)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!currentUser) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (requiredRole && currentUser.role !== requiredRole) {
    // Redirect to home if user doesn't have the required role
    return <Navigate to="/" replace />
  }

  return children
}
