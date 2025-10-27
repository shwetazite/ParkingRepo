"use client"

import { useState } from "react"
import { RefreshCw, ZoomIn, ZoomOut } from "lucide-react"
import { motion } from "framer-motion"
import toast from "react-hot-toast"

export default function ParkingOverview({ parkingData }) {
  const [zoom, setZoom] = useState(1)
  const [loading, setLoading] = useState(false)
  const [localParkingData, setLocalParkingData] = useState(parkingData)

  const refreshData = () => {
    setLoading(true)
    toast.success("Fetching latest parking information")

    setTimeout(() => {
      // Simulate data refresh with slight variations
      const updatedData = {
        ...localParkingData,
        available: Math.max(30, Math.min(60, localParkingData.available + Math.floor(Math.random() * 11) - 5)),
        sections: localParkingData.sections.map((section) => ({
          ...section,
          available: Math.max(5, Math.min(section.total, section.available + Math.floor(Math.random() * 5) - 2)),
        })),
      }
      setLocalParkingData(updatedData)
      setLoading(false)

      toast.success(`Now showing ${updatedData.available} available spaces`)
    }, 1500)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <span className="inline-flex items-center rounded-full bg-emerald-500 px-2.5 py-0.5 text-xs font-medium text-white">
            {localParkingData.available} Available
          </span>
          <span className="ml-2 inline-flex items-center rounded-full border border-slate-700 px-2.5 py-0.5 text-xs font-medium">
            {localParkingData.total - localParkingData.available} Occupied
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="h-8 w-8 rounded-md border border-slate-700 hover:bg-slate-800 transition-colors flex items-center justify-center"
            onClick={() => {
              setZoom(Math.max(0.5, zoom - 0.1))
              toast.success("Map view zoomed out")
            }}
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            className="h-8 w-8 rounded-md border border-slate-700 hover:bg-slate-800 transition-colors flex items-center justify-center"
            onClick={() => {
              setZoom(Math.min(1.5, zoom + 0.1))
              toast.success("Map view zoomed in")
            }}
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            className="h-8 w-8 rounded-md border border-slate-700 hover:bg-slate-800 transition-colors flex items-center justify-center"
            onClick={refreshData}
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      <div className="relative border border-slate-800 rounded-lg overflow-hidden bg-slate-900/80 shadow-lg">
        <motion.div
          className="relative min-h-[400px] transition-transform duration-300 ease-in-out"
          style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <ParkingMap available={localParkingData.available} total={localParkingData.total} />
        </motion.div>

        {loading && (
          <motion.div
            className="absolute inset-0 bg-slate-900/70 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="text-center">
              <RefreshCw className="h-8 w-8 animate-spin mx-auto text-emerald-500" />
              <p className="mt-2 text-sm text-slate-400">Updating parking data...</p>
            </div>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {localParkingData.sections.map((section, index) => (
          <motion.div
            key={section.id}
            className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/50 hover:border-emerald-900/50 transition-colors cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() =>
              toast.success(`Section ${section.id}: ${section.available} spaces available out of ${section.total}`)
            }
          >
            <div className="flex justify-between items-center">
              <h3 className="font-medium">Section {section.id}</h3>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${section.available > 5 ? "bg-emerald-500 text-white" : "bg-amber-500 text-white"}`}
              >
                {section.available}/{section.total}
              </span>
            </div>
            <div className="mt-2 h-2 bg-slate-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(section.available / section.total) * 100}%` }}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function ParkingMap({ available, total }) {
  // Generate parking spaces with consistent occupancy based on available/total ratio
  const generateParkingSpaces = () => {
    const spaces = []
    const sections = ["A", "B", "C"]
    const occupiedCount = total - available
    let occupiedSoFar = 0

    // Calculate probability of a space being occupied
    const occupancyRate = occupiedCount / total

    sections.forEach((section, sIndex) => {
      for (let i = 1; i <= 40; i++) {
        // Determine if a space is occupied based on overall occupancy rate
        // but with some randomness to make it look realistic
        let isOccupied = Math.random() < occupancyRate

        // Ensure we don't exceed the total number of occupied spaces
        if (isOccupied && occupiedSoFar >= occupiedCount) {
          isOccupied = false
        } else if (isOccupied) {
          occupiedSoFar++
        }

        // If we're near the end and haven't filled our quota, force some to be occupied
        if (!isOccupied && occupiedSoFar < occupiedCount && i > 30 && section === "C") {
          isOccupied = true
          occupiedSoFar++
        }

        spaces.push({
          id: `${section}${i}`,
          section,
          number: i,
          isOccupied,
        })
      }
    })

    return spaces
  }

  const parkingSpaces = generateParkingSpaces()

  return (
    <div className="p-4 flex flex-col gap-8">
      {["A", "B", "C"].map((section) => (
        <div key={section} className="space-y-2">
          <h3 className="text-sm font-medium text-slate-400">Section {section}</h3>
          <div className="grid grid-cols-10 gap-2">
            {parkingSpaces
              .filter((space) => space.section === section)
              .map((space) => (
                <motion.div
                  key={space.id}
                  className={`aspect-[2/3] rounded-sm flex items-center justify-center text-xs font-medium cursor-pointer ${
                    space.isOccupied
                      ? "bg-red-500/20 text-red-500 border border-red-500/50"
                      : "bg-emerald-500/20 text-emerald-500 border border-emerald-500/50"
                  }`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, delay: Math.random() * 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => toast.success(`Space ${space.id} is ${space.isOccupied ? "occupied" : "available"}`)}
                >
                  {space.number}
                </motion.div>
              ))}
          </div>
        </div>
      ))}

      <div className="flex justify-center mt-4">
        <div className="bg-slate-800/80 px-8 py-2 rounded-lg text-center border border-slate-700">
          <span className="text-sm text-slate-400">Main Entrance</span>
        </div>
      </div>
    </div>
  )
}
