import React from 'react';
import { Path, Svg } from 'react-native-svg';

interface IconProps {
  color?: string;
  size?: number;
}

const ArrowRightIcon = ({ size = 20, color = '#1C252E', ...props }: IconProps) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <Path
        d="M13.1963 9.69129L7.67088 4.33321C7.32611 3.99887 6.66699 4.20153 6.66699 4.64188L6.66699 15.358C6.66699 15.7984 7.32611 16.001 7.67088 15.6667L13.1963 10.3086C13.3795 10.131 13.3795 9.86891 13.1963 9.69129Z"
        fill={color} 
      />
    </Svg>
  );
};

export default ArrowRightIcon;