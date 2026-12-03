import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  skillCategories,
  type ProficiencyStatus,
  type SkillCategoryId,
} from '../data/portfolioData';
import { colors, fonts } from '../theme/tokens';
import { SectionHeader } from '../components/SectionHeader';

type FilterId = 'all' | SkillCategoryId;

const statusColors: Record<ProficiencyStatus, string> = {
  Experienced: colors.electric,
  Building: colors.lime,
  Practicing: colors.ink,
  Learning: colors.muted,
};

export function SkillsScreen() {
  const [selected, setSelected] = useState<FilterId>('all');

  const visible =
    selected === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selected);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SectionHeader
          index="02"
          eyebrow="Engineering Capabilities"
          title="Tools applied with honesty and discipline."
          subtitle="Labeled transparently by working status — never arbitrary percentages."
        />

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          <Pressable
            onPress={() => setSelected('all')}
            style={[styles.chip, selected === 'all' && styles.chipActive]}
          >
            <Text style={[styles.chipText, selected === 'all' && styles.chipTextActive]}>ALL</Text>
          </Pressable>
          {skillCategories.map((cat) => {
            const active = selected === cat.id;
            return (
              <Pressable
                key={cat.id}
                onPress={() => setSelected(cat.id)}
                style={[styles.chip, active && styles.chipActiveBlue]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {cat.label.toUpperCase()}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {visible.map((cat) => (
          <View key={cat.id} style={styles.catBlock}>
            <Text style={styles.catCode}>{cat.code}</Text>
            <Text style={styles.catLabel}>{cat.label}</Text>
            <Text style={styles.catSummary}>{cat.summary}</Text>

            <View style={styles.itemList}>
              {cat.items.map((tech) => (
                <View key={tech.name} style={styles.techCard}>
                  <View style={styles.techTop}>
                    <Text style={styles.techName}>{tech.name}</Text>
                    <View style={styles.statusBadge}>
                      <View
                        style={[styles.statusDot, { backgroundColor: statusColors[tech.status] }]}
                      />
                      <Text style={styles.statusText}>{tech.status}</Text>
                    </View>
                  </View>
                  <Text style={styles.techFocus}>{tech.focus}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.ivory,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 34,
  },
  filterRow: {
    gap: 8,
    paddingBottom: 18,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.ruleLight,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipActive: {
    borderColor: colors.ink,
    backgroundColor: colors.ink,
  },
  chipActiveBlue: {
    borderColor: colors.electric,
    backgroundColor: colors.electric,
  },
  chipText: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.ink,
    letterSpacing: 1,
    fontWeight: '600',
  },
  chipTextActive: {
    color: colors.white,
  },
  catBlock: {
    marginTop: 8,
    paddingBottom: 22,
    borderBottomWidth: 1,
    borderBottomColor: colors.ruleLight,
    marginBottom: 18,
  },
  catCode: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.electric,
    letterSpacing: 1.4,
    fontWeight: '700',
  },
  catLabel: {
    marginTop: 4,
    fontSize: 22,
    fontWeight: '800',
    color: colors.ink,
  },
  catSummary: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 19,
    color: colors.muted,
  },
  itemList: {
    marginTop: 14,
    gap: 10,
  },
  techCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    padding: 14,
  },
  techTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  techName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    backgroundColor: colors.ivory,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  statusText: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.ink,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  techFocus: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 18,
    color: colors.muted,
  },
});
