
"use client"

import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  User, 
  Mail, 
  Code, 
  Trophy, 
  ChevronRight, 
  Save, 
  Plus, 
  X,
  Target
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

export default function ProfilePage() {
  const [skills, setSkills] = useState(['React', 'TypeScript', 'Node.js', 'Python'])
  const [newSkill, setNewSkill] = useState('')

  const handleAddSkill = () => {
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill])
      setNewSkill('')
    }
  }

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill))
  }

  const handleSave = () => {
    toast({
      title: "Profile Updated",
      description: "Your changes have been saved successfully.",
    })
  }

  return (
    <div className="max-w-4xl mx-auto p-6 pb-24 space-y-8">
      <div className="flex items-center gap-6 mb-8">
        <div className="relative group">
          <Avatar className="h-24 w-24 border-4 border-white shadow-xl">
            <AvatarImage src="https://picsum.photos/seed/sarah/200" />
            <AvatarFallback className="text-2xl">SC</AvatarFallback>
          </Avatar>
          <button className="absolute bottom-0 right-0 p-2 rounded-full bg-primary text-white shadow-lg border-2 border-white hover:scale-110 transition-transform">
            <User className="h-4 w-4" />
          </button>
        </div>
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary">Sarah Connor</h1>
          <p className="text-muted-foreground">Joined December 2023 • Intermediate Developer</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card className="rounded-2xl border-none shadow-md overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-primary/10">
              <CardTitle className="text-lg">Account Information</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullname">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="fullname" defaultValue="Sarah Connor" className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="email" defaultValue="sarah@codecollab.io" className="pl-10" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-none shadow-md overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-primary/10">
              <CardTitle className="text-lg">Coding Experience</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                <Label>Skill Level</Label>
                <div className="grid grid-cols-3 gap-3">
                  {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                    <button 
                      key={level}
                      className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                        level === 'Intermediate' 
                          ? 'border-primary bg-primary/5 text-primary' 
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <Trophy className={`h-6 w-6 ${level === 'Intermediate' ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className="text-sm font-bold">{level}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Preferred Languages</Label>
                <div className="flex flex-wrap gap-2">
                   {skills.map(skill => (
                     <Badge key={skill} variant="secondary" className="px-3 py-1.5 rounded-lg flex items-center gap-2 group">
                       {skill}
                       <X className="h-3 w-3 cursor-pointer text-muted-foreground hover:text-destructive" onClick={() => handleRemoveSkill(skill)} />
                     </Badge>
                   ))}
                </div>
                <div className="flex gap-2 mt-4">
                  <Input 
                    placeholder="Add a language/skill (e.g. Go, GraphQL)" 
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                  />
                  <Button variant="outline" size="icon" className="shrink-0" onClick={handleAddSkill}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-6 border-t border-border flex justify-end gap-3">
               <Button variant="ghost">Cancel</Button>
               <Button className="bg-primary" onClick={handleSave}>
                 <Save className="mr-2 h-4 w-4" /> Save Changes
               </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="rounded-2xl border-none shadow-md bg-accent text-accent-foreground overflow-hidden">
             <CardHeader>
               <CardTitle className="flex items-center gap-2">
                 <Target className="h-5 w-5" /> Matching Stats
               </CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
               <div className="p-3 rounded-xl bg-white/20">
                 <p className="text-2xl font-bold">85%</p>
                 <p className="text-xs font-medium opacity-80 uppercase">Compatibility Score</p>
               </div>
               <p className="text-sm">Based on your level (Intermediate) and skills (React, TypeScript), you are a perfect match for <strong>Web Development</strong> groups.</p>
               <Button variant="outline" className="w-full border-accent-foreground/50 text-accent-foreground hover:bg-white/10" asChild>
                  <a href="/groups">Find a Match <ChevronRight className="ml-1 h-4 w-4" /></a>
               </Button>
             </CardContent>
          </Card>

          <Card className="rounded-2xl border-none shadow-md">
             <CardHeader>
               <CardTitle className="text-lg">Group History</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
               {[1, 2].map(i => (
                 <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                   <div className="h-10 w-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                     <Code className="h-5 w-5" />
                   </div>
                   <div className="flex-1">
                     <p className="text-sm font-bold truncate">Frontend Challengers</p>
                     <p className="text-xs text-muted-foreground">Completed Dec 12</p>
                   </div>
                 </div>
               ))}
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
