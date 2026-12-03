import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { profileData } from '../data/portfolioData';
import { colors, fonts } from '../theme/tokens';
import { SectionHeader } from '../components/SectionHeader';

export function AboutScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.lightPad}>
          <SectionHeader
            index="03"
            eyebrow="About Me"
            title="Engineering grounded in clarity, craft, and real problems."
          />

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>&ldquo;{profileData.aboutQuote}&rdquo;</Text>
          </View>

          {profileData.aboutParagraphs.map((para) => (
            <Text key={para.slice(0, 24)} style={styles.paragraph}>
              {para}
            </Text>
          ))}

          {/* Timeline */}
          <Text style={styles.timelineHeader}>JOURNEY &amp; MILESTONES</Text>
          <View style={styles.timelineWrap}>
            {profileData.timeline.map((m) => (
              <View key={m.title} style={styles.milestoneCard}>
                <View style={styles.milestoneDot} />
                <View style={styles.milestoneTop}>
                  <Text style={styles.milestonePeriod}>{m.period}</Text>
                  <Text style={styles.milestoneCat}>{m.category}</Text>
                </View>
                <Text style={styles.milestoneTitle}>{m.title}</Text>
                <Text style={styles.milestoneOrg}>{m.org}</Text>
                <Text style={styles.milestoneSummary}>{m.summary}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Engineering Philosophy Dark Band */}
        <View style={styles.darkBand}>
          <SectionHeader
            index="04"
            eyebrow="Engineering Philosophy"
            title="Five principles guiding every product."
            dark
          />

          {profileData.philosophy.map((item) => (
            <View key={item.number} style={styles.philRow}>
              <Text style={styles.philNum}>{item.number}</Text>
              <View style={styles.philCopy}>
                <Text style={styles.philTitle}>{item.title}</Text>
                <Text style={styles.philStatement}>{item.statement}</Text>
              </View>
            </View>
          ))}
        </View>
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
    paddingBottom: 24,
  },
  lightPad: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
  },
  quoteBox: {
    borderLeftWidth: 3,
    borderLeftColor: colors.electric,
    paddingLeft: 14,
    marginBottom: 18,
  },
  quoteText: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 25,
    color: colors.ink,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    color: 'rgba(16, 24, 39, 0.82)',
    marginBottom: 14,
  },
  timelineHeader: {
    marginTop: 18,
    marginBottom: 14,
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.electric,
    letterSpacing: 1.4,
    fontWeight: '700',
  },
  timelineWrap: {
    borderLeftWidth: 2,
    borderLeftColor: colors.electric,
    paddingLeft: 16,
    gap: 14,
  },
  milestoneCard: {
    position: 'relative',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    padding: 15,
  },
  milestoneDot: {
    position: 'absolute',
    left: -22,
    top: 20,
    width: 10,
    height: 10,
    borderWidth: 2,
    borderColor: colors.electric,
    backgroundColor: colors.ivory,
  },
  milestoneTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  milestonePeriod: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.electric,
    fontWeight: '700',
    letterSpacing: 1,
  },
  milestoneCat: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.muted,
    textTransform: 'uppercase',
  },
  milestoneTitle: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
  },
  milestoneOrg: {
    marginTop: 2,
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.muted,
  },
  milestoneSummary: {
    marginTop: 8,
    fontSize: 13,
    lineHeight: 19,
    color: 'rgba(16, 24, 39, 0.8)',
  },
  darkBand: {
    backgroundColor: colors.ink,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 24,
  },
  philRow: {
    flexDirection: 'row',
    gap: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.ruleDark,
  },
  philNum: {
    fontFamily: fonts.mono,
    fontSize: 13,
    fontWeight: '700',
    color: colors.lime,
    marginTop: 3,
  },
  philCopy: {
    flex: 1,
  },
  philTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.ivory,
  },
  philStatement: {
    marginTop: 5,
    fontSize: 13,
    lineHeight: 20,
    color: colors.mutedOnDark,
  },
});
