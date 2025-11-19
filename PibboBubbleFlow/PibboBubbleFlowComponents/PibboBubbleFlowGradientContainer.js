import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const PibboBubbleFlowGradientContainer = ({
  containerWidth = '100%',
  children,
  borders = 17,
  innerBorders = 15,
  colors = ['#DC35F4', '#E9B3FF', '#B8D0FF'],
}) => {
  return (
    <View style={[{ alignSelf: 'center', width: containerWidth }]}>
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          borderRadius: borders,
        }}
      >
        <View
          style={{
            borderRadius: innerBorders,
            margin: 4,
            backgroundColor: '#CAE9F3CC',
          }}
        >
          {children}
        </View>
      </LinearGradient>
    </View>
  );
};

export default PibboBubbleFlowGradientContainer;
