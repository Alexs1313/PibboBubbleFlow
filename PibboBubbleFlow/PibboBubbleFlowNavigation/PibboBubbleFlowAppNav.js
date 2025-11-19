import { createStackNavigator } from '@react-navigation/stack';
import PibboBubbleFlowEntry from '../PibboBubbleFlowScreens/PibboBubbleFlowEntry';
import PibboBubbleFlowIntroduce from '../PibboBubbleFlowScreens/PibboBubbleFlowIntroduce';
import PibboBubbleFlowRules from '../PibboBubbleFlowScreens/PibboBubbleFlowRules';
import PibboBubbleFlowAbout from '../PibboBubbleFlowScreens/PibboBubbleFlowAbout';
import PibboBubbleFlowSettings from '../PibboBubbleFlowScreens/PibboBubbleFlowSettings';
import PibboBubbleFlowLevels from '../PibboBubbleFlowScreens/PibboBubbleFlowLevels';
import PibboBubbleFlowGame from '../PibboBubbleFlowScreens/PibboBubbleFlowGame';
import PibboBubbleFlowShop from '../PibboBubbleFlowScreens/PibboBubbleFlowShop';

const Stack = createStackNavigator();

const PibboBubbleFlowAppNav = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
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
