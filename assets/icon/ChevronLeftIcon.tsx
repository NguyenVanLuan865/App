import React from 'react';
import { ViewProps } from 'react-native';
import Svg, { Path } from 'react-native-svg';

interface IconProps extends ViewProps {
    size?: number;
    color?: string;
}

const ChevronLeftIcon = ({ size = 32, color = '#E6F1FF', ...props }: IconProps) => {
    const height = size;
    
    return (
        <Svg width={size} height={height} viewBox="0 0 24 25" fill="none">
            <Path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M20.6508 5.90739C21.0701 6.26681 21.1187 6.89811 20.7593 7.31744L13.3171 16L20.7593 24.6825C21.1187 25.1018 21.0701 25.7331 20.6508 26.0926C20.2315 26.452 19.6002 26.4034 19.2407 25.9841L11.2407 16.6508C10.9198 16.2763 10.9198 15.7237 11.2407 15.3492L19.2407 6.01585C19.6002 5.59653 20.2315 5.54797 20.6508 5.90739Z"
                fill={color}
            />
        </Svg>
    );
};

export default ChevronLeftIcon;