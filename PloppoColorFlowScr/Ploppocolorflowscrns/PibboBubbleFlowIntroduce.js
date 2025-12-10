import {
  Dimensions,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import PibboBubbleFlowGradientContainer from '../Ploppocolorflowcmpnts/PibboBubbleFlowGradientContainer';

const { height } = Dimensions.get('window');

const bubbleFlowIntroduceBgs = [
  require('../../assets/images/bgwelcomeFirst.png'),
  require('../../assets/images/bgwelcomeSecond.png'),
  require('../../assets/images/bgwelcomeThird.png'),
];

const PibboBubbleFlowIntroduce = () => {
  const [currentBubbleSlide, setCurrentBubbleSlide] = useState(0);
  const navigation = useNavigation();

  const handleNextBubbleSlide = () => {
    currentBubbleSlide < 2
      ? setCurrentBubbleSlide(currentBubbleSlide + 1)
      : navigation.replace('PibboBubbleFlowEntry');
  };

  return (
    <ImageBackground
      source={bubbleFlowIntroduceBgs[currentBubbleSlide]}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.bubbleflowContainer}>
          <PibboBubbleFlowGradientContainer>
            <View style={styles.bubbleflowgradcontainer}>
              <Text style={styles.bubbleflowtext}>
                {currentBubbleSlide === 0
                  ? 'Catch your flow'
                  : currentBubbleSlide === 1
                  ? 'Unlock levels'
                  : 'Special bubbles help'}
              </Text>
              <Text style={styles.bubbleflowsubtext}>
                {currentBubbleSlide === 0
                  ? `Tap to catch bubbles and get the rhythm of the game.
Avoid red ones - they take away lives.`
                  : currentBubbleSlide === 1
                  ? `Each bubble is a new level.
Go through them one by one and learn their stories.`
                  : `Catch a pearl bubble to exchange it for a life or a pause.
Play calmly and control your flow.`}
              </Text>
            </View>
          </PibboBubbleFlowGradientContainer>

          <TouchableOpacity onPress={handleNextBubbleSlide}>
            <ImageBackground
              source={require('../../assets/images/customWelcomBtn.png')}
              style={{
                width: 206,
                height: 87,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={styles.bubbleflowbtntext}>
                {currentBubbleSlide === 0
                  ? 'CONTINUE'
                  : currentBubbleSlide === 1
                  ? 'GOOD'
                  : 'START'}
              </Text>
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
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 23,
    paddingBottom: height * 0.05,
    gap: 35,
  },
  bubbleflowgradcontainer: {
    padding: 20,
    paddingBottom: 35,
  },
  bubbleflowtext: {
    fontSize: 24,
    fontFamily: 'Solway-ExtraBold',
    marginBottom: 10,
    color: '#570FB8',
  },
  bubbleflowsubtext: {
    fontSize: 15,
    color: '#570FB8',
    fontFamily: 'Solway-Medium',
  },
  bubbleflowbtntext: {
    fontSize: 24,
    color: '#FFFFFF',
    fontFamily: 'Solway-ExtraBold',
    textAlign: 'center',
  },
});

export default PibboBubbleFlowIntroduce;
