import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import type { MainTabParamList, RootStackParamList } from './types';
import { colors, fonts } from '../theme/tokens';
import { HomeScreen } from '../screens/HomeScreen';
import { WorkScreen } from '../screens/WorkScreen';
import { SkillsScreen } from '../screens/SkillsScreen';
import { AboutScreen } from '../screens/AboutScreen';
import { ContactScreen } from '../screens/ContactScreen';
import { CaseStudyScreen } from '../screens/CaseStudyScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.lime,
        tabBarInactiveTintColor: colors.mutedOnDark,
        tabBarStyle: {
          backgroundColor: colors.inkDeep,
          borderTopColor: colors.ruleDark,
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontFamily: fonts.mono,
          fontSize: 10,
          letterSpacing: 0.6,
        },
        tabBarIcon: ({ color, size, focused }) => {
          const iconMap: Record<
            keyof MainTabParamList,
            [keyof typeof Ionicons.glyphMap, keyof typeof Ionicons.glyphMap]
          > = {
            Home: ['home', 'home-outline'],
            Work: ['briefcase', 'briefcase-outline'],
            Skills: ['layers', 'layers-outline'],
            About: ['person', 'person-outline'],
            Contact: ['mail', 'mail-outline'],
          };
          const pair = iconMap[route.name];
          return <Ionicons name={focused ? pair[0] : pair[1]} size={size - 2} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Work" component={WorkScreen} />
      <Tab.Screen name="Skills" component={SkillsScreen} />
      <Tab.Screen name="About" component={AboutScreen} />
      <Tab.Screen name="Contact" component={ContactScreen} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="CaseStudy" component={CaseStudyScreen} />
    </Stack.Navigator>
  );
}
