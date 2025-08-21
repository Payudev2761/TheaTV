import React, { Component } from 'react';
import { View, ScrollView, RefreshControl } from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import PropTypes from 'prop-types';
import { Styles } from '../../../../theme';
import {Page} from '../../../../store';
import {invokeChinaDataWebservice} from '../../../../services';
import { SeriesList } from '../List';
class ChinaScreen extends Component {

    static propTypes = {
        chinaPage: PropTypes.object,
        chinaArray: PropTypes.array,
        showChinaLoading: PropTypes.bool,
        showChinaPageLoading: PropTypes.bool,
        invokeChinaDataWebservice: PropTypes.func,
    };

    componentDidMount() {
        this.props.invokeChinaDataWebservice(new Page());
    }

    _onRefresh = () => {
        this.props.invokeChinaDataWebservice(new Page());
    }

    onScroll = ({nativeEvent}) => {
        if(this.isCloseToTop(nativeEvent)){

        }
        if(this.isCloseToBottom(nativeEvent)){

            const page = this.props.chinaPage;
            ++page.pageNumber;
            if(page.pageNumber < page.totalPages) this.props.invokeChinaDataWebservice(page);

        }

    }
    isCloseToBottom({layoutMeasurement, contentOffset, contentSize}){
        return layoutMeasurement.height + contentOffset.y >= contentSize.height - 20;
    }
    isCloseToTop({layoutMeasurement, contentOffset, contentSize}){
        return contentOffset.y == 0;
    }

    render() {
        return (
            <View style={Styles.container}>
                <ScrollView style={Styles.scrollView}
                            showsVerticalScrollIndicator={false}
                            onScroll={this.onScroll}
                            refreshControl={
                                <RefreshControl
                                    refreshing={false}
                                    onRefresh={this._onRefresh}
                                />
                            }>
                    <SeriesList
                        showPageLoading={this.props.showChinaPageLoading}
                        showLoading={this.props.showChinaLoading}
                        seriesArray={this.props.chinaArray}
                        navigate={this.props.navigation.navigate} isCategory/>

                </ScrollView>
            </View>
        )
    }
}

const mapStateToProps = (state, ownProps) => {

    const {
        dashBoardState: {
            showChinaLoading,
            showChinaPageLoading
        },
        categoriesState: {
            chinaArray,
            chinaPage
        }
    } = state;

    return {
        chinaArray,
        chinaPage,
        showChinaLoading,
        showChinaPageLoading
    }
}

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({ invokeChinaDataWebservice }, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(ChinaScreen);
