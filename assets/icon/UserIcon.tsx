import React from 'react';
import { Circle, Ellipse, Svg } from 'react-native-svg';

interface IconProps {
  color?: string;
  size?: number;
}

const UserIcon = ({ color = '#C4CDD5', size = 25 }: IconProps) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 25 25" fill="none">
      <Circle cx="12.2998" cy="6.5" r="4" fill={color} />
      <Ellipse cx="12.2998" cy="17.5" rx="7" ry="4" fill={color} />
    </Svg>
  );
};

export default UserIcon;