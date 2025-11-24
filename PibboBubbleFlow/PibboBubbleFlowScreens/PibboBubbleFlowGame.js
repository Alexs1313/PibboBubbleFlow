import React, { useState, useEffect, useCallback } from 'react';

import PibboBubbleFlowButton from '../PibboBubbleFlowComponents/PibboBubbleFlowButton';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Vibration,
  ImageBackground,
  Animated,
  Easing,
  Platform,
  Share,
  Alert,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PibboBubbleFlowGradientContainer from '../PibboBubbleFlowComponents/PibboBubbleFlowGradientContainer';
import { useStore } from '../PibboBubbleFlowMusicStore.js/pibboBubbleFlowMusicContext';
import Orientation from 'react-native-orientation-locker';
import { BlurView } from '@react-native-community/blur';
import {
  bubbleFlowLevelTimers,
  bubbleFlowNeededCount,
  bubbleFlowLevelBackgrounds,
  bubbleFlowLevelBubbles,
  bubbleFlowPearlBubble,
  bubbleFlowBadBubble,
  bubbleFlowStaticHeart,
  bubbleFlowStaticHeartGray,
  bubbleFlowStaticClock,
} from '../PibboBubbleFlowData.js/pibboBubbleFlowGameData';

const { height, width } = Dimensions.get('window');

