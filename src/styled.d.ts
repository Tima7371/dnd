import 'styled-components';
import { Theme } from './shared/theme/themes';

declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
} 