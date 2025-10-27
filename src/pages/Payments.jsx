"use client"

import { useState, useEffect } from "react"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, Download, Filter, Search } from "lucide-react"
import toast from "react-hot-toast"
import BarcodeScanner from "../components/BarcodeScanner"
import { selectRevenueData } from "../store/slices/revenueSlice"
import { selectAllTransactions } from "../store/slices/transactionSlice"

function Payments() {
  const revenueData = useSelector(selectRevenueData)
  const transactionData = useSelector(selectAllTransactions)
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredTransactions, setFilteredTransactions] = useState([])

  useEffect(() => {
    setFilteredTransactions(transactionData)
  }, [transactionData])

  useEffect(() => {
    if (transactionData) {
      const filtered = transactionData.filter(
        (tx) =>
          tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tx.plate.toLowerCase().includes(searchQuery.toLowerCase()),
      )
      setFilteredTransactions(filtered)
    }
  }, [searchQuery, transactionData])

  const handleExport = () => {
    toast.success("Your data is being prepared for download")
  }

  const handleFilter = () => {
    toast.success("Transaction filter options would appear here")
  }

  const handleSaveSettings = () => {
    toast.success("Payment system settings have been updated")
  }

  const handleResetDefaults = () => {
    toast.success("Payment system settings have been reset to defaults")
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
          <h1 className="text-3xl font-bold text-white">Smart Payment System</h1>
          <p className="text-slate-400 mt-2">AI-powered automatic payment processing</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg hover:shadow-emerald-900/10 transition-all">
              <div className="p-6 pb-2">
                <h3 className="text-emerald-500 text-xl font-semibold">Today's Revenue</h3>
                <p className="text-slate-400">Automatic payments processed</p>
              </div>
              <div className="p-6 pt-0">
                <div className="text-4xl font-bold">${revenueData.today.toFixed(2)}</div>
                <p className="text-slate-400 mt-2">From {transactionData.length} vehicles</p>
                <div className="w-full h-2 bg-slate-800 rounded-full mt-4 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (revenueData.today / revenueData.target) * 100)}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg hover:shadow-emerald-900/10 transition-all">
              <div className="p-6 pb-2">
                <h3 className="text-emerald-500 text-xl font-semibold">Processing Rate</h3>
                <p className="text-slate-400">Barcode scan success rate</p>
              </div>
              <div className="p-6 pt-0">
                <div className="text-4xl font-bold">{revenueData.processingRate}%</div>
                <p className="text-slate-400 mt-2">{revenueData.manualInterventions} manual interventions today</p>
                <div className="w-full h-2 bg-slate-800 rounded-full mt-4 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${revenueData.processingRate}%` }}
                    transition={{ duration: 1, delay: 0.6 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg hover:shadow-emerald-900/10 transition-all">
              <div className="p-6 pb-2">
                <h3 className="text-emerald-500 text-xl font-semibold">Average Processing</h3>
                <p className="text-slate-400">Time to complete payment</p>
              </div>
              <div className="p-6 pt-0">
                <div className="text-4xl font-bold">{revenueData.avgProcessingTime}s</div>
                <p className="text-slate-400 mt-2">{revenueData.processingImprovement}s from last week</p>
                <div className="w-full h-2 bg-slate-800 rounded-full mt-4 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-600 to-purple-400 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(1 - revenueData.avgProcessingTime / 10) * 100}%` }}
                    transition={{ duration: 1, delay: 0.7 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg">
            <div className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">Transaction History</h3>
                  <p className="text-slate-400">All automatic payments processed by the system</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                    <input
                      type="search"
                      placeholder="Search transactions..."
                      className="pl-8 bg-slate-800 border border-slate-700 rounded-md py-2 px-3 text-white w-full md:w-[200px]"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <button
                    className="p-2 rounded-md border border-slate-700 hover:bg-slate-800 transition-colors"
                    onClick={handleFilter}
                  >
                    <Filter className="h-4 w-4" />
                  </button>
                  <button
                    className="px-4 py-2 rounded-md border border-slate-700 hover:bg-slate-800 transition-colors flex items-center"
                    onClick={handleExport}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </button>
                </div>
              </div>
            </div>
            <div className="p-6 pt-0">
              <div className="rounded-md border border-slate-800">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-800 text-left">
                        <th className="px-4 py-3 font-medium">Transaction ID</th>
                        <th className="px-4 py-3 font-medium">Vehicle</th>
                        <th className="px-4 py-3 font-medium">Amount</th>
                        <th className="px-4 py-3 font-medium">Time</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTransactions.slice(0, 7).map((tx, i) => (
                        <motion.tr
                          key={tx.id}
                          className={i % 2 === 0 ? "bg-slate-900" : "bg-slate-800/50"}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.05 }}
                          whileHover={{ backgroundColor: "rgba(16, 185, 129, 0.05)" }}
                          onClick={() => toast.success(`Vehicle ${tx.plate} paid $${tx.amount.toFixed(2)}`)}
                          style={{ cursor: "pointer" }}
                        >
                          <td className="px-4 py-3 font-medium">{tx.id}</td>
                          <td className="px-4 py-3">{tx.plate}</td>
                          <td className="px-4 py-3">${tx.amount.toFixed(2)}</td>
                          <td className="px-4 py-3">{tx.time}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-1 rounded-full text-xs ${
                                tx.status === "Completed"
                                  ? "bg-emerald-500/20 text-emerald-500"
                                  : "bg-amber-500/20 text-amber-500"
                              }`}
                            >
                              {tx.status}
                            </span>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg">
            <div className="p-6">
              <h3 className="text-xl font-semibold">AI Barcode Scanner</h3>
              <p className="text-slate-400">Automatic vehicle barcode detection and payment processing</p>
            </div>
            <div className="p-6 pt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <BarcodeScanner transactionData={transactionData} />
                </div>
                <div className="space-y-6">
                  <motion.div
                    className="bg-slate-800/80 p-4 rounded-lg border border-slate-700"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <h3 className="font-medium text-emerald-500">Last Detected Vehicle</h3>
                    <div className="mt-3 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-slate-400">License Plate:</span>
                        <span className="font-medium">{transactionData[0].plate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Entry Time:</span>
                        <span className="font-medium">09:45 AM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Exit Time:</span>
                        <span className="font-medium">{transactionData[0].time}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Duration:</span>
                        <span className="font-medium">30 minutes</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Amount:</span>
                        <span className="font-medium text-emerald-500">${transactionData[0].amount.toFixed(2)}</span>
                      </div>
                    </div>
                  </motion.div>

                  <button
                    className="w-full py-2 px-4 rounded-md bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white transition-all"
                    onClick={() => toast.success("Barcode scanner test completed successfully")}
                  >
                    Test Scanner
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Payments
