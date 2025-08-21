import React, {Component} from 'react';
// import {
//     NavigationEventPayload,
//     NavigationEventSubscription,
//     NavigationScreenProp,
//     NavigationState,
// } from 'react-navigation';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {StatusBar, Text, View, StyleSheet, Dimensions} from 'react-native';
import {Styles} from '../../../theme';
import {Loading} from '../../../component';
import Video from 'react-native-video';
const { width, height } = Dimensions.get("window");
export default class TeaserScreen extends Component {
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
                name="play-circle-outline"
                size={horizontal ? 20 : 24}
                style={{ color: tintColor }}
            />
        ),
        tabBarLabel: 'ตัวอย่างซีรีส์',
    };
    componentDidMount(){
        if(this.props.hitArray.length > 0){
            this.props.invokeTeaserLinkDataWebservice(this.props.hitArray[0].trailer_url)
        }
    }

    videoError(e) {
        console.log('videoError: ', e);
    }

    render() {
        // if(this.props.showTeaserLoading) return <Loading/>;
        return (
            <View style={{flex: 1}}>
                <StatusBar backgroundColor="white" barStyle="dark-content"/>
                <View style={[Styles.container, {backgroundColor: 'black'}]}>
                    {/*<Text>TeaserScreen Test Main > BottomTab > Teaser</Text>*/}
                   <Video
                       // source={ require('../../../assets/5dce10557088c78014b1f112.m3u8')}
                       //  source={{ uri: 'https://vmovie.tv:2087/api/vdo/hls/stream/1080/5dce10557088c78014b1f112.m3u8', type: 'm3u8' }}
                        // source={{ uri: require('../../../assets/5dce10557088c78014b1f112.m3u8')}}
                        // source={{ uri: 'https://vmovie.tv:2087/api/vdo/hls/stream/1080/5dce10557088c78014b1f112.m3u8', type: 'm3u8'  }}
                        // source={{ uri: 'http://10.11.111.17:3000/41f8d6fb2ccacab8042ac58784053ee9.m3u8', type: 'm3u8' }}
                        source={{ uri: 'https://load-cdn-3.anime-live.com/drive//hls/56635ca1453231e05cb1eafd87f1ecca/56635ca1453231e05cb1eafd87f1ecca.m3u8', type: 'm3u8' }}
                        // source={{ uri: 'https://stream-cdn-m.anime-live.com/drive//hls/41f8d6fb2ccacab8042ac58784053ee9/41f8d6fb2ccacab8042ac58784053ee9.m3u8', type: 'm3u8' }}
                        // source={{ uri: 'http://139.59.118.224:8080/api/vdo/hls/stream/5dc93c6725a1912e1bd4fd88', type: 'm3u8' }}
                        // source={{ uri: 'http://139.59.118.224:8080/api/vdo/hls/stream/5dc93c6725a1912e1bd4fd88', type: 'm3u8' }}
                        // source={{ uri: this.props.teaserArray[0].file_url }}
                        style={styles.backgroundVideo}
                        muted={true}
                        repeat={true}
                        resizeMode={"contain"}
                        rate={1.0}
                        onError={(e) => this.videoError(e)}
                        ignoreSilentSwitch={"obey"}
                    />

                    {/*{this.props.teaserArray.length > 0 && <Video*/}
                        {/*source={{ uri: 'https://d2zihajmogu5jn.cloudfront.net/bipbop-advanced/bipbop_16x9_variant.m3u8', type: 'm3u8' }}*/}
                        {/*// source={{ uri: 'http://139.59.118.224:8080/api/vdo/hls/stream/5dc93c6725a1912e1bd4fd88', type: 'm3u8' }}*/}
                        {/*// source={{ uri: this.props.teaserArray[0].file_url }}*/}
                        {/*style={styles.backgroundVideo}*/}
                        {/*muted={true}*/}
                        {/*repeat={true}*/}
                        {/*resizeMode={"contain"}*/}
                        {/*rate={1.0}*/}
                        {/*onError={(e) => this.videoError(e)}*/}
                        {/*ignoreSilentSwitch={"obey"}*/}
                    {/*/>*/}
                    {/*}*/}
                </View>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    backgroundVideo: {
        height: height,
        position: "absolute",
        top: 0,
        left: 0,
        alignItems: "stretch",
        bottom: 0,
        right: 0
    }
});
