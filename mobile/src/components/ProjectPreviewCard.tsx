import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { MobileProject } from '../data/portfolioData';
import { colors, fonts } from '../theme/tokens';
import { TagPill } from './TagPill';

interface ProjectPreviewCardProps {
  project: MobileProject;
  onPress: () => void;
}

export function ProjectPreviewCard({ project, onPress }: ProjectPreviewCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
      accessibilityLabel={`Open ${project.name} case study`}
    >
      <View style={styles.imageWrap}>
        <Image source={project.coverImage} style={styles.image} resizeMode="cover" />
        <View style={styles.numberTag}>
          <Text style={styles.numberText}>PROJECT {project.number}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.category}>{project.category}</Text>
        <Text style={styles.name}>{project.name}</Text>
        <Text style={styles.desc} numberOfLines={3}>
          {project.shortDescription}
        </Text>

        <View style={styles.stackRow}>
          {project.stack.slice(0, 4).map((tech) => (
            <TagPill key={tech} label={tech} dark />
          ))}
        </View>

        <View style={styles.footerRow}>
          <View style={styles.ctaRow}>
            <Text style={styles.ctaText}>Read Case Study</Text>
            <Ionicons name="arrow-up-outline" size={16} color={colors.lime} style={styles.arrow} />
          </View>
          <View style={styles.privateBadge}>
            <Ionicons name="lock-closed-outline" size={12} color={colors.mutedOnDark} />
            <Text style={styles.privateText}>Private Prod Repo</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.inkSoft,
    borderWidth: 1,
    borderColor: colors.ruleDark,
    marginBottom: 20,
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.92,
  },
  imageWrap: {
    position: 'relative',
    width: '100%',
    aspectRatio: 16 / 10,
    backgroundColor: colors.inkDeep,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  numberTag: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: colors.lime,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  numberText: {
    fontFamily: fonts.mono,
    fontSize: 10,
    fontWeight: '700',
    color: colors.ink,
    letterSpacing: 1.2,
  },
  body: {
    padding: 18,
  },
  category: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.mutedOnDark,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  name: {
    marginTop: 6,
    fontSize: 23,
    fontWeight: '800',
    color: colors.ivory,
    letterSpacing: -0.5,
  },
  desc: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: 'rgba(245, 243, 238, 0.8)',
  },
  stackRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 14,
  },
  footerRow: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.ruleDark,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ctaText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.lime,
  },
  arrow: {
    transform: [{ rotate: '45deg' }],
  },
  privateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  privateText: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.mutedOnDark,
    textTransform: 'uppercase',
  },
});
