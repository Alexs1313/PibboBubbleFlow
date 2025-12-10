import {
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import PibboBubbleFlowGradientContainer from '../Ploppocolorflowcmpnts/PibboBubbleFlowGradientContainer';
import PibboBubbleFlowWrap from '../Ploppocolorflowcmpnts/PibboBubbleFlowWrap';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useStore } from '../Ploppocolorflowsstr/pibboBubbleFlowMusicContext';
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
      const checkGameProgress = async () => {
        const isOpenedBubbleLevel = await AsyncStorage.getItem(
          'pibbo_opened_level',
        );
        const bubblePearls = await AsyncStorage.getItem('pibbo_pearls');
        const bubbleExtraLife = await AsyncStorage.getItem('pibbo_extralife');
        const bubbleFreeze = await AsyncStorage.getItem('pibbo_freeze');

        if (
          (!isOpenedBubbleLevel || isOpenedBubbleLevel === '1') &&
          (!bubblePearls || bubblePearls === '0') &&
          (!bubbleExtraLife || bubbleExtraLife === '0') &&
          (!bubbleFreeze || bubbleFreeze === '0')
        ) {
          setIsResetDisabled(true);
        } else {
          setIsResetDisabled(false);
        }
      };

      checkGameProgress();
    }, []),
  );

  const toggleBubbleFlowBgMusic = async musValue => {
    await AsyncStorage.setItem('bubbleflowbgmusic', JSON.stringify(musValue));
    setIsEnabledBubbleFlowBgMusic(musValue);
  };

  const toggleBubbleFlowVibration = async vibValue => {
    await AsyncStorage.setItem('bubbleflowvibration', JSON.stringify(vibValue));
    setIsEnabledBubbleFlowVibration(vibValue);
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

            <View style={[styles.bubbleFlowButtonRow, { marginBottom: 0 }]}>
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
          </View>
        </PibboBubbleFlowGradientContainer>
        <TouchableOpacity
          onPress={() => {
            if (!isResetDisabled) setShowResetModal(true);
          }}
          activeOpacity={0.6}
        >
          <ImageBackground
            source={
              isResetDisabled
                ? require('../../assets/images/resetButtonDisabled.png')
                : require('../../assets/images/resetButton.png')
            }
            style={styles.bubbleflowbtn}
          >
            <Text style={styles.bubbleflowbtntext}>RESET PROGRESS</Text>
          </ImageBackground>
        </TouchableOpacity>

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
                  <TouchableOpacity
                    onPress={() => resetBubbleFlowProgress()}
                    activeOpacity={0.6}
                  >
                    <ImageBackground
                      source={require('../../assets/images/resetButtonConfirm.png')}
                      style={styles.bubbleflowsmallbtn}
                    >
                      <Text style={styles.bubbleflowbtntext}>RESET</Text>
                    </ImageBackground>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setShowResetModal(false)}
                    activeOpacity={0.6}
                  >
                    <ImageBackground
                      source={require('../../assets/images/customShareBtn.png')}
                      style={styles.bubbleflowsmallbtn}
                    >
                      <Text style={styles.bubbleflowbtntext}>CANCEL</Text>
                    </ImageBackground>
                  </TouchableOpacity>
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
  bubbleflowbtntext: {
    fontSize: 24,
    color: '#FFFFFF',
    fontFamily: 'Solway-ExtraBold',
    textAlign: 'center',
  },
  bubbleflowbtn: {
    width: 297,
    height: 82,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bubbleflowsmallbtn: {
    width: 143,
    height: 69,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
});

export default PibboBubbleFlowSettings;
