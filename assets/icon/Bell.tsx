import React from 'react';
import { Path, Svg } from 'react-native-svg';

// Định nghĩa các props mà component này sẽ nhận
interface IconProps {
  color?: string;
  size?: number;
}

const BellIcon = ({ color = '#FFFFFF', size = 24 }: IconProps) => {
  const width = size * (22 / 24);
  const height = size;

  return (
    <Svg width={width} height={height} viewBox="0 0 22 24" fill="none">
      <Path
        d="M6.74375 21.6155C7.72502 22.8629 9.26655 23.6667 11 23.6667C12.7335 23.6667 14.275 22.8629 15.2563 21.6155C12.4308 21.9984 9.56917 21.9984 6.74375 21.6155Z"
        fill={color} 
      />
      <Path
        d="M18.874 8.50004V9.32149C18.874 10.3073 19.1553 11.2711 19.6826 12.0913L20.9746 14.1014C22.1547 15.9374 21.2538 18.4329 19.2012 19.0135C13.8318 20.5323 8.1682 20.5323 2.79876 19.0135C0.746221 18.4329 -0.154706 15.9374 1.02542 14.1014L2.31743 12.0913C2.84467 11.2711 3.12602 10.3073 3.12602 9.32149V8.50004C3.12602 3.98971 6.65132 0.333374 11 0.333374C15.3487 0.333374 18.874 3.98971 18.874 8.50004Z"
        fill={color}
      />
    </Svg>
  );
};

export default BellIcon;