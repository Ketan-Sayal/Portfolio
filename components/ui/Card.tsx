import Image from "next/image"
import SpotlightCard from "../SpotlightCard"
import Button from "./Button"
import Github from "@/icons/Github"
import RightArrow from "@/icons/RightArrow"
import { IProject } from "@/types"



const Card = ({image, title, githubLink, liveLink, tags, description, clientGithub, serverGithub}:IProject) => {
  return (
    <SpotlightCard className="w-[310px] sm:w-[410px] p-4">

    <Image
      className="rounded-md"
      src={image}
      width={420}
      height={250}
      alt="Crowd funding"
    />

    <div className="flex gap-2 mt-3 flex-wrap">
      
      {tags.map(tag=>(
        <div key={tag} className="bg-slate-800 rounded-md px-2 py-1 text-xs font-medium">
        {tag}
      </div>
      ))}
    </div>

    <hr className="my-3" />

    <div className="flex flex-col">
      <h1 className="font-semibold text-base">
      {title}
    </h1>

    <p className="text-sm mt-2 text-gray-300 leading-relaxed">
      {description}
    </p>
    </div>
    <hr className="my-3"/>
    <div className="flex items-center gap-5 flex-wrap">
      {githubLink && (
        <Button link={githubLink} className="bg-slate-800 px-3 w-fit py-2 justify-center flex gap-2 items-center whitespace-nowrap">
          <Github />
          <p className="text-xs font-bold whitespace-nowrap">Github</p>
        </Button>
      )}

      {clientGithub && (
        <Button link={clientGithub} className="bg-slate-800 px-3 w-fit py-2 flex gap-2 justify-center items-center whitespace-nowrap">
          <Github />
          <p className="text-xs font-bold whitespace-nowrap">Client</p>
        </Button>
      )}

      {serverGithub && (
        <Button link={serverGithub} className="bg-slate-800 w-fit justify-center px-3 py-2 flex gap-2 items-center whitespace-nowrap">
          <Github />
          <p className="text-xs font-bold whitespace-nowrap">Server</p>
        </Button>
      )}

      <Button link={liveLink} className="bg-slate-800 justify-center w-fit px-3 py-2 flex gap-2 items-center whitespace-nowrap">
        <p className="text-xs font-bold whitespace-nowrap">Live Link</p>
        <RightArrow />
      </Button>
    </div>
  </SpotlightCard>
  
  )
}

export default Card
