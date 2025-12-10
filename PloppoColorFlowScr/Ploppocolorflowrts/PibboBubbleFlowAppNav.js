import { createStackNavigator } from '@react-navigation/stack';
import PibboBubbleFlowEntry from '../Ploppocolorflowscrns/PibboBubbleFlowEntry';
import PibboBubbleFlowIntroduce from '../Ploppocolorflowscrns/PibboBubbleFlowIntroduce';
import PibboBubbleFlowRules from '../Ploppocolorflowscrns/PibboBubbleFlowRules';
import PibboBubbleFlowAbout from '../Ploppocolorflowscrns/PibboBubbleFlowAbout';
import PibboBubbleFlowSettings from '../Ploppocolorflowscrns/PibboBubbleFlowSettings';
import PibboBubbleFlowLevels from '../Ploppocolorflowscrns/PibboBubbleFlowLevels';
import PibboBubbleFlowGame from '../Ploppocolorflowscrns/PibboBubbleFlowGame';
import PibboBubbleFlowShop from '../Ploppocolorflowscrns/PibboBubbleFlowShop';
import CustomBubbleLoader from '../Ploppocolorflowcmpnts/CustomBubbleLoader';

const Stack = createStackNavigator();

const PibboBubbleFlowAppNav = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CustomBubbleLoader" component={CustomBubbleLoader} />
      <Stack.Screen
        name="PibboBubbleFlowIntroduce"
        component={PibboBubbleFlowIntroduce}
      />
      <Stack.Screen
        name="PibboBubbleFlowEntry"
        component={PibboBubbleFlowEntry}
      />
      <Stack.Screen
        name="PibboBubbleFlowRules"
        component={PibboBubbleFlowRules}
      />
      <Stack.Screen
        name="PibboBubbleFlowAbout"
        component={PibboBubbleFlowAbout}
      />
      <Stack.Screen
        name="PibboBubbleFlowSettings"
        component={PibboBubbleFlowSettings}
      />
      <Stack.Screen
        name="PibboBubbleFlowLevels"
        component={PibboBubbleFlowLevels}
      />
      <Stack.Screen
        name="PibboBubbleFlowGame"
        component={PibboBubbleFlowGame}
      />
      <Stack.Screen
        name="PibboBubbleFlowShop"
        component={PibboBubbleFlowShop}
      />
    </Stack.Navigator>
  );
};

export default PibboBubbleFlowAppNav;
