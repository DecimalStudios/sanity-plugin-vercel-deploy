import { Stack, Text } from '@sanity/ui'
import type { ReactNode } from 'react'

type FieldProps = {
  title?: ReactNode
  description?: ReactNode
  children: ReactNode
}

const Field = ({ title, description, children }: FieldProps) => {
  return (
    <Stack gap={3}>
      {title && (
        <Text size={1} weight="medium">
          {title}
        </Text>
      )}
      {description && (
        <Text size={1} muted>
          {description}
        </Text>
      )}
      {children}
    </Stack>
  )
}

export default Field
