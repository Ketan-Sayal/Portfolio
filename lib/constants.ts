import { IProject } from "@/types";
import { Code, Database, Cloud, Terminal, Globe, Brain, Layers } from "lucide-react"

export const projects:IProject[] = [{
    title:"HPE Fund", 
    image:"/web/image.png", 
    description:"A Web3-based crowdfunding platform that enables transparent and secure fundraising using blockchain technology.",
    tags: ["Blockchain", "React", "Solidity"],
    githubLink: "https://github.com/Ketan-Sayal/HpeFund",
    liveLink:"https://hpe-fund.vercel.app/",
}, {
    title:"VidChat", 
    image:"/web/vidchat.png", 
    description:"A real-time video chat platform that enables seamless and secure communication through modern web technologies.",
    tags: ["WebRTC", "React", "Socket.io"],
    clientGithub: "https://github.com/Ketan-Sayal/client-chat-app",
    serverGithub: " https://github.com/Ketan-Sayal/Chat-app-server",
    liveLink:"https://client-chat-app-liard.vercel.app/",
}, {
    title:"Highway Delite", 
    image:"/web/HighwayDelite.png", 
    description:"A modern booking platform that allows users to discover and reserve unique experiences through an intuitive interface and efficient scheduling system.",
    tags: ["React", "MongoDB", "Typescript", "Nodejs"],
    clientGithub: "https://github.com/Ketan-Sayal/Experience-Client",
    serverGithub: " https://github.com/Ketan-Sayal/Experience-Server",
    liveLink:"https://experience-client.vercel.app/",
}];


export const skills = [
  {
    icon: Code,
    category: "Frontend",
    skill: "React / Next.js",
  },
  {
    icon: Database,
    category: "Database",
    skill: "PostgreSQL",
  },
  {
    icon: Terminal,
    category: "Backend",
    skill: "Node.js / Express",
  },
  {
    icon: Database,
    category: "Database",
    skill: "MongoDB",
  },
  {
    icon: Cloud,
    category: "DevOps",
    skill: "AWS",
  },
  {
    icon: Globe,
    category: "Language",
    skill: "TypeScript",
  },
  {
    icon: Brain,
    category: "Problem Solving",
    skill: "Data Structures & Algorithms",
  },
  {
    icon: Layers,
    category: "Architecture",
    skill: "System Design",
  },
]