import { NavigationContainer } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { ContextProvider } from './PibboBubbleFlowScr/Pibbobubblemsstr/pibboBubbleFlowMusicContext';
import PibboBubbleFlowLoader from './PibboBubbleFlowScr/Pibbobubblecmpnts/PibboBubbleFlowLoader';
import PibboBubbleFlowAppNav from './PibboBubbleFlowScr/Pibbobubblenvgtn/PibboBubbleFlowAppNav';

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
