import { Linkedin } from "lucide-react"
import Link from "next/link"

const LinkedinCTA = () => {
  return (
    <section className="px-6 md:px-10 py-16 md:py-24 flex justify-center">
      <div className="max-w-3xl w-full text-center flex flex-col items-center gap-6">

        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">
          Let&apos;s connect on{" "}
          <span className="text-blue-500">LinkedIn</span>
        </h1>

        {/* Description */}
        <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl">
          I&apos;m always open to connecting with developers, recruiters, and tech
          enthusiasts. Whether you want to collaborate on projects, discuss
          technology, or explore opportunities, feel free to reach out.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">

          <Link
            href="https://www.linkedin.com/in/ketansayal/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center gap-2 bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-lg font-semibold w-full sm:w-auto"
          >
            <Linkedin size={18} />
            Connect on LinkedIn
          </Link>

        </div>

      </div>
    </section>
  )
}

export default LinkedinCTA