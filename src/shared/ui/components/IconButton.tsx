import React from 'react';
import styled, { css } from 'styled-components';

// ===== ICON BUTTON COMPONENT =====
interface IconButtonProps {
  size?: 'small' | 'medium' | 'large';
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';
  variant?: 'contained' | 'outlined' | 'text';
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

const StyledIconButton = styled.button<Omit<IconButtonProps, 'children'>>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  cursor: pointer;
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
          width: 32px;
          height: 32px;
          font-size: ${theme.typography.fontSize.sm};
        `;
      case 'large':
        return css`
          width: 56px;
          height: 56px;
          font-size: ${theme.typography.fontSize.lg};
        `;
      default: // medium
        return css`
          width: 40px;
          height: 40px;
          font-size: ${theme.typography.fontSize.base};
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
      info: theme.colors.primary,
    };
    
    const selectedColor = colorMap[color || 'primary'];
    
    return css`
      --icon-color: ${selectedColor[600]};
      --icon-color-hover: ${selectedColor[700]};
      --icon-color-active: ${selectedColor[800]};
      --icon-color-light: ${selectedColor[50]};
      --icon-color-text: ${selectedColor[600]};
      --icon-color-text-hover: ${selectedColor[700]};
      --icon-color-text-active: ${selectedColor[800]};
    `;
  }}
  
  /* Style variants */
  ${({ variant, theme }) => {
    switch (variant) {
      case 'outlined':
        return css`
          background: transparent;
          color: var(--icon-color-text);
          border: 1px solid var(--icon-color);
          
          &:hover {
            background: rgba(0, 0, 0, 0.04);
            color: var(--icon-color-text-hover);
            border-color: var(--icon-color-hover);
            transform: scale(1.05);
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
          
          &:active {
            background: rgba(0, 0, 0, 0.08);
            color: var(--icon-color-text-active);
            transform: scale(1);
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
          }
          
          &:focus {
            background: rgba(0, 0, 0, 0.04);
            color: var(--icon-color-text-hover);
            box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.1);
          }
        `;
      
      case 'text':
        return css`
          background: transparent;
          color: var(--icon-color-text);
          
          &:hover {
            background: rgba(0, 0, 0, 0.04);
            color: var(--icon-color-text-hover);
            transform: scale(1.05);
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
          
          &:active {
            background: rgba(0, 0, 0, 0.08);
            color: var(--icon-color-text-active);
            transform: scale(1);
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
          }
          
          &:focus {
            background: rgba(0, 0, 0, 0.04);
            color: var(--icon-color-text-hover);
            box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.1);
          }
        `;
      
      default: // contained
        return css`
          background: var(--icon-color);
          color: ${theme.colors.text.inverse};
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
          
          &:hover {
            background: var(--icon-color-hover);
            box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
            transform: scale(1.05);
          }
          
          &:active {
            background: var(--icon-color-hover);
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
            transform: scale(1);
          }
          
          &:focus {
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
    outline: 2px solid var(--icon-color);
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
  
  /* Touch device optimizations */
  @media (hover: none) {
    &:hover {
      transform: none !important;
      box-shadow: inherit !important;
    }
  }
`;

export const IconButton: React.FC<IconButtonProps> = ({ 
  children, 
  className, 
  style,
  ...props 
}) => (
  <StyledIconButton className={className} style={style} {...props}>
    {children}
  </StyledIconButton>
);

export default IconButton; 