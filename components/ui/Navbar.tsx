import Image from "next/image"
import Link from "next/link"
import ToggleNav from "./ToggleNav"

const Navbar = () => {
  return (
    <>
    <header className="mx-4 hidden md:flex relative  z-50 mt-3 rounded-2xl px-6 py-3 justify-between items-center border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
      <div className="flex gap-3 items-center">
        <Image src={"/images/logo.png"} alt="logo" width={24} height={24}/>
        <p className="font-bold">Ketan Sayal</p>
      </div>
      <ul className="flex items-center gap-6 text-sm text-gray-200">
        <li className="cursor-pointer hover:text-white transition"><Link href="/">Home</Link></li>
        <li className="cursor-pointer hover:text-white transition"><Link href="/#projects">Projects</Link></li>
        <li className="cursor-pointer hover:text-white transition"><Link href="/#about">About</Link></li>
      </ul>
    </header>
    <header className="mx-4 flex md:hidden relative z-50 mt-3 rounded-2xl px-6 py-3 justify-between items-center border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.4)] ">
      <div className="flex gap-3 items-center">
        <Image src={"/images/logo.png"} alt="logo" width={20} height={20}/>
        <p className="font-bold text-sm">Portfolio</p>
      </div>
      <ToggleNav/>
    </header>
    </>
  )
}

export default Navbar
