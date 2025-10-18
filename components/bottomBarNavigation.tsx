import React from 'react';
import HomeScreen from '@/app/(protected)/(tabs)';
import TabFourScreen from '@/app/(protected)/(tabs)/profile';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={TabFourScreen} />
    </Tab.Navigator>
  );
}