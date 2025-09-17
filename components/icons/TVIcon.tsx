import React from 'react';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';

interface TVIconProps {
    size?: number;
    color?: string;
    focused?: boolean;
}

export const TVIcon: React.FC<TVIconProps> = ({
    size = 24,
    color = '#ffffff',
    focused = false
}) => {
    const inactivePrimary = '#3f3f3f';
    const inactiveNeutral = '#4a4a4a';
    return (
        <Svg width={size} height={size} viewBox="0 0 1024 1024">
            <Defs>
                <LinearGradient
                    id="gradient_0"
                    gradientUnits="userSpaceOnUse"
                    x1="469.33292"
                    y1="224.56337"
                    x2="42.703506"
                    y2="219.25806"
                >
                    <Stop offset="0" stopColor={focused ? "#F0F0F0" : "#CCCCCC"} />
                    <Stop offset="1" stopColor={focused ? "#FFFFFF" : "#DDDDDD"} />
                </LinearGradient>
                <LinearGradient
                    id="gradient_1"
                    gradientUnits="userSpaceOnUse"
                    x1="256.28842"
                    y1="393.9537"
                    x2="149.33914"
                    y2="388.79236"
                >
                    <Stop offset="0" stopColor={focused ? "#E01D24" : "#CC1D24"} />
                    <Stop offset="1" stopColor={focused ? "#FF4D4D" : "#AA1D24"} />
                </LinearGradient>
            </Defs>

            {/* TV Screen - neutral when inactive */}
            <Path
                fill={focused ? "url(#gradient_0)" : inactiveNeutral}
                transform="scale(2 2)"
                d="M256.812 360.696L170.37 360.688C169.142 360.684 164.306 360.501 163.416 360.696C161.225 359.29 94.1009 359.786 86.6889 359.436C76.5951 358.911 64.8864 360.55 56.5983 354.326C41.4321 342.936 44.0137 331.883 44.021 314.77L44.0451 127.123C44.0839 117.812 43.3291 108.883 47.8897 100.368C58.2838 80.9608 79.7419 84.8568 98.1276 84.7761L419.889 84.2566C437.92 84.223 461.649 81.7711 467.44 104.997C469.097 111.642 468.759 120.754 468.759 127.654L468.756 317.727C468.752 356.332 457.114 360.447 419.428 360.708C399.328 360.848 379.333 360.504 359.265 360.671C355.981 360.699 351.941 360.386 348.748 360.696L256.812 360.696Z"
            />

            {/* Left stand - brand red when active */}
            <Path
                fill={focused ? "url(#gradient_1)" : inactivePrimary}
                transform="scale(2 2)"
                d="M163.416 360.696C164.306 360.501 169.142 360.684 170.37 360.688L256.812 360.696C256.683 371.912 257.249 384.925 256.812 395.871L190.071 395.871C185.859 404.845 183.837 417.183 174.258 421.603C164.528 426.093 154.658 421.092 150.148 411.835C144.577 400.397 158.807 373.292 163.416 360.696Z"
            />

            {/* Right stand */}
            <Path
                fill={focused ? "#D01D24" : inactivePrimary}
                transform="scale(2 2)"
                d="M256.812 360.696L348.748 360.696C353.677 372.542 357.662 385.052 362.229 397.006C371.144 420.346 335.021 434.49 327.775 408.21C326.855 404.872 324.321 399.027 322.956 395.871L256.812 395.871C257.249 384.925 256.683 371.912 256.812 360.696Z"
            />
        </Svg>
    );
};
