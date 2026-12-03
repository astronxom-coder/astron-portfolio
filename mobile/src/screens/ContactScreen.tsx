import React, { useState } from 'react';
import { Linking, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { profileData } from '../data/portfolioData';
import { colors, fonts } from '../theme/tokens';
import { SectionHeader } from '../components/SectionHeader';

export function ContactScreen() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    await Clipboard.setStringAsync(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: 'ASTRON XOM — Software Engineer Portfolio',
        message: `Check out ASTRON XOM's Software Engineering Portfolio: ${profileData.livePortfolioUrl}`,
        url: profileData.livePortfolioUrl,
      });
    } catch {
      // dismissed
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SectionHeader
          index="05"
          eyebrow="Contact & Collaboration"
          title="HAVE AN IDEA WORTH BUILDING?"
          subtitle="I'm always interested in meaningful projects, challenging engineering problems and opportunities to create something valuable."
        />

        {/* Primary Email Card */}
        <View style={styles.emailCard}>
          <Text style={styles.cardEyebrow}>DIRECT EMAIL</Text>
          <Text style={styles.emailText}>{profileData.email}</Text>
          <View style={styles.emailActions}>
            <Pressable
              onPress={() =>
                void Linking.openURL(
                  `mailto:${profileData.email}?subject=Engineering%20Inquiry%20%E2%80%94%20ASTRON%20XOM`,
                )
              }
              style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.88 }]}
            >
              <Ionicons name="mail-outline" size={16} color={colors.white} />
              <Text style={styles.primaryBtnText}>Send Email</Text>
            </Pressable>

            <Pressable
              onPress={() => void handleCopyEmail()}
              style={({ pressed }) => [styles.copyBtn, pressed && { opacity: 0.8 }]}
            >
              <Ionicons
                name={copied ? 'checkmark-outline' : 'copy-outline'}
                size={15}
                color={colors.ink}
              />
              <Text style={styles.copyBtnText}>{copied ? 'COPIED' : 'COPY'}</Text>
            </Pressable>
          </View>
        </View>

        {/* Direct Links List */}
        <View style={styles.channelList}>
          <Pressable
            onPress={() => void Linking.openURL(profileData.whatsappUrl)}
            style={({ pressed }) => [styles.channelRow, pressed && styles.rowPressed]}
          >
            <View style={styles.channelLeft}>
              <View style={[styles.iconBox, { backgroundColor: colors.electric }]}>
                <Ionicons name="logo-whatsapp" size={20} color={colors.white} />
              </View>
              <View>
                <Text style={styles.channelTitle}>WhatsApp</Text>
                <Text style={styles.channelSub}>{profileData.whatsappDisplay}</Text>
              </View>
            </View>
            <Ionicons name="open-outline" size={18} color={colors.muted} />
          </Pressable>

          <Pressable
            onPress={() => void Linking.openURL(profileData.linkedinUrl)}
            style={({ pressed }) => [styles.channelRow, pressed && styles.rowPressed]}
          >
            <View style={styles.channelLeft}>
              <View style={[styles.iconBox, { backgroundColor: colors.ink }]}>
                <Ionicons name="logo-linkedin" size={20} color={colors.ivory} />
              </View>
              <View>
                <Text style={styles.channelTitle}>LinkedIn</Text>
                <Text style={styles.channelSub}>Connect professionally</Text>
              </View>
            </View>
            <Ionicons name="open-outline" size={18} color={colors.muted} />
          </Pressable>

          <Pressable
            onPress={() => void Linking.openURL(profileData.portfolioRepoUrl)}
            style={({ pressed }) => [styles.channelRow, pressed && styles.rowPressed]}
          >
            <View style={styles.channelLeft}>
              <View style={[styles.iconBox, { backgroundColor: colors.ink }]}>
                <Ionicons name="logo-github" size={20} color={colors.ivory} />
              </View>
              <View>
                <Text style={styles.channelTitle}>GitHub · Public Repo</Text>
                <Text style={styles.channelSub}>Review this portfolio&apos;s source code</Text>
              </View>
            </View>
            <Ionicons name="open-outline" size={18} color={colors.muted} />
          </Pressable>

          <Pressable
            onPress={() =>
              void Linking.openURL(
                `mailto:${profileData.email}?subject=Resume%20Request%20%E2%80%94%20ASTRON%20XOM`,
              )
            }
            style={({ pressed }) => [styles.channelRowDark, pressed && { opacity: 0.9 }]}
          >
            <View style={styles.channelLeft}>
              <View style={[styles.iconBox, { backgroundColor: colors.lime }]}>
                <Ionicons name="document-text-outline" size={20} color={colors.ink} />
              </View>
              <View>
                <Text style={[styles.channelTitle, { color: colors.ivory }]}>Resume / CV</Text>
                <Text style={[styles.channelSub, { color: colors.mutedOnDark }]}>
                  Request latest PDF via email
                </Text>
              </View>
            </View>
            <Ionicons name="arrow-forward" size={18} color={colors.lime} />
          </Pressable>
        </View>

        {/* Share Portfolio */}
        <Pressable
          onPress={() => void handleShare()}
          style={({ pressed }) => [styles.shareBtn, pressed && { opacity: 0.8 }]}
        >
          <Ionicons name="share-social-outline" size={17} color={colors.ink} />
          <Text style={styles.shareText}>Share Portfolio Link</Text>
        </Pressable>

        <Text style={styles.footerNote}>
          © {new Date().getFullYear()} {profileData.fullName} · {profileData.location}
        </Text>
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
    paddingBottom: 36,
  },
  emailCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    padding: 18,
  },
  cardEyebrow: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.electric,
    letterSpacing: 1.4,
    fontWeight: '700',
  },
  emailText: {
    marginTop: 8,
    fontSize: 20,
    fontWeight: '800',
    color: colors.ink,
  },
  emailActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: colors.electric,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  primaryBtnText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 13,
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  copyBtnText: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.ink,
    fontWeight: '700',
  },
  channelList: {
    marginTop: 14,
    gap: 10,
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    padding: 14,
  },
  channelRowDark: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.ink,
    padding: 14,
  },
  rowPressed: {
    backgroundColor: colors.ivoryMuted,
  },
  channelLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  channelTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.ink,
  },
  channelSub: {
    marginTop: 2,
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.muted,
  },
  shareBtn: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: colors.ink,
    paddingVertical: 13,
  },
  shareText: {
    fontWeight: '700',
    fontSize: 14,
    color: colors.ink,
  },
  footerNote: {
    marginTop: 24,
    textAlign: 'center',
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.muted,
  },
});
