
import { PlaceHolderImages } from "@/lib/placeholder-images"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Code2, 
  Terminal, 
  Database, 
  Cpu, 
  ChevronRight, 
  Zap,
  Users,
  MessageCircle,
  Clock,
  Bell,
  Layers
} from "lucide-react"
import Link from "next/link"

const categories = [
  {
    id: "web-dev",
    title: "Web Development",
    description: "Build modern web apps with React, Next.js, and Node.js.",
    icon: Code2,
    color: "bg-blue-500",
    image: PlaceHolderImages.find(i => i.id === 'web-dev')?.imageUrl
  },
  {
    id: "data-structures",
    title: "Data Structures",
    description: "Master algorithms and optimize your code performance.",
    icon: Layers,
    color: "bg-green-500",
    image: PlaceHolderImages.find(i => i.id === 'data-structures')?.imageUrl
  },
  {
    id: "backend-dev",
    title: "Backend Development",
    description: "Scale services, design APIs, and manage databases.",
    icon: Database,
    color: "bg-purple-500",
    image: PlaceHolderImages.find(i => i.id === 'backend-dev')?.imageUrl
  },
  {
    id: "competitive-prog",
    title: "Competitive Programming",
    description: "Solve complex problems and sharpen your logic skills.",
    icon: Terminal,
    color: "bg-orange-500",
    image: PlaceHolderImages.find(i => i.id === 'competitive-prog')?.imageUrl
  }
]

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-12 pb-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-primary-foreground shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <Badge className="mb-4 bg-accent text-accent-foreground hover:bg-accent/90">New Features</Badge>
          <h1 className="mb-6 font-headline text-5xl font-bold tracking-tight">
            Collaborate. Code. <br /><span className="text-accent">Succeed Together.</span>
          </h1>
          <p className="mb-8 text-lg opacity-90 leading-relaxed">
            Join a coding group, share a real-time editor, and learn from developers around the world.
            Whether you are a beginner or a pro, CodeCollab is your workspace.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/groups">Explore Groups</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-accent text-accent hover:bg-accent/10">
              <Link href="/profile">My Profile</Link>
            </Button>
          </div>
        </div>
        <div className="absolute right-0 top-0 hidden h-full w-1/3 md:block">
           <div className="absolute inset-0 bg-gradient-to-l from-primary/50 to-transparent" />
           <div className="h-full w-full opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent via-transparent to-transparent animate-pulse" />
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold font-headline">Coding Categories</h2>
            <p className="text-muted-foreground">Choose a topic to start collaborating</p>
          </div>
          <Button variant="ghost" className="text-primary hover:text-primary/80" asChild>
            <Link href="/groups">View All <ChevronRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Card key={cat.id} className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="relative h-40 w-full overflow-hidden">
                <Image 
                  src={cat.image || ''} 
                  alt={cat.title} 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-110" 
                  data-ai-hint="programming code"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className={`absolute bottom-3 left-3 p-2 rounded-lg ${cat.color} text-white shadow-lg`}>
                  <cat.icon className="h-6 w-6" />
                </div>
              </div>
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-lg font-bold">{cat.title}</CardTitle>
                <CardDescription className="line-clamp-2">{cat.description}</CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <Button variant="link" className="px-0 text-primary font-semibold" asChild>
                  <Link href={`/groups?category=${cat.id}`}>
                    Join Group <Zap className="ml-1 h-3 w-3" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Activity & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-6">
           <h2 className="text-2xl font-bold font-headline flex items-center gap-2">
             <Clock className="h-6 w-6 text-primary" /> Recent Activity
           </h2>
           <div className="space-y-4">
             {[
               { user: "Sarah Connor", group: "Next.js Masters", time: "2 hours ago", cat: "Web Dev" },
               { user: "Alex Rivers", group: "Python Wizards", time: "5 hours ago", cat: "Backend" },
               { user: "Jamie Fox", group: "DSA Drills", time: "Yesterday", cat: "Algorithms" }
             ].map((activity, i) => (
               <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white shadow-sm border border-border/50 hover:bg-muted/50 transition-colors group">
                 <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                   <Users className="h-6 w-6 text-primary" />
                 </div>
                 <div className="flex-1">
                   <p className="text-sm font-medium">
                     <span className="font-bold text-primary">{activity.user}</span> contributed to the <span className="font-bold">{activity.group}</span> group.
                   </p>
                   <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                 </div>
                 <div className="flex flex-col items-end gap-2">
                   <Badge variant="secondary" className="h-fit">{activity.cat}</Badge>
                   <Button variant="ghost" size="sm" className="h-7 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">View Group</Button>
                 </div>
               </div>
             ))}
           </div>
        </section>

        <section className="space-y-6">
           <h2 className="text-2xl font-bold font-headline flex items-center gap-2">
             <Bell className="h-6 w-6 text-primary" /> Notifications
           </h2>
           <Card className="rounded-2xl border-none shadow-md overflow-hidden">
             <CardContent className="p-4 space-y-4">
               <div className="p-3 rounded-xl bg-primary/5 border border-primary/10">
                 <p className="text-sm">
                   <strong>Alex Rivers</strong> invited you to join <strong>"Python Wizards"</strong>.
                 </p>
                 <div className="flex gap-2 mt-3">
                   <Button size="sm" className="h-8 bg-primary" asChild><Link href="/notifications">Accept</Link></Button>
                   <Button size="sm" variant="ghost" className="h-8" asChild><Link href="/notifications">Decline</Link></Button>
                 </div>
               </div>
               <div className="p-3 rounded-xl bg-accent/5 border border-accent/10">
                 <p className="text-sm">
                   Your group <strong>"JS Ninjas"</strong> has a new contribution.
                 </p>
                 <p className="text-xs text-muted-foreground mt-1">45 mins ago</p>
               </div>
               <Button variant="ghost" className="w-full text-xs text-primary font-bold" asChild>
                 <Link href="/notifications">View all notifications</Link>
               </Button>
             </CardContent>
           </Card>
        </section>
      </div>
    </div>
  )
}
