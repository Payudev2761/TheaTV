import {Platform} from 'react-native';
import { createAppContainer } from 'react-navigation';
import { createStackNavigator } from 'react-navigation-stack';
import {
    Main,
    Movie,
    Play,
    Search
} from '../views/';

const routes =   {
    Index: {
        path: '/',
        screen: Main,
    },
    Play: {
        path: 'play',
        screen: Play
    },
    Movie: {
        path: 'movie',
        screen: Movie
    },
    Search: {
        path: 'search',
        screen: Search
    },
}

const StackNavigator = createStackNavigator(routes ,  {
    headerMode: 'none',
    initialRouteName: 'Index',
    mode: Platform.OS === 'ios' ? 'modal' : 'card',
})
const RouterNavigation = createAppContainer(StackNavigator);

export  default RouterNavigation;
