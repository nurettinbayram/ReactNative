import { createNativeStackNavigator } from "@react-navigation/native-stack";

import BottomTabNavigator from "./BottomTabNavigator";

import DetailsScreen from "../screens/Details/DetailsScreen";

import COLORS from "../constants/COLORS";
import ROUTES from "../constants/ROUTES";

const Stack = createNativeStackNavigator();

function StackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary.main,
        },

        headerTintColor: COLORS.primary.contrast,

        headerTitleStyle: {
          fontWeight: "bold",
        },

        contentStyle: {
          backgroundColor: COLORS.background.secondary,
        },
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name={ROUTES.DETAILS}
        component={DetailsScreen}
        options={{
          title: "Details",
        }}
      />
    </Stack.Navigator>
  );
}

export default StackNavigator;
