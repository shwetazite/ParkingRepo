"use client"

import { Outlet, Link, useNavigate, useLocation } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { Car, ArrowRight, LogOut, User } from "lucide-react"
import { motion } from "framer-motion"
import { selectCurrentUser, logout } from "../store/slices/authSlice"

export default function AppLayout() {
  const currentUser = useSelector(selectCurrentUser)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    dispatch(logout())
    navigate("/login")
  }

  // Don't show entry/exit gate links for admin users
  const isAdmin = currentUser?.role === "admin"

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-950 to-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <motion.div
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Car className="h-6 w-6 text-emerald-500" />
            </motion.div>
            <span className="text-xl font-bold text-white">SmartPark AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-white hover:text-slate-300 transition-colors">
              Dashboard
            </Link>
            {!isAdmin && (
              <>
                <Link
                  to="/entry-gate"
                  className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
                >
                  Entry Gate
                </Link>
                <Link to="/exit-gate" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                  Exit Gate
                </Link>
              </>
            )}
            <Link to="/camera-feed" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
              Camera Feed
            </Link>
            <Link to="/payments" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
              Payments
            </Link>
            {currentUser?.role === "admin" && (
              <Link to="/admin" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                Admin Panel
              </Link>
            )}
            {currentUser?.role === "owner" && (
              <Link to="/owner" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                Owner Panel
              </Link>
            )}
          </nav>
          <div className="flex items-center gap-4">
            {currentUser ? (
              <>
                <div className="hidden md:flex items-center gap-2 text-white">
                  <img
                    src={currentUser.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=user"}
                    alt="User"
                    className="h-8 w-8 rounded-full"
                  />
                  <span>{currentUser.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center px-4 py-2 rounded-md border border-slate-700 text-white hover:bg-slate-800 transition-colors"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center px-4 py-2 rounded-md border border-slate-700 text-white hover:bg-slate-800 transition-colors"
              >
                <User className="mr-2 h-4 w-4" />
                Login
              </Link>
            )}
            {!isAdmin && (
              <Link
                to="/entry-gate"
                className="flex items-center px-4 py-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white transition-all hover:shadow-lg hover:shadow-emerald-900/20"
              >
                FASTag Entry/Exit
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
