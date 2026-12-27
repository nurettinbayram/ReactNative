import { NavigationContainer } from "@react-navigation/native";

import StackNavigator from "./StackNavigator";

function RootNavigator() {
  return (
    <NavigationContainer>
      <StackNavigator />
    </NavigationContainer>
  );
}

export default RootNavigator;
