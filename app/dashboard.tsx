import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { SpatialNavigationScrollView, SpatialNavigationNode } from 'react-tv-spatial-navigator';
import VideoCard from '../components/VideoCard';
import { VIDEO_DATA } from '../constants/videos';

export default function Dashboard() {
  const [focusedIndex, setFocusedIndex] = useState(0);

  const handleVideoPress = (videoId: string) => {
    router.push(`/videos/${videoId}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Video Streaming Dashboard</Text>
      
      <SpatialNavigationNode nodeId="dashboard-content" style={styles.content}>
        <SpatialNavigationScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.videoList}
        >
          {VIDEO_DATA.map((video, index) => (
            <SpatialNavigationNode
              key={video.id}
              nodeId={`video-${video.id}`}
              onFocus={() => setFocusedIndex(index)}
            >
              <VideoCard
                video={video}
                onPress={() => handleVideoPress(video.id)}
                isFocused={focusedIndex === index}
              />
            </SpatialNavigationNode>
          ))}
        </SpatialNavigationScrollView>
      </SpatialNavigationNode>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Use remote control to navigate • Select to play
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 60,
  },
  header: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
  },
  content: {
    flex: 1,
  },
  videoList: {
    paddingHorizontal: 40,
    alignItems: 'center',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    color: '#999',
    fontSize: 16,
  },
});
