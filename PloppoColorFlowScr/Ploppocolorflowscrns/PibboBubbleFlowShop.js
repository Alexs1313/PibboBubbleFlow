import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PibboBubbleFlowWrap from '../Ploppocolorflowcmpnts/PibboBubbleFlowWrap';
import PibboBubbleFlowGradientContainer from '../Ploppocolorflowcmpnts/PibboBubbleFlowGradientContainer';
import { useNavigation } from '@react-navigation/native';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ImageBackground,
} from 'react-native';

const { height } = Dimensions.get('window');

const bubbleFlowPearlIcon = require('../../assets/images/bubbleflowpearl.png');
const bubbleFlowHeartIcon = require('../../assets/images/bubbleflowheart.png');
const bubbleFlowClockIcon = require('../../assets/images/bubbleflowqclock.png');

const PibboBubbleFlowShop = () => {
  const navigation = useNavigation();
  const [bubbleFlowPearls, setBubbleFlowPearls] = useState(0);
  const [bubbleFlowExtraLives, setBubbleFlowExtraLives] = useState(0);
  const [bubbleFlowFreezeCount, setBubbleFlowFreezeCount] = useState(0);

  useEffect(() => {
    const loadSavedData = async () => {
      const savedPearls = await AsyncStorage.getItem('pibbo_pearls');
      const savedLives = await AsyncStorage.getItem('pibbo_extralife');
      const savedFreeze = await AsyncStorage.getItem('pibbo_freeze');

      if (savedPearls) setBubbleFlowPearls(Number(savedPearls));
      if (savedLives) setBubbleFlowExtraLives(Number(savedLives));
      if (savedFreeze) setBubbleFlowFreezeCount(Number(savedFreeze));
    };

    loadSavedData();
  }, []);

  const bubbleFlowSaveAll = async (p, l, f) => {
    await AsyncStorage.setItem('pibbo_pearls', String(p));
    await AsyncStorage.setItem('pibbo_extralife', String(l));
    await AsyncStorage.setItem('pibbo_freeze', String(f));
  };

  const bubbleFlowBuyLife = () => {
    if (bubbleFlowPearls >= 5) {
      const newPearls = bubbleFlowPearls - 5;
      const newLives = bubbleFlowExtraLives + 1;

      setBubbleFlowPearls(newPearls);
      setBubbleFlowExtraLives(newLives);
      bubbleFlowSaveAll(newPearls, newLives, bubbleFlowFreezeCount);
    }
  };

  const bubbleFlowBuyFreeze = () => {
    if (bubbleFlowPearls >= 7) {
      const newBubblePearls = bubbleFlowPearls - 7;
      const newBubbleFreeze = bubbleFlowFreezeCount + 1;

      setBubbleFlowPearls(newBubblePearls);
      setBubbleFlowFreezeCount(newBubbleFreeze);
      bubbleFlowSaveAll(newBubblePearls, bubbleFlowExtraLives, newBubbleFreeze);
    }
  };

  return (
    <PibboBubbleFlowWrap>
      <View style={styles.bubbleFlowContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.bubbleFlowHeader}
          activeOpacity={0.7}
        >
          <Image source={require('../../assets/images/bubbleflowbck.png')} />
          <Text style={styles.bubbleFlowHeaderText}>SHOP</Text>
        </TouchableOpacity>

        <View style={styles.bubbleFlowBalanceBox}>
          <Text style={styles.bubbleFlowBalanceLabel}>YOU HAVE:</Text>

          <PibboBubbleFlowGradientContainer
            containerWidth={'35%'}
            borders={7}
            propStyle={{ flex: 1 }}
            innerBorders={5}
            colors={['#03F5FE', '#FFFFFF', '#029398']}
          >
            <View style={styles.bubbleFlowBalanceInner}>
              <Text style={styles.bubbleFlowBalanceText}>
                {bubbleFlowPearls}
              </Text>
              <Image
                source={bubbleFlowPearlIcon}
                style={styles.bubbleFlowPearlIcon}
              />
            </View>
          </PibboBubbleFlowGradientContainer>
        </View>

        <PibboBubbleFlowGradientContainer
          colors={['#03F5FE', '#FFFFFF', '#029398']}
        >
          <View style={styles.bubbleFlowCard}>
            <View style={styles.bubbleFlowCardRow}>
              <Image
                source={bubbleFlowHeartIcon}
                style={styles.bubbleFlowCardIcon}
              />
              <View style={{ width: '65%' }}>
                <Text style={styles.bubbleFlowTitle}>Extra life</Text>
                <Text style={styles.bubbleFlowSubtitle}>
                  Restores one lost life during the game.
                </Text>

                <View style={styles.bubbleFlowPriceRow}>
                  <Text style={styles.bubbleFlowPrice}>5</Text>
                  <Image
                    source={bubbleFlowPearlIcon}
                    style={styles.bubbleFlowPriceIcon}
                  />
                </View>
              </View>
            </View>

            <TouchableOpacity
              onPress={bubbleFlowBuyLife}
              disabled={bubbleFlowPearls < 5}
              activeOpacity={0.6}
            >
              <ImageBackground
                source={
                  bubbleFlowPearls < 5
                    ? require('../../assets/images/exchangeButtonDisabled.png')
                    : require('../../assets/images/exchangeButton.png')
                }
                style={styles.bubbleflowbtn}
              >
                <Text style={styles.bubbleflowbtntext}>EXCHANGE</Text>
              </ImageBackground>
            </TouchableOpacity>
          </View>
        </PibboBubbleFlowGradientContainer>

        <PibboBubbleFlowGradientContainer
          colors={['#03F5FE', '#FFFFFF', '#029398']}
        >
          <View style={styles.bubbleFlowCard}>
            <View style={styles.bubbleFlowCardRow}>
              <Image
                source={bubbleFlowClockIcon}
                style={styles.bubbleFlowCardIcon}
              />
              <View style={{ width: '65%' }}>
                <Text style={styles.bubbleFlowTitle}>Extra life</Text>
                <Text style={styles.bubbleFlowSubtitle}>
                  Restores one lost life during the game.
                </Text>

                <View style={styles.bubbleFlowPriceRow}>
                  <Text style={styles.bubbleFlowPrice}>7</Text>
                  <Image
                    source={bubbleFlowPearlIcon}
                    style={styles.bubbleFlowPriceIcon}
                  />
                </View>
              </View>
            </View>

            <TouchableOpacity
              onPress={bubbleFlowBuyFreeze}
              disabled={bubbleFlowPearls < 7}
              activeOpacity={0.6}
            >
              <ImageBackground
                source={
                  bubbleFlowPearls < 7
                    ? require('../../assets/images/exchangeButtonDisabled.png')
                    : require('../../assets/images/exchangeButton.png')
                }
                style={styles.bubbleflowbtn}
              >
                <Text style={styles.bubbleflowbtntext}>EXCHANGE</Text>
              </ImageBackground>
            </TouchableOpacity>
          </View>
        </PibboBubbleFlowGradientContainer>
      </View>
    </PibboBubbleFlowWrap>
  );
};

