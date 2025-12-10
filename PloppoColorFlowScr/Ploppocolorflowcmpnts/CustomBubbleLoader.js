import React, { useEffect } from 'react';
import { WebView } from 'react-native-webview';
import { View, StyleSheet, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { bubbleLoaderHTML } from '../Ploppocolorflowcnsts/pibbobubblecstmldr';

const CustomBubbleLoader = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('PibboBubbleFlowIntroduce');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ImageBackground
      source={require('../../assets/images/bubbleflowbgloader.png')}
      style={{ flex: 1 }}
    >
      <View style={styles.container}>
        <WebView
          originWhitelist={['*']}
          source={{ html: bubbleLoaderHTML }}
          style={{ width: 360, height: 260, backgroundColor: 'transparent' }}
          scrollEnabled={false}
        />
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CustomBubbleLoader;
