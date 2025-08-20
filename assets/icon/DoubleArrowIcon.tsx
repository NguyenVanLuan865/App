import React from 'react';
import { Path, Svg } from 'react-native-svg';

interface IconProps {
  color?: string;
  size?: number;
}

const DoubleArrowIcon = ({ color = '#025FCA', size = 9 }: IconProps) => {
  const width = (size * 6) / 9;
  const height = size;

  return (
    <Svg width={width} height={height} viewBox="0 0 6 9" fill="none">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0.25596 0.517043C0.413207 0.38226 0.649945 0.400471 0.784728 0.557718L3.78473 4.05772C3.9051 4.19815 3.9051 4.40538 3.78473 4.54581L0.784728 8.04581C0.649945 8.20306 0.413207 8.22127 0.25596 8.08649C0.0987129 7.9517 0.0805023 7.71496 0.215286 7.55772L3.0061 4.30176L0.215286 1.04581C0.0805023 0.888564 0.0987128 0.651827 0.25596 0.517043ZM2.25606 0.517095C2.4133 0.382312 2.65004 0.400523 2.78483 0.55777L5.78483 4.05777C5.9052 4.1982 5.9052 4.40543 5.78483 4.54586L2.78483 8.04586C2.65004 8.20311 2.4133 8.22132 2.25606 8.08654C2.09881 7.95175 2.0806 7.71502 2.21538 7.55777L5.0062 4.30182L2.21538 1.04586C2.0806 0.888616 2.09881 0.651879 2.25606 0.517095Z"
        fill={color} 
      />
    </Svg>
  );
};

export default DoubleArrowIcon;