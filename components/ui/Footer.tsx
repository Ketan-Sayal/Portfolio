import Link from "next/link"
import { Github, Linkedin, Twitter } from "lucide-react"

const Footer = () => {
  return (
    <footer className="border-t border-white/10 mt-20 px-6 md:px-10 py-12">
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-blue-500">DevFolio</h2>
          <p className="text-sm text-gray-400 max-w-xs">
            Building digital experiences that combine technical excellence
            with visual impact.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold tracking-wider">NAVIGATION</h3>

          <Link href="/" className="text-sm text-gray-400 hover:text-white transition">
            Home
          </Link>

          <Link href="/#projects" className="text-sm text-gray-400 hover:text-white transition">
            Projects
          </Link>

          <Link href="/#about" className="text-sm text-gray-400 hover:text-white transition">
            About
          </Link>
        </div>

        {/* Social */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold tracking-wider">SOCIAL</h3>

          <div className="flex gap-4 text-gray-400">

            <Link href="https://github.com/Ketan-Sayal" target="_blank">
              <Github size={18} className="hover:text-white transition" />
            </Link>

            <Link href="https://www.linkedin.com/in/ketansayal/" target="_blank">
              <Linkedin size={18} className="hover:text-white transition" />
            </Link>

            <Link href="https://x.com/KetanSayal99962" target="_blank">
              <Twitter size={18} className="hover:text-white transition" />
            </Link>

          </div>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold tracking-wider">CONTACT</h3>

          <p className="text-sm text-gray-400">
            ketansayal04@gmail.com
          </p>

          <p className="text-sm text-gray-400">
            Available for freelance work.
          </p>
        </div>

      </div>

    </footer>
  )
}

export default Footer