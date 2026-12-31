"use client"

import { useState, type FormEvent } from "react"
import { ArrowUpLeft, ChevronDown, MessageCircle } from "lucide-react"
import { services } from "@/src/features/home/components/hero/content"
import { CubeField } from "@/src/share/ui/custom/CubeField"
import { TextHover } from "@/src/share/ui/custom/TextHover"
import styles from "./contact.module.css"

// Confirmed MERVIN WhatsApp number in international format.
const recipient = "989032204382"

type Field = "name" | "phone" | "service" | "message"
type Errors = Partial<Record<Field, string>>

function normalizePhone(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632))
    .replace(/[\s()-]/g, "")
}

function BrandMotion() {
  return (
    <div className={styles.art} aria-hidden="true">
      <div className={styles.grid} />
      <svg viewBox="0 0 320 180" fill="none" className={styles.symbol}>
        <path
          className={styles.connections}
          d="M0 52H65M255 52H320M0 128H65M255 128H320M160 0V42M160 138V180"
        />
        <path
          className={styles.mark}
          d="M70 144V36L160 99L250 36V144H225V85L160 130L95 85V144Z"
        />
        <path
          className={styles.trace}
          pathLength="1"
          d="M70 144V36L160 99L250 36V144H225V85L160 130L95 85V144Z"
        />
        <circle cx="65" cy="52" r="3" />
        <circle cx="255" cy="128" r="3" />
        <circle cx="160" cy="42" r="3" />
      </svg>
    </div>
  )
}

export function ContactPage() {
  const [errors, setErrors] = useState<Errors>({})
  const [opened, setOpened] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const read = (field: Field) => String(data.get(field) ?? "").trim()
    const name = read("name")
    const contact = normalizePhone(read("phone"))
    const service = read("service")
    const message = read("message")
    const next: Errors = {}
    if (!name) next.name = "نام و نام خانوادگی را وارد کنید."
    if (!/^\+?\d{7,15}$/.test(contact))
      next.phone = "شماره تماس معتبر وارد کنید."
    if (!services.includes(service))
      next.service = "خدمت مورد نیاز را انتخاب کنید."
    if (!message) next.message = "توضیح کوتاهی درباره پروژه بنویسید."
    setErrors(next)
    setOpened(false)
    const first = (Object.keys(next) as Field[])[0]
    if (first) {
      const control = form.elements.namedItem(first)
      if (control instanceof HTMLElement) control.focus()
      return
    }
    const body = `سلام، برای آغاز یک پروژه با مروین در ارتباط هستم.\n\nنام: ${name}\nشماره تماس: ${contact}\nخدمت مورد نیاز: ${service}\nتوضیحات پروژه:\n${message}`
    const url = `https://wa.me/${recipient}?text=${encodeURIComponent(body)}`
    window.open(url, "_blank", "noopener,noreferrer")
    setOpened(true)
  }

  function clearError(field: Field) {
    setErrors((current) => ({ ...current, [field]: undefined }))
    setOpened(false)
  }

  function error(field: Field) {
    return errors[field] ? (
      <p className={styles.error} id={`${field}-error`}>
        {errors[field]}
      </p>
    ) : null
  }

  function fieldProps(field: Field) {
    return {
      name: field,
      id: `contact-${field}`,
      required: true,
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `${field}-error` : undefined,
      onChange: () => clearError(field),
    }
  }

  return (
    <main className={styles.page} dir="rtl">
      <div className={styles.shell}>
        <section className={styles.intro} aria-labelledby="contact-title">
          <CubeField />
          <p className={styles.eyebrow}>
            <span /> ارتباط با ما
          </p>
          <TextHover as="h1" group id="contact-title">
            <span data-ink="">از یک گفت‌وگو،</span>
            <br />
            <span data-ink="">تا ساخت یک</span> <span data-ink="">محصول.</span>
          </TextHover>
          <p className={styles.description}>
            درباره ایده‌ها، نیازها و اهداف کسب‌وکارتان با ما صحبت کنید. مسیر
            توسعهٔ پروژه را از همین‌جا آغاز کنیم.
          </p>
          <a
            className={styles.call}
            href={`https://wa.me/${recipient}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className={styles.callIcon}>
              <MessageCircle size={21} aria-hidden="true" />
            </div>
            <div>
              <span>ارتباط مستقیم در واتساپ</span>
              <bdi dir="ltr">+{recipient}</bdi>
            </div>
            <ArrowUpLeft
              size={18}
              className={styles.callArrow}
              aria-hidden="true"
            />
          </a>
          <BrandMotion />
        </section>
        <section className={styles.panel} aria-labelledby="form-title">
          <TextHover as="h2" id="form-title">
            درباره پروژه‌تان بگویید.
          </TextHover>
          <p className={styles.panelDescription}>
            اطلاعات زیر را وارد کنید تا درخواست خود را از طریق واتساپ ارسال
            کنید.
          </p>
          <form className={styles.form} onSubmit={submit} noValidate>
            <div className={styles.fields}>
              <div className={styles.field}>
                <label htmlFor="contact-name">نام و نام خانوادگی</label>
                <input
                  {...fieldProps("name")}
                  autoComplete="name"
                  maxLength={100}
                  placeholder="نام شما"
                />
                {error("name")}
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-phone">شماره تماس</label>
                <input
                  {...fieldProps("phone")}
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  maxLength={26}
                  dir="ltr"
                  placeholder="09xxxxxxxxx"
                />
                {error("phone")}
              </div>
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-service">خدمت مورد نیاز</label>
              <div className={styles.selectWrap}>
                <select {...fieldProps("service")} defaultValue="">
                  <option value="" disabled>
                    انتخاب خدمات
                  </option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} aria-hidden="true" />
              </div>
              {error("service")}
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-message">توضیحات پروژه</label>
              <textarea
                {...fieldProps("message")}
                rows={5}
                maxLength={1500}
                placeholder="چه محصولی در نظر دارید و چه نیازی را حل می‌کند؟"
              />
              {error("message")}
            </div>
            <button type="submit" className={styles.submit}>
              <MessageCircle size={21} aria-hidden="true" /> ادامه در واتساپ{" "}
              <ArrowUpLeft size={19} aria-hidden="true" />
            </button>
            <p className={styles.note} role="status">
              {opened
                ? "پیام آماده شد. ارسال نهایی را در واتساپ تأیید کنید."
                : "پیام شما آماده می‌شود؛ ارسال نهایی در واتساپ انجام می‌شود."}
            </p>
          </form>
        </section>
      </div>
    </main>
  )
}
