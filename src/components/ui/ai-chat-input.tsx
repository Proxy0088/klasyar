"use client"

import * as React from "react"
import { useState, useEffect, useRef } from "react"
import { Lightbulb02, Microphone01, Globe02, Paperclip, Send01 } from "@untitledui/icons"
import { AnimatePresence, motion } from "motion/react"
import { GlassLayer } from "../liquid-glass/glass-layer"

const PLACEHOLDERS = [
  "این معادله رو مرحله‌به‌مرحله حل کن...",
  "فصل دوم فیزیک رو برام خلاصه کن",
  "۵ سؤال تستی ریاضی با پاسخ تشریحی بساز",
  "برای امتحان هفته آینده برنامه‌ریزی کن",
  "مفهوم حد و پیوستگی رو ساده توضیح بده",
]

export type AIChatInputProps = {
  onSend?: (text: string, options: { think: boolean; deepSearch: boolean }) => void
}

const AIChatInput = ({ onSend }: AIChatInputProps) => {
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [showPlaceholder, setShowPlaceholder] = useState(true)
  const [isActive, setIsActive] = useState(false)
  const [thinkActive, setThinkActive] = useState(false)
  const [deepSearchActive, setDeepSearchActive] = useState(false)
  const [inputValue, setInputValue] = useState("")
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Cycle placeholder text when input is inactive
  useEffect(() => {
    if (isActive || inputValue) return

    const interval = setInterval(() => {
      setShowPlaceholder(false)
      setTimeout(() => {
        setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length)
        setShowPlaceholder(true)
      }, 400)
    }, 3000)

    return () => clearInterval(interval)
  }, [isActive, inputValue])

  // Close input when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        if (!inputValue) setIsActive(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [inputValue])

  const handleActivate = () => setIsActive(true)

  const handleSend = () => {
    const trimmed = inputValue.trim()
    if (!trimmed) return
    onSend?.(trimmed, { think: thinkActive, deepSearch: deepSearchActive })
    setInputValue("")
  }

  const containerVariants = {
    collapsed: {
      height: 68,
      boxShadow: "0 4px 18px 0 rgba(5, 150, 105, 0.10)",
      transition: { type: "spring" as const, stiffness: 120, damping: 18 },
    },
    expanded: {
      height: 128,
      boxShadow: "0 14px 36px 0 rgba(5, 150, 105, 0.18)",
      transition: { type: "spring" as const, stiffness: 120, damping: 18 },
    },
  }

  const placeholderContainerVariants = {
    initial: {},
    animate: { transition: { staggerChildren: 0.025 } },
    exit: { transition: { staggerChildren: 0.015, staggerDirection: -1 } },
  }

  const letterVariants = {
    initial: {
      opacity: 0,
      filter: "blur(12px)",
      y: 10,
    },
    animate: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        opacity: { duration: 0.25 },
        filter: { duration: 0.4 },
        y: { type: "spring" as const, stiffness: 80, damping: 20 },
      },
    },
    exit: {
      opacity: 0,
      filter: "blur(12px)",
      y: -10,
      transition: {
        opacity: { duration: 0.2 },
        filter: { duration: 0.3 },
        y: { type: "spring" as const, stiffness: 80, damping: 20 },
      },
    },
  }

  return (
    <motion.div
      ref={wrapperRef}
      data-glass-host=""
      className="relative w-full max-w-3xl rounded-[32px] border border-black/10 dark:border-white/15 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl text-gray-900 dark:text-gray-100 data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-gray-900"
      variants={containerVariants}
      animate={isActive || inputValue ? "expanded" : "collapsed"}
      initial="collapsed"
      style={{ overflow: "hidden", borderRadius: 32 }}
      onUpdate={() => {
        wrapperRef.current?.dispatchEvent(new Event("glass-measure"))
      }}
      onClick={handleActivate}
    >
      <GlassLayer material="clear" pull={false} blur={3} tint={0.65} />

      <div className="relative z-10 flex flex-col items-stretch w-full h-full">
        {/* Input Row */}
        <div className="flex items-center gap-2 p-3 rounded-full max-w-3xl w-full">
          <button
            className="p-3 rounded-full text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10 transition cursor-pointer"
            title="پیوست فایل"
            type="button"
            tabIndex={-1}
          >
            <Paperclip className="size-5" />
          </button>

          {/* Text Input & Placeholder */}
          <div className="relative flex-1" dir="rtl">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  handleSend()
                }
              }}
              className="flex-1 border-0 outline-0 rounded-md py-2 text-base bg-transparent w-full font-normal text-inherit focus:ring-0"
              style={{ position: "relative", zIndex: 1 }}
              onFocus={handleActivate}
            />
            <div className="absolute right-0 top-0 w-full h-full pointer-events-none flex items-center px-3 py-2">
              <AnimatePresence mode="wait">
                {showPlaceholder && !isActive && !inputValue && (
                  <motion.span
                    key={placeholderIndex}
                    className="text-gray-400 dark:text-gray-400 select-none pointer-events-none"
                    style={{
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      zIndex: 0,
                    }}
                    variants={placeholderContainerVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    {PLACEHOLDERS[placeholderIndex]
                      .split(" ")
                      .map((word, i, arr) => (
                        <motion.span
                          key={i}
                          variants={letterVariants}
                          style={{ display: "inline-block" }}
                        >
                          {word}
                          {i < arr.length - 1 ? "\u00A0" : ""}
                        </motion.span>
                      ))}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>

          <button
            className="p-3 rounded-full text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10 transition cursor-pointer"
            title="ورودی صوتی"
            type="button"
            tabIndex={-1}
          >
            <Microphone01 className="size-5" />
          </button>
          <button
            className="flex items-center gap-1 bg-violet-500 hover:bg-violet-600 text-white p-3 rounded-full font-medium justify-center shadow-sm shadow-violet-500/25 transition cursor-pointer"
            title="ارسال"
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.stopPropagation()
              handleSend()
            }}
          >
            <Send01 className="size-[18px]" />
          </button>
        </div>

        {/* Expanded Controls */}
        <motion.div
          className="w-full flex justify-start px-4 items-center text-sm"
          variants={{
            hidden: {
              opacity: 0,
              y: 20,
              pointerEvents: "none" as const,
              transition: { duration: 0.25 },
            },
            visible: {
              opacity: 1,
              y: 0,
              pointerEvents: "auto" as const,
              transition: { duration: 0.35, delay: 0.08 },
            },
          }}
          initial="hidden"
          animate={isActive || inputValue ? "visible" : "hidden"}
          style={{ marginTop: 8 }}
        >
          <div className="flex gap-3 items-center">
            {/* Think Toggle */}
            <button
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full transition-all font-medium group cursor-pointer ${
                thinkActive
                  ? "bg-violet-500/15 outline outline-violet-500/60 text-violet-700 dark:text-violet-300"
                  : "bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15"
              }`}
              title="Think"
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setThinkActive((a) => !a)
              }}
            >
              <Lightbulb02 className="size-[18px] transition-all" />
              Think
            </button>

            {/* Deep Search Toggle */}
            <motion.button
              className={`flex items-center px-4 gap-1.5 py-2 rounded-full transition font-medium whitespace-nowrap overflow-hidden justify-start cursor-pointer ${
                deepSearchActive
                  ? "bg-violet-500/15 outline outline-violet-500/60 text-violet-700 dark:text-violet-300"
                  : "bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15"
              }`}
              title="Deep Search"
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setDeepSearchActive((a) => !a)
              }}
              initial={false}
              animate={{
                width: deepSearchActive ? 132 : 38,
                paddingLeft: deepSearchActive ? 12 : 10,
              }}
            >
              <div className="shrink-0">
                <Globe02 className="size-[18px]" />
              </div>
              <motion.span
                className="pb-[1px]"
                initial={false}
                animate={{
                  opacity: deepSearchActive ? 1 : 0,
                }}
              >
                Deep Search
              </motion.span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export { AIChatInput }
