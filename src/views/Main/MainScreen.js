import React, { Component } from 'react';
import BottomTabNavigator from './BottomTabNavigator';
import FCM, {FCMEvent} from 'react-native-fcm';
import {Linking, AppState} from 'react-native';
const _ = require('lodash');
import http from 'axios';
import {host} from '../../../app.json'
export default class MainScreen extends Component {
    static router = BottomTabNavigator.router;
    state = {
        appState: AppState.currentState,
    };
    componentDidMount() {
        AppState.addEventListener('change', this._handleAppStateChange);
        FCM.getInitialNotification().then( notification => {
            // console.log('getInitialNotification Main Rev : ', notification);
            if(_.has(notification, 'type')){
                if(notification.type === '1' && _.has(notification, 'movie_continue')){
                    if(_.has(notification, 'movie_continue')){
                        // console.log('getInitialNotification 2222 : ', notification.movie_id);
                        this.props.navigation.navigate('Movie', {movie_id: notification.movie_id, movie_continue: notification.movie_continue})
                    }
                } else if (notification.type === '2' && _.has(notification, 'href')) {
                    Linking.openURL(notification.href).catch((err) => {/*console.error('An error occurred', err)*/} );
                }
            }

            //movie_id: "5db0196db6c0dd37a08aa131"
        })
        FCM.on(FCMEvent.Notification, notification => {
            // console.log("Notification Receive: ", notification);
            // console.log(this.state.appState)
            if (this.state.appState === 'active') { // foreground
                // if(notification.fcm && notification.fcm.body) {
                if(_.has(notification, 'movie_id')) {
                    http(`${host}/api/movie/${notification.movie_id}`).then( async (res) => {
                        // console.log(res);

                        FCM.presentLocalNotification({
                            channel: 'default',
                            id: new Date().valueOf().toString(), // (optional for instant notification)
                            title: res.data.results[0].movie_continue, // as FCM payload
                            body: res.data.results[0].story_desc, // as FCM payload (required)
                            sound: "default", // "default" or filename
                            priority: "high", // as FCM payload
                            click_action: "com.hangsoft.kseries", // as FCM payload - this is used as category identifier on iOS.
                            badge: 10, // as FCM payload IOS only, set 0 to clear badges
                            number: 10, // Android only
                            // ticker: "My Notification Ticker", // Android only
                            auto_cancel: true, // Android only (default true)
                            large_icon: res.data.results[0].poster_url,
                            //     "https://image.freepik.com/free-icon/small-boy-cartoon_318-38077.jpg", // Android only
                            icon: "ic_launcher", // as FCM payload, you can relace this with custom icon you put in mipmap
                            // big_text: "Show when notification is expanded", // Android only
                            sub_text: res.data.results[0].movie_name, // Android only
                            color: "red", // Android only
                            vibrate: 300, // Android only default: 300, no vibration if you pass 0
                            wake_screen: true, // Android only, wake up screen when notification arrives
                            group: "group", // Android only
                            picture: res.data.results[0].poster_url, // Android only bigPicture style
                            // ongoing: true, // Android only
                            my_custom_data: res.data.results[0]._id, // extra data you want to throw
                            lights: true, // Android only, LED blinking (default false)
                            show_in_foreground: true // notification when app is in foreground (local & remote)
                        });

                    });

                }
            } else { // background
                if(_.has(notification, 'click_action')) {
                    if(_.has(notification, 'title')){
                        // console.log('getInitialNotification 2222 : ', notification.movie_id);
                        this.props.navigation.navigate('Movie', { movie_id: notification.my_custom_data, movie_continue: notification.title})
                    }
                } else {
                    if(_.has(notification, 'type')){
                        if(notification.type === '1' && _.has(notification, 'movie_continue')){
                            if(_.has(notification, 'movie_continue')){
                                // console.log('getInitialNotification 2222 : ', notification.movie_id);
                                this.props.navigation.navigate('Movie', {movie_id: notification.movie_id, movie_continue: notification.movie_continue})
                            }
                        } else if (notification.type === '2' && _.has(notification, 'href')) {
                            Linking.openURL(notification.href).catch((err) => {/*console.error('An error occurred', err)*/} );
                        }
                    }
                }

            }

        });
    }

    componentWillUnmount() {
        AppState.removeEventListener('change', this._handleAppStateChange);
    }

    _handleAppStateChange = (nextAppState) => {
        if (
            this.state.appState.match(/inactive|background/) &&
            nextAppState === 'active'
        ) {
            // console.log('App has come to the foreground!');
        }
        this.setState({appState: nextAppState});
    };

    render() {
        return (<BottomTabNavigator navigation={this.props.navigation}/>)
    }


}
