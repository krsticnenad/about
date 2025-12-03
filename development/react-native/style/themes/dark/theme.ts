import { themeConfig } from '../config';
import { colors } from './colors';
import { themeSchema } from './dark-schema';

export const darkTheme = {
  ...themeConfig,
  schema: themeSchema,
  colors: colors,
}