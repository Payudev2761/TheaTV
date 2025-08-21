import React, {Component} from 'react';
import Icon from 'react-native-vector-icons/Feather';
import StackTopNavigator from './StackTopNavigator';
export default class HomeScreen extends Component {
    static router = StackTopNavigator.router;
    static navigationOptions = {
        tabBarIcon: ({
             tintColor,
             horizontal,
         }: {
            tintColor: string;
            focused: boolean;
            horizontal: boolean;
        }) =>(
            <Icon
                name="home"
                size={horizontal ? 20 : 23}
                style={{ color: tintColor }}
            />
        ),
        tabBarLabel: 'หน้าแรก',
    };
    render() {
        return <StackTopNavigator navigation={this.props.navigation}/>
    }
}
