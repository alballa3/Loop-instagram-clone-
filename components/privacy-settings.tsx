"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

export function PrivacySettings() {
  const [profileVisibility, setProfileVisibility] = useState("public")
  const [allowTagging, setAllowTagging] = useState(true)
  const [showOnlineStatus, setShowOnlineStatus] = useState(true)
  const [allowDirectMessages, setAllowDirectMessages] = useState(true)

  return (
    <div className="space-y-6">
      {/* Profile Privacy */}
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-white">Profile Privacy</CardTitle>
          <CardDescription className="text-gray-400">Control who can see your profile and posts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="profileVisibility" className="text-white">
              Profile Visibility
            </Label>
            <Select value={profileVisibility} onValueChange={setProfileVisibility}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="public">Public - Anyone can see your profile</SelectItem>
                <SelectItem value="followers">Followers Only - Only followers can see your posts</SelectItem>
                <SelectItem value="private">Private - Only you can see your profile</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-white font-medium">Allow Tagging</p>
              <p className="text-sm text-gray-400">Let others tag you in their posts and stories</p>
            </div>
            <Switch checked={allowTagging} onCheckedChange={setAllowTagging} />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-white font-medium">Show Online Status</p>
              <p className="text-sm text-gray-400">Let others see when you're active</p>
            </div>
            <Switch checked={showOnlineStatus} onCheckedChange={setShowOnlineStatus} />
          </div>
        </CardContent>
      </Card>

      {/* Communication Privacy */}
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-white">Communication</CardTitle>
          <CardDescription className="text-gray-400">Manage how others can contact you</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-white font-medium">Allow Direct Messages</p>
              <p className="text-sm text-gray-400">Let others send you direct messages</p>
            </div>
            <Switch checked={allowDirectMessages} onCheckedChange={setAllowDirectMessages} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="messageRequests" className="text-white">
              Message Requests From
            </Label>
            <Select defaultValue="followers">
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="everyone">Everyone</SelectItem>
                <SelectItem value="followers">Followers Only</SelectItem>
                <SelectItem value="none">No One</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Data Privacy */}
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-white">Data & Analytics</CardTitle>
          <CardDescription className="text-gray-400">Control how your data is used</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-white font-medium">Analytics Tracking</p>
              <p className="text-sm text-gray-400">Allow us to collect analytics data to improve your experience</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-white font-medium">Personalized Ads</p>
              <p className="text-sm text-gray-400">Show ads based on your activity and interests</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-white font-medium">Data Export</p>
              <p className="text-sm text-gray-400">Download a copy of your data</p>
            </div>
            <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">Request Export</button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
