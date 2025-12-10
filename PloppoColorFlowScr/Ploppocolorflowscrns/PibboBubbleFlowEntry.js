import {
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useStore } from '../Ploppocolorflowsstr/pibboBubbleFlowMusicContext';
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

    const bubbleTrackPath = bubbleFlowTracks[index];

    const newBubbleGameSound = new Sound(
      bubbleTrackPath,
      Sound.MAIN_BUNDLE,
      error => {
        if (error) {
          console.log('Error', error);
          return;
        }

        newBubbleGameSound.play(success => {
          if (success) {
            setBubbleFlowTrackIndex(
              prevIndex => (prevIndex + 1) % bubbleFlowTracks.length,
            );
          } else {
            console.log('Error ');
          }
        });
        setSound(newBubbleGameSound);
      },
    );
  };

  useFocusEffect(
    useCallback(() => {
      loadBubbleFlowBgMusic();
      loadBubbleFlowVibration();
    }, []),
  );

  useEffect(() => {
    const setVolumeGameMusic = async () => {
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

    setVolumeGameMusic();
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
          <Image source={require('../../assets/images/homeLogo.png')} />

          <TouchableOpacity
            onPress={() => {
              navigation.navigate('PibboBubbleFlowLevels');
            }}
            activeOpacity={0.6}
          >
            <ImageBackground
              source={require('../../assets/images/customWelcomBtn.png')}
              style={styles.bubbleflowbtn}
            >
              <Text style={styles.bubbleflowbtntext}>LEVELS</Text>
            </ImageBackground>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('PibboBubbleFlowRules');
            }}
            activeOpacity={0.6}
          >
            <ImageBackground
              source={require('../../assets/images/customWelcomBtn.png')}
              style={styles.bubbleflowbtn}
            >
              <Text style={styles.bubbleflowbtntext}>GAME RULES</Text>
            </ImageBackground>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('PibboBubbleFlowShop');
            }}
            activeOpacity={0.6}
          >
            <ImageBackground
              source={require('../../assets/images/customWelcomBtn.png')}
              style={styles.bubbleflowbtn}
            >
              <Text style={styles.bubbleflowbtntext}>EXCHANGER</Text>
            </ImageBackground>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('PibboBubbleFlowSettings');
            }}
            activeOpacity={0.6}
          >
            <ImageBackground
              source={require('../../assets/images/customWelcomBtn.png')}
              style={styles.bubbleflowbtn}
            >
              <Text style={styles.bubbleflowbtntext}>SETTINGS</Text>
            </ImageBackground>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('PibboBubbleFlowAbout');
            }}
            activeOpacity={0.6}
          >
            <ImageBackground
              source={require('../../assets/images/customWelcomBtn.png')}
              style={styles.bubbleflowbtn}
            >
              <Text style={styles.bubbleflowbtntext}>ABOUT</Text>
            </ImageBackground>
          </TouchableOpacity>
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
  bubbleflowbtntext: {
    fontSize: 24,
    color: '#FFFFFF',
    fontFamily: 'Solway-ExtraBold',
    textAlign: 'center',
  },
  bubbleflowbtn: {
    width: 206,
    height: 87,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PibboBubbleFlowEntry;
