import { type NextRequest, NextResponse } from "next/server"

// Mock user database
const users = [
  {
    id: "1",
    email: "admin@school.cm",
    password: "admin123",
    name: "Dr. Ahmed Al-Mansouri",
    role: "admin",
  },
  {
    id: "2",
    email: "parent@school.cm",
    password: "parent123",
    name: "Mme Fatima Bint Omar",
    role: "parent",
  },
  {
    id: "3",
    email: "eleve@school.cm",
    password: "eleve123",
    name: "Ahmed Hassan",
    role: "student",
    level: "CM2",
  },
  {
    id: "4",
    email: "teacher@school.cm",
    password: "teacher123",
    name: "M. Ibrahim Hassan",
    role: "teacher",
  },
]

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Find user
    const user = users.find((u) => u.email === email && u.password === password)

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user

    // Generate mock JWT token
    const token = Buffer.from(`${user.id}:${Date.now()}`).toString("base64")

    return NextResponse.json({
      user: userWithoutPassword,
      token,
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
