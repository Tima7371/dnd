import styled, { css } from 'styled-components';
import type { Theme } from '../theme/themes';

// Common styled components that use the theme
export const Container = styled.div<{ maxWidth?: string; padding?: string }>`
  max-width: ${({ maxWidth }) => maxWidth || '1200px'};
  margin: 0 auto;
  padding: ${({ padding }) => padding || '0 1rem'};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ padding }) => padding || '0 2rem'};
  }
`;

export const Card = styled.div<{ padding?: string; shadow?: keyof Theme['shadows'] }>`
  background: ${({ theme }) => theme.colors.background.primary};
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ padding }) => padding || '1.5rem'};
  box-shadow: ${({ theme, shadow }) => theme.shadows[shadow || 'base']};
  transition: ${({ theme }) => theme.transitions.normal};
  
  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.lg};
    transform: translateY(-2px);
  }
`;

export const Button = styled.button<{
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.normal};
  text-decoration: none;
  width: ${({ fullWidth }) => fullWidth ? '100%' : 'auto'};
  
  ${({ size, theme }) => {
    switch (size) {
      case 'sm':
        return css`
          padding: ${theme.spacing[2]} ${theme.spacing[3]};
          font-size: ${theme.typography.fontSize.sm};
        `;
      case 'lg':
        return css`
          padding: ${theme.spacing[4]} ${theme.spacing[6]};
          font-size: ${theme.typography.fontSize.lg};
        `;
      default: // md
        return css`
          padding: ${theme.spacing[3]} ${theme.spacing[5]};
          font-size: ${theme.typography.fontSize.base};
        `;
    }
  }}
  
  ${({ variant, theme }) => {
    switch (variant) {
      case 'primary':
        return css`
          background: ${theme.colors.primary[600]};
          color: ${theme.colors.text.inverse};
          
          &:hover {
            background: ${theme.colors.primary[700]};
          }
          
          &:active {
            background: ${theme.colors.primary[800]};
          }
        `;
      case 'secondary':
        return css`
          background: ${theme.colors.secondary[600]};
          color: ${theme.colors.text.inverse};
          
          &:hover {
            background: ${theme.colors.secondary[700]};
          }
          
          &:active {
            background: ${theme.colors.secondary[800]};
          }
        `;
      case 'outline':
        return css`
          background: transparent;
          color: ${theme.colors.primary[600]};
          border: 2px solid ${theme.colors.primary[600]};
          
          &:hover {
            background: ${theme.colors.primary[50]};
            border-color: ${theme.colors.primary[700]};
          }
        `;
      case 'ghost':
        return css`
          background: transparent;
          color: ${theme.colors.text.secondary};
          
          &:hover {
            background: ${theme.colors.background.secondary};
            color: ${theme.colors.text.primary};
          }
        `;
      default:
        return css`
          background: ${theme.colors.primary[600]};
          color: ${theme.colors.text.inverse};
          
          &:hover {
            background: ${theme.colors.primary[700]};
          }
        `;
    }
  }}
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Input = styled.input<{ error?: boolean; fullWidth?: boolean }>`
  width: ${({ fullWidth }) => fullWidth ? '100%' : 'auto'};
  padding: ${({ theme }) => theme.spacing[3]};
  border: 2px solid ${({ theme, error }) => 
    error ? theme.colors.error[300] : theme.colors.border.medium};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  background: ${({ theme }) => theme.colors.background.primary};
  color: ${({ theme }) => theme.colors.text.primary};
  transition: ${({ theme }) => theme.transitions.normal};
  
  &:focus {
    outline: none;
    border-color: ${({ theme, error }) => 
      error ? theme.colors.error[500] : theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${({ theme, error }) => 
      error ? theme.colors.error[100] : theme.colors.primary[100]};
  }
  
  &::placeholder {
    color: ${({ theme }) => theme.colors.text.tertiary};
  }
`;

