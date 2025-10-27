"use client"

import { Bell, Search } from "lucide-react"
import { useAuth } from "../contexts/AuthContext"

export default function OwnerHeader() {
  const { currentUser } = useAuth()

  return (
    <header className="bg-slate-900/80 border-b border-slate-800 backdrop-blur-sm">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex-1">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 h-4 w-4" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-emerald-500"></span>
          </button>

          <div className="flex items-center gap-3">
            <img
              src={currentUser?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=owner"}
              alt="Owner"
              className="h-8 w-8 rounded-full bg-slate-700"
            />
            <span className="text-sm font-medium text-white">{currentUser?.name || "Parking Owner"}</span>
          </div>
        </div>
      </div>
    </header>
  )
}
