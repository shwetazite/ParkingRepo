"use client"

import { useState } from "react"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, RefreshCw } from "lucide-react"
import toast from "react-hot-toast"
import FASTagScanner from "../components/FASTagScanner"
import { selectAllTransactions } from "../store/slices/transactionSlice"

export default function EntryGate() {
  const transactionData = useSelector(selectAllTransactions)
  const [stats, setStats] = useState({
    totalEntries: 0,
    validTags: 0,
    invalidTags: 0,
    avgProcessingTime: 2.3,
  })
  const [loading, setLoading] = useState(false)

  const refreshStats = () => {
    setLoading(true)
    toast.success("Refreshing entry gate statistics...")

    setTimeout(() => {
      // Simulate updated stats
      setStats({
        totalEntries: stats.totalEntries + Math.floor(Math.random() * 5),
        validTags: stats.validTags + Math.floor(Math.random() * 4),
        invalidTags: stats.invalidTags + Math.floor(Math.random() * 2),
        avgProcessingTime: Number.parseFloat((2 + Math.random()).toFixed(1)),
      })
      setLoading(false)
      toast.success("Entry gate statistics updated")
    }, 1500)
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
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Entry Gate</h1>
            <p className="text-slate-400 mt-2">FASTag-powered vehicle entry system</p>
          </div>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-md border border-slate-700 hover:bg-slate-800 transition-colors text-white"
            onClick={refreshStats}
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh Stats
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg p-6"
          >
            <h3 className="text-lg font-medium text-slate-400">Total Entries Today</h3>
            <p className="text-3xl font-bold mt-2">{stats.totalEntries}</p>
            <div className="mt-4 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1 }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg p-6"
          >
            <h3 className="text-lg font-medium text-slate-400">Valid FASTag Reads</h3>
            <p className="text-3xl font-bold mt-2">{stats.validTags}</p>
            <div className="mt-4 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: `${(stats.validTags / (stats.validTags + stats.invalidTags)) * 100}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg p-6"
          >
            <h3 className="text-lg font-medium text-slate-400">Invalid/Missing Tags</h3>
            <p className="text-3xl font-bold mt-2">{stats.invalidTags}</p>
            <div className="mt-4 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-red-500"
                initial={{ width: 0 }}
                animate={{ width: `${(stats.invalidTags / (stats.validTags + stats.invalidTags)) * 100}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg p-6"
          >
            <h3 className="text-lg font-medium text-slate-400">Avg. Processing Time</h3>
            <p className="text-3xl font-bold mt-2">{stats.avgProcessingTime}s</p>
            <div className="mt-4 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-blue-500"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (stats.avgProcessingTime / 5) * 100)}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg">
            <div className="p-6">
              <h2 className="text-xl font-semibold">Entry Gate Live Feed</h2>
              <p className="text-slate-400 mt-1">FASTag detection and barrier control</p>
            </div>
            <div className="p-6 pt-0">
              <FASTagScanner transactionData={transactionData} isEntryGate={true} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg">
            <div className="p-6">
              <h2 className="text-xl font-semibold">Entry Process Flow</h2>
              <p className="text-slate-400 mt-1">Automated vehicle entry using FASTag</p>
            </div>
            <div className="p-6 pt-0">
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { step: 1, title: "Vehicle Arrival", desc: "Vehicle arrives at entry gate" },
                  { step: 2, title: "FASTag Read", desc: "RFID reader scans the FASTag" },
                  { step: 3, title: "Image Capture", desc: "Camera captures vehicle image" },
                  { step: 4, title: "Tag Validation", desc: "System validates the FASTag" },
                  { step: 5, title: "Barrier Opens", desc: "Boom barrier opens automatically" },
                  { step: 6, title: "Vehicle Entry", desc: "Vehicle enters and parks" },
                ].map((item, index) => (
                  <motion.div
                    key={item.step}
                    className="bg-slate-800 p-4 rounded-lg border border-slate-700"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.6 }}
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-500 mb-3">
                      {item.step}
                    </div>
                    <h3 className="font-medium">{item.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
