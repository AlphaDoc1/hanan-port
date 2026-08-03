declare module 'react-masonry-css' {
  import type { ComponentType, ReactNode } from 'react'

  interface MasonryProps {
    breakpointCols?: number | Record<string, number>
    className?: string
    columnClassName?: string
    children?: ReactNode
  }

  const Masonry: ComponentType<MasonryProps>

  export default Masonry
}
