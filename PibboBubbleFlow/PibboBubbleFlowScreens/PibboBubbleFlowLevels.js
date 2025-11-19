import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PibboBubbleFlowWrap from '../PibboBubbleFlowComponents/PibboBubbleFlowWrap';
import PibboBubbleFlowGradientContainer from '../PibboBubbleFlowComponents/PibboBubbleFlowGradientContainer';
import PibboBubbleFlowButton from '../PibboBubbleFlowComponents/PibboBubbleFlowButton';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

const { height } = Dimensions.get('window');

const bubbleFlowLevelData = {
  1: {
    bubble: require('../../assets/images/bubbleflowbubble1.png'),
    title: 'Green Bubble – “Pulse”',
    text: 'Pulse is the calmest bubble in the forests. It moves slowly and teaches the rhythm of the flow.',
  },
  2: {
    bubble: require('../../assets/images/bubbleflowbubble2.png'),
    title: 'Purple Bubble - “Plerra”',
    text: 'Plerra appears where silence prevails. They say that it appears at the junction of the world of thoughts and dreams.',
  },
  3: {
    bubble: require('../../assets/images/bubbleflowbubble3.png'),
    title: 'Orange Bubble - “Pyrrha”',
    text: 'Pyrrha is warm and energetic. It brings a light wave and makes you move forward faster.',
  },
  4: {
    bubble: require('../../assets/images/bubbleflowbubble4.png'),
    title: 'Yellow Bubble - “Pelma”',
    text: 'Pelma shines inside like a little sun. It loves order and always helps to find balance.',
  },
  5: {
    bubble: require('../../assets/images/bubbleflowbubble5.png'),
    title: 'Blue Bubble - “Plume”',
    text: 'Plume is born from drops of sky. It is light, cold and calm, like the morning wind.',
  },
  6: {
    bubble: require('../../assets/images/bubbleflowbubble6.png'),
    title: 'Pink Bubble - “Pinara”',
    text: 'Pinara is the rarest. She only appears when the player is already feeling the flow of the game.',
  },
};

const PibboBubbleFlowLevels = () => {
  const navigation = useNavigation();
  const [bubbleFlowOpenedLevel, setBubbleFlowOpenedLevel] = useState(1);

  useFocusEffect(
    useCallback(() => {
      const loadLevel = async () => {
        const saved = await AsyncStorage.getItem('pibbo_opened_level');
        if (saved) setBubbleFlowOpenedLevel(Number(saved));
      };
      loadLevel();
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

                    <PibboBubbleFlowButton
                      btnText="PLAY"
                      onPress={() =>
                        navigation.navigate('PibboBubbleFlowGame', {
                          level: level,
                        })
                      }
                      buttonWidth="100%"
                      buttonHeight={55}
                    />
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
});

export default PibboBubbleFlowLevels;
