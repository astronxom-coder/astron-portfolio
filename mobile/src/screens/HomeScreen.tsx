import React, { useEffect, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { mobileProjects, profileData } from '../data/portfolioData';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { colors, fonts } from '../theme/tokens';
import { ProjectPreviewCard } from '../components/ProjectPreviewCard';
import { SectionHeader } from '../components/SectionHeader';

function getUgandaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Kampala',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'EAT';
  }
}

export function HomeScreen() {
  const [kampalaTime, setKampalaTime] = useState(getUgandaTime);
  const stackNav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const tabNav = useNavigation<BottomTabNavigationProp<MainTabParamList>>();

  useEffect(() => {
    const id = setInterval(() => setKampalaTime(getUgandaTime()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View style={styles.brandRow}>
            <View style={styles.monogramBox}>
              <Text style={styles.monogramText}>{profileData.monogram}</Text>
            </View>
            <View>
              <Text style={styles.brandName}>{profileData.fullName}</Text>
              <Text style={styles.brandSub}>SOFTWARE ENGINEER</Text>
            </View>
          </View>
          <View style={styles.clockBadge}>
            <View style={styles.limeDot} />
            <Text style={styles.clockText}>UG · {kampalaTime}</Text>
          </View>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.availabilityPill}>
            <View style={styles.limeDot} />
            <Text style={styles.availabilityText}>{profileData.availability}</Text>
          </View>

          <Text style={styles.pillars}>{profileData.title}</Text>

          <Text style={styles.heroHeadline}>
            I BUILD DIGITAL PRODUCTS THAT <Text style={styles.heroAccent}>MOVE</Text> IDEAS
            FORWARD.
          </Text>

          <Text style={styles.heroSupporting}>{profileData.supportingStatement}</Text>

          <View style={styles.ctaRow}>
            <Pressable
              onPress={() => tabNav.navigate('Work')}
              style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.88 }]}
            >
              <Text style={styles.primaryBtnText}>Explore My Work</Text>
              <Ionicons name="arrow-forward" size={16} color={colors.white} />
            </Pressable>

            <Pressable
              onPress={() => tabNav.navigate('Contact')}
              style={({ pressed }) => [styles.outlineBtn, pressed && { opacity: 0.78 }]}
            >
              <Text style={styles.outlineBtnText}>Let&apos;s Connect</Text>
            </Pressable>
          </View>

          {/* Editorial Engineer Dossier Card */}
          <View style={styles.dossierCard}>
            <View style={styles.dossierHeader}>
              <View style={styles.dossierLogo}>
                <Text style={styles.dossierLogoText}>{profileData.monogram}</Text>
              </View>
              <View style={styles.dossierCoords}>
                <Text style={styles.dossierTag}>ENGINEER DOSSIER</Text>
                <Text style={styles.dossierCoordText}>{profileData.coordinates}</Text>
              </View>
            </View>

            <View style={styles.dossierRows}>
              <View style={styles.dossierRow}>
                <Text style={styles.dossierKey}>FLAGSHIP</Text>
                <Text style={styles.dossierVal}>AROXY School · SaaS</Text>
              </View>
              <View style={styles.dossierRow}>
                <Text style={styles.dossierKey}>CORE STACK</Text>
                <Text style={styles.dossierVal}>React · TS · PostgreSQL</Text>
              </View>
              <View style={styles.dossierRow}>
                <Text style={styles.dossierKey}>LIVE SYSTEMS</Text>
                <Text style={[styles.dossierVal, { color: colors.lime }]}>03 Shipped Products</Text>
              </View>
              <View style={styles.dossierRow}>
                <Text style={styles.dossierKey}>LOCATION</Text>
                <Text style={styles.dossierVal}>{profileData.location}</Text>
              </View>
            </View>

            <Pressable
              onPress={() => void Linking.openURL(profileData.portfolioRepoUrl)}
              style={({ pressed }) => [styles.repoBtn, pressed && { opacity: 0.8 }]}
            >
              <View style={styles.repoLeft}>
                <Ionicons name="code-slash-outline" size={15} color={colors.lime} />
                <Text style={styles.repoText}>INSPECT PUBLIC PORTFOLIO REPO</Text>
              </View>
              <Ionicons name="open-outline" size={15} color={colors.ivory} />
            </Pressable>
          </View>
        </View>

        {/* Selected Projects Preview Band */}
        <View style={styles.darkBand}>
          <SectionHeader
            index="01"
            eyebrow="Selected Projects"
            title="Flagship products engineered for real-world use."
            subtitle="Tap any case study below to inspect architecture, screenshots, and live deployments."
            dark
          />

          {mobileProjects.map((project) => (
            <ProjectPreviewCard
              key={project.slug}
              project={project}
              onPress={() => stackNav.navigate('CaseStudy', { slug: project.slug })}
            />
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.ruleLight,
    backgroundColor: colors.ivory,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  monogramBox: {
    width: 38,
    height: 38,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monogramText: {
    color: colors.ivory,
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: -0.5,
  },
  brandName: {
    color: colors.ink,
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: -0.3,
  },
  brandSub: {
    color: colors.muted,
    fontFamily: fonts.mono,
    fontSize: 9,
    letterSpacing: 1.4,
    marginTop: 2,
  },
  clockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    backgroundColor: colors.white,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  limeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.lime,
  },
  clockText: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.ink,
    fontWeight: '600',
  },
  heroSection: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 28,
  },
  availabilityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    backgroundColor: colors.ink,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  availabilityText: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.ivory,
    letterSpacing: 0.4,
  },
  pillars: {
    marginTop: 18,
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.electric,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  heroHeadline: {
    marginTop: 12,
    fontSize: 36,
    fontWeight: '900',
    lineHeight: 38,
    letterSpacing: -1.2,
    color: colors.ink,
  },
  heroAccent: {
    color: colors.electric,
  },
  heroSupporting: {
    marginTop: 16,
    fontSize: 15,
    lineHeight: 23,
    color: 'rgba(16, 24, 39, 0.82)',
  },
  ctaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 22,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.electric,
    paddingHorizontal: 18,
    paddingVertical: 13,
  },
  primaryBtnText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 14,
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: colors.ink,
    paddingHorizontal: 18,
    paddingVertical: 13,
  },
  outlineBtnText: {
    color: colors.ink,
    fontWeight: '700',
    fontSize: 14,
  },
  dossierCard: {
    marginTop: 26,
    backgroundColor: colors.ink,
    borderWidth: 1,
    borderColor: colors.ink,
    padding: 20,
  },
  dossierHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.ruleDark,
    paddingBottom: 14,
  },
  dossierLogo: {
    width: 44,
    height: 44,
    backgroundColor: colors.electric,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dossierLogoText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '900',
  },
  dossierCoords: {
    alignItems: 'flex-end',
  },
  dossierTag: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.lime,
    letterSpacing: 1.4,
    fontWeight: '700',
  },
  dossierCoordText: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.mutedOnDark,
    marginTop: 3,
  },
  dossierRows: {
    paddingVertical: 14,
    gap: 10,
  },
  dossierRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  dossierKey: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.mutedOnDark,
  },
  dossierVal: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.ivory,
    fontWeight: '600',
  },
  repoBtn: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: colors.ruleDark,
    backgroundColor: 'rgba(245, 243, 238, 0.06)',
    paddingHorizontal: 12,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  repoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  repoText: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.ivory,
    letterSpacing: 0.9,
  },
  darkBand: {
    backgroundColor: colors.ink,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 16,
  },
});
