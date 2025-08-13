import React from 'react';
import styled, { css } from 'styled-components';

// ===== PAPER COMPONENT =====
interface PaperProps {
  elevation?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24;
  variant?: 'elevation' | 'outlined';
  square?: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const StyledPaper = styled.div<Omit<PaperProps, 'children'>>`
  background: ${({ theme }) => theme.colors.background.primary};
  color: ${({ theme }) => theme.colors.text.primary};
  transition: ${({ theme }) => theme.transitions.normal};
  
  /* Border radius */
  border-radius: ${({ theme, square }) => square ? '0' : theme.borderRadius.md};
  
  /* Elevation variant */
  ${({ variant, elevation, theme }) => {
    if (variant === 'outlined') {
      return css`
        border: 1px solid ${theme.colors.border.light};
      `;
    }
    
    // Elevation shadows
    const shadows = {
      0: 'none',
      1: '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)',
      2: '0px 3px 1px -2px rgba(0,0,0,0.2), 0px 2px 2px 0px rgba(0,0,0,0.14), 0px 1px 5px 0px rgba(0,0,0,0.12)',
      3: '0px 3px 3px -2px rgba(0,0,0,0.2), 0px 3px 4px 0px rgba(0,0,0,0.14), 0px 1px 8px 0px rgba(0,0,0,0.12)',
      4: '0px 2px 4px -1px rgba(0,0,0,0.2), 0px 4px 5px 0px rgba(0,0,0,0.14), 0px 1px 10px 0px rgba(0,0,0,0.12)',
      5: '0px 3px 5px -1px rgba(0,0,0,0.2), 0px 5px 8px 0px rgba(0,0,0,0.14), 0px 1px 14px 0px rgba(0,0,0,0.12)',
      6: '0px 3px 5px -1px rgba(0,0,0,0.2), 0px 6px 10px 0px rgba(0,0,0,0.14), 0px 1px 18px 0px rgba(0,0,0,0.12)',
      7: '0px 4px 5px -2px rgba(0,0,0,0.2), 0px 7px 10px 1px rgba(0,0,0,0.14), 0px 2px 16px 1px rgba(0,0,0,0.12)',
      8: '0px 5px 5px -3px rgba(0,0,0,0.2), 0px 8px 10px 1px rgba(0,0,0,0.14), 0px 3px 14px 2px rgba(0,0,0,0.12)',
      9: '0px 5px 6px -3px rgba(0,0,0,0.2), 0px 9px 12px 1px rgba(0,0,0,0.14), 0px 3px 16px 2px rgba(0,0,0,0.12)',
      10: '0px 6px 6px -3px rgba(0,0,0,0.2), 0px 10px 14px 1px rgba(0,0,0,0.14), 0px 4px 18px 3px rgba(0,0,0,0.12)',
      11: '0px 6px 7px -4px rgba(0,0,0,0.2), 0px 11px 15px 1px rgba(0,0,0,0.14), 0px 4px 20px 3px rgba(0,0,0,0.12)',
      12: '0px 7px 8px -4px rgba(0,0,0,0.2), 0px 12px 17px 2px rgba(0,0,0,0.14), 0px 5px 22px 4px rgba(0,0,0,0.12)',
      13: '0px 7px 8px -4px rgba(0,0,0,0.2), 0px 13px 19px 2px rgba(0,0,0,0.14), 0px 5px 24px 4px rgba(0,0,0,0.12)',
      14: '0px 7px 9px -4px rgba(0,0,0,0.2), 0px 14px 21px 2px rgba(0,0,0,0.14), 0px 5px 26px 4px rgba(0,0,0,0.12)',
      15: '0px 8px 9px -5px rgba(0,0,0,0.2), 0px 15px 22px 2px rgba(0,0,0,0.14), 0px 6px 28px 5px rgba(0,0,0,0.12)',
      16: '0px 8px 10px -5px rgba(0,0,0,0.2), 0px 16px 24px 2px rgba(0,0,0,0.14), 0px 6px 30px 5px rgba(0,0,0,0.12)',
      17: '0px 8px 11px -5px rgba(0,0,0,0.2), 0px 17px 26px 2px rgba(0,0,0,0.14), 0px 6px 32px 5px rgba(0,0,0,0.12)',
      18: '0px 9px 11px -5px rgba(0,0,0,0.2), 0px 18px 28px 2px rgba(0,0,0,0.14), 0px 7px 34px 6px rgba(0,0,0,0.12)',
      19: '0px 9px 12px -6px rgba(0,0,0,0.2), 0px 19px 29px 2px rgba(0,0,0,0.14), 0px 7px 36px 6px rgba(0,0,0,0.12)',
      20: '0px 10px 13px -6px rgba(0,0,0,0.2), 0px 20px 31px 3px rgba(0,0,0,0.14), 0px 8px 38px 7px rgba(0,0,0,0.12)',
      21: '0px 10px 13px -6px rgba(0,0,0,0.2), 0px 21px 33px 3px rgba(0,0,0,0.14), 0px 8px 40px 7px rgba(0,0,0,0.12)',
      22: '0px 10px 14px -6px rgba(0,0,0,0.2), 0px 22px 35px 3px rgba(0,0,0,0.14), 0px 8px 42px 7px rgba(0,0,0,0.12)',
      23: '0px 11px 14px -7px rgba(0,0,0,0.2), 0px 23px 36px 3px rgba(0,0,0,0.14), 0px 9px 44px 8px rgba(0,0,0,0.12)',
      24: '0px 11px 15px -7px rgba(0,0,0,0.2), 0px 24px 38px 3px rgba(0,0,0,0.14), 0px 9px 46px 8px rgba(0,0,0,0.12)',
    };
    
    return css`
      box-shadow: ${shadows[elevation || 1]};
    `;
  }}
  
  /* Hover effect for elevation variant */
  ${({ variant, elevation }) => {
    if (variant === 'elevation' && elevation && elevation > 0) {
      const shadows = {
        1: '0px 3px 3px -2px rgba(0,0,0,0.2), 0px 3px 4px 0px rgba(0,0,0,0.14), 0px 1px 8px 0px rgba(0,0,0,0.12)',
        2: '0px 4px 5px -2px rgba(0,0,0,0.2), 0px 7px 10px 1px rgba(0,0,0,0.14), 0px 2px 16px 1px rgba(0,0,0,0.12)',
        3: '0px 5px 5px -3px rgba(0,0,0,0.2), 0px 8px 10px 1px rgba(0,0,0,0.14), 0px 3px 14px 2px rgba(0,0,0,0.12)',
        4: '0px 6px 6px -3px rgba(0,0,0,0.2), 0px 10px 14px 1px rgba(0,0,0,0.14), 0px 4px 18px 3px rgba(0,0,0,0.12)',
        5: '0px 7px 8px -4px rgba(0,0,0,0.2), 0px 12px 17px 2px rgba(0,0,0,0.14), 0px 5px 22px 4px rgba(0,0,0,0.12)',
        6: '0px 8px 9px -5px rgba(0,0,0,0.2), 0px 15px 22px 2px rgba(0,0,0,0.14), 0px 6px 28px 5px rgba(0,0,0,0.12)',
        7: '0px 9px 11px -5px rgba(0,0,0,0.2), 0px 18px 28px 2px rgba(0,0,0,0.14), 0px 7px 34px 6px rgba(0,0,0,0.12)',
        8: '0px 10px 13px -6px rgba(0,0,0,0.2), 0px 20px 31px 3px rgba(0,0,0,0.14), 0px 8px 38px 7px rgba(0,0,0,0.12)',
        9: '0px 11px 14px -7px rgba(0,0,0,0.2), 0px 23px 36px 3px rgba(0,0,0,0.14), 0px 9px 44px 8px rgba(0,0,0,0.12)',
        10: '0px 12px 15px -7px rgba(0,0,0,0.2), 0px 24px 38px 3px rgba(0,0,0,0.14), 0px 10px 46px 8px rgba(0,0,0,0.12)',
        11: '0px 13px 16px -8px rgba(0,0,0,0.2), 0px 25px 40px 4px rgba(0,0,0,0.14), 0px 11px 48px 9px rgba(0,0,0,0.12)',
        12: '0px 14px 17px -8px rgba(0,0,0,0.2), 0px 26px 42px 4px rgba(0,0,0,0.14), 0px 12px 50px 9px rgba(0,0,0,0.12)',
        13: '0px 15px 18px -9px rgba(0,0,0,0.2), 0px 27px 44px 5px rgba(0,0,0,0.14), 0px 13px 52px 10px rgba(0,0,0,0.12)',
        14: '0px 16px 19px -9px rgba(0,0,0,0.2), 0px 28px 46px 5px rgba(0,0,0,0.14), 0px 14px 54px 10px rgba(0,0,0,0.12)',
        15: '0px 17px 20px -10px rgba(0,0,0,0.2), 0px 29px 48px 6px rgba(0,0,0,0.14), 0px 15px 56px 11px rgba(0,0,0,0.12)',
        16: '0px 18px 21px -10px rgba(0,0,0,0.2), 0px 30px 50px 6px rgba(0,0,0,0.14), 0px 16px 58px 11px rgba(0,0,0,0.12)',
        17: '0px 19px 22px -11px rgba(0,0,0,0.2), 0px 31px 52px 7px rgba(0,0,0,0.14), 0px 17px 60px 12px rgba(0,0,0,0.12)',
        18: '0px 20px 23px -11px rgba(0,0,0,0.2), 0px 32px 54px 7px rgba(0,0,0,0.14), 0px 18px 62px 12px rgba(0,0,0,0.12)',
        19: '0px 21px 24px -12px rgba(0,0,0,0.2), 0px 33px 56px 8px rgba(0,0,0,0.14), 0px 19px 64px 13px rgba(0,0,0,0.12)',
        20: '0px 22px 25px -12px rgba(0,0,0,0.2), 0px 34px 58px 8px rgba(0,0,0,0.14), 0px 20px 66px 13px rgba(0,0,0,0.12)',
        21: '0px 23px 26px -13px rgba(0,0,0,0.2), 0px 35px 60px 9px rgba(0,0,0,0.14), 0px 21px 68px 14px rgba(0,0,0,0.12)',
        22: '0px 24px 27px -13px rgba(0,0,0,0.2), 0px 36px 62px 9px rgba(0,0,0,0.14), 0px 22px 70px 14px rgba(0,0,0,0.12)',
        23: '0px 25px 28px -14px rgba(0,0,0,0.2), 0px 37px 64px 10px rgba(0,0,0,0.14), 0px 23px 72px 15px rgba(0,0,0,0.12)',
        24: '0px 26px 29px -14px rgba(0,0,0,0.2), 0px 38px 66px 10px rgba(0,0,0,0.14), 0px 24px 74px 15px rgba(0,0,0,0.12)',
      };
      
      return css`
        &:hover {
          box-shadow: ${shadows[Math.min(elevation + 2, 24) as keyof typeof shadows]};
        }
      `;
    }
  }}
`;

export const Paper: React.FC<PaperProps> = ({ 
  children, 
  className, 
  style,
  ...props 
}) => (
  <StyledPaper className={className} style={style} {...props}>
    {children}
  </StyledPaper>
);

export default Paper; 