/**
 * Default data for Button component
 * Used as fallback when no CMS data is provided
 */

import type { ButtonProps } from '@/app/types/components';

export const defaultButtonProps: ButtonProps = {
  children: 'Click Me',
  variant: 'primary',
  size: 'base',
  type: 'button',
  disabled: false
};
