import {
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import PibboBubbleFlowButton from '../PibboBubbleFlowComponents/PibboBubbleFlowButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useStore } from '../PibboBubbleFlowMusicStore.js/pibboBubbleFlowMusicContext';
import { useCallback, useEffect, useState } from 'react';
import Sound from 'react-native-sound';

const { height } = Dimensions.get('window');

const PibboBubbleFlowEntry = () => {
  const navigation = useNavigation();
  const [bubbleFlowTrackIndex, setBubbleFlowTrackIndex] = useState(0);
  const {
    isEnabledBubbleFlowBgMusic,
    setIsEnabledBubbleFlowBgMusic,
    setIsEnabledBubbleFlowVibration,
  } = useStore();
  const [sound, setSound] = useState(null);
  const bubbleFlowTracks = [
    'super-splendid-story-252071.mp3',
    'super-splendid-story-252071.mp3',
  ];

  useEffect(() => {
    playBubbleFlowTrack(bubbleFlowTrackIndex);

    return () => {
      if (sound) {
        sound.stop(() => {
          sound.release();
        });
      }
    };
  }, [bubbleFlowTrackIndex]);

  const playBubbleFlowTrack = index => {
    if (sound) {
      sound.stop(() => {
        sound.release();
      });
    }

    const trackPath = bubbleFlowTracks[index];

    const newPartyDareSound = new Sound(trackPath, Sound.MAIN_BUNDLE, error => {
      if (error) {
        console.log('Error', error);
        return;
      }

      newPartyDareSound.play(success => {
        if (success) {
          setBubbleFlowTrackIndex(
            prevIndex => (prevIndex + 1) % bubbleFlowTracks.length,
          );
        } else {
          console.log('Error ');
        }
      });
      setSound(newPartyDareSound);
    });
  };

  useFocusEffect(
    useCallback(() => {
      loadBubbleFlowBgMusic();
      loadBubbleFlowVibration();
    }, []),
  );

  useEffect(() => {
    const setVolumeMusic = async () => {
      try {
        const bubbleFlowMusicValue = await AsyncStorage.getItem(
          'bubbleflowbgmusic',
        );

        const isBubbleFlowMusicOn = JSON.parse(bubbleFlowMusicValue);
        setIsEnabledBubbleFlowBgMusic(isBubbleFlowMusicOn);
        if (sound) {
          sound.setVolume(isBubbleFlowMusicOn ? 1 : 0);
        }
      } catch (error) {
        console.error('Error', error);
      }
    };

    setVolumeMusic();
  }, [sound]);

  useEffect(() => {
    if (sound) {
      sound.setVolume(isEnabledBubbleFlowBgMusic ? 1 : 0);
    }
  }, [isEnabledBubbleFlowBgMusic]);

  const loadBubbleFlowBgMusic = async () => {
    try {
      const bubbleFlowMusicValue = await AsyncStorage.getItem(
        'bubbleflowbgmusic',
      );

      const isBubbleFlowMusicOn = JSON.parse(bubbleFlowMusicValue);
      setIsEnabledBubbleFlowBgMusic(isBubbleFlowMusicOn);
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const loadBubbleFlowVibration = async () => {
    try {
      const bubbleFlowVibrationValue = await AsyncStorage.getItem(
        'bubbleflowvibration',
      );
      if (bubbleFlowVibrationValue !== null) {
        const isBubbleFlowVibrationOn = JSON.parse(bubbleFlowVibrationValue);
        setIsEnabledBubbleFlowVibration(isBubbleFlowVibrationOn);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/images/bubbleflowbghome.png')}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.bubbleflowContainer}>
          <Image
            source={require('../../assets/images/bubbleflowhomelogo.png')}
          />

          <PibboBubbleFlowButton
            btnText={'levels'}
            onPress={() => {
              navigation.navigate('PibboBubbleFlowLevels');
            }}
          />
          <PibboBubbleFlowButton
            btnText={'GAME RULES'}
            onPress={() => {
              navigation.navigate('PibboBubbleFlowRules');
            }}
          />
          <PibboBubbleFlowButton
            btnText={'shop'}
            onPress={() => {
              navigation.navigate('PibboBubbleFlowShop');
            }}
          />
          <PibboBubbleFlowButton
            btnText={'settings'}
            onPress={() => {
              navigation.navigate('PibboBubbleFlowSettings');
            }}
          />
          <PibboBubbleFlowButton
            btnText={'about'}
            onPress={() => {
              navigation.navigate('PibboBubbleFlowAbout');
            }}
          />
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bubbleflowContainer: {
    flex: 1,
    alignItems: 'center',
    padding: 23,
    paddingTop: height * 0.08,
    gap: 20,
  },
});

export default PibboBubbleFlowEntry;
