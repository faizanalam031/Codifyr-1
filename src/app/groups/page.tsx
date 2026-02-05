
"use client"

import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Plus, 
  Users, 
  Search, 
  Filter, 
  UserPlus, 
  ShieldCheck, 
  Code2, 
  Layout, 
  Database 
} from "lucide-react"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from 'next/link'

const mockGroups = [
  {
    id: "g1",
    name: "React Performance Pros",
    category: "Web Development",
    members: 3,
    maxMembers: 4,
    level: "Advanced",
    leader: "DevAlex",
    role: "Member"
  },
  {
    id: "g2",
    name: "Data Structures 101",
    category: "Data Structures",
    members: 2,
    maxMembers: 4,
    level: "Beginner",
    leader: "StudyHard",
    role: "Leader"
  },
  {
    id: "g3",
    name: "Backend Scalability",
    category: "Backend Development",
    members: 1,
    maxMembers: 4,
    level: "Intermediate",
    leader: "CloudGeek",
    role: "None"
  }
]

export default function GroupsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline text-primary">Collaborative Groups</h1>
          <p className="text-muted-foreground mt-1">Join a team or manage your existing coding squads.</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg">
              <Plus className="mr-2 h-4 w-4" /> Create New Group
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create Group</DialogTitle>
              <DialogDescription>
                Set up a new collaborative workspace for you and your peers.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Group Name</Label>
                <Input id="name" placeholder="e.g. Algo Wizards" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web">Web Development</SelectItem>
                    <SelectItem value="ds">Data Structures</SelectItem>
                    <SelectItem value="backend">Backend Development</SelectItem>
                    <SelectItem value="cp">Competitive Programming</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="level">Difficulty Level</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Skill Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full">Create Workspace</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search groups by name or leader..." 
            className="pl-10 h-12 rounded-xl border-border bg-white shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="h-12 px-6 rounded-xl border-border bg-white shadow-sm">
          <Filter className="mr-2 h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockGroups.map((group) => (
          <Card key={group.id} className="group overflow-hidden rounded-2xl border-none shadow-md hover:shadow-xl transition-all duration-300 flex flex-col">
            <CardHeader className="p-6 bg-primary/5 pb-4 border-b border-primary/10">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline" className="bg-white border-primary/20 text-primary">{group.category}</Badge>
                {group.role === 'Leader' && <Badge className="bg-accent text-accent-foreground"><ShieldCheck className="mr-1 h-3 w-3" /> Leader</Badge>}
              </div>
              <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{group.name}</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4 flex-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Members</p>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="font-medium text-sm">{group.members} / {group.maxMembers}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Level</p>
                  <Badge variant="secondary" className="font-bold">{group.level}</Badge>
                </div>
              </div>
              <div className="space-y-1">
                 <p className="text-xs text-muted-foreground uppercase font-semibold">Group Leader</p>
                 <p className="text-sm font-medium">{group.leader}</p>
              </div>
            </CardContent>
            <CardFooter className="p-6 pt-0 mt-auto">
              {group.role !== 'None' ? (
                <Button className="w-full bg-primary h-10" asChild>
                  <Link href={`/groups/${group.id}`}>Enter Workspace</Link>
                </Button>
              ) : (
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10 h-10">
                   Request to Join
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
