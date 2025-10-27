"use client"

import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

export default function ParkingCameraFeed({ parkingData }) {
  const canvasRef = useRef(null)
  const [detecting, setDetecting] = useState(false)
  const [detectionCount, setDetectionCount] = useState(0)

  useEffect(() => {
    if (!canvasRef.current) return

    const ctx = canvasRef.current.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const canvas = canvasRef.current
    canvas.width = canvas.offsetWidth * 2
    canvas.height = canvas.offsetHeight * 2
    ctx.scale(2, 2) // For retina displays

    // Create a mock parking lot image
    const drawParkingLot = () => {
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight

      // Draw background
      const gradient = ctx.createLinearGradient(0, 0, 0, height)
      gradient.addColorStop(0, "#0f172a") // slate-900
      gradient.addColorStop(1, "#1e293b") // slate-800
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      // Draw parking spaces
      const rows = 4
      const cols = 10
      const spaceWidth = (width - 60) / cols
      const spaceHeight = (height - 100) / rows
      const startX = 30
      const startY = 50

      // Use the actual available/total ratio from our data
      const occupancyRate = 1 - parkingData.available / parkingData.total

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = startX + col * spaceWidth
          const y = startY + row * spaceHeight

          // Determine if a space is occupied based on our data
          // Add some randomness but keep the overall ratio consistent
          const isOccupied = Math.random() < occupancyRate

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
          ctx.fillText(`${row * cols + col + 1}`, x + spaceWidth / 2, y + spaceHeight - 10)
        }
      }

      // Draw entrance/exit
      ctx.fillStyle = "#334155" // slate-700
      ctx.fillRect(width / 2 - 50, height - 30, 100, 30)
      ctx.fillStyle = "#f8fafc" // slate-50
      ctx.font = "12px sans-serif"
      ctx.textAlign = "center"
      ctx.fillText("ENTRANCE", width / 2, height - 15)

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
      ctx.fillText("CAM-01: Main Entrance", 10, 15)
    }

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

    // Initial draw
    drawParkingLot()

    // Make canvas interactive
    canvas.addEventListener("click", () => {
      simulateDetection()
    })

    // Simulate AI detection
    const simulateDetection = () => {
      if (detecting) return

      setDetecting(true)
      setDetectionCount((prev) => prev + 1)

      toast.success("Analyzing parking spaces...")

      setTimeout(() => {
        // Draw detection boxes
        const width = canvas.offsetWidth
        const height = canvas.offsetHeight

        // Redraw base image
        drawParkingLot()

        // Draw detection overlay
        ctx.strokeStyle = "#10b981" // emerald-500
        ctx.lineWidth = 2

        const rows = 4
        const cols = 10
        const spaceWidth = (width - 60) / cols
        const spaceHeight = (height - 100) / rows
        const startX = 30
        const startY = 50

        let detectedSpaces = 0

        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const x = startX + col * spaceWidth
            const y = startY + row * spaceHeight

            // Only draw detection boxes on some spaces
            if (Math.random() > 0.7) {
              ctx.beginPath()
              ctx.roundRect(x, y, spaceWidth - 5, spaceHeight - 5, 2)
              ctx.stroke()

              // Add detection label
              const isOccupied = Math.random() > parkingData.available / parkingData.total
              ctx.fillStyle = isOccupied ? "#ef4444" : "#10b981" // red-500 or emerald-500
              ctx.font = "bold 10px sans-serif"
              ctx.textAlign = "left"
              ctx.fillText(isOccupied ? "OCCUPIED" : "VACANT", x + 5, y + 15)

              // Add confidence score
              const confidence = (85 + Math.random() * 14).toFixed(1)
              ctx.font = "8px sans-serif"
              ctx.fillText(`${confidence}%`, x + 5, y + 25)

              detectedSpaces++
            }
          }
        }

        toast.success(`${detectedSpaces} parking spaces analyzed`)

        setDetecting(false)
      }, 1500)
    }

    // Run detection simulation
    simulateDetection()
    const interval = setInterval(simulateDetection, 8000)

    return () => {
      clearInterval(interval)
      canvas.removeEventListener("click", simulateDetection)
    }
  }, [parkingData])

  return (
    <div className="relative aspect-video bg-slate-900 overflow-hidden border border-slate-800 rounded-md">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-pointer"
        style={{ width: "100%", height: "100%" }}
      ></canvas>

      {detecting && (
        <div className="absolute top-2 right-2 bg-slate-900/80 text-emerald-500 text-xs px-2 py-1 rounded-md flex items-center">
          <div className="w-2 h-2 rounded-full bg-emerald-500 mr-1 animate-pulse"></div>
          AI Detection in progress...
        </div>
      )}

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
        Detection count: {detectionCount}
      </div>
    </div>
  )
}
