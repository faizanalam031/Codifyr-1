
"use client"

import React, { useState } from 'react'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Bell, 
  UserPlus, 
  MessageSquare, 
  Code2, 
  Trash2, 
  Check, 
  X,
  Clock,
  ChevronRight
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

const mockNotifications = [
  {
    id: 1,
    type: 'invite',
    title: 'Group Invitation',
    message: 'Alex Rivers invited you to join "Python Wizards" group.',
    time: '45 mins ago',
    read: false,
    sender: 'Alex Rivers',
    group: 'Python Wizards'
  },
  {
    id: 2,
    type: 'activity',
    title: 'Collaboration Update',
    message: 'Jamie Fox pushed 12 lines of code to "React Performance Pros".',
    time: '2 hours ago',
    read: true,
    group: 'React Performance Pros'
  },
  {
    id: 3,
    type: 'mention',
    title: 'New Comment',
    message: 'Sarah mentioned you in the "Backend Scalability" workspace.',
    time: 'Yesterday',
    read: true,
    group: 'Backend Scalability'
  }
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)

  const handleAccept = (id: number) => {
    toast({
      title: "Invitation Accepted",
      description: "You have successfully joined the group.",
    })
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const handleDecline = (id: number) => {
    toast({
      title: "Invitation Declined",
      description: "You have declined the group invitation.",
    })
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    toast({
      title: "Success",
      description: "All notifications marked as read.",
    })
  }

  const clearAll = () => {
    setNotifications([])
    toast({
      title: "Cleared",
      description: "Notifications cleared.",
    })
  }

  return (
    <div className="max-w-4xl mx-auto p-6 pb-24 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary flex items-center gap-3">
            <Bell className="h-8 w-8" /> Notifications
          </h1>
          <p className="text-muted-foreground mt-1">Manage your invitations and group updates.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={markAllRead}>
            Mark all read
          </Button>
          <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10" onClick={clearAll}>
            <Trash2 className="h-4 w-4 mr-2" /> Clear All
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {notifications.length === 0 ? (
          <Card className="p-12 text-center border-dashed border-2 bg-muted/30">
            <div className="flex flex-col items-center gap-3">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                <Bell className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">No notifications</h3>
              <p className="text-muted-foreground max-w-xs mx-auto">
                You're all caught up! When you get invitations or updates, they'll appear here.
              </p>
            </div>
          </Card>
        ) : (
          notifications.map((notification) => (
            <Card key={notification.id} className={`overflow-hidden transition-all border-none shadow-sm hover:shadow-md ${!notification.read ? 'bg-primary/5 ring-1 ring-primary/20' : 'bg-white'}`}>
              <CardContent className="p-0">
                <div className="p-5 flex gap-4">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${
                    notification.type === 'invite' ? 'bg-amber-100 text-amber-600' :
                    notification.type === 'activity' ? 'bg-blue-100 text-blue-600' :
                    'bg-indigo-100 text-indigo-600'
                  }`}>
                    {notification.type === 'invite' ? <UserPlus className="h-6 w-6" /> :
                     notification.type === 'activity' ? <Code2 className="h-6 w-6" /> :
                     <MessageSquare className="h-6 w-6" />}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-sm flex items-center gap-2">
                        {notification.title}
                        {!notification.read && <Badge className="bg-primary text-[10px] h-4 px-1">New</Badge>}
                      </h3>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {notification.time}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      {notification.message}
                    </p>
                    
                    {notification.type === 'invite' && (
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-primary h-8" onClick={() => handleAccept(notification.id)}>
                          <Check className="h-3 w-3 mr-1" /> Accept
                        </Button>
                        <Button size="sm" variant="outline" className="h-8" onClick={() => handleDecline(notification.id)}>
                          <X className="h-3 w-3 mr-1" /> Decline
                        </Button>
                      </div>
                    )}
                    
                    {notification.type !== 'invite' && (
                      <Button variant="link" className="p-0 h-auto text-xs text-primary font-bold">
                        View Details <ChevronRight className="h-3 w-3 ml-1" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
