import { Platform, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const PibboBubbleFlowButton = ({
  onPress,
  btnText,
  buttonHeight = 70,
  buttonWidth = '55%',
  buttonColors = ['#38E54D', '#C2FF78', '#2192FF'],
  buttonBorders = ['#03F5FE', '#FFFFFF', '#029398'],
  buttonTextColor = '#570FB8',
  disabled,
}) => {
  return (
    <TouchableOpacity
      style={{ alignSelf: 'center', width: buttonWidth }}
      activeOpacity={0.7}
      disabled={disabled}
      onPress={() => {
        onPress();
      }}
    >
      <LinearGradient
        colors={buttonBorders}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          borderRadius: 10,
        }}
      >
        <LinearGradient
          colors={buttonColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            borderRadius: 8,
            padding: Platform.OS === 'ios' ? 4 : 0,
            margin: Platform.OS === 'ios' ? 0 : 4,
          }}
        >
          <View
            style={{
              height: buttonHeight,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              style={{
                fontSize: 21,
                color: buttonTextColor,
                fontFamily: 'Solway-ExtraBold',
                textTransform: 'uppercase',
                bottom: Platform.OS === 'ios' ? 2 : 0,
                textAlign: 'center',
              }}
            >
              {btnText}
            </Text>
          </View>
        </LinearGradient>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default PibboBubbleFlowButton;
