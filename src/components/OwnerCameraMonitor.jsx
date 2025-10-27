"use client"

import { useState, useEffect, useRef } from "react"
import { RefreshCw, Maximize2, Download, Search } from "lucide-react"
import toast from "react-hot-toast"

export default function OwnerCameraMonitor({ parkingLots }) {
  const [selectedLot, setSelectedLot] = useState(parkingLots[0]?.id || null)
  const [selectedCamera, setSelectedCamera] = useState("main")
  const [searchQuery, setSearchQuery] = useState("")
  const [refreshing, setRefreshing] = useState(false)
  const canvasRef = useRef(null)

  // Filter parking lots based on search query
  const filteredLots = parkingLots.filter(
    (lot) =>
      lot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lot.location.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Get the currently selected lot
  const currentLot = parkingLots.find((lot) => lot.id === selectedLot) || parkingLots[0]

  useEffect(() => {
    if (!canvasRef.current || !currentLot) return

    const ctx = canvasRef.current.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const canvas = canvasRef.current
    canvas.width = canvas.offsetWidth * 2
    canvas.height = canvas.offsetHeight * 2
    ctx.scale(2, 2) // For retina displays

    // Draw camera feed
    const drawCameraFeed = () => {
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight

      // Draw background
      const gradient = ctx.createLinearGradient(0, 0, 0, height)
      gradient.addColorStop(0, "#0f172a") // slate-900
      gradient.addColorStop(1, "#1e293b") // slate-800
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      // Draw parking lot name and camera type
      ctx.fillStyle = "#94a3b8" // slate-400
      ctx.font = "bold 14px sans-serif"
      ctx.textAlign = "left"
      ctx.fillText(`${currentLot.name} - ${getCameraName(selectedCamera)}`, 20, 30)

      // Draw timestamp
      const now = new Date()
      ctx.fillStyle = "#94a3b8" // slate-400
      ctx.font = "10px sans-serif"
      ctx.textAlign = "right"
      ctx.fillText(now.toLocaleTimeString(), width - 20, 30)

      // Draw camera ID
      ctx.fillStyle = "#94a3b8" // slate-400
      ctx.font = "10px sans-serif"
      ctx.textAlign = "left"
      ctx.fillText(`Camera ID: ${currentLot.id}-${selectedCamera}`, 20, 50)

      // Draw parking spaces based on camera type
      if (selectedCamera === "main" || selectedCamera === "overview") {
        drawParkingSpaces(ctx, width, height, currentLot)
      } else if (selectedCamera === "entry") {
        drawEntryGate(ctx, width, height)
      } else if (selectedCamera === "exit") {
        drawExitGate(ctx, width, height)
      } else {
        // For custom cameras, show a section view
        drawSectionView(ctx, width, height, currentLot)
      }
    }

    // Initial draw
    drawCameraFeed()

    // Refresh every 5 seconds
    const interval = setInterval(() => {
      drawCameraFeed()
    }, 5000)

    return () => clearInterval(interval)
  }, [currentLot, selectedCamera])

  const handleRefresh = () => {
    setRefreshing(true)
    toast.success("Refreshing camera feed...")

    setTimeout(() => {
      setRefreshing(false)
      toast.success("Camera feed refreshed")
    }, 1000)
  }

  const handleMaximize = () => {
    toast.success("Camera feed would enter fullscreen mode")
  }

  const handleExportData = () => {
    toast.success("Camera data export started")
  }

  const getCameraName = (cameraId) => {
    if (!currentLot) return "Camera"

    const camera = currentLot.cameras?.find((cam) => cam.id === cameraId)
    if (camera) return camera.name

    switch (cameraId) {
      case "main":
        return "Main Camera"
      case "entry":
        return "Entry Gate"
      case "exit":
        return "Exit Gate"
      case "overview":
        return "Parking Overview"
      default:
        return "Camera"
    }
  }

  // Draw parking spaces
  const drawParkingSpaces = (ctx, width, height, lot) => {
    // Get all sections from the lot
    const sections = lot.sections || [
      { id: "A", rows: 5, columns: 5, name: "Section A" },
      { id: "B", rows: 5, columns: 5, name: "Section B" },
    ]

    // Calculate total rows and columns
    const totalRows = sections.reduce((sum, section) => sum + section.rows, 0)
    const maxColumns = Math.max(...sections.map((section) => section.columns))

    const spaceWidth = (width - 60) / maxColumns
    const spaceHeight = (height - 100) / totalRows
    const startX = 30
    let startY = 70

    // Draw each section
    sections.forEach((section) => {
      // Draw section header
      ctx.fillStyle = "#64748b" // slate-500
      ctx.font = "bold 12px sans-serif"
      ctx.textAlign = "left"
      ctx.fillText(`Section ${section.id}`, startX, startY - 5)

      // Calculate occupied spaces (random for demo)
      const totalSpaces = section.rows * section.columns
      const occupiedSpaces = Math.floor(totalSpaces * Math.random() * 0.7)
      const occupiedRate = occupiedSpaces / totalSpaces

      for (let row = 0; row < section.rows; row++) {
        for (let col = 0; col < section.columns; col++) {
          const x = startX + col * spaceWidth
          const y = startY + row * spaceHeight

          // Determine if a space is occupied based on our data
          // Add some randomness but keep the overall ratio consistent
          const isOccupied = Math.random() < occupiedRate

          // Draw parking space
          ctx.fillStyle = isOccupied ? "#450a0a" : "#064e3b" // red-900 or emerald-900
          ctx.strokeStyle = isOccupied ? "#ef4444" : "#10b981" // red-500 or emerald-500
          ctx.lineWidth = 1

          ctx.beginPath()
          ctx.roundRect(x, y, spaceWidth - 5, spaceHeight - 5, 2)
          ctx.fill()
          ctx.stroke()

          // Draw car in occupied spaces
          if (isOccupied) {
            drawCar(ctx, x + 5, y + 5, spaceWidth - 15, spaceHeight - 15)
          }

          // Draw space number
          ctx.fillStyle = "#f8fafc" // slate-50
          ctx.font = "10px sans-serif"
          ctx.textAlign = "center"
          ctx.fillText(`${section.id}${row * section.columns + col + 1}`, x + spaceWidth / 2, y + spaceHeight - 10)
        }
      }

      // Update startY for the next section
      startY += section.rows * spaceHeight + 20
    })

    // Draw entrance/exit
    ctx.fillStyle = "#334155" // slate-700
    ctx.fillRect(width / 2 - 50, height - 30, 100, 30)
    ctx.fillStyle = "#f8fafc" // slate-50
    ctx.font = "12px sans-serif"
    ctx.textAlign = "center"
    ctx.fillText("ENTRANCE", width / 2, height - 15)
  }

  // Draw section view for custom cameras
  const drawSectionView = (ctx, width, height, lot) => {
    // For custom cameras, just show a random section
    const section = lot.sections?.[0] || { id: "A", rows: 5, columns: 5, name: "Section A" }

    const spaceWidth = (width - 60) / section.columns
    const spaceHeight = (height - 100) / section.rows
    const startX = 30
    const startY = 70

    // Draw section header
    ctx.fillStyle = "#64748b" // slate-500
    ctx.font = "bold 12px sans-serif"
    ctx.textAlign = "left"
    ctx.fillText(`Section ${section.id} - Close-up View`, startX, startY - 5)

    // Calculate occupied spaces (random for demo)
    const totalSpaces = section.rows * section.columns
    const occupiedSpaces = Math.floor(totalSpaces * Math.random() * 0.7)
    const occupiedRate = occupiedSpaces / totalSpaces

    for (let row = 0; row < section.rows; row++) {
      for (let col = 0; col < section.columns; col++) {
        const x = startX + col * spaceWidth
        const y = startY + row * spaceHeight

        // Determine if a space is occupied based on our data
        // Add some randomness but keep the overall ratio consistent
        const isOccupied = Math.random() < occupiedRate

        // Draw parking space
        ctx.fillStyle = isOccupied ? "#450a0a" : "#064e3b" // red-900 or emerald-900
        ctx.strokeStyle = isOccupied ? "#ef4444" : "#10b981" // red-500 or emerald-500
        ctx.lineWidth = 1

        ctx.beginPath()
        ctx.roundRect(x, y, spaceWidth - 5, spaceHeight - 5, 2)
        ctx.fill()
        ctx.stroke()

        // Draw car in occupied spaces
        if (isOccupied) {
          drawCar(ctx, x + 5, y + 5, spaceWidth - 15, spaceHeight - 15)
        }

        // Draw space number
        ctx.fillStyle = "#f8fafc" // slate-50
        ctx.font = "10px sans-serif"
        ctx.textAlign = "center"
        ctx.fillText(`${section.id}${row * section.columns + col + 1}`, x + spaceWidth / 2, y + spaceHeight - 10)
      }
    }
  }

  // Draw entry gate
  const drawEntryGate = (ctx, width, height) => {
    // Draw road
    ctx.fillStyle = "#334155" // slate-700
    ctx.fillRect(0, height - 80, width, 80)

    // Draw road markings
    ctx.fillStyle = "#f8fafc" // slate-50
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(width / 2 - 30 + i * 15, height - 40, 5, 20)
    }

    // Draw barrier arm (random position)
    const isOpen = Math.random() > 0.5
    ctx.fillStyle = isOpen ? "#10b981" : "#ef4444" // green if open, red if closed
    ctx.fillRect(0, height - 100, isOpen ? width / 8 : width / 2, 10)

    // Draw FASTag reader
    ctx.fillStyle = "#475569" // slate-600
    ctx.fillRect(width / 4 - 15, height - 140, 30, 40)

    // Draw LED on reader
    ctx.fillStyle = "#10b981" // emerald-500
    ctx.beginPath()
    ctx.arc(width / 4, height - 120, 5, 0, Math.PI * 2)
    ctx.fill()

    // Draw display board
    ctx.fillStyle = "#1e293b" // slate-800
    ctx.fillRect(width - 150, height - 140, 130, 40)
    ctx.strokeStyle = "#64748b" // slate-500
    ctx.lineWidth = 2
    ctx.strokeRect(width - 150, height - 140, 130, 40)

    // Draw text on display board
    ctx.fillStyle = "#f8fafc" // slate-50
    ctx.font = "bold 12px sans-serif"
    ctx.textAlign = "center"
    ctx.fillText("DEPOSIT", width - 85, height - 120)
    ctx.fillStyle = "#10b981" // emerald-500
    ctx.fillText("₹50.00", width - 85, height - 105)

    // Draw car (randomly)
    if (Math.random() > 0.3) {
      const carWidth = 120
      const carHeight = 70
      const carX = width / 2 - carWidth / 2
      const carY = height - 160

      // Car body
      ctx.fillStyle = "#1e293b" // slate-800
      ctx.beginPath()
      ctx.roundRect(carX, carY, carWidth, carHeight, 8)
      ctx.fill()

      // Car windows
      ctx.fillStyle = "#0f172a" // slate-900
      ctx.fillRect(carX + carWidth * 0.2, carY + 5, carWidth * 0.6, carHeight * 0.3)

      // Car wheels
      ctx.fillStyle = "#020617" // slate-950
      const wheelRadius = Math.max(3, height * 0.15) // Ensure minimum radius of 3px
      ctx.beginPath()
      ctx.arc(carX + carWidth * 0.25, carY + carHeight * 0.8, wheelRadius, 0, Math.PI * 2)
      ctx.fill()

      ctx.beginPath()
      ctx.arc(carX + carWidth * 0.75, carY + carHeight * 0.8, wheelRadius, 0, Math.PI * 2)
      ctx.fill()

      // Draw license plate
      ctx.fillStyle = "#f8fafc" // white
      ctx.fillRect(carX + carWidth * 0.25, carY + carHeight * 0.85, carWidth * 0.5, carHeight * 0.15)

      ctx.fillStyle = "#0f172a" // slate-900
      ctx.font = "bold 10px sans-serif"
      ctx.textAlign = "center"
      ctx.fillText(`ABC-${Math.floor(Math.random() * 9999)}`, carX + carWidth * 0.5, carY + carHeight * 0.93)
    }
  }

  // Draw exit gate
  const drawExitGate = (ctx, width, height) => {
    // Similar to entry gate but with different elements
    // Draw road
    ctx.fillStyle = "#334155" // slate-700
    ctx.fillRect(0, height - 80, width, 80)

    // Draw road markings
    ctx.fillStyle = "#f8fafc" // slate-50
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(width / 2 - 30 + i * 15, height - 40, 5, 20)
    }

    // Draw barrier arm (random position)
    const isOpen = Math.random() > 0.5
    ctx.fillStyle = isOpen ? "#10b981" : "#ef4444" // green if open, red if closed
    ctx.fillRect(width - (isOpen ? width / 8 : width / 2), height - 100, isOpen ? width / 8 : width / 2, 10)

    // Draw payment terminal
    ctx.fillStyle = "#475569" // slate-600
    ctx.fillRect(width * 0.75 - 15, height - 140, 30, 40)

    // Draw display on terminal
    ctx.fillStyle = "#1e293b" // slate-800
    ctx.fillRect(width * 0.75 - 25, height - 130, 50, 20)

    // Calculate a random parking fee
    const parkingHours = Math.floor(Math.random() * 5) + 1
    const farePerHour = currentLot?.farePerHour || 50
    const parkingFee = parkingHours * farePerHour
    const deposit = 50
    const finalAmount = parkingFee > deposit ? parkingFee - deposit : 0

    // Draw text on display
    ctx.fillStyle = "#10b981" // emerald-500
    ctx.font = "bold 10px sans-serif"
    ctx.textAlign = "center"
    ctx.fillText(`₹${finalAmount.toFixed(2)}`, width * 0.75, height - 118)

    // Draw car (randomly)
    if (Math.random() > 0.3) {
      const carWidth = 120
      const carHeight = 70
      const carX = width / 2 - carWidth / 2
      const carY = height - 160

      // Car body
      ctx.fillStyle = "#1e293b" // slate-800
      ctx.beginPath()
      ctx.roundRect(carX, carY, carWidth, carHeight, 8)
      ctx.fill()

      // Car windows
      ctx.fillStyle = "#0f172a" // slate-900
      ctx.fillRect(carX + carWidth * 0.2, carY + 5, carWidth * 0.6, carHeight * 0.3)

      // Car wheels
      ctx.fillStyle = "#020617" // slate-950
      const wheelRadius = Math.max(3, height * 0.15) // Ensure minimum radius of 3px
      ctx.beginPath()
      ctx.arc(carX + carWidth * 0.25, carY + carHeight * 0.8, wheelRadius, 0, Math.PI * 2)
      ctx.fill()

      ctx.beginPath()
      ctx.arc(carX + carWidth * 0.75, carY + carHeight * 0.8, wheelRadius, 0, Math.PI * 2)
      ctx.fill()

      // Draw license plate
      ctx.fillStyle = "#f8fafc" // white
      ctx.fillRect(carX + carWidth * 0.25, carY + carHeight * 0.85, carWidth * 0.5, carHeight * 0.15)

      ctx.fillStyle = "#0f172a" // slate-900
      ctx.font = "bold 10px sans-serif"
      ctx.textAlign = "center"
      ctx.fillText(`XYZ-${Math.floor(Math.random() * 9999)}`, carX + carWidth * 0.5, carY + carHeight * 0.93)
    }
  }

  // Draw car
  const drawCar = (ctx, x, y, width, height) => {
    // Simple car representation
    ctx.fillStyle = "#1e293b" // slate-800
    ctx.beginPath()
    ctx.roundRect(x, y, width, height, 4)
    ctx.fill()

    // Car windows
    ctx.fillStyle = "#0f172a" // slate-900
    ctx.fillRect(x + width * 0.2, y + 2, width * 0.6, height * 0.3)

    // Car wheels
    ctx.fillStyle = "#020617" // slate-950
    const wheelRadius = Math.max(3, height * 0.15) // Ensure minimum radius of 3px
    ctx.beginPath()
    ctx.arc(x + width * 0.25, y + height * 0.8, wheelRadius, 0, Math.PI * 2)
    ctx.fill()

    ctx.beginPath()
    ctx.arc(x + width * 0.75, y + height * 0.8, wheelRadius, 0, Math.PI * 2)
    ctx.fill()
  }

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-lg shadow-lg">
      <div className="p-6 pb-2">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-white">Parking Lot Camera Monitoring</h2>
          <div className="flex items-center gap-2">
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

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-1">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search parking lots..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="bg-slate-800 rounded-md border border-slate-700 p-2 max-h-[400px] overflow-y-auto">
                <h3 className="text-sm font-medium text-slate-400 mb-2 px-2">Parking Lots</h3>
                <div className="space-y-1">
                  {filteredLots.length > 0 ? (
                    filteredLots.map((lot) => (
                      <button
                        key={lot.id}
                        onClick={() => setSelectedLot(lot.id)}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                          selectedLot === lot.id
                            ? "bg-emerald-500/20 text-emerald-500"
                            : "text-slate-300 hover:bg-slate-700"
                        }`}
                      >
                        {lot.name}
                        <div className="text-xs text-slate-400">{lot.location}</div>
                      </button>
                    ))
                  ) : (
                    <div className="text-sm text-slate-400 px-3 py-2">No parking lots found</div>
                  )}
                </div>
              </div>

              {currentLot && (
                <div className="bg-slate-800 rounded-md border border-slate-700 p-2">
                  <h3 className="text-sm font-medium text-slate-400 mb-2 px-2">Cameras</h3>
                  <div className="space-y-1">
                    {currentLot.cameras?.map((camera) => (
                      <button
                        key={camera.id}
                        onClick={() => setSelectedCamera(camera.id)}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                          selectedCamera === camera.id
                            ? "bg-emerald-500/20 text-emerald-500"
                            : "text-slate-300 hover:bg-slate-700"
                        }`}
                      >
                        {camera.name}
                        <div className="text-xs text-slate-400">{camera.location}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentLot && (
                <div className="bg-slate-800 rounded-md border border-slate-700 p-4">
                  <h3 className="text-sm font-medium text-slate-400 mb-2">Parking Lot Info</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Location:</span>
                      <span className="text-white">{currentLot.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Capacity:</span>
                      <span className="text-white">{currentLot.capacity} spaces</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Sections:</span>
                      <span className="text-white">{currentLot.sections?.length || 2}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Fare/Hour:</span>
                      <span className="text-white">₹{currentLot.farePerHour}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Deposit:</span>
                      <span className="text-white">₹50.00</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-3">
            {currentLot ? (
              <div className="space-y-4">
                <div className="relative aspect-video bg-slate-900 overflow-hidden border border-slate-800 rounded-md">
                  <canvas
                    ref={canvasRef}
                    className="w-full h-full cursor-pointer"
                    style={{ width: "100%", height: "100%" }}
                  ></canvas>

                  <div className="absolute bottom-2 left-2 flex space-x-1">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"
                        style={{ animationDelay: `${i * 200}ms` }}
                      ></div>
                    ))}
                  </div>

                  <div className="absolute bottom-2 right-2 bg-slate-900/80 text-xs px-2 py-1 rounded-md text-slate-400">
                    Live Feed
                  </div>
                </div>

                <div className="flex justify-between">
                  <div className="text-sm text-slate-400">
                    <span className="font-medium text-white">{currentLot.name}</span> - {getCameraName(selectedCamera)}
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
            ) : (
              <div className="aspect-video bg-slate-900 border border-slate-800 rounded-md flex items-center justify-center">
                <p className="text-slate-400">Select a parking lot to view camera feed</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
