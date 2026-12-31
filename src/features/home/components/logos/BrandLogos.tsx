"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Pause, Play } from "lucide-react"
import styles from "./logos.module.css"

// Logo crops and intrinsic dimensions from the supplied brand pack.
const brands = [
  ["aiayandehsaz.org", 445, 70],
  ["asiasanatcool.com", 170, 59],
  ["atiehfardis.ir", 71, 99],
  ["atiyehlaser.com", 135, 59],
  ["beaudentt.com", 140, 80],
  ["betasa.ir", 71, 100],
  ["cando-inno.com", 210, 299],
  ["cheleabrisham.com", 135, 92],
  ["damabaan.com", 125, 54],
  ["deltadoors.com.au", 236, 54],
  ["delvanmehr.com", 55, 83],
  ["espinaslab.ir", 222, 70],
  ["espinastech.com", 147, 66],
  ["farmeto.isnode.ir", 111, 54],
  ["hamyanapp.com", 82, 35],
  ["icowork.ir", 185, 78],
  ["katoonizeus.com", 78, 86],
  ["kayhanex.com", 124, 76],
  ["keymaster24.com", 199, 85],
  ["khanahouse.ir", 198, 132],
  ["khodrobarmodern.com", 211, 73],
  ["konakwelding.com", 91, 72],
  ["limoome.darkube.ir", 95, 89],
  ["mafiwood.ir", 195, 56],
  ["malekanpars.com", 72, 55],
  ["mehratra.com", 177, 87],
  ["mrmicrofer.com", 205, 68],
  ["nurabeauty.ir", 195, 62],
  ["resaanesh.ir", 110, 37],
  ["smhkala.com", 139, 92],
  ["steelnafis.ir", 182, 42],
  ["tajhiztalarasgari.com", 72, 74],
  ["tajhiztalarsahar.com", 138, 54],
  ["tajhiztalarsaman.com", 70, 64],
  ["tamirmobileman.com", 128, 46],
  ["udent.biz", 186, 54],
  ["yadakinissan.ir", 127, 61],
  ["yadakiorginal.ir", 100, 77],
] as const

const slotCount = 10
const initialSelection = brands.slice(0, slotCount)

function shuffledBrands() {
  const pool = [...brands]
  for (let index = pool.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1))
    const brand = pool[index]
    pool[index] = pool[swap]
    pool[swap] = brand
  }
  return pool
}

export function BrandLogos() {
  const grid = useRef<HTMLUListElement>(null)
  const [paused, setPaused] = useState(false)
  const [theme, setTheme] = useState<"dark" | "light">("dark")
  const [selection, setSelection] = useState(initialSelection)
  const [nearby, setNearby] = useState<ReadonlySet<number>>(new Set())
  const controls = useRef<(stop: boolean) => void>(null)

  useEffect(() => {
    const list = grid.current
    if (!list) return
    const cells = Array.from(list.children)
    const marks = cells.map((cell) => cell.firstElementChild!)
    const pool = shuffledBrands()
    const themeRoot = list.closest("[data-light]")
    const syncTheme = () =>
      setTheme(
        themeRoot?.getAttribute("data-light") === "true" ? "light" : "dark",
      )
    const themeObserver = new MutationObserver(syncTheme)
    if (themeRoot)
      themeObserver.observe(themeRoot, { attributeFilter: ["data-light"] })
    let initialized = false
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length === 0) return
        if (!initialized) {
          initialized = true
          syncTheme()
          setSelection(pool.slice(0, slotCount))
        }
        for (const { target } of visible) observer.unobserve(target)
        setNearby(
          (previous) =>
            new Set([
              ...previous,
              ...visible.map(({ target }) => cells.indexOf(target)),
            ]),
        )
      },
      { rootMargin: "240px 0px" },
    )
    for (const cell of cells) observer.observe(cell)

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    let stopped = false
    media.add("(prefers-reduced-motion: no-preference)", () => {
      let visible = false
      let cursor = slotCount
      const hold = 3
      const entrance = gsap.timeline({ paused: true, onComplete: rotate })
      let motion = entrance
      const sync = () => motion.paused(stopped || !visible)

      function rotate() {
        motion = gsap.timeline({ paused: true, onComplete: rotate })
        motion
          .to(
            marks,
            {
              yPercent: 110,
              opacity: 0,
              duration: 0.26,
              stagger: 0.075,
              ease: "power2.in",
            },
            hold,
          )
          .call(() => {
            const next = Array.from(
              { length: slotCount },
              (_, slot) => pool[(cursor + slot) % pool.length],
            )
            cursor = (cursor + slotCount) % pool.length
            setSelection(next)
          })
          .fromTo(
            marks,
            { yPercent: -110 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.46,
              stagger: 0.075,
              ease: "power3.out",
              immediateRender: false,
            },
            "+=0.12",
          )
        sync()
      }

      entrance.fromTo(
        marks,
        { yPercent: -110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.135,
          ease: "power3.out",
        },
      )
      controls.current = (stop) => {
        stopped = stop
        if (stop && (motion === entrance || motion.time() > hold))
          motion.progress(1)
        sync()
      }
      const trigger = ScrollTrigger.create({
        trigger: list,
        start: "top 96%",
        end: "bottom top",
        onToggle: (self) => {
          visible = self.isActive
          sync()
        },
      })
      visible = trigger.isActive
      controls.current(stopped)
      return () => {
        trigger.kill()
        motion.kill()
        gsap.set(marks, { clearProps: "transform,opacity" })
        controls.current = null
      }
    })
    return () => {
      observer.disconnect()
      themeObserver.disconnect()
      media.revert()
    }
  }, [])

  return (
    <section aria-labelledby="brands-heading" className={styles.section}>
      <h2 id="brands-heading">نشان‌های تجاری</h2>
      <ul className={styles.grid} ref={grid}>
        {selection.map(([domain, width, height], slot) => {
          const label = `نشان تجاری ${domain}`
          return (
            <li key={slot}>
              <span className={styles.mark} role="img" aria-label={label}>
                {nearby.has(slot) && (
                  <Image
                    src={`/images/logos/${theme}/${domain}.png`}
                    unoptimized
                    alt=""
                    width={width}
                    height={height}
                    loading="lazy"
                  />
                )}
              </span>
            </li>
          )
        })}
      </ul>
      <button
        type="button"
        className={styles.toggle}
        aria-label={paused ? "پخش حرکت لوگوها" : "توقف حرکت لوگوها"}
        onClick={() => {
          controls.current?.(!paused)
          setPaused(!paused)
        }}
      >
        {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} />}
      </button>
    </section>
  )
}
