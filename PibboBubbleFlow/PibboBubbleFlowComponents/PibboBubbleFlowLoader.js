import React from 'react';
import { WebView } from 'react-native-webview';
import { View, StyleSheet, ImageBackground } from 'react-native';

const LoaderHotOrchard = () => {
  const welcomeLoaderHTML = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  body {
    margin: 0;
    padding: 0;
    background: transparent;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
  }

  .loader__balls {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 15px;
  }

  .loader__balls__group {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    position: relative;
    height: 100px;
    width: 40px;
  }

  .ball {
    height: 30px;
    width: 30px;
    border-radius: 50%;
    position: absolute;
    transform-origin: bottom;
  }

  /* Ball 1 */
  .item1 {
    background-color: #fff;
    animation: jump1 1s infinite;
  }
  @keyframes jump1 {
    0%   { transform: translateY(0) scale(1); }
    10%  { transform: translateY(0) scale(1.3, 0.8); }
    11%  { transform: translateY(0) scale(0.7, 1.2); }
    39%  { transform: translateY(-75px) scale(1); }
    70%  { transform: translateY(0) scale(1.5, 0.4); }
    100% { transform: translateY(0) scale(1); }
  }

  /* Ball 2 */
  .item2 {
    background-color: #fff;
    animation: jump2 1s infinite;
  }
  @keyframes jump2 {
    0%   { transform: translateY(0) scale(1); }
    10%  { transform: translateY(0) scale(1.3, 0.8); }
    11%  { transform: translateY(0) scale(0.7, 1.2); }
    39%  { transform: translateY(-75px) scale(1); }
    70%  { transform: translateY(0) scale(1.5, 0.4); }
    100% { transform: translateY(0) scale(1); }
  }

  /* Ball 3 */
  .item3 {
    background-color: #fff;
    animation: jump3 1s infinite;
  }
  @keyframes jump3 {
    0%   { transform: translateY(0) scale(1); }
    10%  { transform: translateY(0) scale(1.3, 0.8); }
    11%  { transform: translateY(0) scale(0.7, 1.2); }
    39%  { transform: translateY(-75px) scale(1); }
    70%  { transform: translateY(0) scale(1.5, 0.4); }
    100% { transform: translateY(0) scale(1); }
  }

  /* Stagger delays */
  .loader__balls__group .item1 { animation-delay: 0ms; }
  .loader__balls__group .item2 { animation-delay: 100ms; }
  .loader__balls__group .item3 { animation-delay: 200ms; }
</style>
</head>

<body>
  <div class="loader__balls">
    <div class="loader__balls__group">
      <div class="ball item1"></div>
      <div class="ball item1"></div>
      <div class="ball item1"></div>
    </div>

    <div class="loader__balls__group">
      <div class="ball item2"></div>
      <div class="ball item2"></div>
      <div class="ball item2"></div>
    </div>

    <div class="loader__balls__group">
      <div class="ball item3"></div>
      <div class="ball item3"></div>
      <div class="ball item3"></div>
    </div>
  </div>
</body>
</html>
  `;

  return (
    <ImageBackground
      source={require('../../assets/images/bubbleflowbgloader.png')}
      style={{ flex: 1 }}
    >
      <View style={styles.bubbleflowcontainer}>
        <WebView
          originWhitelist={['*']}
          source={{ html: welcomeLoaderHTML }}
          style={{ width: 220, height: 100, backgroundColor: 'transparent' }}
          scrollEnabled={false}
        />
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bubbleflowcontainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LoaderHotOrchard;
