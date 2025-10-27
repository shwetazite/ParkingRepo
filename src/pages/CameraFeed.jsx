"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, Download, Maximize2, RefreshCw } from "lucide-react"
import toast from "react-hot-toast"
import ParkingCameraFeed from "../components/ParkingCameraFeed"
import { useSelector } from "react-redux"

function CameraFeed() {
  const parkingData = useSelector(state => state.parking)

  const [activeCamera, setActiveCamera] = useState(1)
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => {
      setRefreshing(false)
      toast.success("Camera feed refreshed")
    }, 1500)
  }

  const handleMaximize = () => {
    toast.success("Camera feed would enter fullscreen mode")
  }

  const handleExportData = () => {
    toast.success("Camera data export started")
  }

  const handleActivateFeed = (cameraNumber) => {
    setActiveCamera(cameraNumber)
    toast.success(`Camera ${cameraNumber} activated`)
  }

  return (
    <div className="container py-8 mx-auto">
      <div className="flex items-center mb-6">
        <Link to="/" className="flex items-center text-white hover:text-slate-300 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>

      <motion.div
        className="flex flex-col gap-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1 className="text-3xl font-bold text-white">AI Camera Monitoring</h1>
          <p className="text-slate-400 mt-2">Real-time parking space detection and vehicle tracking</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div
            className="col-span-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg">
              <div className="flex flex-row items-center justify-between p-6 pb-2">
                <div>
                  <h3 className="text-xl font-semibold">Main Entrance Camera</h3>
                  <p className="text-slate-400">AI-powered space detection active</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-emerald-500 px-2.5 py-0.5 text-xs font-medium text-white">
                    Live
                  </span>
                  <button
                    className="h-8 w-8 rounded-md border border-slate-700 hover:bg-slate-800 transition-colors flex items-center justify-center"
                    onClick={handleRefresh}
                    disabled={refreshing}
                  >
                    <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
                  </button>
                  <button
                    className="h-8 w-8 rounded-md border border-slate-700 hover:bg-slate-800 transition-colors flex items-center justify-center"
                    onClick={handleMaximize}
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="p-0">
                <ParkingCameraFeed parkingData={parkingData} />
              </div>
              <div className="flex justify-between border-t border-slate-800 p-4">
                <div className="text-sm text-slate-400">
                  <span className="font-medium text-white">{parkingData.available}</span> available spaces detected
                </div>
                <button
                  className="px-4 py-1 text-sm rounded-md border border-slate-700 hover:bg-slate-800 transition-colors flex items-center"
                  onClick={handleExportData}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Export Data
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg">
              <div className="p-6">
                <h3 className="text-xl font-semibold">Camera Controls</h3>
              </div>
              <div className="p-6 pt-0 space-y-4">
                <div>
                  <label className="text-sm text-slate-400 block mb-2">Detection Sensitivity</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    defaultValue="7"
                    className="w-full accent-emerald-500 bg-slate-800 h-2 rounded-lg appearance-none cursor-pointer"
                    onChange={() => toast.success("Detection sensitivity has been updated")}
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-slate-400 block mb-2">Refresh Rate</label>
                  <select
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                    onChange={() => toast.success("Camera refresh rate has been updated")}
                  >
                    <option>Real-time (1s)</option>
                    <option>Every 5 seconds</option>
                    <option>Every 15 seconds</option>
                    <option>Every 30 seconds</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    className="w-full py-2 px-4 rounded-md bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white transition-all"
                    onClick={() => toast.success("Camera settings have been updated")}
                  >
                    Apply Settings
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg">
              <div className="p-6">
                <h3 className="text-xl font-semibold">AI Detection Stats</h3>
              </div>
              <div className="p-6 pt-0 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Accuracy Rate</span>
                  <span className="font-medium">{parkingData.aiAccuracy}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Processing Time</span>
                  <span className="font-medium">{parkingData.processingTime}ms</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">False Positives</span>
                  <span className="font-medium">{parkingData.falsePositives}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Model Version</span>
                  <span className="font-medium">{parkingData.modelVersion}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Additional Camera Feeds</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                >
                  <div className="rounded-lg bg-slate-800/80 border border-slate-700 overflow-hidden">
                    <div className="p-2 flex items-center justify-between">
                      <span className="text-sm">Camera {i}</span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border ${activeCamera === i ? "text-emerald-500 border-emerald-500" : "text-slate-400 border-slate-600"}`}
                      >
                        {activeCamera === i ? "Active" : "Live"}
                      </span>
                    </div>
                    <div className="relative aspect-video bg-slate-900">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <button
                          className="px-3 py-1 rounded-md border border-slate-700 hover:bg-slate-800 text-sm transition-colors"
                          onClick={() => handleActivateFeed(i)}
                        >
                          {activeCamera === i ? "Feed Active" : "Activate Feed"}
                        </button>
                      </div>
                    </div>
                    <div className="p-2 flex justify-between text-xs text-slate-400">
                      <span>{Math.floor(Math.random() * 20)} vehicles</span>
                      <span>Updated {Math.floor(Math.random() * 60)}s ago</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default CameraFeed
