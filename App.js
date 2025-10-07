import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { Ionicons } from '@expo/vector-icons';  
import Home from "./src/Pages/Home";
import Comprar from "./src/Pages/Comprar";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen 
        name="Home" 
        component={Home} 
        options={{
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="home" size={size} color={color} />;
          }
        }}
        />

        <Tab.Screen 
        name="Comprar" 
        component={Comprar} 
        options={{
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="cart" size={size} color={color} />;
          }
        }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  )
}
