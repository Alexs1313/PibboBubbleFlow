import { NavigationContainer } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { ContextProvider } from './PibboBubbleFlow/PibboBubbleFlowMusicStore.js/pibboBubbleFlowMusicContext';
import PibboBubbleFlowLoader from './PibboBubbleFlow/PibboBubbleFlowComponents/PibboBubbleFlowLoader';
import PibboBubbleFlowAppNav from './PibboBubbleFlow/PibboBubbleFlowNavigation/PibboBubbleFlowAppNav';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 6000);
  }, []);

  return (
    <NavigationContainer>
      <ContextProvider>
        {isLoading ? <PibboBubbleFlowLoader /> : <PibboBubbleFlowAppNav />}
      </ContextProvider>
    </NavigationContainer>
  );
};

export default App;
