import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { mobileProjects } from '../data/portfolioData';
import type { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/tokens';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectPreviewCard } from '../components/ProjectPreviewCard';

export function WorkScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <SectionHeader
          index="01"
          eyebrow="Selected Projects · 03 Case Studies"
          title="Real products engineered end to end."
          subtitle="Multi-tenant education SaaS, corporate brand engineering, and institutional web architecture."
          dark
        />

        {mobileProjects.map((project) => (
          <ProjectPreviewCard
            key={project.slug}
            project={project}
            onPress={() => navigation.navigate('CaseStudy', { slug: project.slug })}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.ink,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 32,
  },
});
