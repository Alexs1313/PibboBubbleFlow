import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ImageBackground,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PibboBubbleFlowWrap from '../Ploppocolorflowcmpnts/PibboBubbleFlowWrap';
import PibboBubbleFlowGradientContainer from '../Ploppocolorflowcmpnts/PibboBubbleFlowGradientContainer';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { bubbleFlowLevelData } from '../Ploppocolorflowcnsts/ploppocolorflowlvls';
const { height } = Dimensions.get('window');

const PibboBubbleFlowLevels = () => {
  const navigation = useNavigation();
  const [bubbleFlowOpenedLevel, setBubbleFlowOpenedLevel] = useState(1);

  useFocusEffect(
    useCallback(() => {
      const loadOpenedLevel = async () => {
        const savedLevelsData = await AsyncStorage.getItem(
          'pibbo_opened_level',
        );
        if (savedLevelsData) setBubbleFlowOpenedLevel(Number(savedLevelsData));
      };
      loadOpenedLevel();
    }, []),
  );

  return (
    <PibboBubbleFlowWrap>
      <View style={styles.bubbleFlowContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.bubbleFlowHeader}
          activeOpacity={0.7}
        >
          <Image source={require('../../assets/images/bubbleflowbck.png')} />
          <Text style={styles.bubbleFlowHeaderText}>LEVELS</Text>
        </TouchableOpacity>

        <View style={styles.bubbleFlowLevelsBox}>
          {[1, 2, 3, 4, 5, 6].map(level => {
            const isLocked = level > bubbleFlowOpenedLevel;

            return (
              <PibboBubbleFlowGradientContainer
                key={level}
                style={styles.bubbleFlowCardContainer}
              >
                {!isLocked ? (
                  <View style={styles.bubbleFlowCard}>
                    <View style={styles.bubbleFlowCardRow}>
                      <Image
                        source={bubbleFlowLevelData[level].bubble}
                        style={styles.bubbleFlowBubble}
                      />

                      <View style={{ width: '65%' }}>
                        <Text style={styles.bubbleFlowTitle}>
                          {bubbleFlowLevelData[level].title}
                        </Text>
                        <Text style={styles.bubbleFlowSubtitle}>
                          {bubbleFlowLevelData[level].text}
                        </Text>
                      </View>
                    </View>

                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('PibboBubbleFlowGame', {
                          level: level,
                        })
                      }
                      activeOpacity={0.6}
                    >
                      <ImageBackground
                        source={require('../../assets/images/customSmallBtn.png')}
                        style={styles.bubbleflowbtn}
                      >
                        <Text style={styles.bubbleflowbtntext}>START</Text>
                      </ImageBackground>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View
                    style={[styles.bubbleFlowCard, styles.bubbleFlowLockedCard]}
                  >
                    <Image
                      source={require('../../assets/images/bubbleflowlock.png')}
                      style={styles.bubbleFlowLockIcon}
                    />
                    <Text style={styles.bubbleFlowLockText}>
                      Complete the previous level to unlock the next one.
                    </Text>
                  </View>
                )}
              </PibboBubbleFlowGradientContainer>
            );
          })}
        </View>
      </View>
    </PibboBubbleFlowWrap>
  );
};

const styles = StyleSheet.create({
  bubbleFlowContainer: {
    flex: 1,
    padding: 16,
    paddingTop: height * 0.09,
    gap: 35,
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
  bubbleFlowLevelsBox: {
    gap: 20,
  },
  bubbleFlowCardContainer: {
    width: '100%',
  },
  bubbleFlowCard: {
    backgroundColor: '#ffffffcc',
    padding: 20,
    borderRadius: 20,
    gap: 12,
  },
  bubbleFlowCardRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  bubbleFlowBubble: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  bubbleFlowTitle: {
    fontSize: 20,
    fontFamily: 'Solway-ExtraBold',
    color: '#570FB8',
    marginBottom: 10,
  },
  bubbleFlowSubtitle: {
    fontSize: 13,
    fontFamily: 'Solway-Medium',
    color: '#570FB8',
    marginBottom: 5,
  },
  bubbleFlowLockedCard: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  bubbleFlowLockIcon: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  bubbleFlowLockText: {
    fontSize: 15,
    color: '#570FB8',
    fontFamily: 'Solway-ExtraBold',
    width: '70%',
  },

  bubbleflowbtntext: {
    fontSize: 24,
    color: '#FFFFFF',
    fontFamily: 'Solway-ExtraBold',
    textAlign: 'center',
  },
  bubbleflowbtn: {
    width: 197,
    height: 66,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
});

export default PibboBubbleFlowLevels;
