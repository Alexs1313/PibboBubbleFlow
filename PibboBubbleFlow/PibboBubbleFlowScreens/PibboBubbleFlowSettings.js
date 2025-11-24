import {
  Dimensions,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import PibboBubbleFlowButton from '../PibboBubbleFlowComponents/PibboBubbleFlowButton';
import PibboBubbleFlowGradientContainer from '../PibboBubbleFlowComponents/PibboBubbleFlowGradientContainer';
import PibboBubbleFlowWrap from '../PibboBubbleFlowComponents/PibboBubbleFlowWrap';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useStore } from '../PibboBubbleFlowMusicStore.js/pibboBubbleFlowMusicContext';
import { useCallback, useState } from 'react';
import { BlurView } from '@react-native-community/blur';

const { height } = Dimensions.get('window');

const PibboBubbleFlowSettings = () => {
  const navigation = useNavigation();
  const [isResetDisabled, setIsResetDisabled] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const {
    isEnabledBubbleFlowBgMusic,
    setIsEnabledBubbleFlowBgMusic,
    isEnabledBubbleFlowVibration,
    setIsEnabledBubbleFlowVibration,
  } = useStore();

  useFocusEffect(
    useCallback(() => {
      const checkProgress = async () => {
        const opened = await AsyncStorage.getItem('pibbo_opened_level');
        const pearls = await AsyncStorage.getItem('pibbo_pearls');
        const lives = await AsyncStorage.getItem('pibbo_extralife');
        const freeze = await AsyncStorage.getItem('pibbo_freeze');

        if (
          (!opened || opened === '1') &&
          (!pearls || pearls === '0') &&
          (!lives || lives === '0') &&
          (!freeze || freeze === '0')
        ) {
          setIsResetDisabled(true);
        } else {
          setIsResetDisabled(false);
        }
      };

      checkProgress();
    }, []),
  );

  const toggleBubbleFlowBgMusic = async value => {
    await AsyncStorage.setItem('bubbleflowbgmusic', JSON.stringify(value));
    setIsEnabledBubbleFlowBgMusic(value);
  };

  const toggleBubbleFlowVibration = async value => {
    await AsyncStorage.setItem('bubbleflowvibration', JSON.stringify(value));
    setIsEnabledBubbleFlowVibration(value);
  };

  const resetBubbleFlowProgress = async () => {
    await AsyncStorage.removeItem('pibbo_opened_level');
    await AsyncStorage.removeItem('pibbo_pearls');
    await AsyncStorage.removeItem('pibbo_extralife');
    await AsyncStorage.removeItem('pibbo_freeze');

    setShowResetModal(false);
    navigation.goBack();
  };

  return (
    <PibboBubbleFlowWrap>
      <View style={styles.bubbleFlowContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
          style={styles.bubbleFlowHeader}
        >
          <Image source={require('../../assets/images/bubbleflowbck.png')} />
          <Text style={styles.bubbleFlowHeaderText}>SETTINGS</Text>
        </TouchableOpacity>

        <Image source={require('../../assets/images/bubbleflowaboutlog.png')} />

        <PibboBubbleFlowGradientContainer>
          <View style={styles.bubbleFlowGradContainer}>
            {Platform.OS === 'ios' && (
              <View style={styles.bubbleFlowButtonRow}>
                <Text style={styles.bubbleFlowSubText}>MUSIC</Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() =>
                    toggleBubbleFlowBgMusic(!isEnabledBubbleFlowBgMusic)
                  }
                >
                  {isEnabledBubbleFlowBgMusic ? (
                    <Image
                      source={require('../../assets/images/bubbleflowonnot.png')}
                    />
                  ) : (
                    <Image
                      source={require('../../assets/images/bubbleflowoffnot.png')}
                    />
                  )}
                </TouchableOpacity>
              </View>
            )}

            <View style={styles.bubbleFlowButtonRow}>
              <Text style={styles.bubbleFlowSubText}>VIBRATION</Text>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() =>
                  toggleBubbleFlowVibration(!isEnabledBubbleFlowVibration)
                }
              >
                {isEnabledBubbleFlowVibration ? (
                  <Image
                    source={require('../../assets/images/bubbleflowonnot.png')}
                  />
                ) : (
                  <Image
                    source={require('../../assets/images/bubbleflowoffnot.png')}
                  />
                )}
              </TouchableOpacity>
            </View>

            <PibboBubbleFlowButton
              btnText={'RESET PROGRESS'}
              onPress={() => {
                if (!isResetDisabled) setShowResetModal(true);
              }}
              buttonWidth="100%"
              buttonHeight={56}
              buttonColors={
                isResetDisabled
                  ? ['#606060', '#606060']
                  : ['#C50000', '#5F0000']
              }
              buttonTextColor={isResetDisabled ? '#FFFFFF75' : '#FFFFFF'}
              disabled={isResetDisabled}
              buttonBorders={
                isResetDisabled
                  ? ['#606060', '#606060']
                  : ['#03F5FE', '#FFFFFF', '#029398']
              }
            />
          </View>
        </PibboBubbleFlowGradientContainer>

        {showResetModal && (
          <View style={styles.bubbleFlowModalOverlay}>
            {Platform.OS === 'ios' && (
              <BlurView
                style={styles.bubbleFlowBlur}
                blurType="dark"
                blurAmount={1}
              />
            )}

            <PibboBubbleFlowGradientContainer containerWidth="90%">
              <View style={styles.bubbleFlowModalContainer}>
                <Text style={styles.bubbleFlowModalTitle}>Reset progress?</Text>

                <View style={styles.bubbleFlowModalButtons}>
                  <PibboBubbleFlowButton
                    btnText="RESET"
                    buttonWidth="45%"
                    buttonHeight={70}
                    onPress={() => resetBubbleFlowProgress()}
                    buttonColors={['#A60000', '#5A0000']}
                    buttonBorders={['#03F5FE', '#FFFFFF', '#029398']}
                    buttonTextColor="#FFFFFF"
                  />

                  <PibboBubbleFlowButton
                    btnText="CANCEL"
                    buttonWidth="45%"
                    buttonHeight={70}
                    onPress={() => setShowResetModal(false)}
                    buttonColors={['#00F2FF', '#7CFF81']}
                    buttonBorders={['#03F5FE', '#FFFFFF', '#029398']}
                    buttonTextColor="#570FB8"
                  />
                </View>
              </View>
            </PibboBubbleFlowGradientContainer>
          </View>
        )}
      </View>
    </PibboBubbleFlowWrap>
  );
};

const styles = StyleSheet.create({
  bubbleFlowContainer: {
    flex: 1,
    alignItems: 'center',
    padding: 23,
    paddingTop: height * 0.09,
    gap: 35,
  },
  bubbleFlowGradContainer: {
    padding: 23,
    paddingBottom: 30,
  },
  bubbleFlowSubText: {
    fontSize: 20,
    color: '#570FB8',
    fontFamily: 'Solway-ExtraBold',
  },
  bubbleFlowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 10,
  },
  bubbleFlowHeaderText: {
    fontSize: 24,
    color: '#fff',
    fontFamily: 'Solway-ExtraBold',
  },
  bubbleFlowButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  bubbleFlowModalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bubbleFlowModalContainer: {
    paddingVertical: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  bubbleFlowModalTitle: {
    fontSize: 28,
    fontFamily: 'Solway-ExtraBold',
    color: '#570FB8',
    marginBottom: 25,
    textAlign: 'center',
  },
  bubbleFlowModalButtons: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  bubbleFlowBlur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});

export default PibboBubbleFlowSettings;
