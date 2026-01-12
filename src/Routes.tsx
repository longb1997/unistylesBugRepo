import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import AppContent from './AppContent';
import { memo } from 'react';
import { createStackNavigator } from '@react-navigation/stack';

const TabBarStack = createBottomTabNavigator();
const RootStack = createStackNavigator();

export default function Routes() {
  return (
    <NavigationContainer>
      {/* <MainTabBar /> */}
      <RootStack.Navigator initialRouteName={'Home'}>
        <RootStack.Screen name="Home" component={AppContent} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
