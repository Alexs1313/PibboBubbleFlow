import { NavigationContainer } from '@react-navigation/native';
import { ContextProvider } from './PloppoColorFlowScr/Ploppocolorflowsstr/pibboBubbleFlowMusicContext';
import PibboBubbleFlowAppNav from './PloppoColorFlowScr/Ploppocolorflowrts/PibboBubbleFlowAppNav';

const App = () => {
  return (
    <NavigationContainer>
      <ContextProvider>
        <PibboBubbleFlowAppNav />
      </ContextProvider>
    </NavigationContainer>
  );
};

export default App;
