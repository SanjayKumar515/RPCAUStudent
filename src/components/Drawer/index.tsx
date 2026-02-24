import { useDrawerProgress } from '@react-navigation/drawer';
import React, { ReactNode } from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';

interface DrawerScreenWrapperProps {
  children: ReactNode;
}

const DrawerScreenWrapper: React.FC<DrawerScreenWrapperProps> = ({
  children,
}) => {
  const progress = useDrawerProgress();

  // Foreground (active screen)
  const animatedStyle = useAnimatedStyle((): ViewStyle => {
    const scale = interpolate(progress.value, [0, 1], [1, 0.78]);
    const borderRadius = interpolate(progress.value, [0, 1], [0, 25]);
    const translateX = interpolate(progress.value, [0, 1], [0, 0]);

    return {
      transform: [{ scale }, { translateX }],
      borderRadius,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOpacity: interpolate(progress.value, [0, 1], [0, 0.3]),
      shadowRadius: 8,
      // shadowOffset: { width: -5, height: 0 },
      elevation: 10,
    };
  });

  // Background (inactive screen layer)
  const backgroundStyle = useAnimatedStyle((): ViewStyle => {
    const scale = interpolate(progress.value, [0, 1], [1, 0.68]);
    const translateX = interpolate(progress.value, [0, 1], [0, -100]);
    const opacity = interpolate(progress.value, [0, 1], [0, 0.6]);

    return {
      transform: [{ scale }, { translateX }],
      opacity,
      borderRadius: interpolate(progress.value, [0, 1], [0, 20]),
    };
  });

  return (
    <>
      {/* Inactive screen background */}
      <Animated.View style={[styles.background, backgroundStyle]} />

      {/* Active screen */}
      <Animated.View style={[styles.container, animatedStyle]}>
        {children}
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#fff',
  },
});

export default DrawerScreenWrapper;
