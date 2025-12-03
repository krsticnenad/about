import { Radius } from '../../types/radius';
import { baseValue } from './spacings';

export const borders: Radius = {
  'none': '0',
  'round': '50%',
  'xs': `${0.25 * baseValue}`,
  'sm': `${0.5 * baseValue}`,
  'md': `${1 * baseValue}`,
  'lg': `${1.5 * baseValue}`,
  'xl': `${2 * baseValue}`,
};
