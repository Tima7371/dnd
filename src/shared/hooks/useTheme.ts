import { useContext } from 'react';
import { ThemeContext } from '../theme/ThemeProvider';
import type { ThemeContextType } from '../theme/themes';

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}; 