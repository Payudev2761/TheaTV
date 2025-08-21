import React, { PureComponent } from 'react';
import {
    View,
    Text,
    Image,
    TouchableHighlight,
    Dimensions
} from 'react-native';
import PropTypes from 'prop-types';
import CardView from 'react-native-cardview';
const {width, height} = Dimensions.get('window');
export default class AdsRow extends PureComponent {

    static propTypes = {
        index: PropTypes.number,
        rowData: PropTypes.object,
    };

    render() {
        return (
            <CardView
                style={{
                    width: width - 20, height: null,
                    marginTop: 5
                }}
                cardElevation={0}
                cardMaxElevation={0}
                cornerRadius={5}>

                    <View style={{backgroundColor: 'white', justifyContent: 'center'}}>
                        <Image
                            resizeMode="cover" // stretch
                            style={{height: 250, width: null }}
                            source={require('../assets/background.png')}
                            // source={{uri: this.props.rowData.poster_url}}
                        />

                        <View style={{paddingHorizontal: 10}}>

                            <Text style={{fontSize: 12, color: '#000000', fontWeight: 'bold', marginTop: 5}}
                                  numberOfLines={1}>
                                {this.props.rowData.movie_continue}
                            </Text>

                            <Text style={{fontSize: 14, color: 'gray', marginTop: 2}} >
                                {this.props.rowData.story_line}
                            </Text>

                        </View>

                    </View>
            </CardView>
        );
    }

}
