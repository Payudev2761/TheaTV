import React, { Component } from 'react';
import {
    View,
    Text, Dimensions, StyleSheet,
    TouchableHighlight,
    Animated,
    ActivityIndicator,
} from 'react-native';
import PropTypes from 'prop-types';
// import Icon from 'react-native-vector-icons/FontAwesome';
import IonIcons from 'react-native-vector-icons/Ionicons';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import NumberFormat from 'react-number-format';
import { Styles, Colors } from '../../theme';
import {MovRow, AnimateLoading, Loading, AFPlayer, ScrollView, Container} from '../../component';
import SystemSetting from 'react-native-system-setting';
import {IronSourceInterstitials, IronSourceRewardedVideo} from '@wowmaking/react-native-iron-source';
import {ACTIONS} from '../../store/actions';
const _ = require('lodash');
const {width, height} = Dimensions.get('window');

export default class MovieScreen extends Component {
    constructor(props){
        super(props)
        this.state = {
            movie_name: '',
            episode_title: '',
            data: undefined,
            loading: true,
            isLike: false,
            selectIndex: 0,
            isFullScreen: false,
            numberLoader: 0,
            autoPlay: false,
            volume: 0,
            brightVolume: 0,
            muted: false,
            quality: 'AUTO',
            isQua: false,
            hasRewardedVideo: false,
            isError: false,
            nexted: false,
            bandwidth: 0
        }
    }

    static propTypes = {
        invokeLinkDataWebservice: PropTypes.func,
        invokeEpisodeDataWebservice: PropTypes.func,
        invokeLinkCaptionWebservice: PropTypes.func,
        invokeUpdateViewWebservice: PropTypes.func,
        invokeSetIndexService: PropTypes.func,
        invokeHisStorageService: PropTypes.func,
        showEpisodeLoading: PropTypes.bool,
        showMoviesLoading: PropTypes.bool,
        episodeArray: PropTypes.array,
        historiesArray: PropTypes.array,
        favouriteArray: PropTypes.array,
        episodeObj: PropTypes.object,
        movieArray: PropTypes.array,
        selectVdo: PropTypes.object,
        captionArray: PropTypes.array,
        selectCap: PropTypes.object,
        selectIndex: PropTypes.number
    };
    volumeListener: any | null = null;
    componentDidMount() {
        let state = this.state;
        SystemSetting.getVolume().then((volume) => {
            // console.log('volume: ', volume);
            this.setState({volume: volume});
        });
        SystemSetting.getBrightness().then((brightness)=>{
            // console.log('brightness: ', brightness);
            this.setState({brightVolume: (brightness === 0)? 1: brightness});
        });
        this.volumeListener = SystemSetting.addVolumeListener((data) => this.onEvent(data));
        if(_.has(this.props.navigation.state.params, 'rowData')) {
            const {rowData} = this.props.navigation.state.params;
            this.props.invokeEpisodeDataWebservice(rowData._id);
            this.props.invokeUpdateViewWebservice(rowData._id);
            state.movie_name = rowData.movie_name;
            state.data = rowData;
            if(rowData.is_series){
                state.nexted = true;
            } else {
                state.nexted = false;
            }
            // console.log(state.data.movie_score)
            // console.log('rowItem: ', this.props.rowItem['_id'])
            // console.log('episodeLast: ', this.props.episodeArray[this.props.episodeArray.length - 1]['_id'])
            if(this.props.episodeArray.length > 1) {
                if(this.props.rowItem['_id'] === this.props.episodeArray[this.props.episodeArray.length - 1]['_id']){
                    state.nexted = false;
                } else {
                    state.nexted = true;
                }
            }
            state.loading = false;
            this.setState(state);
            // this.setState({movie_name: rowData.movie_name, data: rowData, loading: false});
            // if(_.has(this.props.episodeObj, 'movie_name')){
            //     if(this.props.episodeObj.movie_name !== rowData.movie_name) {
            //         this.props.invokeSetIndexService(0, rowData);
            //         this.props.invokeLinkDataWebservice(rowData.movie_url_th);
            //     }
            // } else {
            //     this.props.invokeSetIndexService(0, rowData);
            //     this.props.invokeLinkDataWebservice(rowData.movie_url_th);
            // }


            this._setStorage(rowData);

            if(!this.props.favouriteArray.findIndex(item => item.movie_name === rowData.movie_name)){
                this.setState({isLike: true})
            }
        }
        if(_.has(this.props.navigation.state.params, 'movie_name')) {
            const {movie_id, movie_name} = this.props.navigation.state.params;
            // this.setState({movie_name: movie_name, loading: false});
            this.props.invokeEpisodeDataWebservice(movie_id);
            this.props.invokeUpdateViewWebservice(movie_id);
            setTimeout(() => {
                this._setStorage(this.props.episodeObj);
                state.movie_name = movie_name;
                state.data = this.props.episodeObj;
                if(this.props.episodeArray.length > 1) {
                    if (this.props.rowItem['_id'] === this.props.episodeArray[this.props.episodeArray.length - 1]['_id']) {
                        state.nexted = false;
                    } else {
                        state.nexted = true;
                    }
                }
                state.loading = false;
                this.setState(state);
                // this.props.invokeSetIndexService(0, this.props.episodeObj);
                // this.props.invokeLinkDataWebservice(this.props.episodeObj.movie_url_th);
            }, 1000);

            if(!this.props.favouriteArray.findIndex(item => item.movie_name === movie_name)){
                this.setState({isLike: true})
            }

        }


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

        if (this.props.commonInfo.ironsource_flag === 'I') {
            this.showInterstitial();
        }

        if (this.props.commonInfo.ironsource_flag === 'R') {
            this.showRewardedVideo();
        }

    }

