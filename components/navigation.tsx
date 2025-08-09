// navigation.tsx

"use client"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Home, Calendar, Users, Settings, LogIn, LogOut, Bell } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { LanguageToggle } from "@/components/language-toggle"
import { Sidebar } from "@/components/sidebar"

const quickNavigation = [
  { name: "Accueil", href: "/", icon: Home },
  { name: "Événements", href: "/events", icon: Calendar },
  { name: "À propos", href: "/about", icon: Users },
]

export function Navigation() {
  const [sidebarHovered, setSidebarHovered] = useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <>
      {/* Mobile/Tablet Header */}
      <header className="lg:hidden sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-3">
            <Sidebar />
            <Link href="/" className="flex items-center space-x-2">
              <div className="relative w-8 h-8 rounded-full overflow-hidden bg-white">
                <Image src="/logo.png" alt="Logo" fill className="object-contain" />
              </div>
              <div className="hidden sm:block">
                <span className="font-bold text-green-700">Groupe Scolaire Bilingue La Réforme</span>
              </div>
            </Link>
          </div>

          <div className="flex items-center space-x-2">
            <LanguageToggle />
            {user ? (
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Bell className="h-4 w-4" />
                </Button>
                <Link href={user.role === "admin" ? "/admin" : "/dashboard"}>
                  <Button variant="outline" size="sm">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-2">
                      <span className="text-white text-xs font-bold">{user.name.charAt(0)}</span>
                    </div>
                    <span className="hidden sm:inline">{user.name}</span>
                  </Button>
                </Link>
              </div>
            ) : (
              <Link href="/login">
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  <LogIn className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Connexion</span>
                </Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Desktop Header */}
      <header
        className={`hidden lg:block sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 transition-all duration-300 ${sidebarHovered ? "lg:ml-80" : "lg:ml-0"}`}
      >
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-6">
            {/* Logo avec zone de hover précise */}
            <div
              className="relative inline-block"
              onMouseEnter={() => setSidebarHovered(true)}
              onMouseLeave={() => setSidebarHovered(false)}
            >
              <Link href="/" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 transition-colors">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white p-1 shadow-sm">
                  <Image src="/logo.png" alt="Logo" fill className="object-contain" />
                </div>
                <div>
                  <span className="font-bold text-green-700">Groupe Scolaire Bilingue Réforme</span>
                  <p className="text-xs text-muted-foreground">Kousseri</p>
                </div>
              </Link>
            </div>

            <nav className="flex items-center space-x-6">
              {quickNavigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-green-600 ${
                    pathname === item.href ? "text-green-600" : "text-gray-600"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <LanguageToggle />

            {user ? (
              <div className="flex items-center space-x-3">
                <Button variant="ghost" size="sm">
                  <Bell className="h-4 w-4" />
                </Button>
                <div className="flex items-center space-x-2 p-2 bg-green-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">{user.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                  </div>
                </div>
                <Link href={user.role === "admin" ? "/admin" : "/dashboard"}>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    {user.role === "admin" ? "Admin" : "Dashboard"}
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={logout}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Link href="/login">
                <Button className="bg-green-600 hover:bg-green-700">
                  <LogIn className="h-4 w-4 mr-2" />
                  Connexion
                </Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Desktop Sidebar avec hover */}
      <Sidebar
        isHovered={sidebarHovered}
        onMouseEnter={() => setSidebarHovered(true)}
        onMouseLeave={() => setSidebarHovered(false)}
      />
    </>
  )
}
