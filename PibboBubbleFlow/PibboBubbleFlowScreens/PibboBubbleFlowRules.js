import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import PibboBubbleFlowButton from '../PibboBubbleFlowComponents/PibboBubbleFlowButton';
import PibboBubbleFlowGradientContainer from '../PibboBubbleFlowComponents/PibboBubbleFlowGradientContainer';
import PibboBubbleFlowWrap from '../PibboBubbleFlowComponents/PibboBubbleFlowWrap';

const { height } = Dimensions.get('window');

const PibboBubbleFlowRules = () => {
  const navigation = useNavigation();

  return (
    <PibboBubbleFlowWrap>
      <View style={styles.bubbleflowContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
          style={styles.bubbleflowheader}
        >
          <Image source={require('../../assets/images/bubbleflowbck.png')} />
          <Text style={styles.bubbleflowbacktext}>GAME RULES</Text>
        </TouchableOpacity>
        <View style={{ marginTop: height * 0.11 }}>
          <PibboBubbleFlowGradientContainer>
            <View style={styles.bubbleflowgradcontainer}>
              <Text style={styles.bubbleflowsubtext}>
                Catch the good bubbles, avoid the red ones. To pass the level,
                collect the required number of bubbles in the allotted time. A
                pearl bubble is rare - it can be exchanged for a pause or an
                extra life. If a red bubble touches you, you lose one life. When
                your lives run out, the level starts over. Complete all six
                levels, discovering each bubble and its story.
              </Text>
              <PibboBubbleFlowButton
                btnText={'start'}
                onPress={() => navigation.navigate('PibboBubbleFlowLevels')}
              />
            </View>
          </PibboBubbleFlowGradientContainer>
        </View>
      </View>
    </PibboBubbleFlowWrap>
  );
};

const styles = StyleSheet.create({
  bubbleflowContainer: {
    flex: 1,
    alignItems: 'center',
    padding: 23,
    paddingTop: height * 0.09,
    gap: 35,
  },
  bubbleflowgradcontainer: {
    padding: 20,
    paddingVertical: 30,
  },
  bubbleflowsubtext: {
    fontSize: 15,
    color: '#570FB8',
    fontFamily: 'Solway-Medium',
    marginBottom: 30,
    lineHeight: 22,
  },
  bubbleflowheader: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 10,
  },
  bubbleflowbacktext: {
    fontSize: 24,
    color: '#fff',
    fontFamily: 'Solway-ExtraBold',
  },
});

export default PibboBubbleFlowRules;
