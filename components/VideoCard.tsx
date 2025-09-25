import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { SpatialNavigationNode } from 'react-tv-spatial-navigator';

interface VideoCardProps {
  video: {
    id: string;
    title: string;
    description: string;
    duration: string;
    thumbnail: any;
  };
  onPress: () => void;
  isFocused?: boolean;
}

export default function VideoCard({ video, onPress, isFocused }: VideoCardProps) {
  return (
    <SpatialNavigationNode nodeId={`video-card-${video.id}`}>
      <Pressable
        style={({ focused }) => [
          styles.card,
          (isFocused || focused) && styles.focusedCard
        ]}
        onPress={onPress}
      >
        <Image 
          source={video.thumbnail} 
          style={styles.thumbnail}
          contentFit="cover"
          placeholder="https://via.placeholder.com/320x180/333/fff?text=Loading"
        />
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {video.title}
          </Text>
          <Text style={styles.description} numberOfLines={1}>
            {video.description}
          </Text>
          <Text style={styles.duration}>{video.duration}</Text>
        </View>
      </Pressable>
    </SpatialNavigationNode>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 320,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    marginRight: 20,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  focusedCard: {
    borderColor: '#007AFF',
    transform: [{ scale: 1.05 }],
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
  thumbnail: {
    width: '100%',
    height: 180,
    backgroundColor: '#333',
  },
  info: {
    padding: 16,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 8,
  },
  duration: {
    color: '#999',
    fontSize: 12,
  },
});