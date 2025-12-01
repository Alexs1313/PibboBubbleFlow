import { createStackNavigator } from '@react-navigation/stack';
import PibboBubbleFlowEntry from '../Pibbobubblescrns/PibboBubbleFlowEntry';
import PibboBubbleFlowIntroduce from '../Pibbobubblescrns/PibboBubbleFlowIntroduce';
import PibboBubbleFlowRules from '../Pibbobubblescrns/PibboBubbleFlowRules';
import PibboBubbleFlowAbout from '../Pibbobubblescrns/PibboBubbleFlowAbout';
import PibboBubbleFlowSettings from '../Pibbobubblescrns/PibboBubbleFlowSettings';
import PibboBubbleFlowLevels from '../Pibbobubblescrns/PibboBubbleFlowLevels';
import PibboBubbleFlowGame from '../Pibbobubblescrns/PibboBubbleFlowGame';
import PibboBubbleFlowShop from '../Pibbobubblescrns/PibboBubbleFlowShop';

const Stack = createStackNavigator();

const PibboBubbleFlowAppNav = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="PibboBubbleFlowIntroduc"
        component={PibboBubbleFlowIntroduc}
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
