"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import toast from "react-hot-toast"

export default function RevenueChart({ revenueData }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const ctx = canvasRef.current.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const canvas = canvasRef.current
    canvas.width = canvas.offsetWidth * 2
    canvas.height = canvas.offsetHeight * 2
    ctx.scale(2, 2) // For retina displays

    // Chart data
    const data = revenueData.weeklyData

    const maxAmount = Math.max(...data.map((d) => d.amount)) * 1.2
    const chartWidth = canvas.offsetWidth - 40
    const chartHeight = canvas.offsetHeight - 60
    const barWidth = chartWidth / data.length / 2
    const barSpacing = chartWidth / data.length - barWidth

    // Draw chart
    ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)

    // Draw axes
    ctx.beginPath()
    ctx.strokeStyle = "#334155" // slate-700
    ctx.lineWidth = 1
    ctx.moveTo(30, 20)
    ctx.lineTo(30, chartHeight + 30)
    ctx.lineTo(chartWidth + 40, chartHeight + 30)
    ctx.stroke()

    // Draw grid lines
    ctx.beginPath()
    ctx.strokeStyle = "#1e293b" // slate-800
    ctx.setLineDash([2, 4])

    for (let i = 0; i < 5; i++) {
      const y = chartHeight - (i * chartHeight) / 4 + 30
      ctx.moveTo(30, y)
      ctx.lineTo(chartWidth + 40, y)
    }
    ctx.stroke()
    ctx.setLineDash([])

    // Draw bars with animation
    const drawBars = (progress = 1) => {
      ctx.clearRect(31, 21, chartWidth + 10, chartHeight + 9)

      data.forEach((item, index) => {
        const x = index * (barWidth + barSpacing) + 40
        const fullBarHeight = (item.amount / maxAmount) * chartHeight
        const barHeight = fullBarHeight * progress
        const y = chartHeight - barHeight + 30

        // Create gradient
        const gradient = ctx.createLinearGradient(0, y, 0, chartHeight + 30)

        // Use different colors based on the day to make the chart more visually interesting
        if (item.day === "Sat" || item.day === "Sun") {
          gradient.addColorStop(0, "#10b981") // emerald-500
          gradient.addColorStop(1, "#065f46") // emerald-800
        } else if (item.day === "Fri") {
          gradient.addColorStop(0, "#06b6d4") // cyan-500
          gradient.addColorStop(1, "#0e7490") // cyan-800
        } else {
          gradient.addColorStop(0, "#8b5cf6") // violet-500
          gradient.addColorStop(1, "#5b21b6") // violet-800
        }

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.roundRect(x, y, barWidth, barHeight, [4, 4, 0, 0])
        ctx.fill()

        // Draw day label
        ctx.fillStyle = "#94a3b8" // slate-400
        ctx.font = "10px sans-serif"
        ctx.textAlign = "center"
        ctx.fillText(item.day, x + barWidth / 2, chartHeight + 45)

        // Draw amount on top of bar if animation is complete
        if (progress === 1) {
          ctx.fillStyle = "#f8fafc" // slate-50
          ctx.font = "10px sans-serif"
          ctx.textAlign = "center"
          ctx.fillText(`$${item.amount}`, x + barWidth / 2, y - 5)
        }
      })
    }

    // Draw y-axis labels
    ctx.fillStyle = "#94a3b8" // slate-400
    ctx.font = "10px sans-serif"
    ctx.textAlign = "right"

    for (let i = 0; i < 5; i++) {
      const value = Math.round((i * maxAmount) / 4)
      const y = chartHeight - (i * chartHeight) / 4 + 34
      ctx.fillText(`$${value}`, 25, y)
    }

    // Draw title
    ctx.fillStyle = "#f8fafc" // slate-50
    ctx.font = "12px sans-serif"
    ctx.textAlign = "center"
    ctx.fillText("Weekly Revenue", chartWidth / 2 + 30, 15)

    // Animate the bars
    let start = null
    const duration = 1000 // 1 second animation

    function animate(timestamp) {
      if (!start) start = timestamp
      const elapsed = timestamp - start
      const progress = Math.min(elapsed / duration, 1)

      drawBars(progress)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)

    // Make chart interactive
    const handleClick = (event) => {
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top

      // Check if click is on a bar
      data.forEach((item, index) => {
        const barX = index * (barWidth + barSpacing) + 40
        const barHeight = (item.amount / maxAmount) * chartHeight
        const barY = chartHeight - barHeight + 30

        if (x >= barX * 0.5 && x <= (barX + barWidth) * 0.5 && y >= barY * 0.5 && y <= (chartHeight + 30) * 0.5) {
          toast.success(`${item.day}: Revenue $${item.amount}`)
        }
      })
    }

    canvas.addEventListener("click", handleClick)

    return () => {
      canvas.removeEventListener("click", handleClick)
    }
  }, [revenueData])

  return (
    <motion.div
      className="w-full h-[300px] relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-pointer"
        style={{ width: "100%", height: "100%" }}
      ></canvas>
    </motion.div>
  )
}
