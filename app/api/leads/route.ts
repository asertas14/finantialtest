import { createAdminClient } from "@/lib/supabase/admin"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    console.log("[v0] Leads API called")

    const { email, name, phone } = await req.json()
    console.log("[v0] Received data:", { email, name, phone })

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      console.error("[v0] Missing Supabase environment variables")
      return NextResponse.json({ error: "Configuración del servidor incompleta" }, { status: 500 })
    }

    const supabase = createAdminClient()
    console.log("[v0] Admin client created")

    const { data, error } = await supabase
      .from("leads")
      .insert({
        email,
        name: name || null,
        phone: phone || null,
      })
      .select()
      .single()

    if (error) {
      console.error("[v0] Supabase error:", error)
      // Check if it's a duplicate email error
      if (error.code === "23505") {
        return NextResponse.json({ error: "Este email ya está registrado" }, { status: 409 })
      }
      return NextResponse.json({ error: `Error de base de datos: ${error.message}` }, { status: 500 })
    }

    console.log("[v0] Lead saved successfully:", data)
    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error("[v0] Error saving lead:", error)
    const errorMessage = error instanceof Error ? error.message : "Error desconocido"
    return NextResponse.json({ error: `Error al guardar los datos: ${errorMessage}` }, { status: 500 })
  }
}
