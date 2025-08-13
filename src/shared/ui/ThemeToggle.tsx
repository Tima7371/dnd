import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../hooks';
import { Button } from './components';

const ToggleContainer = styled.div`
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: ${({ theme }) => theme.zIndex.fixed};
`;

const ToggleButton = styled(Button)`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  box-shadow: ${({ theme }) => theme.shadows.lg};
  
  &:hover {
    transform: scale(1.1);
  }
`;

export const ThemeToggle: React.FC = () => {
  const { themeMode, toggleTheme } = useTheme();

  return (
    <ToggleContainer>
      <ToggleButton
        variant="text"
        onClick={toggleTheme}
        aria-label={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} theme`}
      >
        {themeMode === 'light' ? '🌙' : '☀️'}
      </ToggleButton>
    </ToggleContainer>
  );
};