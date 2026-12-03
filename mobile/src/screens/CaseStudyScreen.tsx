import React, { useState } from 'react';
import {
  Image,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { mobileProjects, type MobileGalleryItem } from '../data/portfolioData';
import type { RootStackParamList } from '../navigation/types';
import { colors, fonts } from '../theme/tokens';
import { TagPill } from '../components/TagPill';

type Props = NativeStackScreenProps<RootStackParamList, 'CaseStudy'>;

export function CaseStudyScreen({ route, navigation }: Props) {
  const project =
    mobileProjects.find((p) => p.slug === route.params.slug) ?? mobileProjects[0]!;
  const [selectedShot, setSelectedShot] = useState<MobileGalleryItem | null>(null);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Sticky Native Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={18} color={colors.ink} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <Text style={styles.headerIndex}>CASE STUDY {project.number} / 03</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.category}>{project.category}</Text>
        <Text style={styles.title}>{project.name}</Text>
        <Text style={styles.tagline}>{project.tagline}</Text>

        {/* Action Bar */}
        <View style={styles.actionRow}>
          <Pressable
            onPress={() => void Linking.openURL(project.liveUrl)}
            style={({ pressed }) => [styles.liveBtn, pressed && { opacity: 0.88 }]}
          >
            <Text style={styles.liveBtnText}>Open Live Website</Text>
            <Ionicons name="open-outline" size={15} color={colors.white} />
          </Pressable>

          <View style={styles.privatePill}>
            <Ionicons name="lock-closed-outline" size={13} color={colors.electric} />
            <Text style={styles.privateText}>Private Prod Repo</Text>
          </View>
        </View>

        {/* Primary Screenshot */}
        <Pressable
          onPress={() =>
            setSelectedShot(
              project.gallery[0] ?? {
                id: 'cover',
                label: project.name,
                caption: project.tagline,
                image: project.coverImage,
              },
            )
          }
          style={styles.coverWrap}
        >
          <Image source={project.coverImage} style={styles.coverImg} resizeMode="cover" />
        </Pressable>

        {project.brandNote ? (
          <View style={styles.brandNoteBox}>
            <Text style={styles.brandNoteText}>Brand Integrity: {project.brandNote}</Text>
          </View>
        ) : null}

        {/* Metadata */}
        <View style={styles.metaGrid}>
          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>MY ROLE</Text>
            <Text style={styles.metaValue}>{project.role}</Text>
          </View>
          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>CONTEXT</Text>
            <Text style={styles.metaValue}>{project.context}</Text>
          </View>
        </View>

        <View style={styles.stackWrap}>
          {project.stack.map((item) => (
            <TagPill key={item} label={item} />
          ))}
        </View>

        {/* Problem */}
        <View style={styles.lightCard}>
          <Text style={styles.cardEyebrow}>01 / THE PROBLEM</Text>
          <Text style={styles.cardTitle}>{project.problem.heading}</Text>
          <Text style={styles.cardBody}>{project.problem.summary}</Text>
          {project.problem.painPoints.map((point) => (
            <View key={point} style={styles.bulletRow}>
              <View style={styles.bulletDot} />
              <Text style={styles.bulletText}>{point}</Text>
            </View>
          ))}
        </View>

        {/* Solution */}
        <View style={styles.darkCard}>
          <Text style={[styles.cardEyebrow, { color: colors.lime }]}>02 / THE SOLUTION</Text>
          <Text style={[styles.cardTitle, { color: colors.ivory }]}>{project.solution.heading}</Text>
          <Text style={[styles.cardBody, { color: 'rgba(245, 243, 238, 0.82)' }]}>
            {project.solution.summary}
          </Text>
          {project.solution.outcomes.map((outcome) => (
            <View key={outcome} style={styles.bulletRow}>
              <Ionicons name="checkmark-circle-outline" size={16} color={colors.lime} />
              <Text style={[styles.bulletText, { color: colors.ivory }]}>{outcome}</Text>
            </View>
          ))}
        </View>

        {/* Highlights */}
        <Text style={styles.subHeading}>03 / ENGINEERING HIGHLIGHTS</Text>
        {project.highlights.map((h, i) => (
          <View key={h.title} style={styles.highlightCard}>
            <Text style={styles.highlightIndex}>0{i + 1}</Text>
            <Text style={styles.highlightTitle}>{h.title}</Text>
            <Text style={styles.highlightDetail}>{h.detail}</Text>
          </View>
        ))}

        {/* System Architecture */}
        <View style={styles.archSection}>
          <Text style={[styles.cardEyebrow, { color: colors.lime }]}>04 / SYSTEM ARCHITECTURE</Text>
          <Text style={[styles.cardBody, { color: colors.mutedOnDark, marginTop: 8 }]}>
            {project.architecture.overview}
          </Text>

          {project.architecture.layers.map((layer) => (
            <View key={layer.layer} style={styles.layerBox}>
              <Text style={styles.layerTitle}>{layer.layer}</Text>
              <Text style={styles.layerResp}>{layer.responsibility}</Text>
              <View style={styles.layerTags}>
                {layer.components.map((comp) => (
                  <TagPill key={comp} label={comp} dark />
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Interactive Screenshot Gallery */}
        <Text style={styles.subHeading}>05 / INTERFACE GALLERY (TAP TO EXPAND)</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.galleryRow}
        >
          {project.gallery.map((shot) => (
            <Pressable
              key={shot.id}
              onPress={() => setSelectedShot(shot)}
              style={styles.galleryItem}
            >
              <Image source={shot.image} style={styles.galleryImg} resizeMode="cover" />
              <Text style={styles.galleryLabel}>{shot.label}</Text>
              <Text style={styles.galleryCaption} numberOfLines={2}>
                {shot.caption}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </ScrollView>

      {/* Native Fullscreen Image Lightbox */}
      <Modal
        visible={Boolean(selectedShot)}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedShot(null)}
      >
        <View style={styles.modalBackdrop}>
          <SafeAreaView style={styles.modalSafe}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalLabel}>{selectedShot?.label}</Text>
              <Pressable
                onPress={() => setSelectedShot(null)}
                style={styles.closeModalBtn}
                accessibilityLabel="Close image preview"
              >
                <Ionicons name="close" size={20} color={colors.ivory} />
              </Pressable>
            </View>

            {selectedShot ? (
              <Image source={selectedShot.image} style={styles.modalImg} resizeMode="contain" />
            ) : null}

            <Text style={styles.modalCaption}>{selectedShot?.caption}</Text>
          </SafeAreaView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.ivory,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.ruleLight,
    backgroundColor: colors.ivory,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  backText: {
    fontWeight: '700',
    fontSize: 14,
    color: colors.ink,
  },
  headerIndex: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.muted,
    letterSpacing: 1.2,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 38,
  },
  category: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.electric,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  title: {
    marginTop: 8,
    fontSize: 34,
    fontWeight: '900',
    color: colors.ink,
    letterSpacing: -0.9,
  },
  tagline: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 23,
    color: 'rgba(16, 24, 39, 0.8)',
  },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 18,
  },
  liveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: colors.electric,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  liveBtnText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 13,
  },
  privatePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  privateText: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.ink,
  },
  coverWrap: {
    marginTop: 20,
    width: '100%',
    aspectRatio: 16 / 10,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    overflow: 'hidden',
    backgroundColor: colors.inkDeep,
  },
  coverImg: {
    width: '100%',
    height: '100%',
  },
  brandNoteBox: {
    marginTop: 12,
    borderLeftWidth: 3,
    borderLeftColor: colors.electric,
    backgroundColor: colors.white,
    padding: 12,
  },
  brandNoteText: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.ink,
  },
  metaGrid: {
    marginTop: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: colors.ruleLight,
    paddingTop: 16,
  },
  metaBlock: {
    gap: 3,
  },
  metaLabel: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.muted,
    letterSpacing: 1.2,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
  },
  stackWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 14,
  },
  lightCard: {
    marginTop: 24,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    padding: 18,
  },
  darkCard: {
    marginTop: 14,
    backgroundColor: colors.ink,
    padding: 18,
  },
  cardEyebrow: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 1.4,
    color: colors.muted,
  },
  cardTitle: {
    marginTop: 8,
    fontSize: 20,
    fontWeight: '800',
    color: colors.ink,
    lineHeight: 25,
  },
  cardBody: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    color: 'rgba(16, 24, 39, 0.8)',
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    marginTop: 10,
  },
  bulletDot: {
    width: 6,
    height: 6,
    backgroundColor: colors.ink,
    marginTop: 7,
  },
  bulletText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    color: colors.muted,
  },
  subHeading: {
    marginTop: 28,
    marginBottom: 12,
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.electric,
    letterSpacing: 1.4,
    fontWeight: '700',
  },
  highlightCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    padding: 16,
    marginBottom: 10,
  },
  highlightIndex: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.electric,
    fontWeight: '700',
  },
  highlightTitle: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
  },
  highlightDetail: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 19,
    color: colors.muted,
  },
  archSection: {
    marginTop: 20,
    backgroundColor: colors.ink,
    padding: 18,
  },
  layerBox: {
    marginTop: 14,
    borderWidth: 1,
    borderColor: colors.ruleDark,
    backgroundColor: colors.inkDeep,
    padding: 14,
  },
  layerTitle: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.lime,
    letterSpacing: 1,
    fontWeight: '700',
  },
  layerResp: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 19,
    color: 'rgba(245, 243, 238, 0.85)',
  },
  layerTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  galleryRow: {
    gap: 12,
    paddingRight: 16,
  },
  galleryItem: {
    width: 260,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    overflow: 'hidden',
  },
  galleryImg: {
    width: '100%',
    height: 155,
    backgroundColor: colors.inkDeep,
  },
  galleryLabel: {
    paddingHorizontal: 12,
    paddingTop: 10,
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.electric,
    letterSpacing: 1,
    fontWeight: '700',
  },
  galleryCaption: {
    paddingHorizontal: 12,
    paddingTop: 4,
    paddingBottom: 12,
    fontSize: 12,
    lineHeight: 17,
    color: colors.ink,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(11, 17, 28, 0.96)',
  },
  modalSafe: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 18,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalLabel: {
    fontFamily: fonts.mono,
    fontSize: 12,
    color: colors.lime,
    letterSpacing: 1.2,
  },
  closeModalBtn: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: colors.ruleDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalImg: {
    width: '100%',
    height: '72%',
  },
  modalCaption: {
    fontSize: 13,
    lineHeight: 20,
    color: colors.ivory,
    textAlign: 'center',
    paddingBottom: 12,
  },
});
