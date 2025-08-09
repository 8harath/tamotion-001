import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] border-t border-[#374151]/20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="text-2xl font-bold tracking-wider">
              <span className="gradient-text">TAMOTION</span>
            </Link>
            <p className="text-[#9ca3af] text-sm">Where Motion Meets Imagination</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link
                href="/services"
                className="block text-[#9ca3af] hover:text-[#dc2626] transition-colors text-sm hover:translate-x-1 transform duration-200"
              >
                Services
              </Link>
              <Link
                href="/portfolio"
                className="block text-[#9ca3af] hover:text-[#dc2626] transition-colors text-sm hover:translate-x-1 transform duration-200"
              >
                Portfolio
              </Link>
              <Link
                href="/about"
                className="block text-[#9ca3af] hover:text-[#dc2626] transition-colors text-sm hover:translate-x-1 transform duration-200"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="block text-[#9ca3af] hover:text-[#dc2626] transition-colors text-sm hover:translate-x-1 transform duration-200"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Services</h3>
            <div className="space-y-2">
              <p className="text-[#9ca3af] text-sm">Visual Design</p>
              <p className="text-[#9ca3af] text-sm">Motion Editing</p>
              <p className="text-[#9ca3af] text-sm">Logo & Branding</p>
              <p className="text-[#9ca3af] text-sm">Vector Art</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Contact</h3>
            <div className="space-y-2">
              <p className="text-[#9ca3af] text-sm">South India</p>
              <p className="text-[#9ca3af] text-sm">Professional Services</p>
              <Link href="/contact" className="text-[#dc2626] hover:text-[#b91c1c] transition-colors text-sm">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-[#374151]/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#9ca3af] text-sm">© {new Date().getFullYear()} Tamotion. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              href="/privacy"
              className="text-[#9ca3af] hover:text-[#dc2626] transition-colors text-sm hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-[#9ca3af] hover:text-[#dc2626] transition-colors text-sm hover:underline"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
