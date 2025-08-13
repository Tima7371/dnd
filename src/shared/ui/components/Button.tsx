import React from 'react';
import styled, { css } from 'styled-components';

// ===== BUTTON COMPONENT =====
interface ButtonProps {
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';
  disabled?: boolean;
  fullWidth?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  style?: React.CSSProperties;
}

const StyledButton = styled.button<Omit<ButtonProps, 'children' | 'startIcon' | 'endIcon'>>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing[2]};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  cursor: pointer;
  text-decoration: none;
  width: ${({ fullWidth }) => fullWidth ? '100%' : 'auto'};
  position: relative;
  overflow: hidden;
  user-select: none;
  outline: none;
  
  /* MUI-style transitions */
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  
  /* Size variants */
  ${({ size, theme }) => {
    switch (size) {
      case 'small':
        return css`
          padding: ${theme.spacing[1]} ${theme.spacing[2]};
          font-size: ${theme.typography.fontSize.sm};
          min-height: 32px;
          border-radius: ${theme.borderRadius.sm};
        `;
      case 'large':
        return css`
          padding: ${theme.spacing[3]} ${theme.spacing[5]};
          font-size: ${theme.typography.fontSize.lg};
          min-height: 48px;
          border-radius: ${theme.borderRadius.md};
        `;
      default: // medium
        return css`
          padding: ${theme.spacing[2]} ${theme.spacing[4]};
          font-size: ${theme.typography.fontSize.base};
          min-height: 40px;
          border-radius: ${theme.borderRadius.md};
        `;
    }
  }}
  
  /* Color variants */
  ${({ color, theme }) => {
    const colorMap = {
      primary: theme.colors.primary,
      secondary: theme.colors.secondary,
      success: theme.colors.success,
      error: theme.colors.error,
      warning: theme.colors.warning,
      info: theme.colors.primary, // Using primary for info
    };
    
    const selectedColor = colorMap[color || 'primary'];
    
    return css`
      --button-color: ${selectedColor[600]};
      --button-color-hover: ${selectedColor[700]};
      --button-color-active: ${selectedColor[800]};
      --button-color-light: ${selectedColor[50]};
      --button-color-text: ${selectedColor[600]};
      --button-color-border: ${selectedColor[600]};
      --button-color-text-hover: ${selectedColor[700]};
      --button-color-text-active: ${selectedColor[800]};
    `;
  }}
  
  /* Style variants */
  ${({ variant }) => {
    switch (variant) {
      case 'text':
        return css`
          background: transparent;
          color: var(--button-color-text);
          
          &:hover {
            background: rgba(0, 0, 0, 0.04);
            color: var(--button-color-text-hover);
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
          
          &:active {
            background: rgba(0, 0, 0, 0.08);
            color: var(--button-color-text-active);
            transform: translateY(0);
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
          }
          
          &:focus {
            background: rgba(0, 0, 0, 0.04);
            color: var(--button-color-text-hover);
            box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.1);
          }
        `;
      
      case 'outlined':
        return css`
          background: transparent;
          color: var(--button-color-text);
          border: 1px solid var(--button-color-border);
          
          &:hover {
            background: rgba(0, 0, 0, 0.04);
            color: var(--button-color-text-hover);
            border-color: var(--button-color-hover);
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
          
          &:active {
            background: rgba(0, 0, 0, 0.08);
            color: var(--button-color-text-active);
            transform: translateY(0);
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
          }
          
          &:focus {
            background: rgba(0, 0, 0, 0.04);
            color: var(--button-color-text-hover);
            box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.1);
          }
        `;
      
      default: // contained
        return css`
          background: var(--button-color);
          color: #fff;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
          
          &:hover {
            background: var(--button-color-hover);
            color: #fff;
            box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
          }
          
          &:active {
            background: var(--button-color-active);
            color: #fff;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
            transform: translateY(0);
          }
          
          &:focus {
            color: #fff;
            box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.1);
          }
        `;
    }
  }}
  
  /* Disabled state */
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background: ${({ theme }) => theme.colors.background.tertiary} !important;
    color: ${({ theme }) => theme.colors.text.tertiary} !important;
    border-color: ${({ theme }) => theme.colors.border.light} !important;
    box-shadow: none !important;
    transform: none !important;
    
    &:hover, &:active, &:focus {
      background: ${({ theme }) => theme.colors.background.tertiary} !important;
      transform: none !important;
      box-shadow: none !important;
    }
  }
  
  /* Focus outline */
  &:focus-visible {
    outline: 2px solid var(--button-color);
    outline-offset: 2px;
  }
  
  /* Ripple effect */
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: translate(-50%, -50%);
    transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1), height 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    pointer-events: none;
  }
  
  &:active::before {
    width: 300px;
    height: 300px;
    transition: width 0.1s cubic-bezier(0.4, 0, 0.2, 1), height 0.1s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  /* Icon spacing */
  .start-icon, .end-icon {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  /* Touch device optimizations */
  @media (hover: none) {
    &:hover {
      transform: none !important;
      box-shadow: inherit !important;
    }
  }
`;

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  startIcon, 
  endIcon, 
  className, 
  style,
  ...props 
}) => (
  <StyledButton className={className} style={style} {...props}>
    {startIcon && <span className="start-icon">{startIcon}</span>}
    {children}
    {endIcon && <span className="end-icon">{endIcon}</span>}
  </StyledButton>
);

export default Button; 