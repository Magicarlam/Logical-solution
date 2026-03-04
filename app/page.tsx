"use client"

import { motion } from "framer-motion"
import { useState, useRef } from "react"
import emailjs from "@emailjs/browser"
import { 
  FaLaptopCode, 
  FaRobot, 
  FaMobileAlt, 
  FaServer,
  FaBars,
  FaTimes
} from "react-icons/fa"

export default function Home() {

  const [menuOpen, setMenuOpen] = useState(false)

  const form = useRef<HTMLFormElement>(null)

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault()

    emailjs.sendForm(
      "service_gab32zu",
      "template_sur1xvx",
      form.current!,
      "IBYTKMt4ZHyLGejLE"
    ).then(
      () => {
        alert("Message sent successfully!")
      },
      () => {
        alert("Failed to send message.")
      }
    )
  }

  return (
    <main className="bg-gray-950 text-white">

      {/* NAVBAR */}
      <nav className="fixed w-full bg-gray-900/80 backdrop-blur-md p-4 flex justify-between items-center px-8 z-50">
        <h1 className="text-xl font-bold text-blue-500">Logical Solutions</h1>

        {/* Desktop Links */}
        <div className="space-x-6 hidden md:block">
          <a href="#services" className="hover:text-blue-400">Services</a>
          <a href="#pricing" className="hover:text-blue-400">Pricing</a>
          <a href="#about" className="hover:text-blue-400">About</a>
          <a href="#contact" className="hover:text-blue-400">Contact</a>
        </div>

        {/* Mobile Button */}
        <div className="md:hidden text-2xl cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-16 right-0 bg-gray-900 w-48 p-6 space-y-4 md:hidden">
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
      )}

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center text-center px-6 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <FaLaptopCode size={80} className="mx-auto text-blue-500 mb-6" />
          <h2 className="text-5xl font-bold mb-6">
            Smart Tech Solutions for Modern Businesses
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            IT Support • Web & Mobile Apps • AI Automation
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-semibold"
          >
            Get Started
          </motion.button>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 px-6 bg-gray-900">
        <h2 className="text-4xl font-bold text-center mb-16">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <ServiceCard icon={<FaServer size={40} />} title="IT Support" description="Network setup & system maintenance." />
          <ServiceCard icon={<FaMobileAlt size={40} />} title="Web & Mobile Apps" description="Modern responsive applications." />
          <ServiceCard icon={<FaRobot size={40} />} title="AI Tools" description="Automation & smart AI solutions." />
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-16">Pricing</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          <PricingCard title="Starter Website" price="KSh 25,000" features={["5 Pages", "Responsive Design", "Basic SEO"]} />
          <PricingCard title="Business Pro" price="KSh 65,000" features={["10 Pages", "Custom Design", "Contact Form", "SEO"]} />
          <PricingCard title="AI Automation" price="KSh 120,000+" features={["Custom AI Tool", "Integration", "Support"]} />

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 px-6 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-8">About Us</h2>
        <p className="max-w-3xl mx-auto text-gray-400">
          Logical Solutions delivers innovative technology services tailored
          to help businesses grow efficiently.
        </p>
      </section>

{/* CONTACT */}
<section id="contact" className="py-20 px-6 text-center">
  <h2 className="text-4xl font-bold mb-8">Contact Us</h2>
  <form
    ref={form}
    onSubmit={sendEmail}
    className="max-w-xl mx-auto space-y-4 text-left"
  >
    <input
      type="text"
      name="user_name"
      placeholder="Your name"
      required
      className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700"
    />
    <input
      type="email"
      name="user_email"
      placeholder="Your email"
      required
      className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700"
    />
    <textarea
      name="message"
      placeholder="Your message"
      required
      className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700"
    />
    <button
      type="submit"
      className="bg-blue-600 hover:bg-blue-700 px-8 py-2 rounded-xl font-semibold"
    >
      Send
    </button>
  </form>
</section>

      {/* FOOTER */}
      <footer className="text-center py-6 bg-gray-950 border-t border-gray-800 text-gray-500">
        © {new Date().getFullYear()} Logical Solutions. All rights reserved.
      </footer>

    </main>
  )
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-gray-800 p-8 rounded-2xl text-center shadow-lg"
    >
      <div className="text-blue-500 mb-4 flex justify-center">{icon}</div>
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  )
}

function PricingCard({ title, price, features }: { title: string; price: string; features: string[] }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-gray-800 p-8 rounded-2xl shadow-lg"
    >
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <p className="text-2xl text-blue-500 mb-6">{price}</p>
      <ul className="text-gray-400 space-y-2 mb-6">
        {features.map((feature: string, i: number) => (
          <li key={i}>• {feature}</li>
        ))}
      </ul>
      <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg w-full">
        Choose Plan
      </button>
    </motion.div>
  )
}