
"use client"

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Bell, 
  Moon, 
  Sun, 
  Monitor, 
  Type, 
  Shield, 
  Globe,
  Trash2,
  Lock
} from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto p-6 pb-24 space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline text-primary">Settings</h1>
        <p className="text-muted-foreground">Manage your app experience and account preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1 space-y-1">
           <Button variant="ghost" className="w-full justify-start text-primary font-bold bg-primary/10">General</Button>
           <Button variant="ghost" className="w-full justify-start">Notifications</Button>
           <Button variant="ghost" className="w-full justify-start">Appearance</Button>
           <Button variant="ghost" className="w-full justify-start">Privacy</Button>
           <Button variant="ghost" className="w-full justify-start text-destructive hover:bg-destructive/10">Danger Zone</Button>
        </aside>

        <div className="md:col-span-3 space-y-8">
          {/* Appearance Section */}
          <Card className="rounded-2xl border-none shadow-md overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-primary/10">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sun className="h-5 w-5" /> Appearance & Editor
              </CardTitle>
              <CardDescription>Personalize how the application and editor look.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Theme Mode</Label>
                  <p className="text-xs text-muted-foreground">Switch between light and dark themes.</p>
                </div>
                <div className="flex items-center gap-2 p-1 rounded-lg bg-muted">
                  <Button variant="ghost" size="sm" className="h-8 px-3 rounded-md bg-white shadow-sm">
                    <Sun className="mr-2 h-4 w-4" /> Light
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 px-3 rounded-md">
                    <Moon className="mr-2 h-4 w-4" /> Dark
                  </Button>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-border">
                <Label>Editor Font Size (12px - 24px)</Label>
                <div className="flex items-center gap-4">
                  <Type className="h-4 w-4 text-muted-foreground" />
                  <Slider defaultValue={[14]} max={24} min={12} step={1} className="flex-1" />
                  <span className="text-sm font-bold w-12 text-center">14px</span>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Line Wrapping</Label>
                    <p className="text-xs text-muted-foreground">Wrap long lines of code in the editor.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notifications Section */}
          <Card className="rounded-2xl border-none shadow-md overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-primary/10">
              <CardTitle className="text-lg flex items-center gap-2">
                <Bell className="h-5 w-5" /> Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Group Invitations</Label>
                  <p className="text-xs text-muted-foreground">Receive alerts when someone invites you to a group.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Collaboration Updates</Label>
                  <p className="text-xs text-muted-foreground">Get notified when team members save major changes.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email Digest</Label>
                  <p className="text-xs text-muted-foreground">A weekly summary of your group activities.</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Privacy Section */}
          <Card className="rounded-2xl border-none shadow-md overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-primary/10">
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="h-5 w-5" /> Privacy & Security
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Profile Visibility</Label>
                  <p className="text-xs text-muted-foreground">Allow others to see your skills and level.</p>
                </div>
                <Select defaultValue="public">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="groups">Groups Only</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="space-y-0.5">
                  <Label>Two-Factor Authentication</Label>
                  <p className="text-xs text-muted-foreground">Secure your account with 2FA.</p>
                </div>
                <Button variant="outline" size="sm">Enable</Button>
              </div>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="rounded-2xl border-2 border-destructive/20 shadow-sm overflow-hidden bg-destructive/5">
             <CardHeader>
               <CardTitle className="text-lg text-destructive flex items-center gap-2">
                 <Trash2 className="h-5 w-5" /> Danger Zone
               </CardTitle>
             </CardHeader>
             <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-bold">Delete Account</p>
                  <p className="text-xs text-muted-foreground">Once deleted, all your data will be permanently removed.</p>
                </div>
                <Button variant="destructive">Delete Account</Button>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
