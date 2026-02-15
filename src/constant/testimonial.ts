import { FileText, LayoutDashboard, Share2 } from "lucide-react"

export const Testimonial = [{ 
                quote: "ClientConnect has been a game-changer for my freelance business. The invoicing system is so simple, and I get paid way faster than before.",
                name: "Alex Johnson",
                role: "Freelance Designer",
                img: "https://picsum.photos/100/100?random=2",
                highlight: true 
              },
              { 
                quote: "As a client, I love having all project communication and files in one place. It makes tracking progress so much easier.",
                name: "Sarah Williams",
                role: "Project Manager",
                img: "https://picsum.photos/100/100?random=3",
                highlight: false
              },
              { 
                quote: "The best part is the dashboard. I can see the status of all my projects at a glance, which saves me a ton of time.",
                name: "Michael Chen",
                role: "Web Developer",
                img: "https://picsum.photos/100/100?random=4",
                highlight: false
              }]


export const Feature =[{ icon: LayoutDashboard, title: "All-in-One Dashboard", desc: "Centralize all your projects, messages, and invoices for a clear overview of your work." },
              { icon: FileText, title: "Seamless Invoicing", desc: "Create, send, and track professional invoices in minutes. Get paid faster and with less hassle." },
              { icon: Share2, title: "Secure File Sharing", desc: "Share project files, gather feedback, and keep all your important documents in one secure place." }
            ]