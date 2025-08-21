import React, { Component } from 'react';
import {
    View,
    StyleSheet,
    FlatList,
    Text,
    Dimensions, ActivityIndicator,
} from 'react-native';
import PropTypes from 'prop-types';

import {Loading, SeriesRow} from '../../../../component';

export default class SeriesList extends Component {

    static propTypes = {
        showPageLoading: PropTypes.bool,
        showLoading: PropTypes.bool,
        seriesArray: PropTypes.array,
        navigate: PropTypes.any,
        isHome: PropTypes.bool,
        isSearch: PropTypes.bool,
        isCategory: PropTypes.bool,
    };

    _renderRow(item, index, navigate) {
        // console.log(index)
        // console.log(this.props.isSearch)
        return(
            <SeriesRow
                key={index}
                index={index}
                rowData={item}
                navigate={navigate}
            />
        );
    }


    _keyExtractor(index) {
        return index.toString();
    }
    _renderFooter = () => {
        // if (!this.state.loading) return null;
        return (
            <ActivityIndicator
                animating={true}
                style={{ color: '#000' , marginBottom: 20, marginTop: 20}}
            />
        );
    };
    _renderScreen() {
        if (this.props.showLoading) {
            return (
                this.props.isCategory ? <View style={{padding: 30}}><Loading isCategory/></View>: <Loading/>
            );
        } else {
            return (
                <View style={{paddingTop: 15}}>
                    {this.props.isHome && <Text style={{color: 'black', marginHorizontal: 10, paddingTop: 0, fontWeight: 'bold'}}>
                        อัพเดตล่าสุด
                    </Text>}
                    {(this.props.seriesArray.length===0 && !this.props.isSearch)&&<View style={styles.textBox}>
                        <Text style={styles.text}>เร็วๆ นี้</Text></View>}
                    <View style={styles.row}>
                        {
                            this.props.seriesArray.map( (item, index) => {
                            return this._renderRow(item, index, this.props.navigate)
                            })
                        }
                    </View>
                    {this.props.showPageLoading && this._renderFooter()}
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
        flex: 1,
        width: Dimensions.get('window').width,
        backgroundColor: 'transparent' // #F1F1F1F1
    },
    loading: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white'
    },
    textBox: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 100,
    },
    text:{
        fontWeight: 'bold',
        color: '#C4314C'
    },
    hit: {
        paddingVertical: 10,
        marginLeft: 5,
        width:  Dimensions.get('window').width - 9
    },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingVertical: 10,
        marginLeft: 5,
    }
});