const PibboBubbleFlowGame = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const level = route.params?.level || 1;
  const [bubbleFlowLives, setBubbleFlowLives] = useState(3);
  const [bubbleFlowPearls, setBubbleFlowPearls] = useState(0);
  const [bubbleFlowLevelPearls, setBubbleFlowLevelPearls] = useState(0);
  const [bubbleFlowExtraLives, setBubbleFlowExtraLives] = useState(0);
  const [bubbleFlowFreezeItems, setBubbleFlowFreezeItems] = useState(0);
  const [bubbleFlowTimer, setBubbleFlowTimer] = useState(
    bubbleFlowLevelTimers[level],
  );
  const [bubbleFlowGoodCount, setBubbleFlowGoodCount] = useState(0);
  const [bubbleFlowTargets, setBubbleFlowTargets] = useState([]);
  const [bubbleFlowGameOver, setBubbleFlowGameOver] = useState(false);
  const [bubbleFlowWin, setBubbleFlowWin] = useState(false);
  const [bubbleFlowPaused, setBubbleFlowPaused] = useState(false);
  const { isEnabledBubbleFlowVibration } = useStore();

  useFocusEffect(
    useCallback(() => {
      Orientation.lockToPortrait();
      return () => Orientation.unlockAllOrientations();
    }, []),
  );

  useEffect(() => {
    const loadData = async () => {
      const savedPearls = await AsyncStorage.getItem('pibbo_pearls');
      if (savedPearls) setBubbleFlowPearls(Number(savedPearls));

      const savedLives = await AsyncStorage.getItem('pibbo_extralife');
      if (savedLives) setBubbleFlowExtraLives(Number(savedLives));

      const savedFreeze = await AsyncStorage.getItem('pibbo_freeze');
      if (savedFreeze) setBubbleFlowFreezeItems(Number(savedFreeze));
    };

    loadData();
  }, []);

  useEffect(() => {
    if (bubbleFlowPaused || bubbleFlowGameOver || bubbleFlowWin) return;

    const interval = setInterval(() => {
      setBubbleFlowTimer(t => {
        if (t === 1) setBubbleFlowGameOver(true);
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [bubbleFlowPaused, bubbleFlowGameOver, bubbleFlowWin]);

  useEffect(() => {
    if (bubbleFlowPaused || bubbleFlowGameOver || bubbleFlowWin) return;

    let spawnSpeed = 500;
    if (level >= 4) spawnSpeed = 400;
    if (level >= 6) spawnSpeed = 300;

    const spawnInterval = setInterval(bubbleFlowSpawnBubble, spawnSpeed);
    return () => clearInterval(spawnInterval);
  }, [bubbleFlowPaused, bubbleFlowGameOver, bubbleFlowWin]);

  const bubbleFlowSpawnBubble = () => {
    const id = Math.random().toString();
    const animatedY = new Animated.Value(-120);

    const bubbleFlowSizes = [75, 90, 110];
    const bubbleFlowSize =
      bubbleFlowSizes[Math.floor(Math.random() * bubbleFlowSizes.length)];

    const scale = new Animated.Value(0);
    const randomX = Math.random() * (width - bubbleFlowSize - 10);

    let type;
    const chance = Math.random();
    if (chance < 0.8) type = 'good';
    else if (chance < 0.93) type = 'pearl';
    else type = 'bad';

    const bubble = {
      id,
      x: randomX,
      y: animatedY,
      scale,
      type,
      size: bubbleFlowSize,
      image:
        type === 'good'
          ? bubbleFlowLevelBubbles[level]
          : type === 'pearl'
          ? bubbleFlowPearlBubble
          : bubbleFlowBadBubble,
    };

    setBubbleFlowTargets(prev => [...prev, bubble]);

    Animated.spring(scale, {
      toValue: 1,
      speed: 4,
      bounciness: 14,
      useNativeDriver: false,
    }).start();

    Animated.timing(animatedY, {
      toValue: height + 120,
      duration: 2500,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start(() => bubbleFlowRemoveBubble(id));
  };

  const bubbleFlowRemoveBubble = id => {
    setBubbleFlowTargets(prev => prev.filter(b => b.id !== id));
  };

  const bubbleFlowOnTapBubble = (id, type) => {
    bubbleFlowRemoveBubble(id);

    if (type === 'good') {
      setBubbleFlowGoodCount(c => {
        const newVal = c + 1;
        if (newVal >= bubbleFlowNeededCount[level]) setBubbleFlowWin(true);
        return newVal;
      });
    }

    if (type === 'pearl') {
      setBubbleFlowLevelPearls(p => p + 1);
    }

    if (type === 'bad') {
      if (isEnabledBubbleFlowVibration) Vibration.vibrate(200);
      setBubbleFlowLives(l => {
        const newVal = l - 1;
        if (newVal <= 0) setBubbleFlowGameOver(true);
        return newVal;
      });
    }
  };

  const bubbleFlowUseExtraLife = async () => {
    if (bubbleFlowExtraLives > 0 && bubbleFlowLives < 3) {
      const newVal = bubbleFlowExtraLives - 1;
      setBubbleFlowExtraLives(newVal);
      setBubbleFlowLives(l => l + 1);
      await AsyncStorage.setItem('pibbo_extralife', String(newVal));
    }
  };

  const bubbleFlowUseFreeze = async () => {
    if (bubbleFlowFreezeItems > 0) {
      const newVal = bubbleFlowFreezeItems - 1;
      setBubbleFlowFreezeItems(newVal);
      await AsyncStorage.setItem('pibbo_freeze', String(newVal));
      setBubbleFlowTimer(t => t + 3);
    }
  };

  const bubbleFlowRestartLevel = () => {
    setBubbleFlowPaused(false);
    setBubbleFlowGameOver(false);
    setBubbleFlowWin(false);

    setBubbleFlowLives(3);
    setBubbleFlowGoodCount(0);
    setBubbleFlowLevelPearls(0);
    setBubbleFlowTimer(bubbleFlowLevelTimers[level]);
    setBubbleFlowTargets([]);
  };

  useEffect(() => {
    if (!bubbleFlowWin) return;

    const totalPearls = bubbleFlowPearls + bubbleFlowLevelPearls;

    // сначала сохраняем в AsyncStorage — это асинхронно и не влияет на рендер
    AsyncStorage.setItem('pibbo_pearls', String(totalPearls));
    AsyncStorage.setItem('pibbo_opened_level', String(level + 1));

    // обновляем лишь один раз
    setBubbleFlowPearls(totalPearls);
  }, [bubbleFlowWin]);

  const bubbleFlowHandleShareResult = async () => {
    try {
      await Share.share({
        message: `I just completed level ${level} in Pibbo Bubble Flow! Can you beat my score?`,
      });
    } catch (error) {
      Alert.alert(error.message);
    }
  };

  return (
    <ImageBackground
      source={bubbleFlowLevelBackgrounds[level]}
      style={styles.bubbleFlowBackground}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.bubbleFlowTopBar}>
          <PibboBubbleFlowGradientContainer
            containerWidth={43}
            borders={7}
            innerBorders={5}
            colors={['#03F5FE', '#FFFFFF', '#029398']}
          >
            <TouchableOpacity
              onPress={() => setBubbleFlowPaused(true)}
              style={styles.bubbleFlowPauseButton}
            >
              <Image
                source={require('../../assets/images/bubbleflowpause.png')}
                style={styles.bubbleFlowPauseIcon}
              />
            </TouchableOpacity>
          </PibboBubbleFlowGradientContainer>

          <PibboBubbleFlowGradientContainer
            containerWidth={'43%'}
            borders={7}
            propStyle={styles.bubbleFlowCounterProp}
            innerBorders={5}
            colors={['#03F5FE', '#FFFFFF', '#029398']}
          >
            <View style={styles.bubbleFlowCounterContainer}>
              <View style={styles.bubbleFlowRow}>
                <Image
                  source={bubbleFlowLevelBubbles[level]}
                  style={styles.bubbleFlowSmallIcon}
                />
                <Text style={styles.bubbleFlowCounterText}>
                  {bubbleFlowGoodCount}\{bubbleFlowNeededCount[level]}
                </Text>
              </View>
              <View style={styles.bubbleFlowRow}>
                <Image
                  source={bubbleFlowPearlBubble}
                  style={styles.bubbleFlowSmallIcon}
                />
                <Text style={styles.bubbleFlowCounterText}>
                  {bubbleFlowLevelPearls}
                </Text>
              </View>
            </View>
          </PibboBubbleFlowGradientContainer>

          <PibboBubbleFlowGradientContainer
            containerWidth={'30%'}
            propStyle={styles.bubbleFlowLivesProp}
            borders={7}
            innerBorders={5}
            colors={['#03F5FE', '#FFFFFF', '#029398']}
          >
            <View style={styles.bubbleFlowLivesContainer}>
              <View style={styles.bubbleFlowRow}>
                {[1, 2, 3].map(i => (
                  <Image
                    key={i}
                    source={
                      bubbleFlowLives >= i
                        ? require('../../assets/images/bubbleflowheart.png')
                        : require('../../assets/images/bubbleflowheartempt.png')
                    }
                    style={styles.bubbleFlowLifeIcon}
                  />
                ))}
              </View>
            </View>
          </PibboBubbleFlowGradientContainer>
        </View>

        <PibboBubbleFlowGradientContainer
          containerWidth={'30%'}
          borders={7}
          innerBorders={5}
          colors={['#03F5FE', '#FFFFFF', '#029398']}
        >
          <View style={styles.bubbleFlowTimerContainer}>
            <Text style={styles.bubbleFlowTimerText}>
              {bubbleFlowTimer < 10
                ? `00:0${bubbleFlowTimer}`
                : `00:${bubbleFlowTimer}`}
            </Text>
          </View>
        </PibboBubbleFlowGradientContainer>

        <View style={styles.bubbleFlowGameArea}>
          {bubbleFlowTargets.map(b => (
            <Animated.View
              key={b.id}
              style={[
                styles.bubbleFlowAnimatedBubble,
                {
                  left: b.x,
                  transform: [{ translateY: b.y }, { scale: b.scale }],
                },
              ]}
            >
              <TouchableOpacity
                onPress={() => bubbleFlowOnTapBubble(b.id, b.type)}
              >
                <Image
                  source={b.image}
                  style={[
                    styles.bubbleFlowBubbleImage,
                    { width: b.size, height: b.size },
                  ]}
                />
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        <View style={styles.bubbleFlowBottomBar}>
          <View style={styles.bubbleFlowBottomItem}>
            <TouchableOpacity onPress={bubbleFlowUseExtraLife}>
              <Image
                source={
                  bubbleFlowExtraLives > 0
                    ? bubbleFlowStaticHeart
                    : bubbleFlowStaticHeartGray
                }
                style={styles.bubbleFlowBottomIcon}
              />
            </TouchableOpacity>
            <ImageBackground
              source={require('../../assets/images/bubbleflowtimeellips.png')}
              style={styles.ellipse}
            >
              <Text style={styles.bubbleFlowBottomCount}>
                {bubbleFlowExtraLives}
              </Text>
            </ImageBackground>
          </View>

          <View style={styles.bubbleFlowBottomItemFreeze}>
            <TouchableOpacity onPress={bubbleFlowUseFreeze}>
              <Image
                source={bubbleFlowStaticClock}
                style={styles.bubbleFlowBottomIcon}
              />
            </TouchableOpacity>

            <ImageBackground
              source={require('../../assets/images/bubbleflowtimeellips.png')}
              style={styles.bubbleFlowFreezeEllipse}
            >
              <Text style={styles.bubbleFlowBottomCount}>
                {bubbleFlowFreezeItems}
              </Text>
            </ImageBackground>
          </View>
        </View>

        {bubbleFlowPaused && !bubbleFlowGameOver && !bubbleFlowWin && (
          <View style={styles.modalWrap}>
            {Platform.OS === 'ios' && (
              <BlurView style={styles.blur} blurType="dark" blurAmount={1} />
            )}
            <PibboBubbleFlowGradientContainer containerWidth="90%">
              <View style={styles.modalBox}>
                <Text style={styles.modalText}>PAUSE</Text>

                <PibboBubbleFlowButton
                  btnText="CONTINUE"
                  onPress={() => setBubbleFlowPaused(false)}
                  buttonWidth="63%"
                  buttonHeight={70}
                />

                <PibboBubbleFlowButton
                  btnText="RESTART"
                  onPress={bubbleFlowRestartLevel}
                  buttonWidth="63%"
                  buttonHeight={70}
                />
              </View>
            </PibboBubbleFlowGradientContainer>
            <View style={styles.bubbleFlowModalHomeSpacer} />
            <PibboBubbleFlowButton
              btnText="HOME"
              onPress={() => navigation.popToTop()}
              buttonWidth="48%"
              buttonHeight={70}
            />
          </View>
        )}

        {bubbleFlowGameOver && (
          <View style={[styles.modalWrap, styles.bubbleFlowGameOverWrap]}>
            {Platform.OS === 'ios' && (
              <BlurView style={styles.blur} blurType="dark" blurAmount={1} />
            )}
            <PibboBubbleFlowGradientContainer containerWidth="90%">
              <View style={styles.modalBox}>
                <Text style={styles.modalText}>
                  You failed the level, try again!
                </Text>

                <PibboBubbleFlowButton
                  btnText="TRY AGAIN"
                  onPress={bubbleFlowRestartLevel}
                  buttonWidth="60%"
                  buttonHeight={70}
                />
              </View>
            </PibboBubbleFlowGradientContainer>
            <View style={styles.bubbleFlowGameOverHomeSpacer} />
            <PibboBubbleFlowButton
              btnText="HOME"
              onPress={() => navigation.goBack()}
              buttonWidth="46%"
              buttonHeight={70}
            />
          </View>
        )}

        {bubbleFlowWin && (
          <View style={styles.modalWrap}>
            {Platform.OS === 'ios' && (
              <BlurView style={styles.blur} blurType="dark" blurAmount={1} />
            )}
            <PibboBubbleFlowGradientContainer containerWidth="90%">
              <View style={styles.modalBox}>
                <Text style={styles.modalText}>Well done!</Text>
                <Text style={styles.modalSubText}>
                  Share your achievement with your friends!
                </Text>
                <View style={styles.bubbleFlowShareRow}>
                  <PibboBubbleFlowButton
                    btnText="SHARE"
                    onPress={bubbleFlowHandleShareResult}
                    buttonWidth="42%"
                    buttonColors={['#FC5EB6', '#D058D0', '#944DD4', '#3B43CB']}
                    buttonHeight={70}
                    buttonTextColor="#fff"
                  />
                  <PibboBubbleFlowButton
                    btnText="LEVELS"
                    onPress={() => navigation.goBack()}
                    buttonWidth="42%"
                    buttonHeight={70}
                  />
                </View>
              </View>
            </PibboBubbleFlowGradientContainer>
            <View style={styles.bubbleFlowWinHomeSpacer} />
            <PibboBubbleFlowButton
              btnText="Home"
              onPress={() => navigation.popToTop()}
              buttonWidth="42%"
              buttonHeight={70}
            />
          </View>
        )}
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bubbleFlowBackground: {
    flex: 1,
  },
  bubbleFlowTopBar: {
    marginTop: 80,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    gap: 20,
  },
  bubbleFlowPauseButton: {
    height: 43,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bubbleFlowPauseIcon: {
    resizeMode: 'contain',
  },
  bubbleFlowCounterProp: {
    flex: 1,
  },
  bubbleFlowCounterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 43,
    paddingHorizontal: 10,
  },
  bubbleFlowLivesProp: {
    flex: 1,
  },
  bubbleFlowLivesContainer: {
    height: 42,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubbleFlowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bubbleFlowSmallIcon: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
  bubbleFlowCounterText: {
    fontSize: 13,
    color: '#570FB8',
    fontFamily: 'Solway-Medium',
  },
  bubbleFlowTimerContainer: {
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubbleFlowTimerText: {
    fontSize: 20,
    color: '#570FB8',
    fontFamily: 'Solway-Medium',
  },
  bubbleFlowGameArea: {
    flex: 1,
  },
  bubbleFlowAnimatedBubble: {
    position: 'absolute',
    top: 0,
  },
  bubbleFlowBubbleImage: {
    resizeMode: 'contain',
  },
  bubbleFlowBottomBar: {
    position: 'absolute',
    bottom: 15,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  bubbleFlowBottomItem: {
    alignItems: 'center',
  },
  bubbleFlowBottomItemFreeze: {
    alignItems: 'center',
    bottom: 8,
  },
  bubbleFlowBottomIcon: {
    width: 55,
    height: 55,
    resizeMode: 'contain',
  },
  bubbleFlowBottomCount: {
    fontSize: 16,
    color: '#570FB8',
    fontFamily: 'Solway-Medium',
  },
  bubbleFlowLifeIcon: {
    width: 24,
    height: 24,
  },
  modalWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    height,
    width,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000066',
  },
  modalBox: {
    width: '100%',
    padding: 20,
    gap: 20,
    paddingBottom: 35,
  },
  modalText: {
    fontSize: 28,
    color: '#570FB8',
    fontFamily: 'Solway-ExtraBold',
    textAlign: 'center',
  },
  modalSubText: {
    fontSize: 15,
    color: '#570FB8',
    fontFamily: 'Solway-Medium',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  ellipse: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    right: -5,
  },
  bubbleFlowFreezeEllipse: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 8,
    right: -5,
  },
  bubbleFlowModalHomeSpacer: {
    height: 30,
  },
  bubbleFlowGameOverWrap: {
    backgroundColor: '#f20202a2',
  },
  bubbleFlowGameOverHomeSpacer: {
    height: 20,
  },
  bubbleFlowShareRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
    justifyContent: 'center',
  },
  bubbleFlowWinHomeSpacer: {
    height: 20,
  },
});

export default PibboBubbleFlowGame;
