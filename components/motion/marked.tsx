"use client"

import { m } from "framer-motion"

export function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, i) =>
        i % 2 ? (
          <m.span
            key={i}
            className="bg-no-repeat text-fg [background-image:linear-gradient(rgb(var(--accent)/0.35),rgb(var(--accent)/0.35))] [background-position:0_88%]"
            initial={{ backgroundSize: "0% 34%" }}
            whileInView={{ backgroundSize: "100% 34%" }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.08 }}
          >
            {part}
          </m.span>
        ) : (
          part
        ),
      )}
    </>
  )
}
