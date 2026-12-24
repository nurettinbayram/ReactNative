import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";
///desteklenmiyor  artik
// import AppLoading from "expo-app-loading";

import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import WelcomeScreen from "./screens/WelcomeScreen";
import { Colors } from "./constants/styles";
import IconButton from "./components/ui/IconButton";
import AuthContextProvider, { AuthContext } from "./store/auth-context";
import { useContext, useEffect, useState } from "react";

const Stack = createNativeStackNavigator();

//=>184. LESSON IS ABOUT PROTECTED DATA AND ACCESS THEM BY TOKEN
//->Bu bolumde token elde ettikten sonra erisilmesi gereken data(veriler) ulasilabiliyor.

function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary500 },
        headerTintColor: "white",
        contentStyle: { backgroundColor: Colors.primary100 },
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}

function AuthenticatedStack() {
  const authCnxt = useContext(AuthContext);
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary500 },
        headerTintColor: "white",
        contentStyle: { backgroundColor: Colors.primary100 },
      }}
    >
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{
          headerRight: ({ tintColor }) => (
            <IconButton
              icon="exit"
              size={24}
              onPress={authCnxt.logout}
              color={tintColor}
            />
          ),
        }}
      />
    </Stack.Navigator>
  );
}

function Navigation() {
  const authCnxt = useContext(AuthContext);
  return (
    <NavigationContainer>
      {/* //- if isAuthenticated which means we have token we'll navigate diff Navigator. */}
      {authCnxt.isAuthenticated ? <AuthenticatedStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

function Root() {
  const [isTryingLogin, setIsTryingLogin] = useState(true);

  const authCnxt = useContext(AuthContext);
  useEffect(() => {
    async function getToken() {
      const storedToken = await AsyncStorage.getItem("token");

      if (storedToken) {
        authCnxt.authenticate(storedToken);
      }
      setIsTryingLogin(false);
    }
    getToken();
  }, []);

  if (isTryingLogin) {
    // return <AppLoading />; //-Desteklenmiyor artik
  }

  return <Navigation />;
}

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <AuthContextProvider>
        <Root />
      </AuthContextProvider>
    </>
  );
}
