import { ImageBackground, ScrollView } from 'react-native';

const PibboBubbleFlowWrap = ({ children }) => {
  return (
    <ImageBackground
      source={require('../../assets/images/bubbleflowbgappbg.png')}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </ImageBackground>
  );
};

export default PibboBubbleFlowWrap;
