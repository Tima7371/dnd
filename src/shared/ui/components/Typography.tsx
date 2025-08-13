import React from 'react';
import styled, { css } from 'styled-components';

// ===== TYPOGRAPHY COMPONENT =====
interface TypographyProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'caption' | 'overline';
  color?: 'primary' | 'secondary' | 'tertiary' | 'success' | 'error' | 'warning' | 'info' | 'inverse';
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
  align?: 'left' | 'center' | 'right' | 'justify';
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
}

const StyledTypography = styled.div<Omit<TypographyProps, 'children' | 'as'>>`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  color: ${({ theme, color }) => {
    if (color === 'inverse') return theme.colors.text.inverse;
    if (color === 'success') return theme.colors.success[600];
    if (color === 'error') return theme.colors.error[600];
    if (color === 'warning') return theme.colors.warning[600];
    if (color === 'info') return theme.colors.primary[600];
    if (color === 'secondary') return theme.colors.text.secondary;
    if (color === 'tertiary') return theme.colors.text.tertiary;
    return theme.colors.text.primary; // default primary
  }};
  font-weight: ${({ theme, weight }) => 
    weight ? theme.typography.fontWeight[weight] : theme.typography.fontWeight.normal};
  text-align: ${({ align }) => align || 'left'};
  line-height: 1.2;
  
  /* Variant styles */
  ${({ variant, theme }) => {
    switch (variant) {
      case 'h1':
        return css`
          font-size: ${theme.typography.fontSize['5xl']};
          line-height: ${theme.typography.lineHeight.tight};
          font-weight: ${theme.typography.fontWeight.bold};
          letter-spacing: -0.025em;
        `;
      case 'h2':
        return css`
          font-size: ${theme.typography.fontSize['4xl']};
          line-height: ${theme.typography.lineHeight.tight};
          font-weight: ${theme.typography.fontWeight.bold};
          letter-spacing: -0.025em;
        `;
      case 'h3':
        return css`
          font-size: ${theme.typography.fontSize['3xl']};
          line-height: ${theme.typography.lineHeight.tight};
          font-weight: ${theme.typography.fontWeight.semibold};
          letter-spacing: -0.025em;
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
      case 'overline':
        return css`
          font-size: ${theme.typography.fontSize.xs};
          line-height: ${theme.typography.lineHeight.normal};
          font-weight: ${theme.typography.fontWeight.medium};
          text-transform: uppercase;
          letter-spacing: 0.1em;
        `;
      case 'caption':
        return css`
          font-size: ${theme.typography.fontSize.sm};
          line-height: ${theme.typography.lineHeight.normal};
          font-weight: ${theme.typography.fontWeight.normal};
        `;
      default: // body
        return css`
          font-size: ${theme.typography.fontSize.base};
          line-height: ${theme.typography.lineHeight.relaxed};
          font-weight: ${theme.typography.fontWeight.normal};
        `;
    }
  }}
  
  /* Responsive adjustments */
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    ${({ variant, theme }) => {
      switch (variant) {
        case 'h1':
          return css`
            font-size: ${theme.typography.fontSize['4xl']};
          `;
        case 'h2':
          return css`
            font-size: ${theme.typography.fontSize['3xl']};
          `;
        case 'h3':
          return css`
            font-size: ${theme.typography.fontSize['2xl']};
          `;
        default:
          return css``;
      }
    }}
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    ${({ variant, theme }) => {
      switch (variant) {
        case 'h1':
          return css`
            font-size: ${theme.typography.fontSize['3xl']};
          `;
        case 'h2':
          return css`
            font-size: ${theme.typography.fontSize['2xl']};
          `;
        case 'h3':
          return css`
            font-size: ${theme.typography.fontSize.xl};
          `;
        default:
          return css``;
      }
    }}
  }
`;

export const Typography: React.FC<TypographyProps> = ({ 
  children, 
  variant = 'body',
  color,
  weight,
  align,
  className, 
  style,
  as,
  ...props 
}) => {
  // Note: as prop is available but not currently implemented in styled-components

  return (
    <StyledTypography
      variant={variant}
      color={color}
      weight={weight}
      align={align}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </StyledTypography>
  );
};

export default Typography; 