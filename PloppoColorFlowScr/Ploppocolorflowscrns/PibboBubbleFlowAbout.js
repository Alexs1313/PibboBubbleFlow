import {
  Alert,
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import PibboBubbleFlowGradientContainer from '../Ploppocolorflowcmpnts/PibboBubbleFlowGradientContainer';

const { height } = Dimensions.get('window');

const PibboBubbleFlowAbout = () => {
  const navigation = useNavigation();

  const bubbleFlowHandleShareAbout = async () => {
    try {
      await Share.share({
        message: `Ploppo Color Flow is a light and bright game about attention and
rhythm. Catch bubbles, avoid red ones and complete levels, each
of which reveals a new color and a short story. Six unique
bubbles are gradually revealed, and the pearlescent one is the
rarest and helps to get an extra life or a short pause during
the game. Everything is as simple as possible: choose a level,
press start and manage to collect the required number of bubbles
in the allotted time. The game works completely offline, does
not require accounts or data - just you, the smooth flow and the
colorful world of Pibbo Bubble Flow.`,
      });
    } catch (error) {
      Alert.alert(error.message);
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
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
            style={styles.bubbleflowheader}
          >
            <Image source={require('../../assets/images/bubbleflowbck.png')} />
            <Text style={styles.bubbleflowbacktext}>ABOUT THE APP</Text>
          </TouchableOpacity>
          <View style={{ marginTop: height * 0.004 }}>
            <PibboBubbleFlowGradientContainer>
              <View style={styles.bubbleflowgradcontainer}>
                <Text style={styles.bubbleflowsubtext}>
                  Ploppo Color Flow is a light and bright game about attention
                  and rhythm. Catch bubbles, avoid red ones and complete levels,
                  each of which reveals a new color and a short story. Six
                  unique bubbles are gradually revealed, and the pearlescent one
                  is the rarest and helps to get an extra life or a short pause
                  during the game. Everything is as simple as possible: choose a
                  level, press start and manage to collect the required number
                  of bubbles in the allotted time. The game works completely
                  offline, does not require accounts or data - just you, the
                  smooth flow and the colorful world of Ploppo Color Flow.
                </Text>

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    alignItems: 'flex-end',
                  }}
                >
                  <Image
                    source={require('../../assets/images/aboutLogo.png')}
                  />

                  <TouchableOpacity
                    onPress={() => bubbleFlowHandleShareAbout()}
                    activeOpacity={0.6}
                  >
                    <ImageBackground
                      source={require('../../assets/images/customLevelsBtn.png')}
                      style={styles.bubbleflowsmallbtn}
                    >
                      <Text style={styles.bubbleflowbtntext}>SHARE</Text>
                    </ImageBackground>
                  </TouchableOpacity>
                </View>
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
    lineHeight: 21,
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
  bubbleflowsmallbtn: {
    width: 143,
    height: 69,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
});

export default PibboBubbleFlowAbout;
