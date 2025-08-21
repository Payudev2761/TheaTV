import React, { PureComponent } from 'react';
import {
    View,
    Text,
    Image,
    TouchableHighlight,
    Dimensions,
    Linking,
} from 'react-native';

import PropTypes from 'prop-types';
import CardView from 'react-native-cardview';
import {Colors} from '../theme';
import {link} from '../../app';
const width = (Dimensions.get('window').width / 2) - 6;
export default class AdsItem extends PureComponent {

    static propTypes = {
        index: PropTypes.number,
        rowData: PropTypes.object,
    };

    render() {
        return (
            <CardView
                style={{
                    width: width, height: 140,
                    marginLeft: (this.props.index % 2 === 0)? 0: 3,
                    marginTop: 5,
                    backgroundColor: 'transparent'
                }}
                cardElevation={0}
                cardMaxElevation={0}
                cornerRadius={0}>
                <TouchableHighlight
                    underlayColor={'transparent'}
                    onPress={() => Linking.openURL(`${link}${this.props.rowData.slug_url_th}`).catch((err) => {/*console.error('An error occurred', err)*/} )}>

                    <View>

                        <Image
                            resizeMode="cover" // stretch
                            style={{height: 90, width: width, borderRadius: 3}}
                            source={require('../assets/background.png')}
                            // onError={(err)=> console.log('error: ', err.error)}
                        />


                        <View style={{paddingHorizontal: 10}}>

                            <Text style={{fontSize: 11, color: Colors.title, fontWeight: 'bold', marginTop: 5}}
                                  numberOfLines={1}>
                                {this.props.rowData.movie_continue}
                            </Text>

                            <Text style={{fontSize: 10, color: 'gray', marginTop: 2}} numberOfLines={1}>
                                {this.props.rowData.story_desc}
                            </Text>

                        </View>

                    </View>
                </TouchableHighlight>
            </CardView>
        );
    }

}
