
"use client"

import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  UserPlus, 
  Shield, 
  Settings, 
  Trash2, 
  Mail, 
  Code,
  ArrowLeft,
  ChevronDown
} from "lucide-react"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { toast } from "@/hooks/use-toast"
import Link from "next/link"

const mockMembers = [
  { id: 1, name: "Sarah Connor", email: "sarah@codecollab.io", role: "Leader", level: "Intermediate" },
  { id: 2, name: "Alex Rivers", email: "alex@codecollab.io", role: "Contributor", level: "Advanced" },
  { id: 3, name: "Jamie Fox", email: "jamie@codecollab.io", role: "Viewer", level: "Beginner" },
]

export default function GroupManagePage({ params }: { params: { id: string } }) {
  const [members, setMembers] = useState(mockMembers)
  const [inviteEmail, setInviteEmail] = useState('')

  const handleRemoveMember = (id: number) => {
    setMembers(prev => prev.filter(m => m.id !== id))
    toast({
      title: "Member Removed",
      description: "User has been removed from the group.",
    })
  }

  const handleInvite = () => {
    if (inviteEmail) {
      toast({
        title: "Invitation Sent",
        description: `An invite has been sent to ${inviteEmail}`,
      })
      setInviteEmail('')
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6 pb-24 space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/groups/${params.id}`}><ArrowLeft className="h-5 w-5" /></Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary">Manage Group</h1>
          <p className="text-muted-foreground">React Performance Pros • Group Settings & Members</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="rounded-2xl border-none shadow-md">
            <CardHeader className="bg-primary/5 border-b border-primary/10">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5" /> Members Management
              </CardTitle>
              <CardDescription>View and manage permissions for all group members (Max 4).</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {members.map((member) => (
                  <div key={member.id} className="p-5 flex items-center justify-between hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center font-bold text-primary">
                        {member.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-sm flex items-center gap-2">
                          {member.name}
                          {member.role === 'Leader' && <Badge className="bg-accent text-accent-foreground h-5"><Shield className="h-3 w-3 mr-1" /> Leader</Badge>}
                        </p>
                        <p className="text-xs text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="text-right mr-4 hidden sm:block">
                        <p className="text-xs font-semibold text-muted-foreground uppercase">{member.level}</p>
                      </div>
                      <Select defaultValue={member.role.toLowerCase()}>
                        <SelectTrigger className="w-32 h-9">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="leader">Leader</SelectItem>
                          <SelectItem value="contributor">Contributor</SelectItem>
                          <SelectItem value="viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                      {member.role !== 'Leader' && (
                        <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleRemoveMember(member.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
                {members.length < 4 && (
                  <div className="p-5 flex items-center justify-center bg-muted/20 border-t border-dashed border-border">
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <UserPlus className="h-4 w-4" /> {4 - members.length} spots remaining in this group.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-none shadow-md overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-primary/10">
              <CardTitle className="text-lg flex items-center gap-2">
                <Settings className="h-5 w-5" /> Workspace Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Group Category</Label>
                  <Select defaultValue="web">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="web">Web Development</SelectItem>
                      <SelectItem value="ds">Data Structures</SelectItem>
                      <SelectItem value="backend">Backend Development</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Group Difficulty</Label>
                  <Select defaultValue="advanced">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Learning Goal</Label>
                <Input defaultValue="Optimize heavy React components using Memo and Profiler" />
              </div>
            </CardContent>
            <CardFooter className="bg-muted/30 p-4 flex justify-end">
              <Button className="bg-primary" onClick={() => toast({ title: "Settings Saved" })}>Update Settings</Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="rounded-2xl border-none shadow-md bg-primary text-primary-foreground overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <UserPlus className="h-5 w-5" /> Add Member
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-primary-foreground">Email or Username</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                  <Input 
                    placeholder="dev@example.com" 
                    className="pl-10 bg-white text-black" 
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                  />
                </div>
              </div>
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleInvite}>
                Send Invitation
              </Button>
              <p className="text-[10px] opacity-70 text-center">Invited members will receive a notification to join your group.</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Code className="h-5 w-5" /> Group Statistics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground">
                  <span>Lines Written</span>
                  <span>1,240</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: '75%' }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground">
                  <span>Task Completion</span>
                  <span>45%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500" style={{ width: '45%' }} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
