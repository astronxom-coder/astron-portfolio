import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme/tokens';

interface TagPillProps {
  label: string;
  dark?: boolean;
}

export function TagPill({ label, dark = false }: TagPillProps) {
  return (
    <View
      style={[
        styles.pill,
        {
          borderColor: dark ? colors.ruleDark : colors.ruleLight,
          backgroundColor: dark ? 'rgba(245, 243, 238, 0.06)' : colors.white,
        },
      ]}
    >
      <Text style={[styles.text, { color: dark ? colors.ivory : colors.ink }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderWidth: 1,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  text: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 0.4,
  },
});
