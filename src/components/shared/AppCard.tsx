import React from 'react'
import { Card, type CardProps } from 'antd'
interface AppCardProps extends CardProps {
  children: React.ReactNode
}
export const AppCard: React.FC<AppCardProps> = ({ children, style, styles, ...props }) => {
  return (
    <Card
      {...props}
      styles={{
        ...styles,
        body: { padding: '24px', ...(styles as Record<string, React.CSSProperties>)?.body },
        header: { borderBottom: '1px solid var(--border)', padding: '16px 24px', ...(styles as Record<string, React.CSSProperties>)?.header },
      }}
      style={{
        borderRadius: 16,
        boxShadow: '0 4px 20px rgba(236, 72, 153, 0.05)',
        border: '1px solid var(--border)',
        ...style,
      }}
    >
      {children}
    </Card>
  )
}
