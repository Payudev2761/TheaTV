import React, {Component} from 'react';
import { createBottomTabNavigator } from 'react-navigation-tabs';

import HomeScreen from './Home/HomeScreen';
// import TeaserScreen from './Teaser';
import AboutScreen from './About';

const MovTabNavigator = createBottomTabNavigator(
    {
        Home: {
            path: '/',
            screen: HomeScreen,
        },
        // Teaser: {
        //     path: 'teaser',
        //     screen: TeaserScreen,
        // },
        Settings: {
            path: 'about',
            screen: AboutScreen,
        },
    },
    {
        initialRouteName: 'Home',
        lazy: true,
        // backBehavior: 'history',
        tabBarOptions: {
            activeTintColor: '#ed714f',
            inactiveTintColor: '#a7aab5',
            labelStyle: {
                fontWeight: "600",
                fontSize: 11,
            },
            style: {
                backgroundColor: 'white',
                borderTopWidth: 0,
                elevation: 8,
                height: 50,
            }
        },
    }
);
export  default MovTabNavigator;