const styles = StyleSheet.create({
  bubbleFlowContainer: {
    flex: 1,
    padding: 23,
    paddingTop: height * 0.09,
    gap: 25,
  },
  bubbleFlowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  bubbleFlowHeaderText: {
    fontSize: 24,
    color: '#fff',
    fontFamily: 'Solway-ExtraBold',
  },
  bubbleFlowBalanceBox: {
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  bubbleFlowBalanceLabel: {
    fontSize: 16,
    fontFamily: 'Solway-Medium',
    color: '#fff',
  },
  bubbleFlowBalanceInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    justifyContent: 'center',
    padding: 10,
    paddingVertical: 14,
  },
  bubbleFlowBalanceText: {
    fontSize: 28,
    fontFamily: 'Solway-Medium',
    color: '#570FB8',
  },
  bubbleFlowPearlIcon: {
    width: 34,
    height: 34,
    resizeMode: 'contain',
  },
  bubbleFlowCard: {
    backgroundColor: '#ffffffcc',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    gap: 10,
  },
  bubbleFlowCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  bubbleFlowCardIcon: {
    width: 110,
    height: 100,
    resizeMode: 'contain',
  },
  bubbleFlowTitle: {
    fontSize: 22,
    fontFamily: 'Solway-ExtraBold',
    color: '#570FB8',
    marginBottom: 8,
  },
  bubbleFlowSubtitle: {
    fontSize: 13,
    fontFamily: 'Solway-Medium',
    color: '#570FB8',
    marginBottom: 8,
  },
  bubbleFlowPrice: {
    fontSize: 32,
    fontFamily: 'Solway-Medium',
    color: '#570FB8',
  },
  bubbleFlowPriceIcon: {
    width: 34,
    height: 34,
  },
  bubbleFlowPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  bubbleflowbtntext: {
    fontSize: 24,
    color: '#FFFFFF',
    fontFamily: 'Solway-ExtraBold',
    textAlign: 'center',
  },
  bubbleflowbtn: {
    width: 327,
    height: 71,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PibboBubbleFlowShop;
