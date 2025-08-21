import React, {Component} from 'react';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View, TouchableOpacity, StatusBar, BackHandler} from 'react-native';
import {
    IronSource,
    IronSourceSegment,
    IronSourceRewardedVideo,
    IronSourceInterstitials,
    IronSourceOfferwall,
    IronSourceBanner,
} from '@wowmaking/react-native-iron-source';
import {AnimateLoading, VideoPlayer, lockToPortrait} from '../../component';
import SystemSetting from 'react-native-system-setting';
import AsyncStorage from '@react-native-community/async-storage';
const _ = require('lodash');
const segment = new IronSourceSegment();
import {Styles} from '../../theme';

export default class PlayScreen extends Component {

    static propTypes = {
        invokeLinkDataWebservice: PropTypes.func,
        showMoviesLoading: PropTypes.bool,
        commonInfo: PropTypes.any,
        movieArray: PropTypes.array,
        navigation: PropTypes.object,
    };

    state = {
        hasRewardedVideo: false,
        hasInterstitials: false,
        data: {},
        loading: true,
        volume: 0.3,
        typing: false,
        typingTimeout: 0
    };

    componentDidMount() {
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.handleBackPress);
        SystemSetting.getVolume().then((volume) => {
            this.setState({volume: volume});
        });
        if (_.has(this.props.navigation.state.params, 'rowData')) {
            const {rowData} = this.props.navigation.state.params;
            this.setState({data: rowData});
            this.props.invokeLinkDataWebservice(rowData.movie_url_th);
        }

        // this.props.showMoviesLoading
        //console.log(rowData);
        // It’s recommended to set consent prior to SDK Initialization.
        IronSource.setConsent(true);

        segment.setCustomValue('VALUE').forKey('KEY');
        segment.setSegmentName('NAME');
        segment.activate();

        if (_.has(this.props.commonInfo, 'ironsource_appkey')) {
            // console.log(this.props.commonInfo.ironsource_appkey)
            IronSource.initializeIronSource(this.props.commonInfo.ironsource_appkey, 'com.hangsoft.kseries', {
            // IronSource.initializeIronSource('8a19a09d', 'com.hangsoft.cmesellers', {
                validateIntegration: false,
            }).then(() => {
                // console.log('initializeIronSource...')
                IronSourceRewardedVideo.addEventListener('ironSourceRewardedVideoAvailable', () => {
                    this.setState({hasRewardedVideo: true});
                    // console.log('Rewarded video became available');
                    // if(this.props.commonInfo.ironsource_flag === 'R'){
                    //     this.showRewardedVideo();
                    // }
                });
                IronSourceRewardedVideo.addEventListener('ironSourceRewardedVideoUnavailable', () => {
                    // console.log('Rewarded video became Fail!');
                    this.setState({hasRewardedVideo: false});
                    IronSourceRewardedVideo.initializeRewardedVideo();
                });
                IronSourceRewardedVideo.initializeRewardedVideo();

                // IronSourceOfferwall.initializeOfferwall();
                if (this.props.commonInfo.ironsource_flag === 'I') {
                    this.showInterstitial();
                    // this.setState({loading: false});
                }

                if (this.props.commonInfo.ironsource_flag === 'R') {
                    setTimeout(_ => {
                        this.showRewardedVideo();
                    }, 1000);
                }

                if (this.props.commonInfo.ironsource_flag === 'X') {
                    this.setState({loading: false});
                }

            });
        }

        const self = this;
        if (self.state.typingTimeout) {
            clearTimeout(self.state.typingTimeout);
        }

        self.setState({
            typing: true,
            typingTimeout: setTimeout(function () {
                if(self.state.typing){
                    self.setState({typing: false, loading: false});
                }
            }, 5000)
        });
    }

    componentWillUnmount() {
        this.backHandler.remove()
        SystemSetting.setVolume(this.state.volume);
        // lockToPortrait();
    }

    handleBackPress = () => {
        const {goBack} = this.props.navigation;
        lockToPortrait();
        setTimeout(()=>{
            goBack();
        }, 200);

        return true;
    }

    onBack() {
        // console.log('onBack');
        const {goBack} = this.props.navigation;
        lockToPortrait();
        setTimeout(()=>{
            goBack();
        }, 200);
    }

    showRewardedVideo = () => {
        if (!this.state.hasRewardedVideo) {
            // console.log('Rewarded video is not available');
        }

        const onClose = () => IronSourceRewardedVideo.removeAllListeners();

        IronSourceRewardedVideo.addEventListener('ironSourceRewardedVideoAdRewarded', res => {
            // console.log('Rewarded!', res);
            this.setState({typing: false});
        });

        IronSourceRewardedVideo.addEventListener('ironSourceRewardedVideoClosedByUser', _ => {
            onClose;
            // console.log('Close Rewarded!');
            this.setState({loading: false});
        });
        IronSourceRewardedVideo.addEventListener('ironSourceRewardedVideoClosedByError', _ => {
            onClose;
            // console.log('Close Error Rewarded!');
            this.setState({loading: false});
        });

        IronSourceRewardedVideo.showRewardedVideo();
    };


    showInterstitial = () => {
        const onClose = () => IronSourceInterstitials.removeAllListeners();

        IronSourceInterstitials.addEventListener('interstitialDidLoad', () => {
            this.setState({typing: false});
            IronSourceInterstitials.showInterstitial();
        });
        IronSourceInterstitials.addEventListener('interstitialDidFailToLoadWithError', (err) => {
            console.log('Failed to load inter', err);
            this.setState({hasInterstitials: false, loading: false});
            onClose();
        });
        IronSourceInterstitials.addEventListener('interstitialDidFailToShowWithError', (err) => {
            console.log('Failed to show inter', err);
            this.setState({hasInterstitials: false, loading: false});
            onClose();
        });
        IronSourceInterstitials.addEventListener('interstitialDidClose', () => {
            this.setState({loading: false});
            onClose();
        });

        IronSourceInterstitials.loadInterstitial();
    };

    render() {
        if (this.state.loading) return <AnimateLoading/>;
        return (
            <View style={Styles.container}>
                <StatusBar hidden/>
                {!this.state.showMoviesLoading && <VideoPlayer
                    source={{ uri: this.props.movieArray[this.props.movieArray.length-1]?.file_url }}
                    navigator={ this.props.navigation }
                    style={styles.backgroundVideo}
                    volume={this.state.volume}
                    quality={this.props.movieArray}
                    title={this.state.data.movie_name}
                    onBack={() => this.onBack()}
                />}
                {/*<Text>PlayScreen</Text>*/}
                {/*<TouchableOpacity onPress={this.showRewardedVideo}>*/}
                    {/*<Text style={styles.button}>Show Rewarded Video</Text>*/}
                {/*</TouchableOpacity>*/}
                {/*<TouchableOpacity onPress={this.showInterstitial}>*/}
                    {/*<Text style={styles.button}>Show Interstitial</Text>*/}
                {/*</TouchableOpacity>*/}
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5FCFF',
    },
    button: {
        alignSelf: 'center',
        fontSize: 21,
        backgroundColor: '#face8d',
        margin: 7,
    },
    bannerContainer: {
        borderColor: 'red',
        borderWidth: 1,
        width: '90%',
    },
    banner: {
        borderWidth: 1,
        height: 150,
    },
});
