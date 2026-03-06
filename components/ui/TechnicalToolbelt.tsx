import { skills } from "@/lib/constants"
import SkillCard from "./SkillCard"

const TechnicalToolbelt = () => {
  return (
    <div className="px-6 md:px-10 flex flex-col gap-4">
      <h1 className="text-2xl md:text-3xl font-bold">Technical Skills</h1>

      <p className="text-sm md:text-md text-justify">
        Leveraging the latest technologies to build resilient systems and
        beautiful interfaces. Constantly evolving with the ecosystem.
      </p>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {skills.map((item, index) => {
          const Icon = item.icon

          return (
            <SkillCard
              key={index}
              icon={<Icon />}
              category={item.category}
              skill={item.skill}
            />
          )
        })}

      </div>
    </div>
  )
}

export default TechnicalToolbelt