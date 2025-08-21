import React, { Component } from 'react';
import {
    View,
    StyleSheet,
    TouchableHighlight,
    Text,
    Image,
    Dimensions
} from 'react-native';
import PropTypes from 'prop-types';
import CardView from 'react-native-cardview';
import {Loading, Banner} from '../../../../component';
import {Styles} from '../../../../theme';
const {width} = Dimensions.get('window');
export default class BannerList extends Component {
    static propTypes = {
        showLoading: PropTypes.bool,
        bannerArray: PropTypes.array,
        navigate: PropTypes.any
    };
    renderDot = () => {
        return <View style={{
            // backgroundColor: 'rgba(0,0,0,.2)',
            backgroundColor: 'transparent',
            width: 8,
            height: 8,
            borderRadius: 4,
            borderWidth: 1,
            borderColor: '#fff',
            marginLeft: 3,
            marginRight: 3,
            marginTop: 3,
            marginBottom: 3,
        }}/>
    };
    _keyExtractor(data) {
        return data.id;
    }
    _renderScreen() {
        if (this.props.showLoading) return <Loading/>;
        return (
            <View style={Styles.container}>
                <CardView
                    style={{width: width, height: 200, margin: 0}}
                    cardElevation={1}
                    cardMaxElevation={5}
                    cornerRadius={2}>
                    <Banner style={styles.wrapper} pageMargin={-32} loop={true} autoplay={true} autoplayTimeout={5} autoplayDirection={true}
                            activeDotColor={'#fff'} dot={this.renderDot()} paginationStyle={styles.dotStyle}>
                        {
                            this.props.bannerArray.map((item, i) =>

                                <View style={styles.slide} key={i}>
                                    <Image
                                        key={i}
                                        style={styles.image}
                                        source={{uri: item.img_url}}
                                        placeholderColor='#b3e5fc'/>
                                </View>
                            )
                        }
                    </Banner>

                </CardView>
            </View>
        );
    }

    render() {
        return (
            <View style={styles.container}>
                {this._renderScreen()}
            </View>
        );
    }

}

const styles = StyleSheet.create({
    container: {
        height: 200,
        backgroundColor: '#F1F1F1F1'
    },
    dotStyle: {
    },
    wrapper:{
        backgroundColor: '#F1F1F1F1',
    },
    slide: {
        flex: 1,
        paddingHorizontal: 17,
        paddingVertical: 6
    },
    image: {
        flex: 1,
        borderRadius: 3,
    },
});