    componentWillUnmount() {
        SystemSetting.removeVolumeListener(this.volumeListener)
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
            IronSourceInterstitials.showInterstitial();
        });
        IronSourceInterstitials.addEventListener('interstitialDidFailToLoadWithError', (err) => {
            console.log('Failed to load inter', err);
            onClose();
        });
        IronSourceInterstitials.addEventListener('interstitialDidFailToShowWithError', (err) => {
            console.log('Failed to show inter', err);
            onClose();
        });
        IronSourceInterstitials.addEventListener('interstitialDidClose', () => {
            onClose();
        });

        IronSourceInterstitials.loadInterstitial();
    };

    onEvent = (data: any) => {
        let state = this.state;
        state.volume = data.value;
        if ( state.volume <= 0 ) {
            state.muted = true;
        }else {
            state.muted = false;
        }
        this.setState( state );
    }

    onLike() {
        let state = this.state
        state.isLike = !state.isLike;
        this.setState(state);
        this._setFavStorage(state.isLike, this.props.episodeObj);
    }

    async _setStorage(rowData) {
        const index = await this.props.historiesArray.findIndex( item => item.movie_name === rowData.movie_name);
        if(index === -1){
            const hisArray = await [...this.props.historiesArray, rowData ];
            this.props.invokeHisStorageService(hisArray);
        }
    }

    async _setFavStorage(isLike, rowData) {
        const index = await this.props.favouriteArray.findIndex( item => item.movie_name === rowData.movie_name);
        if(isLike) {
            if(index === -1){
                const favArray = await [...this.props.favouriteArray, rowData ];
                this.props.invokeFavStorageService(favArray);
            }
        } else {
            if(index !== -1){
                const favArray = await this.props.favouriteArray.filter(item => item.movie_name !== rowData.movie_name);
                this.props.invokeFavStorageService(favArray);
            }
        }

    }

    onNext = async () => {
        let index = await this.props.selectIndex;
        await ++index;
        const rowItem = await this.props.episodeArray[index];
        // console.log(rowItem.movie_ep)
        this.onSelect(index, rowItem)
    }

    onSelect = async (index, rowItem) => {
        // this.setState({selectIndex: index});
        // console.log(this.props.episodeArray[index])
        let state = await this.state;
        if(this.props.selectIndex !== index) {

            if(this.props.commonInfo.ironsource_status === '0'){

                    if (this.props.commonInfo.ironsource_flag === 'I') {
                        this.showInterstitial();
                    }

                    if (this.props.commonInfo.ironsource_flag === 'R') {
                        this.showRewardedVideo();
                    }

            }

            // state.episode_title = state.arrData[index].movie_name;
            state.episode_title = await rowItem.episode_name;
            this.props.invokeSetIndexService(index, rowItem);
            this.props.invokeLinkDataWebservice(rowItem.episode_url);
            if(!rowItem.episode_url_caption || rowItem.episode_url_caption==='' || rowItem.episode_url_caption===null){
                this.props.invokeResetCCWebservice();
            } else {
                this.props.invokeLinkCaptionWebservice(rowItem.episode_url_caption);
            }
            state.quality = await 'Auto';
            state.isError = await false;

        }

        if(index >= (this.props.episodeArray.length - 1)){
            state.nexted = await false;
        } else {
            state.nexted = await true;
        }

        this.setState(state);
    }

    _renderRow(item, index, navigate) {
        return(
            <MovRow
                key={index}
                index={index}
                rowData={item}
                onSelect={(index, rowItem) => this.onSelect(index, rowItem)}
                selected={this.props.selectIndex}
                navigate={this.props.navigation.navigate}/>
        );
    }

    onShare(){
        // const episodeObj = this.props.episodeObj
        //  // console.log(episodeObj);
        //  Share.share({
        //      title: 'VSeries',
        //      url: 'https://wetv.vip/play?cid=z9plji82p61io2y&vid=d0031i862so&fbclid=IwAR1TiU_B8IX5YV4fCnfRXjEZf8uU3yAxfFIziaVorCLs_tv8TeoehR7ehv4&language=th',
        //      message: episodeObj.movie_name
        //  }, {
        //      //android
        //      dialogTitle: episodeObj.movie_name,
        //      //ios
        //      excludeActivityTypes: [
        //          ''
        //      ]
        //  })
    }

    onFullScreen(isFullScreen) {
        // Set the params to pass in fullscreen status to navigationOptions
        // this.props.navigation.setParams({
        //     fullscreen: !isFullscreen
        // })
        this.setState({isFullScreen})
    }

    onMorePress() {
        // Alert.alert(
        //     'Boom',
        //     'This is an action call!',
        //     [{ text: 'Aw yeah!' }]
        // )
    }

    onLoad(data) {
       //  console.log('onLoad: naturalSize: ', data.naturalSize)
       //  let state = this.state;
       //  ++state.numberLoader;
       //
       //  if(state.numberLoader >= 1){
       //      state.autoPlay = true;
       //      console.log('autoPlay: ', state.autoPlay);
       //  }
       // this.setState(state);
       // setTimeout(()=> {
       //     this.setState({autoPlay: false});
       //     console.log('TimeAutoPlay: ', false);
       // }, 20000)
    }

    toggleMute(v) {
        this.setState({muted: !this.state.muted})
    }

    onVolume(val) {
        let state = this.state;
        state.volume = val;
        if ( state.volume <= 0 ) {
            state.muted = true;
        }else {
            state.muted = false;
        }
        SystemSetting.setVolume(state.volume);
        this.setState(state);
    }

    onBrightVolume(val) {
        let state = this.state;
        state.brightVolume = (val===0)? 0.01: val;
        SystemSetting.setAppBrightness(state.brightVolume);
        this.setState(state);
    }

    renderEpiside() {

       if(this.state.isFullscreen) null;

       if(this.props.showEpisodeLoading) return (
           <View style={{flex: 1, marginTop: 30}}>
               <Loading/>
           </View>
       )

       return (
           <View>
               <View style={styles.descriptionContainer}>
                   <View style={styles.subView}>
                       <View style={styles.subtitle}>
                           {/*<Text style={[styles.text, styles.subTitleText]}>{this.props.episodeObj.movie_year || this.state.data.movie_year}</Text>*/}
                           <Text style={[styles.subTitleText, styles.cate]}>{this.props.episodeObj.movie_year || this.state.data.movie_year}</Text>
                           <Text style={[styles.subTitleText, styles.cate]}>{this.props.episodeObj.movie_quality_type || this.state.data.movie_quality_type}</Text>
                           <Text style={[styles.subTitleText, styles.cate]}>{this.props.episodeObj.movie_score || this.state.data.movie_score}</Text>
                           <Text style={[styles.subTitleText, styles.cate]}>{this.props.episodeObj.movie_long_time || this.state.data.movie_long_time}</Text>
                           {/*<Text style={[styles.text, styles.subTitleText]}>{this.props.episodeObj.story_desc || this.state.data.story_desc}</Text>*/}
                           {/*<Text style={[styles.text, styles.subTitleText]}>{this.getLastSeason()} Season</Text>*/}
                       </View>
                       <View style={styles.subtitle}>
                           {/*<Text style={[styles.text, styles.subTitleText]}>{this.props.episodeObj.movie_view}</Text>*/}
                           <NumberFormat value={this.props.episodeObj.movie_view || this.state.data.movie_view} displayType={'text'} thousandSeparator={true} prefix={''} renderText={value => <Text style={styles.text}>{value}</Text>} />
                           <EvilIcons
                               style={styles.shareIcon}
                               name={'eye'}
                               color="red"
                               size={20}
                           />
                       </View>
                   </View>

                   <View style={styles.nameContainer}>
                       <Text style={[styles.text, styles.titleName]} numberOfLines={3}>{this.props.episodeObj.movie_name || this.state.data.movie_name}</Text>
                       <View style={styles.subtitle}>
                           <Text style={[styles.subTitleText, styles.category]}>{this.props.episodeObj?.category ?  this.props.episodeObj?.category?.cate_name : this.state.data?.category?.cate_name}</Text>

                           <Text style={[styles.subTitleText, styles.cate]}>{this.props.episodeObj?.movie_voice || this.state.data?.movie_voice}</Text>

                       </View>
                       <View style={styles.subtitle}>
                           <Text style={[styles.subTitleText, styles.cate]}>{this.props.episodeObj?.movie_director || this.state.data?.movie_director}</Text>
                       </View>
                       <View style={styles.subtitle}>
                           <Text style={[styles.subTitleText, styles.cate]}>{this.props.episodeObj?.movie_writer || this.state.data?.movie_writer}</Text>
                       </View>
                       <View style={styles.subtitle}>
                           <Text style={[styles.subTitleText, styles.cate]}>{this.props.episodeObj?.movie_actor || this.state.data?.movie_actor}</Text>
                       </View>

                   </View>
                   <View style={styles.subtitle}>
                       <View style={styles.myShareIcon}>
                           <Text style={[styles.text, styles.subTitleText]}>VIP</Text>
                       </View>
                       {/*<Text style={[styles.text, styles.subTitleText]}>รายการของฉัน</Text>*/}
                       <TouchableHighlight underlayColor="transparent" onPress={() => this.onLike()}>
                           <View style={styles.myShareIcon}>
                               <IonIcons
                                   style={styles.shareIcon}
                                   name={this.state.isLike? 'ios-heart': 'ios-heart-empty'}
                                   color="red"
                                   size={20}
                               />
                               <Text style={styles.text}>รายการของฉัน</Text>
                           </View>
                       </TouchableHighlight>
                       {/*<TouchableHighlight underlayColor="transparent" onPress={() => this.onShare()}>*/}
                       {/*<View style={styles.myShareIcon}>*/}
                       {/*<Icon*/}
                       {/*style={styles.shareIcon}*/}
                       {/*name="share-alt"*/}
                       {/*color="#ccd4ef"*/}
                       {/*size={20}*/}
                       {/*/>*/}
                       {/*<Text style={styles.text}>แชร์</Text>*/}
                       {/*</View>*/}
                       {/*</TouchableHighlight>*/}
                   </View>
                   <View style={styles.description}>
                       {/*<Text style={[styles.text, styles.light]}>{this.resumeDescription(description)}.</Text>*/}
                       {/*<HTML html={this.state.data.story_line} imagesMaxWidth={Dimensions.get('window').width} />*/}
                       <Text style={[styles.text, styles.light]}>{this.props.episodeObj.movie_desc || this.state.data.movie_desc}</Text>
                   </View>
                   {/*<Text style={[styles.text]}>Cast: {this.getCast()}. </Text>*/}
                   {/*<Text style={[styles.text]}>{this.state.data.story_desc} </Text>*/}
                   <View style={styles.shareListIcons}>
                       <View style={styles.myListIcon}>
                           <Text style={[styles.text, styles.titleList]}> ลิสต์การรับชม </Text>
                           <IonIcons
                               style={styles.listIcon}
                               name="md-checkmark"
                               color="#151515"
                               size={25}
                           />
                       </View>
                   </View>
               </View>
               <View style={{marginBottom: 30}}>
                   {this.renderEpisodeList()}
                   {/*{this.props.episodeArray.map( (item, index) => {*/}
                       {/*return this._renderRow(item, index)*/}
                   {/*})}*/}
                   {/*{this.state.arrData.map( (item, index) => {*/}
                       {/*return this._renderRow(item, index)*/}
                   {/*})}*/}
                   {/*{this.props.showPageEpisodeLoading && this._renderFooter()}*/}
               </View>
           </View>
       )
    }

    renderEpisodeList() {
        if(this.props.showEpListLoading) return <Loading/>
        return (
            <View>
                {this.props.episodeArray.map( (item, index) => {
                    return this._renderRow(item, index)
                })}
            </View>
        )
    }

    _renderFooter = () => {
        return (
            <ActivityIndicator
                animating={true}
                style={{ color: 'red' , marginBottom: 10, marginTop: 10}}
            />
        );
    };

    onQuarity(){
        let state = this.state;
        state.isQua = !state.isQua;
        this.setState(state);

        setTimeout(()=> {
            if(this.state.isQua){
                this.setState({isQua: false});
            }
        }, 4000);
    }

    onSelectQuarity(item) {
        let state = this.state;
        this.props.invokeItemPlayWebservice(item);
        state.quality = item.quarity + '';
        state.isQua = false;
        this.setState(state);
    }

    onError(e){
        this.setState({isError: true})
    }

    onBuffer = (e) => {
        // console.log('onBuffer: ', e)
        let state = this.state;
        if(!e.isBuffering){
            state.bandwidth = 0;
            setTimeout(()=>{
                this.setState(state);
            },500)
        }


    }

    onBandwidthUpdate = (v) => {
        // console.log('onBandwidthUpdate: ', v.bitrate)
        this.setState({bandwidth: v.bitrate});
    }

    checkUrl() {
        // console.log(this.props.selectVdo)
        if(_.has(this.props.selectVdo, 'file_url')) {
            return this.props.selectVdo.file_url;
        } else {
            return 0;
        }
    }

    onScroll = ({nativeEvent}) => {
        if(this.isCloseToTop(nativeEvent)){

        }
        if(this.isCloseToBottom(nativeEvent)){
            const page = this.props.page;
            ++page.pageNumber;
            if(page.pageNumber < page.totalPages) this.props.invokeEpisodePageDataWebservice(page, this.state.movie_name);
        }

    }

    isCloseToBottom({layoutMeasurement, contentOffset, contentSize}){
        return layoutMeasurement.height + contentOffset.y >= contentSize.height - 20;
    }

    isCloseToTop({layoutMeasurement, contentOffset, contentSize}){
        return contentOffset.y == 0;
    }

    render() {
        const {goBack} = this.props.navigation;
        if(this.state.loading) return <AnimateLoading/>;
        // console.log(this.state.muted);
        // const {Container, ScrollView} = AFPlayer;

        return (
            <View style={Styles.flex}>
                <AFPlayer
                    autoPlay={this.state.autoPlay}
                    onBandwidthUpdate={(v)=>this.onBandwidthUpdate(v)}
                    onLoad={(v) => this.onLoad(v)}
                    url={this.checkUrl()}
                    style={{height: styles.thumbnail.height}}
                    title={this.state.episode_title? this.state.episode_title : this.props.episodeObj.movie_name}
                    placeholder={this.props.episodeObj.poster_url || this.state.data.poster_url}
                    rotateToFullScreen
                    hideFullScreenControl={false}
                    // inlineOnly={false}
                    onBuffer={this.onBuffer}
                    volume={this.state.volume}
                    muted={this.state.muted}
                    brightVolume={this.state.brightVolume}
                    bandwidth={this.state.bandwidth}
                    onVolume={(v) => this.onVolume(v)}
                    onBrightVolume={(v) => this.onBrightVolume(v)}
                    toggleMute={() => this.toggleMute()}
                    onNext={() => this.onNext()}
                    nexted={this.state.nexted}
                    quality={this.state.quality}
                    isQua={this.state.isQua}
                    quarityArr={this.props.movieArray}
                    onQuarity={() => this.onQuarity()}
                    onSelectQuarity={(v) => this.onSelectQuarity(v)}
                    selectedTextTrack={this.props.selectCap}
                    textTracks={this.props.captionArray}
                />
                <ScrollView style={{flex: 1}} onScroll={this.onScroll}>
                    <Container style={{margin: 10}}>
                        {this.renderEpiside()}
                    </Container>
                </ScrollView>
            </View>
        )
    }
}


