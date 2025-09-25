import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { SpatialNavigationScrollView } from 'react-tv-spatial-navigator';
import VideoPlayer from '../../components/VideoPlayer';
import { VIDEO_DATA } from '../../constants/videos';

export default function VideoScreen() {
  const { id } = useLocalSearchParams();
  const [video, setVideo] = useState<typeof VIDEO_DATA[0] | undefined>(undefined);

  useEffect(() => {
    const foundVideo = VIDEO_DATA.find(v => v.id === id);
    setVideo(foundVideo);
  }, [id]);

  const handleVideoEnd = () => {
    // Auto-play next video or return to dashboard
    const currentIndex = VIDEO_DATA.findIndex(v => v.id === id);
    const nextVideo = VIDEO_DATA[currentIndex + 1];
    
    if (nextVideo) {
      router.replace(`/videos/${nextVideo.id}`);
    } else {
      router.back();
    }
  };

  const handleBackPress = () => {
    router.back();
  };

  if (!video) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Video not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <SpatialNavigationScrollView>
          <Pressable
            style={({ pressed, focused }) => [
              styles.backButton,
              focused && styles.focusedButton,
            ]}
            onPress={handleBackPress}
          >
            <Text style={styles.backText}>← Back to Dashboard</Text>
          </Pressable>
        </SpatialNavigationScrollView>
        
        <View style={styles.videoInfo}>
          <Text style={styles.videoTitle}>{video.title}</Text>
          <Text style={styles.videoDescription}>{video.description}</Text>
        </View>
      </View>
      
      <VideoPlayer 
        videoSource={video.source} 
        onVideoEnd={handleVideoEnd}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    paddingVertical: 20,
  },
  backButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  focusedButton: {
    backgroundColor: '#007AFF',
  },
  backText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  videoInfo: {
    flex: 1,
    marginLeft: 20,
  },
  videoTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  videoDescription: {
    color: '#ccc',
    fontSize: 16,
  },
  errorText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 100,
  },
});
