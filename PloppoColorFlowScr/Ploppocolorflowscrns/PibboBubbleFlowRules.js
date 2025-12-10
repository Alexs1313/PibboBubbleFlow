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
import { useNavigation } from '@react-navigation/native';
import PibboBubbleFlowGradientContainer from '../Ploppocolorflowcmpnts/PibboBubbleFlowGradientContainer';

const { height } = Dimensions.get('window');

const PibboBubbleFlowRules = () => {
  const navigation = useNavigation();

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
                  extra life. If a red bubble touches you, you lose one life.
                  When your lives run out, the level starts over. Complete all
                  six levels, discovering each bubble and its story.
                </Text>

                <TouchableOpacity
                  onPress={() => navigation.navigate('PibboBubbleFlowLevels')}
                  activeOpacity={0.6}
                >
                  <ImageBackground
                    source={require('../../assets/images/customWelcomBtn.png')}
                    style={styles.bubbleflowbtn}
                  >
                    <Text style={styles.bubbleflowbtntext}>OKAY</Text>
                  </ImageBackground>
                </TouchableOpacity>
              </View>
            </PibboBubbleFlowGradientContainer>
          </View>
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
    alignSelf: 'center',
  },
});

export default PibboBubbleFlowRules;
