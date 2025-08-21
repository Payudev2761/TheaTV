import React, {Component} from 'react';
import {
    NavigationEventPayload,
    NavigationEventSubscription,
    NavigationScreenProp,
    NavigationState,
} from 'react-navigation';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Dimensions, FlatList, StatusBar, StyleSheet, Text, View, Image, Button, TouchableHighlight} from 'react-native';
import {Styles} from '../../../theme';
import {HitRow} from '../../../component';
import IonIcons from 'react-native-vector-icons/Ionicons';
import { IronSourceBanner } from '@wowmaking/react-native-iron-source';
export default class AboutScreen extends Component {
    static navigationOptions = {
        tabBarIcon: ({
             tintColor,
             horizontal,
         }: {
            tintColor: string;
            focused: boolean;
            horizontal: boolean;
        }) =>(
            <MaterialIcons
                name="person"
                size={horizontal ? 20 : 24}
                style={{ color: tintColor }}
            />
        ),
        tabBarLabel: 'เกี่ยวกับฉัน',
    };

    state = {
        historyArray: [],
        loading: true
    }
    s0: NavigationEventSubscription | null = null;
    s1: NavigationEventSubscription | null = null;
    s2: NavigationEventSubscription | null = null;
    s3: NavigationEventSubscription | null = null;
    componentDidMount() {
        this.s0 = this.props.navigation.addListener('willFocus', this.onEvent);
        // this.s1 = this.props.navigation.addListener('didFocus', this.onEvent);
        // this.s2! = this.props.navigation.addListener('willBlur', this.onEvent);
        this.s3 = this.props.navigation.addListener('didBlur', this.onEvent);
        this.loadBanner();
    }

    componentWillUnmount() {
        this.s0?.remove();
        // this.s1?.remove();
        // this.s2?.remove();
        this.s3.remove();
        this.destroyBanner();
    }

    onEvent = (a: NavigationEventPayload) => {
        // console.log('EVENT TYPE: ', a.type);
        if( a.type === 'didBlur'){
            IronSourceBanner.hideBanner();
        } else {
            IronSourceBanner.showBanner();
        }
        // console.log('EVENT ON About TAB', a.type, a);
    };

    destroyBanner = () => {
        IronSourceBanner.destroyBanner();
    };

    loadBanner = () => {
        IronSourceBanner.loadBanner('BANNER', {
            position: 'top', // top bottom
            scaleToFitWidth: true,
        }).then(res => {
            // console.warn(res);
            // console.log('ShowBanner: ', res);
            IronSourceBanner.showBanner();
        }).catch(err => {
            // console.log('ErrorBanner: ', err);
            // console.warn(err.message);
        });
    };

    _renderRow({item, index}, navigate) {
        // console.log(index)
        return(
            <HitRow
                index={index}
                rowData={item}
                navigate={navigate}/>
        );
    }

    _keyExtractor(index) {
        return index.toString();
    }

    render() {
        return (
            <View style={{flex: 1}}>
                <StatusBar backgroundColor="white" barStyle="dark-content"/>
                <View style={{marginBottom: 64}}>
                {/*<View style={[{marginBottom: 30}, styles.container]}>*/}
                    {/*<View style={[Styles.container, {backgroundColor: '#f6f7f9'}]}>*/}
                        {/*<Image source={require('../../../assets/ser-logo.png')} style={{width: 200, height: 100}}/>*/}
                    {/*</View>*/}
                    {/*<View style={[styles.row,{backgroundColor: '#f6f7f9', flex: 1, marginHorizontal: 0, }]}>*/}
                        {/*<Image source={require('../../../assets/vav-logo.png')} style={{width: 100, height: null}}/>*/}
                    {/*</View>*/}

                </View>
                <View style={styles.container}>
                    {/*<Text>AboutScreen Test Main > BottomTab > About</Text>*/}

                    <View style={styles.row}>
                        <Text style={{color: 'black', marginHorizontal: 0, paddingTop: 5, fontWeight: 'bold'}}>
                            ประวัติการรับชม
                        </Text>
                        <View style={Styles.row}>
                            {(this.props.historiesArray.length> 0) && <TouchableHighlight underlayColor="transparent" onPress={() => this.props.invokeHisStorageService([])}>
                                <Text style style={{color: 'red', marginHorizontal: 10, paddingTop: 5,fontSize: 12, fontWeight: 'bold'}}>ล้าง</Text>
                            </TouchableHighlight>}
                            <IonIcons
                                style={{height: 25, paddingTop: 5}}
                                name="ios-arrow-forward"
                                color="#151515"
                                size={20}
                            />
                        </View>

                    </View>

                    {!this.props.showHisLoading && <FlatList
                        contentContainerStyle={{ paddingRight: 5 }}
                        style={styles.hit}
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        data={this.props.historiesArray}
                        renderItem={item => this._renderRow(item, this.props.navigation.navigate)}
                        keyExtractor={(item, index) => this._keyExtractor(index)} />}
                    {/*<View style={{marginHorizontal: 16}}>*/}
                        {/*<Button title="ล้างประวัติ" color={'#cccccc'} onPress={() => this.props.invokeHisStorageService([])} />*/}
                    {/*</View>*/}

                    <Separator/>
                </View>
                <View style={styles.container}>
                    <View style={styles.row}>
                        <Text style={{color: 'black', marginHorizontal: 0, paddingTop: 5, fontWeight: 'bold'}}>
                            รายการของฉัน
                        </Text>
                        <View style={Styles.row}>
                            {(this.props.favouriteArray.length> 0) && <TouchableHighlight underlayColor="transparent" onPress={() => this.props.invokeFavStorageService([])}>
                                <Text style style={{color: 'red', marginHorizontal: 10, paddingTop: 5,fontSize: 12, fontWeight: 'bold'}}>ล้าง</Text>
                            </TouchableHighlight>}
                            <IonIcons
                                style={{height: 25, paddingTop: 5}}
                                name="ios-arrow-forward"
                                color="#151515"
                                size={20}
                            />
                        </View>
                    </View>

                    {!this.props.showFavLoading && <FlatList
                        contentContainerStyle={{ paddingRight: 5 }}
                        style={styles.hit}
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        data={this.props.favouriteArray}
                        renderItem={item => this._renderRow(item, this.props.navigation.navigate)}
                        keyExtractor={(item, index) => this._keyExtractor(index)} />}
                    {/*<View style={{marginHorizontal: 16}}>*/}
                        {/*<Button title="ล้างรายการ" color={'#cccccc'} onPress={() => this.props.invokeFavStorageService([])} />*/}
                    {/*</View>*/}
                    {/*<Separator/>*/}
                </View>

            </View>
        )
    }
}

function Separator() {
    return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        height: 250,
        backgroundColor: 'white',

    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 30
    },
    hit: {
        paddingVertical: 10,
        paddingLeft: 5,
    },
    separator: {
        marginVertical: 8,
        borderBottomColor: '#737373',
        borderBottomWidth: StyleSheet.hairlineWidth,
    },
});
