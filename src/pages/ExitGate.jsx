"use client"

import { useState } from "react"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, RefreshCw } from "lucide-react"
import toast from "react-hot-toast"
import FASTagScanner from "../components/FASTagScanner"
import { selectAllTransactions } from "../store/slices/transactionSlice"
import { selectRevenueData } from "../store/slices/revenueSlice"

export default function ExitGate() {
  const transactionData = useSelector(selectAllTransactions)
  const revenueData = useSelector(selectRevenueData)

  const [stats, setStats] = useState({
    totalExits: 0,
    successfulPayments: 0,
    failedPayments: 0,
    totalRevenue: revenueData.today,
    avgStayDuration: 45, // minutes
  })
  const [loading, setLoading] = useState(false)

  const refreshStats = () => {
    setLoading(true)
    toast.success("Refreshing exit gate statistics...")

    setTimeout(() => {
      // Simulate updated stats
      const newExits = Math.floor(Math.random() * 5)
      const newSuccessful = Math.floor(Math.random() * 4)
      const newFailed = Math.floor(Math.random() * 2)
      const newRevenue = Number.parseFloat((stats.totalRevenue + Math.random() * 100).toFixed(2))

      setStats({
        totalExits: stats.totalExits + newExits,
        successfulPayments: stats.successfulPayments + newSuccessful,
        failedPayments: stats.failedPayments + newFailed,
        totalRevenue: newRevenue,
        avgStayDuration: Math.floor(40 + Math.random() * 20),
      })
      setLoading(false)
      toast.success("Exit gate statistics updated")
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
            <h1 className="text-3xl font-bold text-white">Exit Gate</h1>
            <p className="text-slate-400 mt-2">FASTag-powered payment and exit system</p>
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

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg p-6"
          >
            <h3 className="text-lg font-medium text-slate-400">Total Exits Today</h3>
            <p className="text-3xl font-bold mt-2">{stats.totalExits}</p>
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
            <h3 className="text-lg font-medium text-slate-400">Successful Payments</h3>
            <p className="text-3xl font-bold mt-2">{stats.successfulPayments}</p>
            <div className="mt-4 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: `${(stats.successfulPayments / Math.max(1, stats.totalExits)) * 100}%` }}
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
            <h3 className="text-lg font-medium text-slate-400">Failed Payments</h3>
            <p className="text-3xl font-bold mt-2">{stats.failedPayments}</p>
            <div className="mt-4 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-red-500"
                initial={{ width: 0 }}
                animate={{ width: `${(stats.failedPayments / Math.max(1, stats.totalExits)) * 100}%` }}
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
            <h3 className="text-lg font-medium text-slate-400">Total Revenue</h3>
            <p className="text-3xl font-bold mt-2">₹{stats.totalRevenue.toFixed(2)}</p>
            <div className="mt-4 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (stats.totalRevenue / revenueData.target) * 100)}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg p-6"
          >
            <h3 className="text-lg font-medium text-slate-400">Avg. Stay Duration</h3>
            <p className="text-3xl font-bold mt-2">{stats.avgStayDuration} min</p>
            <div className="mt-4 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-blue-500"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (stats.avgStayDuration / 120) * 100)}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg">
            <div className="p-6">
              <h2 className="text-xl font-semibold">Exit Gate Live Feed</h2>
              <p className="text-slate-400 mt-1">FASTag payment processing and exit control</p>
            </div>
            <div className="p-6 pt-0">
              <FASTagScanner transactionData={transactionData} isEntryGate={false} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg">
            <div className="p-6">
              <h2 className="text-xl font-semibold">Exit Process Flow</h2>
              <p className="text-slate-400 mt-1">Automated payment and exit using FASTag</p>
            </div>
            <div className="p-6 pt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
                {[
                  { step: 1, title: "Vehicle Approach", desc: "Vehicle approaches exit gate" },
                  { step: 2, title: "FASTag Read", desc: "RFID reader scans the FASTag" },
                  { step: 3, title: "Image Capture", desc: "Camera captures vehicle image" },
                  { step: 4, title: "Fare Calculation", desc: "System calculates parking fee" },
                  { step: 5, title: "Payment Processing", desc: "FASTag account is debited" },
                  { step: 6, title: "Barrier Opens", desc: "Boom barrier opens automatically" },
                  { step: 7, title: "SMS Notification", desc: "Transaction SMS sent to customer" },
                ].map((item, index) => (
                  <motion.div
                    key={item.step}
                    className="bg-slate-800 p-4 rounded-lg border border-slate-700"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.7 }}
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg">
            <div className="p-6">
              <h2 className="text-xl font-semibold">Recent Transactions</h2>
              <p className="text-slate-400 mt-1">FASTag payments processed at exit</p>
            </div>
            <div className="p-6 pt-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-800 text-left">
                      <th className="px-4 py-3 font-medium">Vehicle</th>
                      <th className="px-4 py-3 font-medium">Entry Time</th>
                      <th className="px-4 py-3 font-medium">Exit Time</th>
                      <th className="px-4 py-3 font-medium">Duration</th>
                      <th className="px-4 py-3 font-medium">Amount</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactionData.slice(0, 5).map((tx, i) => {
                      // Calculate random parking time and fees
                      const parkingHours = Math.floor(Math.random() * 5) + 1
                      const farePerHour = 50
                      const parkingFee = parkingHours * farePerHour
                      const deposit = 50
                      const finalAmount = parkingFee > deposit ? parkingFee - deposit : 0

                      return (
                        <motion.tr
                          key={tx.id}
                          className={i % 2 === 0 ? "bg-slate-900" : "bg-slate-800/50"}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.05 + 0.8 }}
                          whileHover={{ backgroundColor: "rgba(16, 185, 129, 0.05)" }}
                          style={{ cursor: "pointer" }}
                        >
                          <td className="px-4 py-3 font-medium">{tx.plate}</td>
                          <td className="px-4 py-3">
                            {new Date(new Date(tx.time).getTime() - 45 * 60000).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </td>
                          <td className="px-4 py-3">{tx.time}</td>
                          <td className="px-4 py-3">{parkingHours} hours</td>
                          <td className="px-4 py-3 font-medium">
                            <div>₹{parkingFee.toFixed(2)}</div>
                            <div className="text-xs text-slate-400">Deposit: ₹{deposit.toFixed(2)}</div>
                            <div className="text-xs text-emerald-500">Final: ₹{finalAmount.toFixed(2)}</div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center rounded-full bg-emerald-500/20 text-emerald-500 px-2.5 py-0.5 text-xs font-medium">
                              Paid via FASTag
                            </span>
                          </td>
                        </motion.tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
