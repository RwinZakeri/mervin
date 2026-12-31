import { createContext } from "react"
import type { Project } from "./content"

export const PreviewContext = createContext<(id: Project) => void>(() => {
  throw new Error("Project previews require a PreviewContext provider")
})
