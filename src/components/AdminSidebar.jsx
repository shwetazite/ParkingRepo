"use client"

import { Link } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { motion } from "framer-motion"
import { LogOut, Users, ParkingSquare, BarChart4, Settings, Car } from "lucide-react"
import { selectCurrentUser, logout } from "../store/slices/authSlice"

export default function AdminSidebar({ activeTab, setActiveTab }) {
  const currentUser = useSelector(selectCurrentUser)
  const dispatch = useDispatch()

  const menuItems = [
    { id: "owners", label: "Parking Owners", icon: Users },
    { id: "parkingLots", label: "Parking Lots", icon: ParkingSquare },
    { id: "analytics", label: "Analytics", icon: BarChart4 },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
      <div className="p-4 border-b border-slate-800">
        <Link to="/" className="flex items-center gap-2">
          <motion.div
            initial={{ rotate: -10 }}
            animate={{ rotate: 0 }}
            whileHover={{ rotate: 10, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Car className="h-6 w-6 text-emerald-500" />
          </motion.div>
          <span className="text-xl font-bold text-white">SmartPark AI</span>
        </Link>
      </div>

      <div className="p-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <img
            src={currentUser?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=admin"}
            alt="Admin"
            className="h-10 w-10 rounded-full bg-slate-700"
          />
          <div>
            <p className="font-medium text-white">{currentUser?.name || "Admin User"}</p>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-4">Management</p>
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  activeTab === item.id
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={() => dispatch(logout())}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  )
}
