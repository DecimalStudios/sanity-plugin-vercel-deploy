import '@sanity/ui'
import React from 'react'
declare module '@sanity/ui' {
  interface InlineProps {
    children: React.ReactNode | React.ReactNode[]
  }
}
