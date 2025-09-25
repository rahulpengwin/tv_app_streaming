import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SpatialNavigationScrollView } from 'react-tv-spatial-navigator';

export default function HomeScreen() {
  useEffect(() => {
    // Auto-navigate to dashboard after 2 seconds
    const timer = setTimeout(() => {
      router.replace('/dashboard');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleEnterPress = () => {
    router.replace('/dashboard');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>📺 StreamTV</Text>
      <Text style={styles.subtitle}>Your Premium Video Experience</Text>
      
      <SpatialNavigationScrollView>
        <View style={styles.enterButton}>
          <Text style={styles.enterText} onPress={handleEnterPress}>Press Enter to Continue</Text>
        </View>
      </SpatialNavigationScrollView>
      
      <Text style={styles.loading}>Loading...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 48,
    marginBottom: 20,
  },
  subtitle: {
    color: '#fff',
    fontSize: 24,
    marginBottom: 60,
    textAlign: 'center',
  },
  enterButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 40,
  },
  focusedButton: {
    backgroundColor: '#007AFF',
  },
  enterText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loading: {
    color: '#999',
    fontSize: 16,
  },
});
