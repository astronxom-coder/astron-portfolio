// Native mobile app is distributed separately via mobile/ (Expo React Native).
// Keeping this export as a no-op avoids triggering legacy PWA service worker install prompts.
export function InstallAppPrompt() {
  return null;
}