const styles = StyleSheet.create({
    nameContainer: {
        backgroundColor: 'transparent',
    },
    header: {
        backgroundColor: 'white',
        paddingVertical: 10,
        alignItems: 'center',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1
    },
    closeButton: {
        position: 'absolute',
        top: 15,
        right: 10,
        zIndex: 2
    },
    headerText: {
        color: 'white',
        fontSize: 20
    },
    headerWithIcon: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    iconDown: {
        marginLeft: 5
    },
    titleShow: {
        fontSize: 25,
        paddingLeft: 10,
        marginBottom: 10,
        color: 'white'
    },
    container: {
        flex: 1,
        backgroundColor: 'white'
    },
    thumbnail: {
        width: width,
        height: 220,
    },
    buttonPlay: {
        justifyContent: 'center',
        flex: 1,
        alignItems: 'center'
    },
    iconPlay: {
        opacity: 0.7,
        backgroundColor: 'transparent'
    },
    descriptionContainer: {
        paddingHorizontal: 1
    },
    subtitle: {
        flexDirection: 'row',
        paddingVertical: 10
    },
    subView: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    subTitleText: {
        marginRight: 20
    },
    text: {
        color: Colors.title,
        fontSize: 14
    },
    shareListIcons: {
        flexDirection: 'row',
        marginVertical: 1
    },
    listIcon: {
        height: 25,
        paddingTop: 1
    },
    shareIcon: {
        height: 25,
        paddingRight: 5,
        paddingTop: 2
    },
    myListIcon: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 40
    },
    myShareIcon: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingRight: 10
    },
    description: {
        marginVertical: 10
    },
    light: {
        fontWeight: '200'
    },
    titleName: {
        fontSize: 16,
        paddingLeft: 0,
        marginBottom: 10,
        fontWeight: 'bold'
    },
    titleList: {
        fontWeight: 'bold',
        paddingRight: 5,
    },
    category: {
        backgroundColor: '#2a9fd6',
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 5,
        fontWeight: 'bold',
        color: 'white'
    },
    cate: {
        backgroundColor: '#555',
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 5,
        fontWeight: 'bold',
        color: 'white'
    }
})
