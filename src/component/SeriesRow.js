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
import {Colors} from '../theme';
const width = (Dimensions.get('window').width / 3) - 5;
export default class SeriesRow extends PureComponent {

    static propTypes = {
        index: PropTypes.number,
        rowData: PropTypes.object,
        navigate: PropTypes.any,
    };

    render() {
        return (
            <CardView
                style={{
                    width: width, height: 200,
                    marginLeft: (this.props.index % 3 === 0)? 0: 3,
                    marginTop: 5,
                    backgroundColor: 'transparent'
                }}
                cardElevation={0}
                cardMaxElevation={0}
                cornerRadius={0}>
                <TouchableHighlight
                    underlayColor={'transparent'}
                    onPress={() => this.props.navigate('Movie', {rowData: this.props.rowData})}>

                    <View>

                        <Image
                            resizeMode="cover" // stretch
                            style={{height: 150, width: width, borderRadius: 2}}
                            source={{uri: this.props.rowData.poster_url}}
                            // onError={(err)=> console.log('error: ', err.error)}
                        />


                        <View style={{paddingHorizontal: 10}}>

                            <Text style={{fontSize: 11, color: Colors.title, fontWeight: 'bold', marginTop: 5}}
                                  numberOfLines={2}>
                                {this.props.rowData.movie_name}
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
