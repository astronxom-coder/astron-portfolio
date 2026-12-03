import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme/tokens';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  dark = false,
}: SectionHeaderProps) {
  return (
    <View style={[styles.container, { borderBottomColor: dark ? colors.ruleDark : colors.ruleLight }]}>
      <View style={styles.metaRow}>
        <View style={[styles.indexBadge, { backgroundColor: dark ? colors.lime : colors.ink }]}>
          <Text style={[styles.indexText, { color: dark ? colors.ink : colors.ivory }]}>{index}</Text>
        </View>
        <Text style={[styles.eyebrow, { color: dark ? colors.mutedOnDark : colors.muted }]}>
          {eyebrow}
        </Text>
      </View>

      <Text style={[styles.title, { color: dark ? colors.ivory : colors.ink }]}>{title}</Text>
      {subtitle ? (
        <Text style={[styles.subtitle, { color: dark ? colors.mutedOnDark : colors.muted }]}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    paddingBottom: 18,
    marginBottom: 20,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  indexBadge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  indexText: {
    fontFamily: fonts.mono,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 32,
    letterSpacing: -0.7,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 21,
  },
});