export const Text = styled.p<{
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'caption';
  color?: keyof Theme['colors']['text'];
  weight?: keyof Theme['typography']['fontWeight'];
  align?: 'left' | 'center' | 'right';
}>`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  color: ${({ theme, color }) => 
    color ? theme.colors.text[color] : theme.colors.text.primary};
  font-weight: ${({ theme, weight }) => 
    weight ? theme.typography.fontWeight[weight] : theme.typography.fontWeight.normal};
  text-align: ${({ align }) => align || 'left'};
  
  ${({ variant, theme }) => {
    switch (variant) {
      case 'h1':
        return css`
          font-size: ${theme.typography.fontSize['5xl']};
          line-height: ${theme.typography.lineHeight.tight};
          font-weight: ${theme.typography.fontWeight.bold};
        `;
      case 'h2':
        return css`
          font-size: ${theme.typography.fontSize['4xl']};
          line-height: ${theme.typography.lineHeight.tight};
          font-weight: ${theme.typography.fontWeight.bold};
        `;
      case 'h3':
        return css`
          font-size: ${theme.typography.fontSize['3xl']};
          line-height: ${theme.typography.lineHeight.tight};
          font-weight: ${theme.typography.fontWeight.semibold};
        `;
      case 'h4':
        return css`
          font-size: ${theme.typography.fontSize['2xl']};
          line-height: ${theme.typography.lineHeight.normal};
          font-weight: ${theme.typography.fontWeight.semibold};
        `;
      case 'h5':
        return css`
          font-size: ${theme.typography.fontSize.xl};
          line-height: ${theme.typography.lineHeight.normal};
          font-weight: ${theme.typography.fontWeight.medium};
        `;
      case 'h6':
        return css`
          font-size: ${theme.typography.fontSize.lg};
          line-height: ${theme.typography.lineHeight.normal};
          font-weight: ${theme.typography.fontWeight.medium};
        `;
      case 'caption':
        return css`
          font-size: ${theme.typography.fontSize.sm};
          line-height: ${theme.typography.lineHeight.normal};
          color: ${theme.colors.text.secondary};
        `;
      default: // body
        return css`
          font-size: ${theme.typography.fontSize.base};
          line-height: ${theme.typography.lineHeight.relaxed};
        `;
    }
  }}
`;

export const Flex = styled.div<{
  direction?: 'row' | 'column';
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
  gap?: keyof Theme['spacing'];
  wrap?: boolean;
}>`
  display: flex;
  flex-direction: ${({ direction }) => direction || 'row'};
  align-items: ${({ align }) => align || 'stretch'};
  justify-content: ${({ justify }) => justify || 'flex-start'};
  gap: ${({ theme, gap }) => gap ? theme.spacing[gap] : '0'};
  flex-wrap: ${({ wrap }) => wrap ? 'wrap' : 'nowrap'};
`;

export const Grid = styled.div<{
  columns?: number;
  gap?: keyof Theme['spacing'];
  align?: 'start' | 'center' | 'end';
}>`
  display: grid;
  grid-template-columns: repeat(${({ columns }) => columns || 1}, 1fr);
  gap: ${({ theme, gap }) => gap ? theme.spacing[gap] : '0'};
  align-items: ${({ align }) => align || 'start'};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(${({ columns }) => Math.min((columns || 1) + 1, 12)}, 1fr);
  }
  
  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(${({ columns }) => Math.min((columns || 1) + 2, 12)}, 1fr);
  }
`;

export const Badge = styled.span<{
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
}>`
  display: inline-flex;
  align-items: center;
  padding: ${({ theme, size }) => {
    switch (size) {
      case 'sm': return `${theme.spacing[1]} ${theme.spacing[2]}`;
      case 'lg': return `${theme.spacing[2]} ${theme.spacing[4]}`;
      default: return `${theme.spacing[1]} ${theme.spacing[3]}`;
    }
  }};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  font-size: ${({ theme, size }) => {
    switch (size) {
      case 'sm': return theme.typography.fontSize.xs;
      case 'lg': return theme.typography.fontSize.base;
      default: return theme.typography.fontSize.sm;
    }
  }};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  
  ${({ variant, theme }) => {
    switch (variant) {
      case 'primary':
        return css`
          background: ${theme.colors.primary[100]};
          color: ${theme.colors.primary[800]};
        `;
      case 'secondary':
        return css`
          background: ${theme.colors.secondary[100]};
          color: ${theme.colors.secondary[800]};
        `;
      case 'success':
        return css`
          background: ${theme.colors.success[100]};
          color: ${theme.colors.success[800]};
        `;
      case 'warning':
        return css`
          background: ${theme.colors.warning[100]};
          color: ${theme.colors.warning[800]};
        `;
      case 'error':
        return css`
          background: ${theme.colors.error[100]};
          color: ${theme.colors.error[800]};
        `;
      default:
        return css`
          background: ${theme.colors.primary[100]};
          color: ${theme.colors.primary[800]};
        `;
    }
  }}
`;
