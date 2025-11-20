import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';

type LimitBannerProps = {
  visible: boolean;
  text: string;
};

export function LimitBanner({ visible, text }: LimitBannerProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: visible ? 1 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [opacity, visible]);

  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      style={[
        styles.container,
        { opacity, backgroundColor: Colors[colorScheme].limitBackground, borderColor: Colors[colorScheme].border },
      ]}>
      <View style={styles.iconWrapper}>
        <Ionicons name="alert-circle" size={18} color={Colors[colorScheme].limitIcon} />
      </View>
      <ThemedText style={styles.text} lightColor={Colors[colorScheme].limitText} darkColor={Colors[colorScheme].limitText}>
        {text}
      </ThemedText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 8,
  },
  iconWrapper: {
    borderRadius: 999,
    padding: 6,
  },
  text: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
});

