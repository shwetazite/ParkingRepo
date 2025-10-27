"use client"

import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

export default function BarcodeScanner({ transactionData }) {
  const canvasRef = useRef(null)
  const [scanning, setScanning] = useState(false)
  const [detected, setDetected] = useState(false)
  const [scanCount, setScanCount] = useState(0)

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

      // Draw exit gate
      ctx.fillStyle = "#334155" // slate-700
      ctx.fillRect(0, height - 80, width, 80)

      // Draw road markings
      ctx.fillStyle = "#f8fafc" // slate-50
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(width / 2 - 30 + i * 15, height - 40, 5, 20)
      }

      // Draw barrier arm
      ctx.fillStyle = "#ef4444" // red-500
      ctx.fillRect(0, height - 100, width / 2, 10)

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

      // Draw barcode on car
      ctx.fillStyle = "#f8fafc" // slate-50
      const barcodeX = carX + carWidth * 0.25
      const barcodeY = carY + carHeight * 0.4
      const barcodeWidth = carWidth * 0.5
      const barcodeHeight = carHeight * 0.2

      ctx.fillRect(barcodeX, barcodeY, barcodeWidth, barcodeHeight)

      // Draw barcode lines
      ctx.fillStyle = "#020617" // slate-950
      for (let i = 0; i < 15; i++) {
        const lineWidth = 2 + Math.random() * 3
        ctx.fillRect(barcodeX + i * (barcodeWidth / 15), barcodeY, lineWidth, barcodeHeight)
      }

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
      ctx.fillText("CAM-04: Exit Gate", 10, 15)
    }

    // Initial draw
    drawCameraFeed()

    // Simulate barcode scanning
    const simulateScanning = () => {
      if (scanning) return

      setScanning(true)
      setDetected(false)

      setTimeout(() => {
        // Redraw base image
        drawCameraFeed()

        const width = canvas.offsetWidth
        const height = canvas.offsetHeight

        // Draw scanning effect
        ctx.strokeStyle = "#10b981" // emerald-500
        ctx.lineWidth = 2

        const carWidth = 120
        const carHeight = 70
        const carX = width / 2 - carWidth / 2
        const carY = height - 160

        const barcodeX = carX + carWidth * 0.25
        const barcodeY = carY + carHeight * 0.4
        const barcodeWidth = carWidth * 0.5
        const barcodeHeight = carHeight * 0.2

        // Draw detection box around barcode
        ctx.beginPath()
        ctx.roundRect(barcodeX - 5, barcodeY - 5, barcodeWidth + 10, barcodeHeight + 10, 2)
        ctx.stroke()

        // Add detection label
        ctx.fillStyle = "#10b981" // emerald-500
        ctx.font = "bold 10px sans-serif"
        ctx.textAlign = "left"
        ctx.fillText("BARCODE DETECTED", barcodeX, barcodeY - 10)

        // Add confidence score
        const confidence = (95 + Math.random() * 4).toFixed(1)
        ctx.font = "8px sans-serif"
        ctx.fillText(`${confidence}% confidence`, barcodeX, barcodeY - 20)

        // Draw scanning line animation
        const scanLineY = barcodeY + barcodeHeight / 2
        ctx.strokeStyle = "#10b981" // emerald-500
        ctx.setLineDash([5, 3])
        ctx.beginPath()
        ctx.moveTo(0, scanLineY)
        ctx.lineTo(width, scanLineY)
        ctx.stroke()
        ctx.setLineDash([])

        setDetected(true)
        setScanCount((prev) => prev + 1)

        // Show toast notification
        toast.success(`Vehicle ${transactionData[0].plate} identified`)

        setTimeout(() => {
          setScanning(false)
        }, 1500)
      }, 1500)
    }

    // Run scanning simulation
    simulateScanning()
    const interval = setInterval(simulateScanning, 8000)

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
  }, [scanning, transactionData])

  const handleManualScan = () => {
    if (!scanning) {
      setScanning(true)
      setDetected(false)

      toast.success("Looking for vehicle barcode...")

      setTimeout(() => setDetected(true), 1500)
      setTimeout(() => {
        setScanning(false)
        setScanCount((prev) => prev + 1)

        toast.success(`Vehicle ${transactionData[0].plate} processed`)
      }, 3000)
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
            <div className="bg-slate-900/80 text-emerald-500 px-4 py-2 rounded-md flex items-center">
              <div className="w-3 h-3 rounded-full bg-emerald-500 mr-2 animate-pulse"></div>
              Scanning barcode...
            </div>
          </div>
        )}

        {detected && (
          <div className="absolute top-2 right-2 bg-emerald-500/90 text-white text-xs px-2 py-1 rounded-md flex items-center">
            <div className="w-2 h-2 rounded-full bg-white mr-1"></div>
            Barcode Detected: {transactionData[0].plate}
          </div>
        )}

        <div className="absolute bottom-2 right-2 bg-slate-900/80 text-xs px-2 py-1 rounded-md text-slate-400">
          Scans today: {scanCount}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${scanning ? "bg-amber-500 text-white" : "bg-emerald-500 text-white"}`}
        >
          {scanning ? "Scanning..." : "Ready to Scan"}
        </span>

        <button
          className="px-4 py-1 text-sm rounded-md border border-slate-700 hover:bg-slate-800 transition-colors"
          onClick={handleManualScan}
          disabled={scanning}
        >
          {scanning ? "Scanning..." : "Trigger Scan"}
        </button>
      </div>
    </div>
  )
}
