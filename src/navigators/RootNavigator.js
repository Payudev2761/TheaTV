import React, { Component } from 'react';
import {View, Text, StatusBar, BackHandler, ToastAndroid, ScrollView, StyleSheet, Dimensions, Button } from 'react-native';
import { NavigationActions } from "react-navigation";
import PropTypes from 'prop-types';
import Router from '../routes/Router';
import FCM, {FCMEvent, RemoteNotificationResult, WillPresentNotificationResult, NotificationType} from 'react-native-fcm';
import {AdsRow, AdsItem} from '../component';
const {width, height} = Dimensions.get('window');
const _ = require('lodash');
import {version} from '../../package'
export default class RootNavigator extends Component {

    static propTypes = {
        checkNetworkConnection: PropTypes.func,
        isNetworkConnectivityAvailable: PropTypes.bool,
        commonInfo: PropTypes.any,
        userInfo: PropTypes.any
    };

    state = {
        typing: false,
        typingTimeout: 0,
        showed: false
    }

    componentDidMount() {
        this.props.checkNetworkConnection();
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.handleBackPress);
        this._initNotification();
        // console.log('Version: ', version);
    }

    componentWillUnmount() {
        this.backHandler.remove();
        // this.navigator.remove();
    }

    _initNotification = async () => {
        FCM.createNotificationChannel({
            id: 'default',
            name: 'Default',
            description: 'used for example',
            priority: 'high'
        })
        // this._registerAppListener();
        try {
            let result = await FCM.requestPermissions({
                badge: false,
                sound: true,
                alert: true
            });
        } catch (e) {
            console.log('Error: ', e);
        }

        FCM.getFCMToken().then(token => {
            // console.log("TOKEN ANDROID (getFCMToken): ", token);

            this.props.invokeUserTokenWebservice({device_token: token, version: version});
        });
        // FCM.getInitialNotification().then( notification => {
        //     console.log('getInitialNotification 1111 : ', notification);
        // })

        if (Platform.OS === "ios") {
            FCM.getAPNSToken().then(token => {
                // console.log("APNS IOS TOKEN (getFCMToken): ", token);
                // this.setState({ token: token || "" });
                //this.props.selectLogin(token);
            });
        }
        // FCM.on(FCMEvent.Notification, async (notif) => {
        //     // console.log('Notification receive: ', notif)
        //     if (notif.opened_from_tray) {
        //         //app is open/resumed because user clicked banner
        //         // console.log('is opened_from_tray');
        //     }
        //
        // });

        // await this.setPermission();
        // const fcmToken = await firebase.messaging().getToken();
        // console.log('fcmToken: ', fcmToken);
    }

    _registerAppListener(){
        FCM.on(FCMEvent.Notification, notif => {
            console.log("Notification Receive: ", notif);

            if(Platform.OS ==='ios' && notif._notificationType === NotificationType.WillPresent && !notif.local_notification){
                // this notification is only to decide if you want to show the notification when user if in foreground.
                // usually you can ignore it. just decide to show or not.
                notif.finish(WillPresentNotificationResult.All)
                return;
            }

            if(notif.opened_from_tray){
                if(notif.targetScreen === 'detail'){
                    setTimeout(()=>{
                        // navigation.navigate('Movie')
                    }, 500)
                }
                setTimeout(()=>{
                    // alert(`User tapped notification\n${JSON.stringify(notif)}`) // เมื่อมี noti ค้างไว้ตอนเปิดแอพมาจะเด้งตรงนี้
                }, 500)
            }

            if(Platform.OS ==='ios'){
                //optional
                //iOS requires developers to call completionHandler to end notification process. If you do not call it your background remote notifications could be throttled, to read more about it see the above documentation link.
                //This library handles it for you automatically with default behavior (for remote notification, finish with NoData; for WillPresent, finish depend on "show_in_foreground"). However if you want to return different result, follow the following code to override
                //notif._notificationType is available for iOS platfrom
                switch(notif._notificationType){
                    case NotificationType.Remote:
                        notif.finish(RemoteNotificationResult.NewData) //other types available: RemoteNotificationResult.NewData, RemoteNotificationResult.ResultFailed
                        break;
                    case NotificationType.NotificationResponse:
                        notif.finish();
                        break;
                    case NotificationType.WillPresent:
                        notif.finish(WillPresentNotificationResult.All) //other types available: WillPresentNotificationResult.None
                        // this type of notificaiton will be called only when you are in foreground.
                        // if it is a remote notification, don't do any app logic here. Another notification callback will be triggered with type NotificationType.Remote
                        break;
                }
            }
            if(notif.fcm && notif.fcm.body) {
                /*
                FCM.presentLocalNotification({
                    channel: 'default',
                    id: new Date().valueOf().toString(), // (optional for instant notification)
                    title: notif.fcm.title, // as FCM payload
                    body: notif.fcm.body, // as FCM payload (required)
                    sound: "default", // "default" or filename
                    priority: "high", // as FCM payload
                    click_action: "com.stormsoft.missmarry", // as FCM payload - this is used as category identifier on iOS.
                    badge: 10, // as FCM payload IOS only, set 0 to clear badges
                    number: 10, // Android only
                    ticker: "My Notification Ticker", // Android only
                    auto_cancel: true, // Android only (default true)
                    large_icon:
                        "https://image.freepik.com/free-icon/small-boy-cartoon_318-38077.jpg", // Android only
                    icon: "ic_launcher", // as FCM payload, you can relace this with custom icon you put in mipmap
                    big_text: "Show when notification is expanded", // Android only
                    sub_text: "This is a subText", // Android only
                    color: "red", // Android only
                    vibrate: 300, // Android only default: 300, no vibration if you pass 0
                    wake_screen: true, // Android only, wake up screen when notification arrives
                    group: "group", // Android only
                    picture:
                        "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_150x54dp.png", // Android only bigPicture style
                    // ongoing: true, // Android only
                    my_custom_data: "my_custom_field_value", // extra data you want to throw
                    lights: true, // Android only, LED blinking (default false)
                    show_in_foreground: true // notification when app is in foreground (local & remote)
                });
                */
            }
        });

        FCM.on(FCMEvent.RefreshToken, token => {
            console.log("TOKEN (refreshUnsubscribe): ", token);
        });

        FCM.enableDirectChannel();
        FCM.on(FCMEvent.DirectChannelConnectionChanged, (data) => {
            console.log('direct channel connected: ' + data);
        });
        setTimeout(function() {
            FCM.isDirectChannelEstablished().then(d => console.log('isDirectChannelEstablished: ', d));
        }, 1000);
    }

    handleBackPress = () => {
        const self = this;
        if(_.has(this, 'navigator')){
            const { state, dispatch, _navigation } = this.navigator;
            const {nav} = state;
            // console.log(nav)
            if (nav.index === 0) {
                // && nav.routes[0].index === 0 // drawer
                // && nav.routes[0].routes[0].index === 0 // tab buttom
                // && nav.routes[0].routes[0].routes[0].index === 0 // Root
                // && nav.routes[0].routes[0].routes[0].routes[0].index === 0 // tab top
                if (nav.routes[0].index === 0) {
                    // if(nav.routes[0].isDrawerOpen){
                    //     dispatch(NavigationActions.back());
                    //     return true;
                    // }
                    if(nav.routes[0].routes[0].index === 0){

                        if(nav.routes[0].routes[0].routes[0].index === 0){

                            // if(nav.routes[0].routes[0].routes[0].routes[0].index === 0){

                            if(this.state.typing){
                                BackHandler.exitApp();
                            } else {
                                ToastAndroid.showWithGravity(
                                    'คลิกอีกครั้งเพื่อปิด VSeries',
                                    ToastAndroid.SHORT,
                                    ToastAndroid.CENTER,
                                );
                                // return false;
                            }
                            if (self.state.typingTimeout) {
                                clearTimeout(self.state.typingTimeout);
                            }

                            self.setState({
                                typing: true,
                                typingTimeout: setTimeout(function () {
                                    self.setState({typing: false})
                                }, 900)
                            });

                            return true;
                            // }

                        }

                    }

                }

            }
            dispatch(NavigationActions.back());
            return true;
        } else {
            BackHandler.exitApp();
            return false;
        }

    }

    _renderRow(item, index) {
        return(
            <AdsRow
                key={index}
                index={index}
                rowData={item}/>
        );
    }

    _renderAdsRow(item, index) {
        return(
            <AdsItem
                key={index}
                index={index}
                rowData={item}/>
        );
    }

    _renderAdsAlert() {
        // if ( this.props.commonInfo.app_flag === 'X') {
            return (
                <ScrollView style={[styles.fixed, styles.scrollview]} showsVerticalScrollIndicator={false}>
                    {!this.state.showed && <View style={{ flex: 1, backgroundColor: 'white', alignItems: 'center', justifyContent: 'center', padding: 7, marginBottom: 100}}>
                        <Text>
                            อัพเดต ซีรี่ย์เกาหลี 2019 ครึ่งปีหลัง ที่คัดมาแล้วว่าต้องดู!
                            เผลอแป๊บเดียวก็เข้าสู่ช่วงครึ่งปีหลังของปี 2019 กันแล้ว กระแส ซีรี่ย์เกาหลี ในบ้านเราก็ยังคงฮอตฮิตติดลมบนกันอย่างเหนียวแน่นเช่นเคย โดยเฉพาะในช่วงนี้ ขอบอกว่ามีซีรี่ย์สนุกๆ น่าติดตาม ทั้งที่กำลังรอจ่อคิวออนแอร์ และที่กำลังเป็นกระแสอยู่ช่วงนี้ ครบทุกรสกันเลยทีเดียว ว่าแล้วเราก็มา อัพเดต ซีรี่ย์เกาหลี 2019 ครึ่งปีหลัง กันดีกว่า มัชรูมทราเวล คัดเรื่องสนุกๆ ซีรี่ย์เกาหลี น่าดู มาให้ชม จะมีเรื่องไหน แนะนำ ว่าไม่ควรพลาดบ้าง รับรองว่าสนุกจนอยากจะเก็บกระเป๋าไปตามรอยซีรี่ย์ เที่ยวเกาหลี กันเลยค่ะ!
                        </Text>
                        { this.props.hitArray.map( (item, index) => {
                            return this._renderRow(item, index)
                        }) }
                        <View style={{padding: 40, flex: 1}}>
                            <Button
                                title="ต่อไป"
                                onPress={() => this.setState({showed: true})}
                            />
                        </View>

                    </View>}
                    {this.state.showed && <View>
                        <View style={styles.row}>
                            {
                                this.props.seriesArray.map( (item, index) => {
                                    return this._renderAdsRow(item, index)
                                })
                            }
                        </View>
                    </View>}
                </ScrollView>

            );
        // } else {
        //     return null;
        // }
    }

    checkRender() {
        if(version < this.props.commonInfo.app_version) {
            // console.log('version check: ', version)
            if( this.props.commonInfo.status === '0'){
                return (
                    <Router
                        ref={nav => {
                            this.navigator = nav;
                        }}
                    />
                )
            } else {
                return this._renderAdsAlert()
            }
        } else {
            if( this.props.commonInfo.app_flag === 'X'){
                return this._renderAdsAlert()
            } else {
                return (
                    <Router
                        ref={nav => {
                            this.navigator = nav;
                        }}
                    />
                )
            }
        }

    }

    render() {
        return (
            <View style={{flex: 1}}>
                <StatusBar backgroundColor="white" barStyle="dark-content" />
                {this.props.commonInfo && this.checkRender()}
            </View>
        )
    }
}

const styles = StyleSheet.create({
    containter: {
        flex: 1,
        position: 'relative'
    },
    fixed: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        height: height
    },
    scrollview: {
        backgroundColor: 'white'
    },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingVertical: 10,
        marginLeft: 5,
    }
});
