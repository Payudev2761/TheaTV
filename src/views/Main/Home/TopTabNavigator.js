import React from 'react';
import { View } from 'react-native';
import { createMaterialTopTabNavigator, MaterialTopTabBar } from 'react-navigation-tabs';


function MaterialTopTabBarWithStatusBar(props: any) {
    return (
        <View
            style={{
                paddingTop: 0,
                backgroundColor: '#F1F1F1F1', // #2196f3
                color: 'black'
            }}
        >
            <MaterialTopTabBar
                {...props}
                jumpToIndex={() => {

                }}
            />
        </View>
    );
}

// Top TAB
import DashScreen from './TabTop/DashScreen';
import KoreaScreen from './TabTop/KoreaScreen';
import ChinaScreen from './TabTop/ChinaScreen';
import JapanScreen from './TabTop/JapanScreen';
import EngScreen from './TabTop/EngScreen';
import ThaiScreen from './TabTop/ThaiScreen';

const TabRoutes = {
    Index: {
        path: '/',
        screen: DashScreen,
        navigationOptions: {
            title: 'แนะนำ',
            swipeEnabled: true,
        },
    },
    KoreaTab: {
        path: 'korea',
        screen: KoreaScreen, // KoreaScreen
        navigationOptions: {
            title: 'หนังชนโรง',
            swipeEnabled: true,
        },
    },
    EngTab: {
        path: 'eng',
        screen: EngScreen, // EngScreen
        navigationOptions: {
            title: 'หนังฝรั่ง',
            swipeEnabled: true,
        },
    },
    ChinaTab: {
        path: 'china',
        screen: ChinaScreen, // ChinaScreen
        navigationOptions: {
            title: 'หนังจีน',
            swipeEnabled: true,
        },
    },
    JapanTab: {
        path: 'japan',
        screen: JapanScreen, // JapanScreen
        navigationOptions: {
            title: 'หนังญี่ปุ่น',
            swipeEnabled: true,
        },
    },
    ThaiTab: {
        path: 'thai',
        screen: ThaiScreen, // ThaiScreen
        navigationOptions: {
            title: 'หนังไทย',
            swipeEnabled: true,
        },
    },
}

const TabNavigator = createMaterialTopTabNavigator(
    TabRoutes,
    {
        initialRouteName: 'Index',
        swipeEnabled: true,
        tabBarPosition: 'top', // top , bottom
        animationEnabled: true,
        lazy: true,
        tabBarOptions: {
            scrollEnabled: true,
            tabStyle: {
                height: 40,
                width: 100
            },
            activeTintColor: '#ed714f',
            inactiveTintColor: '#a7aab5',
            labelStyle: {
                fontWeight: "bold",
                fontSize: 14,
            },
            indicatorStyle: {
                backgroundColor: '#c3c4d5'
            },
            style: {
                backgroundColor: 'white',
            }
        },
        tabBarComponent: MaterialTopTabBarWithStatusBar,
    }
);

export  default TabNavigator;
