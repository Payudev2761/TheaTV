import React, { Component } from 'react';
import {
    View,
    StyleSheet,
    Text,
    FlatList,
    Dimensions,
} from 'react-native';
import PropTypes from 'prop-types';
import IonIcons from 'react-native-vector-icons/Ionicons'
import {Loading, HitRow} from '../../../../component';


export default class HitList extends Component {

    static propTypes = {
        showLoading: PropTypes.bool,
        hitArray: PropTypes.array,
        navigate: PropTypes.any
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

    _renderScreen() {
        if (this.props.showLoading) {
            return (
                <Loading/>
            );
        } else {
            return (
                <View>
                    <View style={{flexDirection: 'row',}}>
                        <Text style={{color: 'black', marginHorizontal: 10, paddingTop: 5, fontWeight: 'bold'}}>
                            เรื่องฮิต TOP 20
                        </Text>
                        <IonIcons
                            style={{height: 25, paddingTop: 5}}
                            name="ios-arrow-forward"
                            color="#151515"
                            size={20}
                        />
                    </View>

                    <FlatList
                        contentContainerStyle={{ paddingRight: 5 }}
                        style={styles.hit}
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        data={this.props.hitArray}
                        renderItem={item => this._renderRow(item, this.props.navigate)}
                        keyExtractor={(item, index) => this._keyExtractor(index)} />
                </View>
            );
        }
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
        position: 'relative',
        width: Dimensions.get('window').width,
        height: 220,
        backgroundColor: 'white', // #F1F1F1F1 white
    },
    hit: {
      paddingVertical: 10,
      paddingLeft: 5,
    }
});
