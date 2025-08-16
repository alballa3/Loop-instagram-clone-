"use client"
import { Sidebar } from "@/components/sidebar"
import { ProfileSettings } from "@/components/profile-settings"
import { AccountSettings } from "@/components/account-settings"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, User, Settings } from "lucide-react"
import Link from "next/link"

export default function SettingsPage() {
  return (
    <div className="flex h-screen bg-black">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-gradient-to-r from-black via-gray-900 to-black backdrop-blur-xl border-b border-blue-500/20">
          <div className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <Link
                href="/profile"
                className="p-3 hover:bg-blue-600/20 rounded-xl transition-all duration-200 hover:scale-105"
              >
                <ArrowLeft className="w-5 h-5 text-blue-400" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                  Settings
                </h1>
                <p className="text-sm text-gray-400 mt-1">Manage your account preferences</p>
              </div>
            </div>
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1 overflow-y-auto bg-gradient-to-br from-black via-gray-950 to-black">
          <div className="max-w-5xl mx-auto p-8">
            <Tabs defaultValue="profile" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-gray-900/50 border border-blue-500/20 backdrop-blur-sm rounded-2xl p-2">
                <TabsTrigger
                  value="profile"
                  className="flex items-center gap-3 py-4 px-6 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-blue-500/25 transition-all duration-200"
                >
                  <User className="w-5 h-5" />
                  <span className="font-medium">Profile Settings</span>
                </TabsTrigger>
                <TabsTrigger
                  value="account"
                  className="flex items-center gap-3 py-4 px-6 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-blue-500/25 transition-all duration-200"
                >
                  <Settings className="w-5 h-5" />
                  <span className="font-medium">Account Settings</span>
                </TabsTrigger>
              </TabsList>

              <div className="mt-8">
                <TabsContent value="profile" className="focus:outline-none">
                  <ProfileSettings />
                </TabsContent>

                <TabsContent value="account" className="focus:outline-none">
                  <AccountSettings />
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
