"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle2 } from "lucide-react"

export function LeadForm() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, phone }),
      })

      const data = await response.json()

      if (response.status === 409) {
        setError("✉️ Este email ya está registrado. Si no has recibido información, contáctanos.")
        setIsLoading(false)
        return
      }

      if (!response.ok) {
        throw new Error(data.error || "Error al enviar")
      }

      setIsSuccess(true)
      setEmail("")
      setName("")
      setPhone("")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="text-center py-8">
        <CheckCircle2 className="w-16 h-16 text-[#007A33] mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">¡Registro Exitoso!</h3>
        <p className="text-gray-600">Te contactaremos pronto con información exclusiva.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name" className="text-gray-700">
          Nombre completo
        </Label>
        <Input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Juan Pérez"
          className="mt-1 border-gray-300 focus:border-[#007A33] focus:ring-[#007A33]"
          required
        />
      </div>

      <div>
        <Label htmlFor="email" className="text-gray-700">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
          className="mt-1 border-gray-300 focus:border-[#007A33] focus:ring-[#007A33]"
          required
        />
      </div>

      <div>
        <Label htmlFor="phone" className="text-gray-700">
          Teléfono (opcional)
        </Label>
        <Input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+1 234 567 8900"
          className="mt-1 border-gray-300 focus:border-[#007A33] focus:ring-[#007A33]"
        />
      </div>

      {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{error}</p>}

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-[#007A33] to-[#00A651] hover:from-[#00A651] hover:to-[#007A33] text-white font-bold py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
      >
        {isLoading ? "Enviando..." : "Acceder al Programa Ahora →"}
      </Button>

      <p className="text-xs text-center text-gray-500">🔒 Tus datos están protegidos. No spam.</p>
    </form>
  )
}
