"use client"

import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

export default function FASTagScanner({ transactionData, isEntryGate = false }) {
  const canvasRef = useRef(null)
  const [scanning, setScanning] = useState(false)
  const [detected, setDetected] = useState(false)
  const [scanCount, setScanCount] = useState(0)
  const [barrierOpen, setBarrierOpen] = useState(false)
  const [displayMessage, setDisplayMessage] = useState("")
  const [displayAmount, setDisplayAmount] = useState("")
  const [vehicleInfo, setVehicleInfo] = useState(null)

  useEffect(() => {
    if (!canvasRef.current) return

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

      // Draw gate area
      ctx.fillStyle = "#334155" // slate-700
      ctx.fillRect(0, height - 80, width, 80)

      // Draw road markings
      ctx.fillStyle = "#f8fafc" // slate-50
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(width / 2 - 30 + i * 15, height - 40, 5, 20)
      }

      // Draw boom barrier
      ctx.fillStyle = barrierOpen ? "#10b981" : "#ef4444" // green if open, red if closed
      ctx.fillRect(0, height - 100, barrierOpen ? width / 8 : width / 2, 10)

      // Draw FASTag reader
      ctx.fillStyle = "#475569" // slate-600
      ctx.fillRect(width / 4 - 15, height - 140, 30, 40)

      // Draw LED on reader
      ctx.fillStyle = scanning ? "#fbbf24" : detected ? "#10b981" : "#94a3b8" // amber if scanning, green if detected, gray otherwise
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

      if (displayMessage) {
        ctx.fillText(displayMessage, width - 85, height - 120)

        if (displayAmount) {
          ctx.fillStyle = "#10b981" // emerald-500
          ctx.fillText(`₹${displayAmount}`, width - 85, height - 105)
        }
      } else {
        ctx.fillText(isEntryGate ? "ENTRY GATE" : "EXIT GATE", width - 85, height - 115)
      }

      // Draw car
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

      // Draw FASTag on windshield
      ctx.fillStyle = "#f8fafc" // slate-50
      const tagX = carX + carWidth * 0.3
      const tagY = carY + carHeight * 0.15
      const tagWidth = carWidth * 0.4
      const tagHeight = carHeight * 0.15

      ctx.fillRect(tagX, tagY, tagWidth, tagHeight)

      // Draw FASTag logo/text
      ctx.fillStyle = "#0f172a" // slate-900
      ctx.font = "bold 10px sans-serif"
      ctx.textAlign = "center"
      ctx.fillText("FASTag", tagX + tagWidth / 2, tagY + tagHeight / 2 + 3)

      // Draw timestamp
      const now = new Date()
      ctx.fillStyle = "#94a3b8" // slate-400
      ctx.font = "10px sans-serif"
      ctx.textAlign = "right"
      ctx.fillText(now.toLocaleTimeString(), width - 10, 15)

      // Draw camera ID
      ctx.fillStyle = "#94a3b8" // slate-400
      ctx.font = "10px sans-serif"
      ctx.textAlign = "left"
      ctx.fillText(isEntryGate ? "CAM-01: Entry Gate" : "CAM-02: Exit Gate", 10, 15)

      // Draw license plate
      if (vehicleInfo) {
        ctx.fillStyle = "#f8fafc" // white
        ctx.fillRect(carX + carWidth * 0.25, carY + carHeight * 0.85, carWidth * 0.5, carHeight * 0.15)

        ctx.fillStyle = "#0f172a" // slate-900
        ctx.font = "bold 10px sans-serif"
        ctx.textAlign = "center"
        ctx.fillText(vehicleInfo.plate, carX + carWidth * 0.5, carY + carHeight * 0.93)
      }
    }

    // Initial draw
    drawCameraFeed()

    // Simulate FASTag scanning
    const simulateScanning = () => {
      if (scanning) return

      setScanning(true)
      setDetected(false)
      setBarrierOpen(false)
      setDisplayMessage("")
      setDisplayAmount("")
      setVehicleInfo(null)

      // Select a random vehicle from transaction data
      const randomVehicle = transactionData[Math.floor(Math.random() * transactionData.length)]

      // Step 1: Scanning FASTag
      toast.success("Scanning FASTag...")

      setTimeout(() => {
        // Step 2: FASTag detected
        setDetected(true)
        setVehicleInfo(randomVehicle)

        if (isEntryGate) {
          setDisplayMessage("DEPOSIT")
          setDisplayAmount("50.00")
          toast.success(`FASTag detected for vehicle ${randomVehicle.plate}`)
          toast.success(`Collecting ₹50.00 deposit from vehicle ${randomVehicle.plate}`)
        } else {
          // Calculate parking time (random for demo)
          const parkingHours = Math.floor(Math.random() * 5) + 1
          const parkingFee = parkingHours * (randomVehicle.farePerHour || 50)
          const deposit = 50
          const finalAmount = parkingFee > deposit ? parkingFee - deposit : 0

          setDisplayMessage("FARE")
          setDisplayAmount(finalAmount.toFixed(2))
          toast.success(`FASTag detected. Parking time: ${parkingHours} hours`)
          toast.success(`Parking fee: ₹${parkingFee.toFixed(2)}, Deposit: ₹${deposit.toFixed(2)}`)
          toast.success(`Final amount to pay: ₹${finalAmount.toFixed(2)}`)
        }

        // Redraw with updated info
        drawCameraFeed()

        // Step 3: Open barrier after validation
        setTimeout(() => {
          setBarrierOpen(true)
          drawCameraFeed()

          if (isEntryGate) {
            toast.success(`Barrier opened. Vehicle ${randomVehicle.plate} entering.`)
          } else {
            toast.success(`Payment processed. Barrier opened.`)

            // Step 4: For exit gate, send SMS notification
            setTimeout(() => {
              if (!isEntryGate) {
                toast.success(
                  `SMS sent to customer: "Your FASTag has been debited ₹${randomVehicle.amount.toFixed(2)} for parking."`,
                )
              }
            }, 1500)
          }

          // Step 5: Close barrier after vehicle passes
          setTimeout(() => {
            setBarrierOpen(false)
            setScanning(false)
            setScanCount((prev) => prev + 1)
            drawCameraFeed()

            // Reset display after a delay
            setTimeout(() => {
              setDisplayMessage("")
              setDisplayAmount("")
              setVehicleInfo(null)
              drawCameraFeed()
            }, 2000)
          }, 3000)
        }, 1500)
      }, 1500)
    }

    // Run scanning simulation
    simulateScanning()
    const interval = setInterval(simulateScanning, 15000)

    // Make canvas interactive
    canvas.addEventListener("click", () => {
      if (!scanning) {
        simulateScanning()
      }
    })

    return () => {
      clearInterval(interval)
      canvas.removeEventListener("click", simulateScanning)
    }
  }, [scanning, transactionData, isEntryGate, barrierOpen, displayMessage, displayAmount, vehicleInfo])

  const handleManualScan = () => {
    if (!scanning) {
      setScanning(true)
      setDetected(false)
      setBarrierOpen(false)
      setDisplayMessage("")
      setDisplayAmount("")

      toast.success("Initiating FASTag scan...")

      // Select a random vehicle
      const randomVehicle = transactionData[Math.floor(Math.random() * transactionData.length)]

      setTimeout(() => {
        setDetected(true)
        setVehicleInfo(randomVehicle)

        if (isEntryGate) {
          setDisplayMessage("DEPOSIT")
          setDisplayAmount("50.00")
          toast.success(`FASTag validated for ${randomVehicle.plate}`)
          toast.success(`Collecting ₹50.00 deposit`)
        } else {
          const parkingHours = Math.floor(Math.random() * 5) + 1
          const parkingFee = parkingHours * (randomVehicle.farePerHour || 50)
          const deposit = 50
          const finalAmount = parkingFee > deposit ? parkingFee - deposit : 0

          setDisplayMessage("FARE")
          setDisplayAmount(finalAmount.toFixed(2))
          toast.success(`Parking time: ${parkingHours} hours`)
          toast.success(`Parking fee: ₹${parkingFee.toFixed(2)}, Deposit: ₹${deposit.toFixed(2)}`)
          toast.success(`Final amount: ₹${finalAmount.toFixed(2)}`)
        }

        setTimeout(() => {
          setBarrierOpen(true)
          toast.success("Barrier opening...")

          if (!isEntryGate) {
            setTimeout(() => {
              toast.success(`SMS sent: "Your FASTag has been debited ₹${randomVehicle.amount.toFixed(2)} for parking."`)
            }, 1000)
          }

          setTimeout(() => {
            setBarrierOpen(false)
            setScanning(false)
            setScanCount((prev) => prev + 1)

            setTimeout(() => {
              setDisplayMessage("")
              setDisplayAmount("")
              setVehicleInfo(null)
            }, 1500)
          }, 3000)
        }, 2000)
      }, 1500)
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-video bg-slate-900 overflow-hidden rounded-lg border border-slate-800">
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-pointer"
          style={{ width: "100%", height: "100%" }}
        ></canvas>

        {scanning && !detected && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-slate-900/80 text-amber-500 px-4 py-2 rounded-md flex items-center">
              <div className="w-3 h-3 rounded-full bg-amber-500 mr-2 animate-pulse"></div>
              Scanning FASTag...
            </div>
          </div>
        )}

        {detected && (
          <div className="absolute top-2 right-2 bg-emerald-500/90 text-white text-xs px-2 py-1 rounded-md flex items-center">
            <div className="w-2 h-2 rounded-full bg-white mr-1"></div>
            FASTag Detected: {vehicleInfo?.plate || "Unknown"}
          </div>
        )}

        <div className="absolute bottom-2 right-2 bg-slate-900/80 text-xs px-2 py-1 rounded-md text-slate-400">
          Scans today: {scanCount}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
            scanning ? "bg-amber-500 text-white" : "bg-emerald-500 text-white"
          }`}
        >
          {scanning ? "Scanning..." : "Ready to Scan"}
        </span>

        <div className="flex gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
              barrierOpen ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
            }`}
          >
            Barrier: {barrierOpen ? "Open" : "Closed"}
          </span>

          <button
            className="px-4 py-1 text-sm rounded-md border border-slate-700 hover:bg-slate-800 transition-colors"
            onClick={handleManualScan}
            disabled={scanning}
          >
            {scanning ? "Processing..." : "Trigger Scan"}
          </button>
        </div>
      </div>
    </div>
  )
}
