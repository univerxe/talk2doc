declare module "react-markdown" {
  import type { ComponentType } from "react"

  interface ReactMarkdownOptions {
    children?: string
    className?: string
    remarkPlugins?: any[]
    components?: Record<string, ComponentType<any>>
  }

  const ReactMarkdown: ComponentType<ReactMarkdownOptions>
  export default ReactMarkdown
}

declare module "remark-gfm" {
  const remarkGfm: any
  export default remarkGfm
}



