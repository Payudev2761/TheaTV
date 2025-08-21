import React from 'react';
import { createStackNavigator } from 'react-navigation-stack';
import TopTabNavigator from './TopTabNavigator';
import {Header} from '../../../component'
const StackTopNavigator = createStackNavigator(
    {
        Root: {
            screen: TopTabNavigator,
            navigationOptions: (props) => ({
                header: (<Header navigation={props.navigation}/>),
            }),
        },
    },
    {
        defaultNavigationOptions: {
            headerStyle: {
                height: 40
            },
        },
    }
);

export default StackTopNavigator;
