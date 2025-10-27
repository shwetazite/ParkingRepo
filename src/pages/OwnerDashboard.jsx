import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Search, Edit, ParkingSquare, BarChart4, Settings, Camera } from "lucide-react"
import toast from "react-hot-toast"
import { useAuth } from "../contexts/AuthContext"
import OwnerSidebar from "../components/OwnerSidebar"
import OwnerHeader from "../components/OwnerHeader"
import OwnerCameraMonitor from "../components/OwnerCameraMonitor"

export default function OwnerDashboard() {
  const { getMyParkingLots, addParkingLot, updateParkingLot } = useAuth()
  const [activeTab, setActiveTab] = useState("parkingLots")
  const [searchQuery, setSearchQuery] = useState("")
  const [showAddLotModal, setShowAddLotModal] = useState(false)
  const [showEditLotModal, setShowEditLotModal] = useState(false)
  const [currentLot, setCurrentLot] = useState(null)
  const [newLot, setNewLot] = useState({
    name: "",
    location: "",
    capacity: 100,
    rows: 10,
    columns: 10,
    farePerHour: 50,
    totalCameras: 3,
    cameras: [
      { id: "main", name: "Main Camera", location: "Overview" },
      { id: "entry", name: "Entry Gate", location: "Entry" },
      { id: "exit", name: "Exit Gate", location: "Exit" },
    ],
    sections: [
      { id: "A", rows: 5, columns: 5, name: "Section A" },
      { id: "B", rows: 5, columns: 5, name: "Section B" },
    ],
  })
  const [showAddSectionModal, setShowAddSectionModal] = useState(false)
  const [showAddCameraModal, setShowAddCameraModal] = useState(false)
  const [newSection, setNewSection] = useState({
    id: "",
    name: "",
    rows: 5,
    columns: 5,
  })
  const [newCamera, setNewCamera] = useState({
    id: "",
    name: "",
    location: "",
  })

  const parkingLots = getMyParkingLots ? getMyParkingLots() : [];
  console.log("parkingLots", parkingLots);

  const filteredLots = parkingLots.filter(
    (lot) =>
      lot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lot.location.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleAddLot = () => {
    if (!newLot.name || !newLot.location) {
      toast.error("Please fill all required fields")
      return
    }

    // Calculate total capacity based on sections
    const totalCapacity = newLot.sections.reduce((total, section) => {
      return total + section.rows * section.columns
    }, 0)

    const success = addParkingLot({
      ...newLot,
      capacity: totalCapacity,
    })

    if (success) {
      setShowAddLotModal(false)
      setNewLot({
        name: "",
        location: "",
        capacity: 100,
        rows: 10,
        columns: 10,
        farePerHour: 50,
        totalCameras: 3,
        cameras: [
          { id: "main", name: "Main Camera", location: "Overview" },
          { id: "entry", name: "Entry Gate", location: "Entry" },
          { id: "exit", name: "Exit Gate", location: "Exit" },
        ],
        sections: [
          { id: "A", rows: 5, columns: 5, name: "Section A" },
          { id: "B", rows: 5, columns: 5, name: "Section B" },
        ],
      })
    }
  }

  const handleEditLot = () => {
    if (!currentLot.name || !currentLot.location) {
      toast.error("Please fill all required fields")
      return
    }

    // Calculate total capacity based on sections
    const totalCapacity = currentLot.sections.reduce((total, section) => {
      return total + section.rows * section.columns
    }, 0)

    const updatedLot = {
      ...currentLot,
      capacity: totalCapacity,
    }

    const success = updateParkingLot(currentLot.id, updatedLot)
    if (success) {
      setShowEditLotModal(false)
      setCurrentLot(null)
    }
  }

  const handleAddSection = () => {
    if (!newSection.id || !newSection.name) {
      toast.error("Please fill all required fields")
      return
    }

    if (currentLot.sections.some((section) => section.id === newSection.id)) {
      toast.error("Section ID already exists")
      return
    }

    const updatedLot = {
      ...currentLot,
      sections: [...currentLot.sections, newSection],
    }

    setCurrentLot(updatedLot)
    setShowAddSectionModal(false)
    setNewSection({
      id: "",
      name: "",
      rows: 5,
      columns: 5,
    })
    toast.success("Section added. Don't forget to save your changes.")
  }

  const handleAddCamera = () => {
    if (!newCamera.id || !newCamera.name || !newCamera.location) {
      toast.error("Please fill all required fields")
      return
    }

    if (currentLot.cameras.some((camera) => camera.id === newCamera.id)) {
      toast.error("Camera ID already exists")
      return
    }

    const updatedLot = {
      ...currentLot,
      cameras: [...currentLot.cameras, newCamera],
      totalCameras: currentLot.totalCameras + 1,
    }

    setCurrentLot(updatedLot)
    setShowAddCameraModal(false)
    setNewCamera({
      id: "",
      name: "",
      location: "",
    })
    toast.success("Camera added. Don't forget to save your changes.")
  }

  const handleRemoveSection = (sectionId) => {
    const updatedSections = currentLot.sections.filter((section) => section.id !== sectionId)
    setCurrentLot({
      ...currentLot,
      sections: updatedSections,
    })
    toast.success("Section removed. Don't forget to save your changes.")
  }

  const handleRemoveCamera = (cameraId) => {
    // Don't allow removing default cameras
    if (["main", "entry", "exit"].includes(cameraId)) {
      toast.error("Cannot remove default cameras")
      return
    }

    const updatedCameras = currentLot.cameras.filter((camera) => camera.id !== cameraId)
    setCurrentLot({
      ...currentLot,
      cameras: updatedCameras,
      totalCameras: currentLot.totalCameras - 1,
    })
    toast.success("Camera removed. Don't forget to save your changes.")
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "parkingLots":
        return (
          <div className="bg-slate-900/80 border border-slate-800 rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-white">My Parking Lots</h2>
              <button
                onClick={() => setShowAddLotModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors"
              >
                <Plus className="h-4 w-4" />
                Add Parking Lot
              </button>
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

            {filteredLots.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLots.map((lot, index) => (
                  <motion.div
                    key={lot.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden"
                  >
                    <div className="p-4 border-b border-slate-700 flex justify-between items-center">
                      <h3 className="font-medium text-white">{lot.name}</h3>
                      <button
                        onClick={() => {
                          setCurrentLot(lot)
                          setShowEditLotModal(true)
                        }}
                        className="p-1 text-slate-400 hover:text-white"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-slate-500">Location</p>
                          <p className="text-sm text-slate-300">{lot.location}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Capacity</p>
                          <p className="text-sm text-slate-300">{lot.capacity} spaces</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Cameras</p>
                          <p className="text-sm text-slate-300">{lot.totalCameras || 3}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Sections</p>
                          <p className="text-sm text-slate-300">{lot.sections?.length || 2}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Fare/Hour</p>
                          <p className="text-sm text-slate-300">₹{lot.farePerHour}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Deposit</p>
                          <p className="text-sm text-slate-300">₹50.00</p>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-slate-700">
                        <p className="text-xs text-slate-500">Total Earnings</p>
                        <p className="text-lg font-medium text-emerald-500">₹{lot.earnings?.toLocaleString() || "0"}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-slate-700/50 p-3 rounded-full">
                    <ParkingSquare className="h-6 w-6 text-slate-400" />
                  </div>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">No parking lots found</h3>
                <p className="text-slate-400 mb-6">You haven't added any parking lots yet.</p>
                <button
                  onClick={() => setShowAddLotModal(true)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors"
                >
                  Add Your First Parking Lot
                </button>
              </div>
            )}
          </div>
        )

      case "cameras":
        return <OwnerCameraMonitor parkingLots={parkingLots} />

      case "analytics":
        return (
          <div className="bg-slate-900/80 border border-slate-800 rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Parking Analytics</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                <h3 className="text-lg font-medium text-emerald-500">Total Parking Lots</h3>
                <p className="text-3xl font-bold text-white mt-2">{parkingLots.length}</p>
              </div>

              <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                <h3 className="text-lg font-medium text-emerald-500">Total Capacity</h3>
                <p className="text-3xl font-bold text-white mt-2">
                  {parkingLots.reduce((total, lot) => total + lot.capacity, 0)} spaces
                </p>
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
            <h2 className="text-xl font-semibold text-white mb-6">Account Settings</h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-white mb-4">Profile Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                    <input
                      type="text"
                      className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                      defaultValue="Parking Owner"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                    <input
                      type="email"
                      className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                      defaultValue="owner@smartpark.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                      defaultValue="+91 9876543210"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-white mb-4">Payment Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Bank Account Number</label>
                    <input
                      type="text"
                      className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                      defaultValue="XXXX XXXX XXXX 1234"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">IFSC Code</label>
                    <input
                      type="text"
                      className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                      defaultValue="ABCD0001234"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">UPI ID</label>
                    <input
                      type="text"
                      className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                      defaultValue="owner@upi"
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
    <div className="flex h-screen bg-gradient-to-br from-slate-950 to-slate-900">
      <OwnerSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <OwnerHeader />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center mb-6">
              <div className="bg-emerald-500/20 p-3 rounded-lg mr-4">
                {activeTab === "parkingLots" && <ParkingSquare className="h-6 w-6 text-emerald-500" />}
                {activeTab === "cameras" && <Camera className="h-6 w-6 text-emerald-500" />}
                {activeTab === "analytics" && <BarChart4 className="h-6 w-6 text-emerald-500" />}
                {activeTab === "settings" && <Settings className="h-6 w-6 text-emerald-500" />}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  {activeTab === "parkingLots" && "My Parking Lots"}
                  {activeTab === "cameras" && "Camera Management"}
                  {activeTab === "analytics" && "Parking Analytics"}
                  {activeTab === "settings" && "Account Settings"}
                </h1>
                <p className="text-slate-400">
                  {activeTab === "parkingLots" && "Manage your parking lots"}
                  {activeTab === "cameras" && "Monitor your parking cameras"}
                  {activeTab === "analytics" && "View performance and statistics"}
                  {activeTab === "settings" && "Configure your account settings"}
                </p>
              </div>
            </div>

            {renderTabContent()}
          </div>
        </main>
      </div>

      {/* Add Parking Lot Modal */}
      {showAddLotModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-lg shadow-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Add Parking Lot</h2>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                  <input
                    type="text"
                    value={newLot.name}
                    onChange={(e) => setNewLot({ ...newLot, name: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                    placeholder="Enter parking lot name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Location</label>
                  <input
                    type="text"
                    value={newLot.location}
                    onChange={(e) => setNewLot({ ...newLot, location: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                    placeholder="Enter location"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Fare per Hour (₹)</label>
                  <input
                    type="number"
                    value={newLot.farePerHour}
                    onChange={(e) => setNewLot({ ...newLot, farePerHour: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                    min="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Deposit Amount (₹)</label>
                  <input
                    type="number"
                    value="50"
                    disabled
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white opacity-70"
                  />
                  <p className="text-xs text-slate-500 mt-1">Fixed deposit amount for all vehicles</p>
                </div>
              </div>

              <div>
                <h3 className="text-md font-medium text-white mb-2">Parking Sections</h3>
                <div className="bg-slate-800 border border-slate-700 rounded-md p-4 mb-2">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left border-b border-slate-700">
                          <th className="pb-2 font-medium text-slate-400">ID</th>
                          <th className="pb-2 font-medium text-slate-400">Name</th>
                          <th className="pb-2 font-medium text-slate-400">Rows</th>
                          <th className="pb-2 font-medium text-slate-400">Columns</th>
                          <th className="pb-2 font-medium text-slate-400">Capacity</th>
                        </tr>
                      </thead>
                      <tbody>
                        {newLot.sections.map((section, index) => (
                          <tr key={index} className="border-b border-slate-700/50">
                            <td className="py-2 text-white">{section.id}</td>
                            <td className="py-2 text-white">{section.name}</td>
                            <td className="py-2 text-white">{section.rows}</td>
                            <td className="py-2 text-white">{section.columns}</td>
                            <td className="py-2 text-white">{section.rows * section.columns}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mb-2">
                  Default sections are pre-configured. You can add more after creating the parking lot.
                </p>
              </div>

              <div>
                <h3 className="text-md font-medium text-white mb-2">Cameras</h3>
                <div className="bg-slate-800 border border-slate-700 rounded-md p-4 mb-2">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left border-b border-slate-700">
                          <th className="pb-2 font-medium text-slate-400">ID</th>
                          <th className="pb-2 font-medium text-slate-400">Name</th>
                          <th className="pb-2 font-medium text-slate-400">Location</th>
                        </tr>
                      </thead>
                      <tbody>
                        {newLot.cameras.map((camera, index) => (
                          <tr key={index} className="border-b border-slate-700/50">
                            <td className="py-2 text-white">{camera.id}</td>
                            <td className="py-2 text-white">{camera.name}</td>
                            <td className="py-2 text-white">{camera.location}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mb-2">
                  Default cameras (Main, Entry, Exit) are pre-configured. You can add more after creating the parking
                  lot.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowAddLotModal(false)}
                className="px-4 py-2 border border-slate-700 text-white rounded-md hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddLot}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors"
              >
                Add Parking Lot
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Edit Parking Lot Modal */}
      {showEditLotModal && currentLot && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-lg shadow-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Edit Parking Lot</h2>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                  <input
                    type="text"
                    value={currentLot.name}
                    onChange={(e) => setCurrentLot({ ...currentLot, name: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Location</label>
                  <input
                    type="text"
                    value={currentLot.location}
                    onChange={(e) => setCurrentLot({ ...currentLot, location: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Fare per Hour (₹)</label>
                  <input
                    type="number"
                    value={currentLot.farePerHour}
                    onChange={(e) => setCurrentLot({ ...currentLot, farePerHour: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                    min="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Deposit Amount (₹)</label>
                  <input
                    type="number"
                    value="50"
                    disabled
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white opacity-70"
                  />
                  <p className="text-xs text-slate-500 mt-1">Fixed deposit amount for all vehicles</p>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-md font-medium text-white">Parking Sections</h3>
                  <button
                    onClick={() => setShowAddSectionModal(true)}
                    className="px-3 py-1 text-xs bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors flex items-center gap-1"
                  >
                    <Plus className="h-3 w-3" /> Add Section
                  </button>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-md p-4 mb-2">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left border-b border-slate-700">
                          <th className="pb-2 font-medium text-slate-400">ID</th>
                          <th className="pb-2 font-medium text-slate-400">Name</th>
                          <th className="pb-2 font-medium text-slate-400">Rows</th>
                          <th className="pb-2 font-medium text-slate-400">Columns</th>
                          <th className="pb-2 font-medium text-slate-400">Capacity</th>
                          <th className="pb-2 font-medium text-slate-400">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentLot.sections?.map((section, index) => (
                          <tr key={index} className="border-b border-slate-700/50">
                            <td className="py-2 text-white">{section.id}</td>
                            <td className="py-2 text-white">{section.name}</td>
                            <td className="py-2 text-white">
                              <input
                                type="number"
                                value={section.rows}
                                onChange={(e) => {
                                  const updatedSections = [...currentLot.sections]
                                  updatedSections[index].rows = Number.parseInt(e.target.value)
                                  setCurrentLot({
                                    ...currentLot,
                                    sections: updatedSections,
                                  })
                                }}
                                className="w-16 bg-slate-700 border border-slate-600 rounded-md p-1 text-white text-center"
                                min="1"
                              />
                            </td>
                            <td className="py-2 text-white">
                              <input
                                type="number"
                                value={section.columns}
                                onChange={(e) => {
                                  const updatedSections = [...currentLot.sections]
                                  updatedSections[index].columns = Number.parseInt(e.target.value)
                                  setCurrentLot({
                                    ...currentLot,
                                    sections: updatedSections,
                                  })
                                }}
                                className="w-16 bg-slate-700 border border-slate-600 rounded-md p-1 text-white text-center"
                                min="1"
                              />
                            </td>
                            <td className="py-2 text-white">{section.rows * section.columns}</td>
                            <td className="py-2 text-white">
                              <button
                                onClick={() => handleRemoveSection(section.id)}
                                className="text-red-500 hover:text-red-400"
                                title="Remove Section"
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-md font-medium text-white">Cameras</h3>
                  <button
                    onClick={() => setShowAddCameraModal(true)}
                    className="px-3 py-1 text-xs bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors flex items-center gap-1"
                  >
                    <Plus className="h-3 w-3" /> Add Camera
                  </button>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-md p-4 mb-2">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left border-b border-slate-700">
                          <th className="pb-2 font-medium text-slate-400">ID</th>
                          <th className="pb-2 font-medium text-slate-400">Name</th>
                          <th className="pb-2 font-medium text-slate-400">Location</th>
                          <th className="pb-2 font-medium text-slate-400">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentLot.cameras?.map((camera, index) => (
                          <tr key={index} className="border-b border-slate-700/50">
                            <td className="py-2 text-white">{camera.id}</td>
                            <td className="py-2 text-white">{camera.name}</td>
                            <td className="py-2 text-white">{camera.location}</td>
                            <td className="py-2 text-white">
                              {!["main", "entry", "exit"].includes(camera.id) && (
                                <button
                                  onClick={() => handleRemoveCamera(camera.id)}
                                  className="text-red-500 hover:text-red-400"
                                  title="Remove Camera"
                                >
                                  Remove
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowEditLotModal(false)}
                className="px-4 py-2 border border-slate-700 text-white rounded-md hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleEditLot}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Add Section Modal */}
      {showAddSectionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-lg shadow-lg p-6 w-full max-w-md"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Add Parking Section</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Section ID</label>
                <input
                  type="text"
                  value={newSection.id}
                  onChange={(e) => setNewSection({ ...newSection, id: e.target.value.toUpperCase() })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                  placeholder="e.g. C, D, E..."
                  maxLength={2}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Section Name</label>
                <input
                  type="text"
                  value={newSection.name}
                  onChange={(e) => setNewSection({ ...newSection, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                  placeholder="e.g. Section C"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Rows</label>
                  <input
                    type="number"
                    value={newSection.rows}
                    onChange={(e) => setNewSection({ ...newSection, rows: Number.parseInt(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Columns</label>
                  <input
                    type="number"
                    value={newSection.columns}
                    onChange={(e) => setNewSection({ ...newSection, columns: Number.parseInt(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                    min="1"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowAddSectionModal(false)}
                className="px-4 py-2 border border-slate-700 text-white rounded-md hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSection}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors"
              >
                Add Section
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Add Camera Modal */}
      {showAddCameraModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-lg shadow-lg p-6 w-full max-w-md"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Add Camera</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Camera ID</label>
                <input
                  type="text"
                  value={newCamera.id}
                  onChange={(e) => setNewCamera({ ...newCamera, id: e.target.value.toLowerCase() })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                  placeholder="e.g. section_a, corner_1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Camera Name</label>
                <input
                  type="text"
                  value={newCamera.name}
                  onChange={(e) => setNewCamera({ ...newCamera, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                  placeholder="e.g. Section A Camera"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Location</label>
                <input
                  type="text"
                  value={newCamera.location}
                  onChange={(e) => setNewCamera({ ...newCamera, location: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                  placeholder="e.g. North Corner, Section A"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowAddCameraModal(false)}
                className="px-4 py-2 border border-slate-700 text-white rounded-md hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCamera}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors"
              >
                Add Camera
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
