import { NavigationContainer } from "@react-navigation/native";

import { createStackNavigator } from "@react-navigation/stack";
import Home from "./src/Screens/Home";
import Add from "./src/Screens/Add";
import { useState } from "react";
import tasks from "./src/Screens/Add";


const Stack = createStackNavigator()
export default function App(){


     
  
     
 
 

         
  return(
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home'>
      <Stack.Screen name = "Home" component={Home} />
      <Stack.Screen name = "Add" component={Add} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
