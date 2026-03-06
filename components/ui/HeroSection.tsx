import Image from "next/image"
import Button from "./Button"
import RightArrow from "@/icons/RightArrow"

const HeroSection = () => {
  return (
    <div id="about" className="flex flex-col md:flex-row items-center justify-between gap-8 mt-6 px-6 md:px-10 overflow-x-hidden">

      {/* Text Section */}
      <div className="flex flex-col gap-6 md:flex-[3] text-center md:text-left">
        
        <h1 className="text-2xl md:text-3xl font-bold">
          Introduction
        </h1>

        <p className="text-sm md:text-md text-justify md:text-left max-w-xl mx-auto md:mx-0">
          Aspiring Software Development Engineer skilled in full-stack web and
          blockchain development. Experienced in building scalable, user-focused
          applications using React, Node.js, Spring Boot, and web3 technologies
          like smart contracts and Thirdweb. Passionate about delivering impactful
          software solutions using modern tools including Socket.io, WebRTC, and AWS.
        </p>

        <div className="flex justify-center md:justify-start">
          <Button
            link="/#projects"
            className="color-blue cursor-pointer text-sm md:text-md px-6 py-2 font-semibold flex gap-3 items-center justify-center"
          >
            <p>Explore Projects</p>
            <RightArrow />
          </Button>
        </div>

      </div>

      {/* Image Section */}
      <div className="md:flex-[2] justify-center hidden md:flex">
        <Image
          src="/images/image.png"
          alt="about"
          width={350}
          height={250}
          className="rounded-md w-[250px] md:w-[350px] h-auto"
        />
      </div>

    </div>
  )
}

export default HeroSection