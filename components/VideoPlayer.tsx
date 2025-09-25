import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';
import { SpatialNavigationNode } from 'react-tv-spatial-navigator';

interface VideoPlayerProps {
  videoSource: any;
  onVideoEnd?: () => void;
}

export default function VideoPlayer({ videoSource, onVideoEnd }: VideoPlayerProps) {
  const [showAd, setShowAd] = useState(true);
  const [adTimeLeft, setAdTimeLeft] = useState(10);
  const [canSkipAd, setCanSkipAd] = useState(false);
  
  // Sample ad video - you can replace with your actual ad
  const adSource = require('../assets/videos/sample_ad.mp4'); // Make sure this file exists
  
  const adPlayer = useVideoPlayer(adSource, (player) => {
    player.loop = false;
    player.muted = false;
  });
  
  const mainPlayer = useVideoPlayer(videoSource, (player) => {
    player.loop = false;
    player.muted = false;
  });

  useEffect(() => {
    if (showAd) {
      // Play ad automatically
      adPlayer.play();
      
      // Start ad countdown
      const interval = setInterval(() => {
        setAdTimeLeft((prev) => {
          if (prev <= 1) {
            setShowAd(false);
            adPlayer.pause();
            mainPlayer.play();
            clearInterval(interval);
            return 0;
          }
          if (prev === 6) {
            setCanSkipAd(true);
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        clearInterval(interval);
      };
    } else {
      // Play main video when ad is skipped/finished
      mainPlayer.play();
    }
  }, [showAd]);

  useEffect(() => {
    // Handle main video end
    const subscription = mainPlayer.addListener('playbackStatusUpdate', (status: any) => {
      if (status.isLoaded && status.didJustFinish) {
        onVideoEnd?.();
      }
    });

    return () => {
      subscription?.remove();
      adPlayer.release();
      mainPlayer.release();
    };
  }, [mainPlayer, adPlayer, onVideoEnd]);

  const skipAd = () => {
    if (canSkipAd) {
      setShowAd(false);
      adPlayer.pause();
    }
  };

  if (showAd) {
    return (
      <View style={styles.container}>
        <VideoView
          style={styles.video}
          player={adPlayer}
          allowsFullscreen={false}
          allowsPictureInPicture={false}
        />
        <View style={styles.adOverlay}>
          <View style={styles.adInfo}>
            <Text style={styles.adText}>Advertisement</Text>
            <Text style={styles.adTimer}>{adTimeLeft}s</Text>
          </View>
          {canSkipAd && (
            <SpatialNavigationNode nodeId="skip-ad-button">
              <Pressable 
                style={({ focused }) => [
                  styles.skipButton,
                  focused && styles.skipButtonFocused
                ]} 
                onPress={skipAd}
              >
                <Text style={styles.skipText}>Skip Ad</Text>
              </Pressable>
            </SpatialNavigationNode>
          )}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <VideoView
        style={styles.video}
        player={mainPlayer}
        allowsFullscreen={true}
        allowsPictureInPicture={false}
        nativeControls={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  video: {
    flex: 1,
  },
  adOverlay: {
    position: 'absolute',
    top: 40,
    right: 40,
    alignItems: 'flex-end',
  },
  adInfo: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 12,
  },
  adText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
  },
  adTimer: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 4,
  },
  skipButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  skipButtonFocused: {
    backgroundColor: '#007AFF',
    borderColor: '#fff',
  },
  skipText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 14,
  },
});