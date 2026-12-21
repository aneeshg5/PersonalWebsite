"use client"

import { useState, useRef, useCallback } from "react"
import { HeroButton } from "@/components/hero-button"

export function Contact() {
  const [anyHovered, setAnyHovered] = useState(false)
  const hoverCount = useRef(0)
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const onPillEnter = useCallback(() => {
    clearTimeout(leaveTimer.current)
    hoverCount.current++
    setAnyHovered(true)
  }, [])

  const onPillLeave = useCallback(() => {
    hoverCount.current = Math.max(0, hoverCount.current - 1)
    leaveTimer.current = setTimeout(() => {
      if (hoverCount.current === 0) setAnyHovered(false)
    }, 200)
  }, [])

  return (
    <footer id="contact" className="bg-[#151922] border-t border-line-dark pt-8 pb-6 relative overflow-hidden mt-20 z-20">
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
            Let&apos;s Build Something Together
          </h2>
        </div>
        <div className="flex flex-col items-center justify-center mb-10 w-full">
          <div className="flex flex-col items-start text-left gap-8 w-full max-w-[560px]">
            <div className="space-y-5">
              <h3 className="text-xl md:text-2xl font-bold text-white font-display">Get in Touch</h3>
              <p className="text-[#9bb3bb] text-base font-inter leading-relaxed">
                I tackle high-scale challenges with a{" "}
                <span className="text-white underline decoration-accent-cyan decoration-2 underline-offset-2">company-first mindset</span>
                {" "}and a{" "}
                <span className="text-white underline decoration-accent-cyan decoration-2 underline-offset-2">first-principles approach</span>
                . I prioritize efficiency at every step to build meaningful solutions from the ground up and deliver impactful results.
              </p>
              <div className="flex flex-wrap gap-3">
                <HeroButton
                  icon="description"
                  label="Resume"
                  forceOpen={!anyHovered}
                  onEnter={onPillEnter}
                  onLeave={onPillLeave}
                  onClick={() => {
                    const a = document.createElement("a")
                    a.href = "/resume.pdf"
                    a.download = "Aneesh_Ganti_2028_Resume.pdf"
                    document.body.appendChild(a)
                    a.click()
                    document.body.removeChild(a)
                  }}
                />
                <HeroButton
                  icon={
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  }
                  label="LinkedIn"
                  href="https://www.linkedin.com/in/aneesh-ganti/"
                  onEnter={onPillEnter}
                  onLeave={onPillLeave}
                />
                <HeroButton
                  icon={
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                  }
                  label="GitHub"
                  href="https://github.com/aneeshg5"
                  onEnter={onPillEnter}
                  onLeave={onPillLeave}
                />
                <HeroButton
                  icon="mail"
                  label="Email"
                  href="mailto:aneeshganti5@gmail.com"
                  onEnter={onPillEnter}
                  onLeave={onPillLeave}
                />
              </div>
            </div>
            <div className="pb-6">
              <h4 className="font-inter text-[14px] text-[#8B949E] font-bold mb-3">Exploring Opportunities in:</h4>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {[
                  "ML Systems Engineering",
                  "Distributed Systems",
                  "LLM Orchestration & Agents",
                  "Full-Stack Development",
                  "Computer Vision & Robotics",
                  "Scientific Computing",
                ].map((opt) => (
                  <li key={opt} className="font-inter text-[13px] text-[#8B949E] flex items-center gap-1.5 whitespace-nowrap">
                    <span className="text-[#00C9FF] leading-none shrink-0">•</span>
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
        <div className="w-full pt-8 border-t border-white/5 text-center">
          <p className="text-white/30 text-[10px] font-inter uppercase tracking-widest font-medium">
            © 2026 Aneesh Ganti. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
