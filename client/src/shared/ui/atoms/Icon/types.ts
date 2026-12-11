import type { MouseEvent } from 'react';
import type { IconName } from '../../../lib/icons';

export interface IconProps {
  name: IconName;
  size?: number | string;
  className?: string;
  style?: React.CSSProperties;
  fill?: string | undefined;
  onClick?: (e: MouseEvent<SVGSVGElement>) => void;
  height?: number;
}
