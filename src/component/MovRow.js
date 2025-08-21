import React, { PureComponent } from 'react';
import {
    View,
    Text,
    TouchableHighlight,
    Dimensions, StyleSheet,
} from 'react-native';

import PropTypes from 'prop-types';
import CardView from 'react-native-cardview';
import IonIcons from 'react-native-vector-icons/Ionicons';
import {Colors} from '../theme';
const width = Dimensions.get('window').width;
export default class MovRow extends PureComponent {

    static propTypes = {
        index: PropTypes.number,
        rowData: PropTypes.object,
        navigate: PropTypes.any,
        onSelect: PropTypes.func,
        selected: PropTypes.number
    };

    onClick() {
        this.props.onSelect(this.props.index, this.props.rowData);
        // this.props.navigate('Play', {rowData: this.props.rowData});
    }

    render() {
        if(!(this.props.rowData.status==='1')) return (
            <CardView
                style={{
                    flex: 1,
                    width: width - 20,
                    paddingVertical: 10,
                    marginVertical: 5,
                    marginHorizontal: 10,
                    backgroundColor: 'transparent'
                }}
                cardElevation={0}
                cardMaxElevation={5}
                cornerRadius={3}>


                <View style={(this.props.selected === this.props.index)? styles.selected: styles.unSelected}>

                    <View style={{paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between'}}>

                        <Text style={{fontSize: 12, color: Colors.light, fontWeight: 'bold', marginTop: 2}}
                              numberOfLines={1}>
                            {this.props.rowData.episode_name}
                        </Text>
                        <IonIcons
                            name="ios-arrow-forward"
                            color="#151515"
                            size={20}
                        />

                    </View>

                </View>
            </CardView>
        );
        return (
            <TouchableHighlight
                underlayColor={'transparent'}
                onPress={() => this.onClick()}>
            <CardView
                style={{
                    flex: 1,
                    width: width - 20,
                    paddingVertical: 10,
                    marginVertical: 5,
                    marginHorizontal: 10,
                    backgroundColor: 'transparent'
                }}
                cardElevation={0}
                cardMaxElevation={5}
                cornerRadius={3}>


                    <View style={(this.props.selected === this.props.index)? styles.selected: styles.unSelected}>

                        <View style={{paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between'}}>

                            <Text style={{fontSize: 12, color: Colors.title, fontWeight: 'bold', marginTop: 2}}
                                  numberOfLines={1}>
                                {this.props.rowData.episode_name}
                            </Text>
                            <IonIcons
                                name="ios-arrow-forward"
                                color="#151515"
                                size={20}
                            />

                        </View>

                    </View>
            </CardView>
            </TouchableHighlight>
        );
    }

}

const styles = StyleSheet.create({
    selected: {
        flex: 1,
        borderLeftWidth: 3,
        borderLeftColor: 'red',
        // borderTopLeftRadius: 1,
        // borderBottomLeftRadius: 1
    },
    unSelected: {
        flex: 1
    }
});
