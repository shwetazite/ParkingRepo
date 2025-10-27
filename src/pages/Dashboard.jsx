"use client"

import { useState } from "react"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, CreditCard } from "lucide-react"
import toast from "react-hot-toast"
import ParkingOverview from "../components/ParkingOverview"
import RevenueChart from "../components/RevenueChart"
import { selectParkingData } from "../store/slices/parkingSlice"
import { selectRevenueData } from "../store/slices/revenueSlice"
import { selectAllTransactions } from "../store/slices/transactionSlice"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const parkingData = useSelector(selectParkingData)
  const revenueData = useSelector(selectRevenueData)
  const transactionData = useSelector(selectAllTransactions)

  return (
    <div className="container py-8 mx-auto">
      <motion.div
        className="flex flex-col gap-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Parking Dashboard</h1>
          <p className="text-slate-400 mt-2">Monitor and manage your FASTag-powered parking system</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg hover:shadow-emerald-900/10 transition-all p-6">
              <div className="pb-2">
                <h3 className="text-emerald-500 text-xl font-semibold">Available Spaces</h3>
                <p className="text-slate-400">Real-time parking availability</p>
              </div>
              <div>
                <div className="text-4xl font-bold">
                  {parkingData.available} / {parkingData.total}
                </div>
                <p className="text-slate-400 mt-2">
                  {Math.round((parkingData.available / parkingData.total) * 100)}% occupancy rate
                </p>
                <div className="w-full h-2 bg-slate-800 rounded-full mt-4 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(parkingData.available / parkingData.total) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
              </div>
              <div className="pt-4">
                <Link to="/camera-feed" className="text-emerald-500 flex items-center">
                  View detailed map <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg hover:shadow-emerald-900/10 transition-all p-6">
              <div className="pb-2">
                <h3 className="text-emerald-500 text-xl font-semibold">Today's Revenue</h3>
                <p className="text-slate-400">FASTag payment processing</p>
              </div>
              <div>
                <div className="text-4xl font-bold">₹{revenueData.today.toFixed(2)}</div>
                <p className="text-slate-400 mt-2">
                  {revenueData.percentChange >= 0 ? "+" : ""}
                  {revenueData.percentChange}% from yesterday
                </p>
                <div className="w-full h-2 bg-slate-800 rounded-full mt-4 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (revenueData.today / revenueData.target) * 100)}%` }}
                    transition={{ duration: 1, delay: 0.6 }}
                  />
                </div>
              </div>
              <div className="pt-4">
                <Link to="/payments" className="text-emerald-500 flex items-center">
                  View payment history <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg hover:shadow-emerald-900/10 transition-all p-6">
              <div className="pb-2">
                <h3 className="text-emerald-500 text-xl font-semibold">FASTag System</h3>
                <p className="text-slate-400">Entry/Exit gate performance</p>
              </div>
              <div>
                <div className="text-4xl font-bold">{parkingData.aiAccuracy}%</div>
                <p className="text-slate-400 mt-2">Tag read success rate</p>
                <div className="w-full h-2 bg-slate-800 rounded-full mt-4 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-600 to-purple-400 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${parkingData.aiAccuracy}%` }}
                    transition={{ duration: 1, delay: 0.7 }}
                  />
                </div>
              </div>
              <div className="pt-4">
                <div className="flex gap-2">
                  <Link to="/entry-gate" className="text-emerald-500 flex items-center">
                    Entry Gate <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                  <span className="text-slate-500">|</span>
                  <Link to="/exit-gate" className="text-emerald-500 flex items-center">
                    Exit Gate <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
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
          <div className="bg-slate-900/80 border border-slate-800 rounded-lg overflow-hidden">
            <div className="flex border-b border-slate-800">
              <button
                className={`px-4 py-3 text-sm font-medium ${
                  activeTab === "overview"
                    ? "bg-slate-800 text-emerald-500"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                } transition-all`}
                onClick={() => setActiveTab("overview")}
              >
                Parking Overview
              </button>
              <button
                className={`px-4 py-3 text-sm font-medium ${
                  activeTab === "revenue"
                    ? "bg-slate-800 text-emerald-500"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                } transition-all`}
                onClick={() => setActiveTab("revenue")}
              >
                Revenue Analytics
              </button>
              <button
                className={`px-4 py-3 text-sm font-medium ${
                  activeTab === "fastag"
                    ? "bg-slate-800 text-emerald-500"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                } transition-all`}
                onClick={() => setActiveTab("fastag")}
              >
                FASTag Insights
              </button>
            </div>

            <div className="p-6">
              {activeTab === "overview" && (
                <div>
                  <h2 className="text-xl font-semibold text-white">Parking Space Visualization</h2>
                  <p className="text-slate-400 mb-4">AI-powered camera detection of parking spaces</p>
                  <ParkingOverview parkingData={parkingData} />
                </div>
              )}

              {activeTab === "revenue" && (
                <div>
                  <h2 className="text-xl font-semibold text-white">Revenue Trends</h2>
                  <p className="text-slate-400 mb-4">FASTag payment processing analytics</p>
                  <RevenueChart revenueData={revenueData} />
                </div>
              )}

              {activeTab === "fastag" && (
                <div>
                  <h2 className="text-xl font-semibold text-white">FASTag System Performance</h2>
                  <p className="text-slate-400 mb-4">Entry and exit gate statistics</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-slate-800/80 p-4 rounded-lg border border-slate-700">
                      <h3 className="font-medium text-emerald-500">Entry Gate Performance</h3>
                      <p className="text-slate-400 text-sm mt-1">FASTag read success rate at entry</p>

                      <div className="mt-4 space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Tag Read Success</span>
                            <span className="font-medium">98.2%</span>
                          </div>
                          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: "98.2%" }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Avg. Processing Time</span>
                            <span className="font-medium">2.3s</span>
                          </div>
                          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: "76.6%" }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Barrier Response</span>
                            <span className="font-medium">1.1s</span>
                          </div>
                          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: "90%" }}></div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4">
                        <Link to="/entry-gate" className="text-emerald-500 text-sm flex items-center">
                          View Entry Gate <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </div>
                    </div>

                    <div className="bg-slate-800/80 p-4 rounded-lg border border-slate-700">
                      <h3 className="font-medium text-emerald-500">Exit Gate Performance</h3>
                      <p className="text-slate-400 text-sm mt-1">FASTag payment processing at exit</p>

                      <div className="mt-4 space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Payment Success</span>
                            <span className="font-medium">97.5%</span>
                          </div>
                          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: "97.5%" }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Avg. Processing Time</span>
                            <span className="font-medium">3.2s</span>
                          </div>
                          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: "68%" }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>SMS Delivery</span>
                            <span className="font-medium">99.1%</span>
                          </div>
                          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: "99.1%" }}></div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4">
                        <Link to="/exit-gate" className="text-emerald-500 text-sm flex items-center">
                          View Exit Gate <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg p-6">
              <div>
                <h3 className="text-xl font-semibold">Recent Transactions</h3>
                <p className="text-slate-400">FASTag payments at exit gate</p>
              </div>
              <div className="mt-4 space-y-4">
                {transactionData.slice(0, 4).map((tx, index) => (
                  <motion.div
                    key={tx.id}
                    className="flex items-center justify-between p-3 bg-slate-800/80 rounded-lg border border-slate-700/50 hover:border-emerald-900/50 transition-colors cursor-pointer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => toast.success(`Vehicle ${tx.plate} paid ₹${tx.amount.toFixed(2)} via FASTag`)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-emerald-500/20 p-2 rounded-full">
                        <CreditCard className="h-5 w-5 text-emerald-500" />
                      </div>
                      <div>
                        <p className="font-medium">{tx.id}</p>
                        <p className="text-sm text-slate-400">Vehicle: {tx.plate}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">₹{tx.amount.toFixed(2)}</p>
                      <p className="text-sm text-slate-400">{tx.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4">
                <Link
                  to="/payments"
                  className="w-full py-2 px-4 rounded-md border border-slate-700 text-white hover:bg-slate-800 transition-colors flex items-center justify-center"
                >
                  View All Transactions
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="rounded-lg bg-slate-900/80 border border-slate-800 text-white shadow-lg p-6">
              <div>
                <h3 className="text-xl font-semibold">FASTag System Status</h3>
                <p className="text-slate-400">Entry and exit gate monitoring</p>
              </div>
              <div className="mt-4 space-y-4">
                {parkingData.cameras.map((cam, index) => (
                  <motion.div
                    key={cam.id}
                    className="flex items-center justify-between p-3 bg-slate-800/80 rounded-lg border border-slate-700/50 hover:border-emerald-900/50 transition-colors cursor-pointer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.6 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => toast.success(`${cam.id}: ${cam.location} - ${cam.status}`)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-emerald-500/20 p-2 rounded-full">
                        <div className="h-5 w-5 rounded-full bg-emerald-500 flex items-center justify-center">
                          <div className="h-2 w-2 rounded-full bg-emerald-900"></div>
                        </div>
                      </div>
                      <div>
                        <p className="font-medium">{cam.id}</p>
                        <p className="text-sm text-slate-400">{cam.location}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-emerald-500">{cam.status}</p>
                      <p className="text-sm text-slate-400">Uptime: {cam.uptime}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4">
                <Link
                  to="/camera-feed"
                  className="w-full py-2 px-4 rounded-md border border-slate-700 text-white hover:bg-slate-800 transition-colors flex items-center justify-center"
                >
                  View All Cameras
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
