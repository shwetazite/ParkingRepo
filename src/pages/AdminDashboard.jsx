"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Search, Edit, Trash2, Users, ParkingSquare, BarChart4, Settings, Camera } from "lucide-react"
import toast from "react-hot-toast"
import { useAuth } from "../contexts/AuthContext"
import AdminCameraMonitor from "../components/AdminCameraMonitor"

export default function AdminDashboard() {
  const { getAllParkingOwners, getAllParkingLots, registerParkingOwner, updateParkingOwner, deleteParkingOwner } =
    useAuth()
  const [activeTab, setActiveTab] = useState("owners")
  const [searchQuery, setSearchQuery] = useState("")
  const [showAddOwnerModal, setShowAddOwnerModal] = useState(false)
  const [showEditOwnerModal, setShowEditOwnerModal] = useState(false)
  const [currentOwner, setCurrentOwner] = useState(null)
  const [newOwner, setNewOwner] = useState({
    name: "",
    email: "",
    password: "",
  })

  const parkingOwners = getAllParkingOwners()
  const parkingLots = getAllParkingLots ? getAllParkingLots() : [];
  console.log("admin parkingLots", parkingLots);

  const filteredOwners = parkingOwners.filter(
    (owner) =>
      owner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      owner.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredLots = parkingLots.filter(
    (lot) =>
      lot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lot.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lot.ownerName.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleAddOwner = () => {
    if (!newOwner.name || !newOwner.email || !newOwner.password) {
      toast.error("Please fill all fields")
      return
    }

    const addOwnerSuccess = registerParkingOwner(newOwner)
    if (addOwnerSuccess) {
      setShowAddOwnerModal(false)
      setNewOwner({
        name: "",
        email: "",
        password: "",
      })
    }
  }

  const handleEditOwner = () => {
    if (!currentOwner.name || !currentOwner.email) {
      toast.error("Please fill all fields")
      return
    }

    const { id, name, email } = currentOwner
    const success = updateParkingOwner(id, { name, email })
    if (success) {
      setShowEditOwnerModal(false)
      setCurrentOwner(null)
    }
  }

  const handleDeleteOwner = (ownerId) => {
    if (window.confirm("Are you sure you want to delete this parking owner?")) {
      deleteParkingOwner(ownerId)
    }
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "owners":
        return (
          <div className="bg-slate-900/80 border border-slate-800 rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-white">Parking Owners</h2>
              <button
                onClick={() => setShowAddOwnerModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors"
              >
                <Plus className="h-4 w-4" />
                Add Owner
              </button>
            </div>

            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 h-4 w-4" />
              <input
                type="text"
                placeholder="Search owners..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs uppercase bg-slate-800 text-slate-400">
                  <tr>
                    <th className="px-6 py-3 rounded-tl-lg">Name</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Parking Lots</th>
                    <th className="px-6 py-3">Total Earnings</th>
                    <th className="px-6 py-3 rounded-tr-lg">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOwners.length > 0 ? (
                    filteredOwners.map((owner, index) => (
                      <motion.tr
                        key={owner.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className={`border-b border-slate-800 ${index % 2 === 0 ? "bg-slate-900" : "bg-slate-800/50"}`}
                      >
                        <td className="px-6 py-4 font-medium text-white">
                          <div className="flex items-center gap-3">
                            <img
                              src={owner.avatar || "/placeholder.svg"}
                              alt={owner.name}
                              className="h-8 w-8 rounded-full bg-slate-700"
                            />
                            {owner.name}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-300">{owner.email}</td>
                        <td className="px-6 py-4 text-slate-300">{owner.parkingLots?.length || 0}</td>
                        <td className="px-6 py-4 text-slate-300">
                          ₹{owner.parkingLots?.reduce((total, lot) => total + (lot.earnings || 0), 0).toLocaleString()}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setCurrentOwner(owner)
                                setShowEditOwnerModal(true)
                              }}
                              className="p-1 text-blue-500 hover:text-blue-600"
                              title="Edit"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteOwner(owner.id)}
                              className="p-1 text-red-500 hover:text-red-600"
                              title="Delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-6 py-4 text-center text-slate-400">
                        No parking owners found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )

      case "parkingLots":
        return (
          <div className="bg-slate-900/80 border border-slate-800 rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-white">All Parking Lots</h2>
            </div>

            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 h-4 w-4" />
              <input
                type="text"
                placeholder="Search parking lots..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs uppercase bg-slate-800 text-slate-400">
                  <tr>
                    <th className="px-6 py-3 rounded-tl-lg">Name</th>
                    <th className="px-6 py-3">Owner</th>
                    <th className="px-6 py-3">Location</th>
                    <th className="px-6 py-3">Capacity</th>
                    <th className="px-6 py-3">Fare/Hour</th>
                    <th className="px-6 py-3">Earnings</th>
                    <th className="px-6 py-3 rounded-tr-lg">Layout</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLots.length > 0 ? (
                    filteredLots.map((lot, index) => (
                      <motion.tr
                        key={lot.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className={`border-b border-slate-800 ${index % 2 === 0 ? "bg-slate-900" : "bg-slate-800/50"}`}
                      >
                        <td className="px-6 py-4 font-medium text-white">{lot.name}</td>
                        <td className="px-6 py-4 text-slate-300">{lot.ownerName}</td>
                        <td className="px-6 py-4 text-slate-300">{lot.location}</td>
                        <td className="px-6 py-4 text-slate-300">{lot.capacity}</td>
                        <td className="px-6 py-4 text-slate-300">₹{lot.farePerHour}</td>
                        <td className="px-6 py-4 text-slate-300">₹{lot.earnings.toLocaleString()}</td>
                        <td className="px-6 py-4 text-slate-300">
                          {lot.rows}x{lot.columns}
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="px-6 py-4 text-center text-slate-400">
                        No parking lots found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )

      case "cameras":
        return <AdminCameraMonitor parkingLots={parkingLots} />

      case "analytics":
        return (
          <div className="bg-slate-900/80 border border-slate-800 rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-6">System Analytics</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                <h3 className="text-lg font-medium text-emerald-500">Total Owners</h3>
                <p className="text-3xl font-bold text-white mt-2">{parkingOwners.length}</p>
              </div>

              <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                <h3 className="text-lg font-medium text-emerald-500">Total Parking Lots</h3>
                <p className="text-3xl font-bold text-white mt-2">{parkingLots.length}</p>
              </div>

              <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                <h3 className="text-lg font-medium text-emerald-500">Total Earnings</h3>
                <p className="text-3xl font-bold text-white mt-2">
                  ₹{parkingLots.reduce((total, lot) => total + (lot.earnings || 0), 0).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
              <h3 className="text-lg font-medium text-white mb-4">Earnings Distribution</h3>
              <div className="h-64 bg-slate-900 rounded-lg p-4 flex items-center justify-center">
                <p className="text-slate-400">Analytics chart would be displayed here</p>
              </div>
            </div>
          </div>
        )

      case "settings":
        return (
          <div className="bg-slate-900/80 border border-slate-800 rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-6">System Settings</h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-white mb-4">Global Rules</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Maximum Price Cap (₹/hour)</label>
                    <input
                      type="number"
                      className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                      defaultValue={100}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Allowed Operating Hours</label>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-slate-500 mb-1">From</label>
                        <select className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white">
                          {Array.from({ length: 24 }).map((_, i) => (
                            <option key={i} value={i}>
                              {i.toString().padStart(2, "0")}:00
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-500 mb-1">To</label>
                        <select className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white">
                          {Array.from({ length: 24 }).map((_, i) => (
                            <option key={i} value={i} selected={i === 23}>
                              {i.toString().padStart(2, "0")}:00
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">System Maintenance Window</label>
                    <select className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white">
                      <option>Sunday, 02:00 - 04:00</option>
                      <option>Monday, 02:00 - 04:00</option>
                      <option>Tuesday, 02:00 - 04:00</option>
                      <option>Wednesday, 02:00 - 04:00</option>
                      <option>Thursday, 02:00 - 04:00</option>
                      <option>Friday, 02:00 - 04:00</option>
                      <option>Saturday, 02:00 - 04:00</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-white mb-4">Payment Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Payment Gateway</label>
                    <select className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white">
                      <option>FASTag Direct</option>
                      <option>Payment Aggregator</option>
                      <option>Bank Gateway</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Transaction Fee (%)</label>
                    <input
                      type="number"
                      step="0.01"
                      className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                      defaultValue={2.5}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => toast.success("Settings saved successfully")}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors"
                >
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="flex flex-col h-full bg-transparent">
      <div className="flex items-center mb-6">
        <div className="bg-emerald-500/20 p-3 rounded-lg mr-4">
          {activeTab === "owners" && <Users className="h-6 w-6 text-emerald-500" />}
          {activeTab === "parkingLots" && <ParkingSquare className="h-6 w-6 text-emerald-500" />}
          {activeTab === "cameras" && <Camera className="h-6 w-6 text-emerald-500" />}
          {activeTab === "analytics" && <BarChart4 className="h-6 w-6 text-emerald-500" />}
          {activeTab === "settings" && <Settings className="h-6 w-6 text-emerald-500" />}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">
            {activeTab === "owners" && "Parking Owners"}
            {activeTab === "parkingLots" && "Parking Lots"}
            {activeTab === "cameras" && "Camera Monitoring"}
            {activeTab === "analytics" && "System Analytics"}
            {activeTab === "settings" && "System Settings"}
          </h1>
          <p className="text-slate-400">
            {activeTab === "owners" && "Manage parking owner accounts"}
            {activeTab === "parkingLots" && "View all parking lots in the system"}
            {activeTab === "cameras" && "Monitor cameras from all parking lots"}
            {activeTab === "analytics" && "View system performance and statistics"}
            {activeTab === "settings" && "Configure global system settings"}
          </p>
        </div>
      </div>

      <div className="flex gap-4 mb-6 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveTab("owners")}
          className={`px-4 py-2 rounded-md transition-colors whitespace-nowrap ${
            activeTab === "owners"
              ? "bg-emerald-500/20 text-emerald-500"
              : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
        >
          Parking Owners
        </button>
        <button
          onClick={() => setActiveTab("parkingLots")}
          className={`px-4 py-2 rounded-md transition-colors whitespace-nowrap ${
            activeTab === "parkingLots"
              ? "bg-emerald-500/20 text-emerald-500"
              : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
        >
          Parking Lots
        </button>
        <button
          onClick={() => setActiveTab("cameras")}
          className={`px-4 py-2 rounded-md transition-colors whitespace-nowrap ${
            activeTab === "cameras"
              ? "bg-emerald-500/20 text-emerald-500"
              : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
        >
          Camera Monitoring
        </button>
        <button
          onClick={() => setActiveTab("analytics")}
          className={`px-4 py-2 rounded-md transition-colors whitespace-nowrap ${
            activeTab === "analytics"
              ? "bg-emerald-500/20 text-emerald-500"
              : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
        >
          Analytics
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`px-4 py-2 rounded-md transition-colors whitespace-nowrap ${
            activeTab === "settings"
              ? "bg-emerald-500/20 text-emerald-500"
              : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
        >
          Settings
        </button>
      </div>

      {renderTabContent()}

      {/* Add Owner Modal */}
      {showAddOwnerModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-lg shadow-lg p-6 w-full max-w-md"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Add Parking Owner</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                <input
                  type="text"
                  value={newOwner.name}
                  onChange={(e) => setNewOwner({ ...newOwner, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                  placeholder="Enter name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                <input
                  type="email"
                  value={newOwner.email}
                  onChange={(e) => setNewOwner({ ...newOwner, email: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                  placeholder="Enter email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Password</label>
                <input
                  type="password"
                  value={newOwner.password}
                  onChange={(e) => setNewOwner({ ...newOwner, password: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                  placeholder="Enter password"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowAddOwnerModal(false)}
                className="px-4 py-2 border border-slate-700 text-white rounded-md hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddOwner}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors"
              >
                Add Owner
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Edit Owner Modal */}
      {showEditOwnerModal && currentOwner && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-lg shadow-lg p-6 w-full max-w-md"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Edit Parking Owner</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                <input
                  type="text"
                  value={currentOwner.name}
                  onChange={(e) => setCurrentOwner({ ...currentOwner, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                <input
                  type="email"
                  value={currentOwner.email}
                  onChange={(e) => setCurrentOwner({ ...currentOwner, email: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowEditOwnerModal(false)}
                className="px-4 py-2 border border-slate-700 text-white rounded-md hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleEditOwner}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
