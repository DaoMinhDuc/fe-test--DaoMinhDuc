import React from 'react'
import { Button, type ButtonProps } from 'antd'
import { COLORS } from '../../theme'
interface AppButtonProps extends ButtonProps {
  gradient?: boolean
}
export const AppButton: React.FC<AppButtonProps> = ({ gradient, style, ...props }) => {
  const gradientStyle = gradient
    ? {
        background: 'linear-gradient(135deg, #ec4899, #be185d)',
        border: 'none',
        boxShadow: '0 4px 16px rgba(236, 72, 153, 0.4)',
        color: COLORS.bgCard,
      }
    : {}
  return (
    <Button
      {...props}
      style={{
        borderRadius: 8,
        fontWeight: props.type === 'primary' || gradient ? 600 : 500,
        ...gradientStyle,
        ...style,
      }}
    />
  )
}
