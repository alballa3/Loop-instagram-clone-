"use client"

import type React from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Home,
  Search,
  Heart,
  MessageCircle,
  PlusSquare,
  User,
  Settings,
  Menu,
  LogOut,
  HelpCircle,
  Moon,
  Bell,
  LogIn,
  UserPlus,
  Speaker,
} from "lucide-react"
import { useEffect, useState } from "react"
import { authClient, user } from "@/lib/client"
import { useRouter } from "next/router"
import Link from "next/link"

export function Sidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isAuth, setIsAuth] = useState(false)
  const [user, setUser] = useState<user | null>(null)
  const route = useRouter()

  useEffect(() => {
    const handle = async () => {
      const session = await authClient.getSession()
      if (session && session.data?.user) {
        setIsAuth(true)
        setUser(session.data.user)
      }
    }
    handle()
  }, [])
  const navigationItems = [
    { icon: Home, label: "Home", active: true, href: "/" },
    { icon: Search, label: "Search" },
    { icon: PlusSquare, label: "Create", href: "/posts/create" },
    { icon: Heart, label: "Notifications" },
    { icon: MessageCircle, label: "Messages" },
    { icon: User, label: "Profile" },
  ]

  const handleMobileMenuToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const handleDropdownClick = (e: React.MouseEvent) => {
    e.stopPropagation()
  }
  const handleLogout = async () => {
    await authClient.signOut()
    route.reload()
  }
  return (
    <>
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between p-4 bg-black/95 backdrop-blur-sm border-b border-gray-800/50">
        <h1 className="text-xl font-black bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Loop
        </h1>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleMobileMenuToggle}
          className="text-gray-300 hover:text-white hover:bg-gray-800/50 touch-manipulation my-2"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div
        className={`${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 fixed lg:relative top-16 lg:top-0 left-0 z-50 lg:z-auto w-64 h-[calc(100vh-4rem)] lg:h-full bg-black/95 backdrop-blur-sm border-r border-gray-800/50 p-4 flex flex-col transition-transform duration-300 ease-in-out lg:transition-none`}
      >
        <div className="mb-8 hidden lg:block">
          <h1 className="text-2xl font-black bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Loop
          </h1>
        </div>

        <nav className="space-y-2 mb-8">
          {navigationItems.map((item) => (
            <Link href={item?.href || ""}>
              <Button
                key={item.label}
                variant="ghost"
                className={`w-full justify-start gap-3 h-12 transition-all duration-200 touch-manipulation ${item.active
                  ? "bg-blue-600/20 text-blue-400 border border-blue-600/30 hover:bg-blue-600/30"
                  : "text-gray-300 hover:bg-gray-800/50 hover:text-white"
                  }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </Button>
            </Link>
          ))}
        </nav>
        {isAuth ? (

          <div className="mt-auto">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Card
                  className="bg-gray-900/50 border-gray-800/50 hover:bg-gray-800/50 transition-all duration-200 cursor-pointer group touch-manipulation"
                  onClick={handleDropdownClick}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar className="h-12 w-12 ring-2 ring-blue-500/20 group-hover:ring-blue-500/40 transition-all duration-200">
                          <AvatarImage src="/abstract-profile.png" />
                          <AvatarFallback className="bg-blue-600/20 text-blue-400 font-semibold">{user?.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-black"></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white truncate group-hover:text-blue-400 transition-colors">
                          {user?.name}
                        </p>
                        <p className="text-sm text-gray-400 truncate">@{user?.name}</p>
                      </div>
                      <Settings className="h-4 w-4 text-gray-500 group-hover:text-blue-400 transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-56 bg-gray-900/95 backdrop-blur-sm border-gray-800/50 z-[60]"
                align="end"
                side="top"
              >
                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50 cursor-pointer touch-manipulation">
                  <Home className="mr-2 h-4 w-4" />
                  <span>View Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50 cursor-pointer touch-manipulation">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50 cursor-pointer touch-manipulation">
                  <Bell className="mr-2 h-4 w-4" />
                  <span>Notifications</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50 cursor-pointer touch-manipulation">
                  <Moon className="mr-2 h-4 w-4" />
                  <span>Dark Mode</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gray-800/50" />
                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50 cursor-pointer touch-manipulation">
                  <HelpCircle className="mr-2 h-4 w-4" />
                  <span>Help & Support</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gray-800/50" />
                <DropdownMenuItem className="text-red-400 hover:text-red-300 hover:bg-red-900/20 cursor-pointer touch-manipulation" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <div className="mt-auto space-y-4">
            {/* Call to Action Card */}
            <Card className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 border-blue-500/20 overflow-hidden">
              <CardContent className="p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <Speaker className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm mb-1">
                      Join Loop
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Connect with friends, share moments, and discover what's trending.
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Button
                    onClick={() => route.push("/auth/register")}

                    className="w-full h-9 bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200 touch-manipulation"
                    size="sm"
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Sign Up
                  </Button>
                  <Button
                    onClick={() => route.push("/auth/login")}
                    variant="outline"
                    className="w-full h-9 border-gray-600 text-gray-300 hover:bg-gray-800/50 hover:text-white hover:border-gray-500 transition-all duration-200 touch-manipulation"
                    size="sm"
                  >
                    <LogIn className="h-4 w-4 mr-2" />
                    Log In
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </>
  )
}
