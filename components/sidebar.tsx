// sidebar.tsx

"use client"

import {
  useEffect,
  useState,
} from 'react';

import {
  Baby,
  Calendar,
  ChevronRight,
  GraduationCap,
  Home,
  Info,
  LogIn,
  LogOut,
  Menu,
  Phone,
  School,
  Settings,
  Users,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useAuth } from '@/components/auth-provider';
import { LanguageToggle } from '@/components/language-toggle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';

const navigationItems = [
  {
    category: "Principal",
    items: [
      { name: "Accueil", href: "/", icon: Home, arabicName: "الرئيسية" },
      { name: "À propos", href: "/about", icon: Info, arabicName: "حول المدرسة" },
      { name: "Contact", href: "/contact", icon: Phone, arabicName: "اتصل بنا" },
    ],
  },
  {
    category: "Cycles d'Enseignement",
    items: [
      { name: "Maternelle", href: "/maternelle", icon: Baby, arabicName: "الروضة", badge: "3-5 ans" },
      { name: "Primaire", href: "/primaire", icon: School, arabicName: "الابتدائي", badge: "6-11 ans" },
      { name: "Secondaire", href: "/secondaire", icon: GraduationCap, arabicName: "الثانوي", badge: "12-18 ans" },
    ],
  },
  {
    category: "Activités",
    items: [
      { name: "Événements", href: "/events", icon: Calendar, arabicName: "الفعاليات" },
      { name: "Communauté", href: "/community", icon: Users, arabicName: "المجتمع" },
    ],
  },
]

interface SidebarProps {
  className?: string
  isHovered?: boolean
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}

export function Sidebar({ className, isHovered = false, onMouseEnter, onMouseLeave }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuth()

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo Section */}
      <div className="p-6 border-b">
        <Link href="/" className="flex items-center space-x-3" onClick={() => setIsOpen(false)}>
          <div className="relative w-12 h-12 rounded-full overflow-hidden bg-white p-1">
            <Image src="/logo.png" alt="Logo" fill className="object-contain" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-lg text-green-700 truncate">Groupe Scolaire Bilingue Réforme</h2>
            <p className="text-sm text-muted-foreground truncate">Kousseri</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4">
        {navigationItems.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-6">
            <div className="px-6 mb-3">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {category.category}
              </h3>
            </div>
            <nav className="space-y-1 px-3">
              {category.items.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between px-3 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
                    pathname === item.href
                      ? "bg-green-100 text-green-700 shadow-sm"
                      : "text-gray-700 hover:bg-gray-100 hover:text-green-700"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    <div className="flex flex-col">
                      <span>{item.name}</span>
                      <span className="text-xs text-muted-foreground font-amiri">{item.arabicName}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {item.badge && (
                      <Badge variant="secondary" className="text-xs">
                        {item.badge}
                      </Badge>
                    )}
                    <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
              ))}
            </nav>
          </div>
        ))}
      </div>

      {/* User Section */}
      <div className="border-t p-4">
        <div className="flex items-center justify-between mb-4">
          <LanguageToggle />
        </div>

        {user ? (
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">{user.name.charAt(0)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
              </div>
            </div>

            <div className="flex space-x-2">
              <Link href={user.role === "admin" ? "/admin" : "/dashboard"} className="flex-1">
                <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={() => setIsOpen(false)}>
                  <Settings className="h-4 w-4 mr-2" />
                  {user.role === "admin" ? "Admin" : "Dashboard"}
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          <Link href="/login">
            <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => setIsOpen(false)}>
              <LogIn className="h-4 w-4 mr-2" />
              Connexion
            </Button>
          </Link>
        )}
      </div>
    </div>
  )

  // Mobile version avec Sheet
  if (isMobile) {
    return (
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="sm" className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80 p-0">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    )
  }

  // Desktop version avec hover uniquement sur le logo
  return (
    <div
      className={`hidden lg:flex lg:flex-col lg:w-80 lg:fixed lg:inset-y-0 lg:z-50 transition-transform duration-300 ease-in-out ${
        isHovered ? "lg:translate-x-0" : "lg:-translate-x-full"
      } ${className}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="flex flex-col flex-1 min-h-0 bg-white border-r shadow-lg">
        <SidebarContent />
      </div>
    </div>
  )
}
