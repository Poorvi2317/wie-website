"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  ChevronDown,
  Eye,
  Target,
  BarChart3,
  Calendar,
  Users,
  Mail,
  Linkedin,
  Globe,
  ExternalLink,
  X,
  FileText,
  MapPin,
  CalendarDays,
  Menu,
} from "lucide-react"
import Image from "next/image"

// Floating 3D Balls Component
const FloatingBalls = () => {
  const balls = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2, // Very small and bright balls
    delay: Math.random() * 2,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {balls.map((ball) => (
        <motion.div
          key={ball.id}
          className="absolute rounded-full bg-gradient-to-r from-purple-400/60 to-violet-400/60 backdrop-blur-sm"
          style={{
            left: `${ball.x}%`,
            top: `${ball.y}%`,
            width: ball.size,
            height: ball.size,
            boxShadow: `0 0 ${ball.size * 3}px rgba(147, 51, 234, 0.8)`,
          }}
          animate={{
            y: [0, -15, 0],
            x: [0, 8, 0],
            scale: [1, 1.3, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 2.5 + ball.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

// Animated Text Component with Letter by Letter Animation
const AnimatedText = ({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) => {
  return (
    <motion.div className={className}>
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 50, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.6,
            delay: delay + index * 0.08,
            ease: "easeOut",
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.div>
  )
}

// Counter Animation Component
const CounterAnimation = ({ target, duration = 4000 }: { target: number; duration?: number }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)

      setCount(Math.floor(progress * target))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [target, duration])

  return <span>{count}</span>
}

// 3D Cube Component
const CubeBreakAnimation = ({
  title,
  count,
  icon: Icon,
  isHovered,
  onHover,
}: {
  title: string
  count: number
  icon: any
  isHovered: boolean
  onHover: (hovered: boolean) => void
}) => {
  const smallCubes = Array.from({ length: 27 }, (_, i) => ({
    id: i,
    x: (i % 3) * 60 - 60,
    y: Math.floor(i / 9) * 60 - 60,
    z: Math.floor((i % 9) / 3) * 60 - 60,
  }))

  return (
    <motion.div
      className="relative w-48 h-48 md:w-64 md:h-64 mx-auto cursor-pointer perspective-1000"
      onHoverStart={() => onHover(true)}
      onHoverEnd={() => onHover(false)}
      onTouchStart={() => onHover(true)}
      onTouchEnd={() => onHover(false)}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 1.1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div className="relative w-full h-full preserve-3d">
        {!isHovered ? (
          // Single large cube
          <motion.div
            className="w-full h-full bg-gradient-to-br from-purple-600/40 to-violet-600/40 border-2 border-purple-400 rounded-lg backdrop-blur-sm flex flex-col items-center justify-center"
            animate={{
              boxShadow: isHovered
                ? [
                    "0 0 20px rgba(147, 51, 234, 0.5)",
                    "0 0 40px rgba(147, 51, 234, 0.8)",
                    "0 0 20px rgba(147, 51, 234, 0.5)",
                  ]
                : "0 0 10px rgba(147, 51, 234, 0.3)",
            }}
            transition={{ duration: 0.5, repeat: isHovered ? Number.POSITIVE_INFINITY : 0 }}
          >
            <Icon className="w-12 h-12 md:w-16 md:h-16 text-purple-300 mb-4" />
            <h3 className="text-lg md:text-2xl font-bold text-purple-200">{title}</h3>
          </motion.div>
        ) : (
          // Broken down small cubes with content
          <>
            {smallCubes.map((cube) => (
              <motion.div
                key={cube.id}
                className="absolute w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-purple-500/60 to-violet-500/60 border border-purple-300 rounded"
                initial={{
                  x: 0,
                  y: 0,
                  z: 0,
                  rotateX: 0,
                  rotateY: 0,
                  rotateZ: 0,
                }}
                animate={{
                  x: cube.x * 0.8,
                  y: cube.y * 0.8,
                  z: cube.z * 0.8,
                  rotateX: Math.random() * 360,
                  rotateY: Math.random() * 360,
                  rotateZ: Math.random() * 360,
                }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                  delay: Math.random() * 0.3,
                }}
                style={{
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              />
            ))}

            {/* Content that appears after cube breaks */}
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 rounded-lg backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <Icon className="w-8 h-8 md:w-12 md:h-12 text-violet-400 mb-3" />
              <h3 className="text-lg md:text-xl font-bold text-white mb-2">{title}</h3>
              <div className="text-2xl md:text-4xl font-bold text-violet-400">
                {isHovered ? <CounterAnimation target={count} duration={4000} /> : "0"}
              </div>
            </motion.div>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

const ProfileModal = ({
  isOpen,
  onClose,
  profile,
}: {
  isOpen: boolean
  onClose: () => void
  profile: any
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-gradient-to-br from-gray-900 to-purple-900/20 border-2 border-purple-500/50 rounded-xl p-4 md:p-6 max-w-xs md:max-w-sm w-full shadow-2xl backdrop-blur-sm"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            onClick={(e) => e.stopPropagation()}
            whileHover={{
              boxShadow: "0 0 40px rgba(147, 51, 234, 0.5)",
            }}
          >
            {/* Header with close button */}
            <div className="flex justify-end mb-2 md:mb-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-gray-400 hover:text-white hover:bg-purple-500/20 rounded-full p-1"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Profile Banner Style Layout */}
            <div className="text-center mb-3 md:mb-4">
              {/* Circular Profile Image */}
              <motion.div
                className="relative mx-auto mb-3 md:mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full overflow-hidden border-3 border-purple-500/50 shadow-lg">
                  <Image
                    src={profile.image || "/placeholder.svg"}
                    alt={profile.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Glowing ring effect */}
                <div className="absolute inset-0 rounded-full border-2 border-purple-400/30 animate-pulse"></div>
              </motion.div>

              {/* Name and Role */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <h3 className="text-lg md:text-xl font-bold text-white mb-1">{profile.name}</h3>
                <div className="inline-block bg-gradient-to-r from-purple-600 to-violet-600 text-white px-2 md:px-3 py-1 rounded-full text-xs font-medium mb-3 md:mb-4">
                  {profile.role}
                </div>
              </motion.div>
            </div>

            {/* Bio Section */}
            <motion.div
              className="mb-3 md:mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <div className="bg-black/30 rounded-lg p-3 md:p-4 border border-purple-500/20">
                <h4 className="text-purple-300 font-semibold mb-2 text-center text-xs md:text-sm">About</h4>
                <p className="text-gray-300 text-xs leading-relaxed text-center">{profile.bio}</p>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex flex-col sm:flex-row justify-center gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <Button
                variant="outline"
                size="sm"
                className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 bg-transparent hover:shadow-lg transition-all duration-300 text-xs px-2 py-1"
                onClick={() => window.open(`mailto:${profile.email}`)}
              >
                <Mail className="w-3 h-3 mr-1" />
                Email
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 bg-transparent hover:shadow-lg transition-all duration-300 text-xs px-2 py-1"
                onClick={() => window.open(profile.linkedin)}
              >
                <Linkedin className="w-3 h-3 mr-1" />
                LinkedIn
              </Button>
              {profile.portfolio && (
                <Button
                  variant="outline"
                  size="sm"
                  className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 bg-transparent hover:shadow-lg transition-all duration-300 text-xs px-2 py-1"
                  onClick={() => window.open(profile.portfolio)}
                >
                  <Globe className="w-3 h-3 mr-1" />
                  Portfolio
                </Button>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function IEEEAffinities() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [selectedProfile, setSelectedProfile] = useState<any>(null)
  const [hoveredCube, setHoveredCube] = useState<string | null>(null)
  const [eventHovered, setEventHovered] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const profiles = {
    spoorti: {
      name: "Spoorti Deshpande",
      role: "Chair",
      image: "/images/spoorti.jpg",
      bio: "ECE Undergraduate | VLSI & Embedded Systems Enthusiast | Chair – BEC IEEE WIE I'm an Electronics and Communication Engineering undergraduate with a strong interest in the VLSI and Embedded Systems domain. As the current Chair of BEC IEEE WIE, I'm passionate about fostering innovation, empowering women in tech, and leading impactful initiatives. I enjoy diving deep into hardware design and embedded technologies, while actively contributing to a collaborative and future-forward engineering community.",
      email: "spoortideshpande@ieee.org",
      linkedin:
        "https://www.linkedin.com/in/spoorti-deshpande-5a1295333?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      portfolio: "https://v0-spoorti-portfolio.vercel.app/",
    },
    aishwarya: {
      name: "Aishwarya C Billad",
      role: "Secretary",
      image: "/images/aish.jpg",
      bio: "CSE Undergraduate | Tech & Innovation Enthusiast | Secretary – BEC IEEE WIE I'm a Computer Science Engineering undergraduate with a keen interest in technology, innovation, and community engagement. As the Secretary of BEC IEEE WIE, I'm passionate about creating inclusive opportunities, empowering women in engineering, and leading meaningful initiatives. I thrive in collaborative environments and enjoy contribute to projects that drive growth, creativity, and real-world impact.",
      email: "aishwarya.billad@ieee.org",
      linkedin: "https://www.linkedin.com/in/aishwarya-billad-8971a02aa",
    },
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <FloatingBalls />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-black/80 backdrop-blur-sm border-b border-purple-500/20">
        <div className="container mx-auto px-4 py-4">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-between w-full">
            {/* Left - Dropdown */}
            <div className="relative">
              <Button
                variant="ghost"
                className="text-purple-300 hover:text-white hover:bg-purple-500/20"
                onClick={() => setActiveDropdown(activeDropdown === "wie" ? null : "wie")}
              >
                WIE <ChevronDown className="ml-2 w-4 h-4" />
              </Button>

              <AnimatePresence>
                {activeDropdown === "wie" && (
                  <motion.div
                    className="absolute top-full left-0 mt-2 bg-gray-900 border border-purple-500/50 rounded-lg shadow-lg min-w-[150px]"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <a
                      href="#wie"
                      className="block px-4 py-2 text-purple-300 hover:bg-purple-500/20 rounded-t-lg"
                      onClick={() => {
                        setActiveDropdown(null)
                        document.getElementById("wie")?.scrollIntoView({ behavior: "smooth" })
                      }}
                    >
                      WIE
                    </a>
                    <a
                      href="#sight"
                      className="block px-4 py-2 text-purple-300 hover:bg-purple-500/20 rounded-b-lg"
                      onClick={() => {
                        setActiveDropdown(null)
                        // Add SIGHT section scroll when implemented
                      }}
                    >
                      SIGHT
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right - Navigation Buttons */}
            <div className="flex gap-4">
              <Button
                variant="ghost"
                className="text-purple-300 hover:text-white hover:bg-purple-500/20"
                onClick={() => document.getElementById("vision-mission")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Eye className="mr-2 w-4 h-4" />
                Vision & Mission
              </Button>
              <Button
                variant="ghost"
                className="text-purple-300 hover:text-white hover:bg-purple-500/20"
                onClick={() => document.getElementById("statistics")?.scrollIntoView({ behavior: "smooth" })}
              >
                <BarChart3 className="mr-2 w-4 h-4" />
                Statistics
              </Button>
              <Button
                variant="ghost"
                className="text-purple-300 hover:text-white hover:bg-purple-500/20"
                onClick={() => document.getElementById("events")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Calendar className="mr-2 w-4 h-4" />
                Events
              </Button>
              <Button
                variant="ghost"
                className="text-purple-300 hover:text-white hover:bg-purple-500/20"
                onClick={() => document.getElementById("executive-committee")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Users className="mr-2 w-4 h-4" />
                Executive Committee
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center justify-between">
            <div className="relative">
              <Button
                variant="ghost"
                className="text-purple-300 hover:text-white hover:bg-purple-500/20"
                onClick={() => setActiveDropdown(activeDropdown === "wie" ? null : "wie")}
              >
                WIE <ChevronDown className="ml-2 w-4 h-4" />
              </Button>

              <AnimatePresence>
                {activeDropdown === "wie" && (
                  <motion.div
                    className="absolute top-full left-0 mt-2 bg-gray-900 border border-purple-500/50 rounded-lg shadow-lg min-w-[120px]"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <a
                      href="#wie"
                      className="block px-3 py-2 text-purple-300 hover:bg-purple-500/20 rounded-t-lg text-sm"
                      onClick={() => {
                        setActiveDropdown(null)
                        document.getElementById("wie")?.scrollIntoView({ behavior: "smooth" })
                      }}
                    >
                      WIE
                    </a>
                    <a
                      href="#sight"
                      className="block px-3 py-2 text-purple-300 hover:bg-purple-500/20 rounded-b-lg text-sm"
                      onClick={() => {
                        setActiveDropdown(null)
                      }}
                    >
                      SIGHT
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button
              variant="ghost"
              className="text-purple-300 hover:text-white hover:bg-purple-500/20"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                className="md:hidden mt-4 bg-gray-900/95 border border-purple-500/50 rounded-lg p-4"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <div className="flex flex-col gap-2">
                  <Button
                    variant="ghost"
                    className="text-purple-300 hover:text-white hover:bg-purple-500/20 justify-start"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      document.getElementById("vision-mission")?.scrollIntoView({ behavior: "smooth" })
                    }}
                  >
                    <Eye className="mr-2 w-4 h-4" />
                    Vision & Mission
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-purple-300 hover:text-white hover:bg-purple-500/20 justify-start"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      document.getElementById("statistics")?.scrollIntoView({ behavior: "smooth" })
                    }}
                  >
                    <BarChart3 className="mr-2 w-4 h-4" />
                    Statistics
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-purple-300 hover:text-white hover:bg-purple-500/20 justify-start"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      document.getElementById("events")?.scrollIntoView({ behavior: "smooth" })
                    }}
                  >
                    <Calendar className="mr-2 w-4 h-4" />
                    Events
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-purple-300 hover:text-white hover:bg-purple-500/20 justify-start"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      document.getElementById("executive-committee")?.scrollIntoView({ behavior: "smooth" })
                    }}
                  >
                    <Users className="mr-2 w-4 h-4" />
                    Executive Committee
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center relative pt-20 px-4">
        <motion.div
          className="text-center z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <AnimatedText
            text="IEEE AFFINITIES"
            className="text-4xl sm:text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-400 via-violet-500 to-purple-600 bg-clip-text text-transparent mb-6 md:mb-8"
          />

          {/* Hero Section Tagline */}
          <div className="text-base sm:text-lg md:text-xl lg:text-2xl text-purple-300 mb-8 md:mb-12 max-w-4xl mx-auto px-6 leading-relaxed">
            <div className="block sm:hidden">
              <AnimatedText
                text="Connecting professionals and advancing technology"
                className="block mb-2"
                delay={1.5}
              />
              <AnimatedText text="for the benefit of humanity" className="block" delay={2.5} />
            </div>
            <div className="hidden sm:block">
              <AnimatedText
                text="Connecting professionals and advancing technology for the benefit of humanity"
                className=""
                delay={1.5}
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3, duration: 0.5 }}
          >
            <Button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white px-6 md:px-8 py-3 md:py-4 text-base md:text-lg rounded-full shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 mb-6 md:mb-8">
              Explore Affinities
            </Button>
          </motion.div>

          <motion.div
            className="flex flex-col items-center"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            <ChevronDown className="w-6 h-6 md:w-8 md:h-8 text-purple-400" />
            <span className="text-purple-300 text-sm mt-2">Scroll Down</span>
          </motion.div>
        </motion.div>
      </section>

      {/* WIE Section */}
      <section id="wie" className="py-12 md:py-20 relative">
        <div className="container mx-auto px-4">
          {/* WIE Header */}
          <motion.div
            className="flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-8 md:mb-12"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="/images/wie-logo.jpg"
              alt="WIE Logo"
              width={100}
              height={100}
              className="md:w-[120px] md:h-[120px] rounded-lg"
            />
            <div className="text-center md:text-left">
              <AnimatedText text="WIE" className="text-4xl md:text-5xl font-bold text-purple-400 mb-4" />
              <p className="text-purple-300 text-sm max-w-2xl">
                Connecting, supporting, and inspiring females worldwide, and facilitating their recruitment and
                retention in STEM fields. IEEE WIE actively encourages participation from all individuals, regardless of
                gender or background.
              </p>
            </div>
          </motion.div>

          {/* WIE Description */}
          <motion.div
            className="mb-8 md:mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-white text-base md:text-lg leading-relaxed max-w-4xl">
              IEEE Women in Engineering (WIE) is a global network that aims to empower women in engineering and
              technology. It promotes the participation, retention, and advancement of women in technical fields through
              networking, mentorship, leadership development, and outreach programs. WIE works to inspire and support
              women engineers and scientists worldwide, fostering a more inclusive and diverse engineering community.
            </p>

            <Button
              variant="outline"
              className="mt-4 md:mt-6 border-purple-500/50 text-purple-300 hover:bg-purple-500/20 bg-transparent"
              onClick={() => window.open("https://wie.ieee.org/about/")}
            >
              Visit Official Website
              <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>

          {/* Vision & Mission */}
          <motion.div
            id="vision-mission"
            className="mb-12 md:mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <AnimatedText
              text="Vision & Mission"
              className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 to-white bg-clip-text text-transparent mb-8 md:mb-12 text-left"
            />

            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              <motion.div
                className="bg-gradient-to-br from-purple-600/20 to-violet-600/20 border border-purple-500/50 rounded-lg p-6 md:p-8 backdrop-blur-sm"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(147, 51, 234, 0.6)",
                }}
                whileTap={{
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(147, 51, 234, 0.6)",
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-6 h-6 md:w-8 md:h-8 text-purple-400" />
                  <h3 className="text-xl md:text-2xl font-bold text-purple-300">Our Vision</h3>
                </div>
                <p className="text-white text-sm md:text-base">
                  To have a vibrant global community where women and men use their diverse talents to innovate for the
                  benefit of humanity.
                </p>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-purple-600/20 to-violet-600/20 border border-purple-500/50 rounded-lg p-6 md:p-8 backdrop-blur-sm"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(147, 51, 234, 0.6)",
                }}
                whileTap={{
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(147, 51, 234, 0.6)",
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 md:w-8 md:h-8 text-purple-400" />
                  <h3 className="text-xl md:text-2xl font-bold text-purple-300">Our Mission</h3>
                </div>
                <p className="text-white text-sm md:text-base">
                  To connect, support, and inspire women and girls worldwide, and facilitate their recruitment and
                  retention in STEM fields, fostering technological innovation and excellence for the benefit of
                  humanity.
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Statistics */}
          <motion.div
            id="statistics"
            className="mb-12 md:mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <AnimatedText
              text="Affinity Statistics"
              className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 to-white bg-clip-text text-transparent mb-8 md:mb-12 text-left"
            />

            <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-4xl mx-auto">
              <CubeBreakAnimation
                title="Members"
                count={130}
                icon={Users}
                isHovered={hoveredCube === "members"}
                onHover={(hovered) => setHoveredCube(hovered ? "members" : null)}
              />
              <CubeBreakAnimation
                title="Publications"
                count={0}
                icon={FileText}
                isHovered={hoveredCube === "publications"}
                onHover={(hovered) => setHoveredCube(hovered ? "publications" : null)}
              />
            </div>
          </motion.div>

          {/* Events */}
          <motion.div
            id="events"
            className="mb-12 md:mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <AnimatedText
              text="Events"
              className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 to-white bg-clip-text text-transparent mb-8 md:mb-12 text-left"
            />

            <motion.div
              className="relative bg-gradient-to-br from-purple-600/20 to-violet-600/20 border border-purple-500/50 rounded-lg overflow-hidden backdrop-blur-sm"
              onHoverStart={() => setEventHovered(true)}
              onHoverEnd={() => setEventHovered(false)}
              onTouchStart={() => setEventHovered(true)}
              onTouchEnd={() => setEventHovered(false)}
              animate={{
                boxShadow: eventHovered
                  ? [
                      "0 0 20px rgba(147, 51, 234, 0.5)",
                      "0 0 40px rgba(147, 51, 234, 0.8)",
                      "0 0 20px rgba(147, 51, 234, 0.5)",
                    ]
                  : "0 0 10px rgba(147, 51, 234, 0.3)",
              }}
              transition={{ duration: 0.5, repeat: eventHovered ? Number.POSITIVE_INFINITY : 0 }}
            >
              {/* Mobile Layout */}
              <div className="md:hidden">
                <div className="relative">
                  <Image
                    src="/images/self-defence.jpg"
                    alt="Self Defence Workshop"
                    width={800}
                    height={300}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
                    <CalendarDays className="w-4 h-4" />
                    02/03/2025
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-purple-300 mb-3">Self Defence Workshop</h3>
                  <div className="flex items-center gap-2 text-purple-200 mb-3">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">Main Building Quadrangle</span>
                  </div>
                  <p className="text-white text-sm leading-relaxed mb-4">
                    Self-defence workshop was conducted on 2nd March to empower participants with essential safety
                    skills and confidence. The session focused on practical techniques for self-protection, including
                    situational awareness, verbal assertiveness, and basic physical defence moves.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      className="bg-purple-600 hover:bg-purple-700 text-white"
                      onClick={() => window.open("https://forms.gle/Eia3ojyryCB5EwCg7")}
                    >
                      Register
                    </Button>
                    <Button
                      variant="outline"
                      className="border-red-500 text-red-400 hover:bg-red-500/20 bg-transparent"
                      disabled
                    >
                      Event Ended!!
                    </Button>
                  </div>
                </div>
              </div>

              {/* Desktop Layout */}
              <div className="hidden md:block relative min-h-[400px] overflow-hidden">
                {/* Image Section - Always visible, slides left on hover */}
                <motion.div
                  className="absolute inset-0 w-full"
                  animate={eventHovered ? { x: "-50%" } : { x: "0%" }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <Image
                    src="/images/self-defence.jpg"
                    alt="Self Defence Workshop"
                    width={800}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
                    <CalendarDays className="w-4 h-4" />
                    02/03/2025
                  </div>
                </motion.div>

                {/* Content Section - Slides in from right when image is hovered */}
                <motion.div
                  className="absolute top-0 right-0 w-1/2 h-full p-8 flex flex-col justify-center bg-gradient-to-br from-purple-900/90 to-violet-900/90 backdrop-blur-sm"
                  initial={{ x: "100%" }}
                  animate={eventHovered ? { x: "0%" } : { x: "100%" }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <h3 className="text-2xl font-bold text-purple-300 mb-4">Self Defence Workshop</h3>

                  <div className="flex items-center gap-2 text-purple-200 mb-4">
                    <MapPin className="w-4 h-4" />
                    <span>Main Building Quadrangle</span>
                  </div>

                  <p className="text-white text-sm leading-relaxed mb-6">
                    Self-defence workshop was conducted on 2nd March to empower participants with essential safety
                    skills and confidence. The session focused on practical techniques for self-protection, including
                    situational awareness, verbal assertiveness, and basic physical defence moves. The workshop was
                    mentored by Mr. S. R. Rathod, who guided participants through hands-on training and real-life
                    scenarios. His expertise and insights added great value to the session, making it both informative
                    and impactful.
                  </p>

                  <div className="flex gap-3">
                    <Button
                      className="bg-purple-600 hover:bg-purple-700 text-white"
                      onClick={() => window.open("https://forms.gle/Eia3ojyryCB5EwCg7")}
                    >
                      Register
                    </Button>
                    <Button
                      variant="outline"
                      className="border-red-500 text-red-400 hover:bg-red-500/20 bg-transparent"
                      disabled
                    >
                      Event Ended!!
                    </Button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Executive Committee */}
          <motion.div
            id="executive-committee"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <AnimatedText
              text="Executive Committee"
              className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 to-white bg-clip-text text-transparent mb-8 md:mb-12 text-left"
            />

            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              {/* Spoorti */}
              <motion.div
                className="bg-gradient-to-br from-purple-600/20 to-violet-600/20 border border-purple-500/50 rounded-lg p-6 md:p-8 text-center backdrop-blur-sm"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(147, 51, 234, 0.6)",
                }}
                whileTap={{
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(147, 51, 234, 0.6)",
                }}
              >
                <Image
                  src="/images/spoorti.jpg"
                  alt="Spoorti Deshpande"
                  width={160}
                  height={160}
                  className="w-36 h-36 md:w-44 md:h-44 rounded-lg object-cover mx-auto mb-4"
                />
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">Spoorti Deshpande</h3>
                <p className="text-purple-300 mb-4">Chair</p>
                <Button
                  variant="outline"
                  className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 bg-transparent"
                  onClick={() => setSelectedProfile(profiles.spoorti)}
                >
                  Click Here
                </Button>
              </motion.div>

              {/* Aishwarya */}
              <motion.div
                className="bg-gradient-to-br from-purple-600/20 to-violet-600/20 border border-purple-500/50 rounded-lg p-6 md:p-8 text-center backdrop-blur-sm"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(147, 51, 234, 0.6)",
                }}
                whileTap={{
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(147, 51, 234, 0.6)",
                }}
              >
                <Image
                  src="/images/aish.jpg"
                  alt="Aishwarya C Billad"
                  width={160}
                  height={160}
                  className="w-36 h-36 md:w-44 md:h-44 rounded-lg object-cover mx-auto mb-4"
                />
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">Aishwarya C Billad</h3>
                <p className="text-purple-300 mb-4">Secretary</p>
                <Button
                  variant="outline"
                  className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 bg-transparent"
                  onClick={() => setSelectedProfile(profiles.aishwarya)}
                >
                  Click Here
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Profile Modal */}
      <ProfileModal isOpen={!!selectedProfile} onClose={() => setSelectedProfile(null)} profile={selectedProfile} />
    </div>
  )
}
