
import { useEffect, useRef } from 'react';

import {
    AccessibilityInfo,
    Animated,
    Easing,
    StyleSheet,
    View,
} from 'react-native';

import Svg, {
    Circle,
    Ellipse,
    Path,
    Rect,
} from 'react-native-svg';

import { Colors } from '@/constants/colors';
import { Spacing } from '@/constants/theme';

interface WelcomeIllustrationProps {
  size?: number;
}

export default function WelcomeIllustration({
  size = 240,
}: WelcomeIllustrationProps) {

  const sway = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let mounted = true;

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(sway, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
          isInteraction: false,
        }),

        Animated.timing(sway, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
          isInteraction: false,
        }),
      ])
    );

    const updateMotion = (reduced: boolean) => {
      if (!mounted) return;

      animation.stop();
      animation.reset();

      if (reduced) {
        sway.setValue(0.5);
      } else {
        animation.start();
      }
    };

    AccessibilityInfo.isReduceMotionEnabled()
      .then(updateMotion)
      .catch(() => updateMotion(true));

    const subscription =
      AccessibilityInfo.addEventListener(
        'reduceMotionChanged',
        updateMotion
      );

    return () => {
      mounted = false;
      animation.stop();
      subscription.remove();
    };
  }, [sway]);

  const rotation = sway.interpolate({
    inputRange: [0, 1],
    outputRange: ['-8deg', '8deg'],
  });

  const pivotOffset = (67 / 280) * size;

  return (
    <View
      style={styles.container}
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View style={{ width: size, height: size }}>

        {/* Layer 1: Stationary background */}

        <Svg
          width={size}
          height={size}
          viewBox="0 0 280 280"
          style={styles.layer}
        >
          <Circle
            cx={140}
            cy={140}
            r={118}
            fill={Colors.card}
          />

          <Circle
            cx={140}
            cy={140}
            r={91}
            fill={Colors.progressTrack}
          />

          <Ellipse
            cx={140}
            cy={239}
            rx={65}
            ry={8}
            fill={Colors.secondary}
            opacity={0.13}
          />

          {/* Decorative sparkles */}

          <Path
            d="M54 75 V91 M46 83 H62
               M221 161 V177 M213 169 H229"
            stroke={Colors.secondary}
            strokeWidth={2}
            strokeLinecap="round"
          />

          <Circle
            cx={209}
            cy={59}
            r={4}
            fill="#8FAE98"
          />

          <Circle
            cx={61}
            cy={190}
            r={3}
            fill="#8FAE98"
          />
        </Svg>

        {/* Layer 2: Animated plant */}

        <Animated.View
          style={[
            styles.layer,
            {
              width: size,
              height: size,
              transform: [
                { translateY: pivotOffset },
                { rotate: rotation },
                { translateY: -pivotOffset },
              ],
            },
          ]}
        >
          <Svg
            width={size}
            height={size}
            viewBox="0 0 280 280"
          >

            {/* Stem */}

            <Path
              d="M140 207 Q128 158 151 93"
              stroke={Colors.cardText}
              strokeWidth={4}
              strokeLinecap="round"
              fill="none"
            />

            {/* Left leaf */}

            <Path
              d="M140 155 Q78 155 80 99
                 Q131 98 140 155"
              fill="#8FAE98"
            />

            {/* Right leaf */}

            <Path
              d="M145 133 Q142 75 197 77
                 Q201 127 145 133"
              fill={Colors.secondary}
            />

            {/* Lower leaf */}

            <Path
              d="M137 186 Q92 191 83 151
                 Q127 143 137 186"
              fill="#A8BDA8"
            />

            {/* Leaf details */}

            <Path
              d="M140 155 Q113 127 94 112
                 M145 133 Q168 106 184 91"
              stroke={Colors.cardText}
              strokeWidth={1.5}
              opacity={0.5}
              fill="none"
            />

          </Svg>
        </Animated.View>

        {/* Layer 3: Stationary flower pot */}

        <Svg
          width={size}
          height={size}
          viewBox="0 0 280 280"
          style={styles.layer}
        >
          <Rect
            x={104}
            y={197}
            width={72}
            height={12}
            rx={5}
            fill={Colors.cardText}
          />

          <Path
            d="M109 209 H171 L162 238 H118 Z"
            fill={Colors.secondary}
          />
        </Svg>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },

  layer: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
