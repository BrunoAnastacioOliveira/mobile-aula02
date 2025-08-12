import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import rigby from './screens/rigby.js';
import mordecai from './screens/mordecai.js'

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
    return(
        <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen name="rigby" component={rigby} />
                <Tab.Screen name="mordecai" component={mordecai} />
            </Tab.Navigator>
        </NavigationContainer>
    )
};