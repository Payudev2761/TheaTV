import React, { Component } from 'react';
import { View, ScrollView, RefreshControl } from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import PropTypes from 'prop-types';
import { Styles } from '../../../../theme';
import {Page} from '../../../../store';
import {invokeJapanDataWebservice} from '../../../../services';
import { SeriesList } from '../List';
class JapanScreen extends Component {

    static propTypes = {
        japanPage: PropTypes.object,
        japanArray: PropTypes.array,
        showJapanLoading: PropTypes.bool,
        showJapanPageLoading: PropTypes.bool,
        invokeJapanDataWebservice: PropTypes.func,
    };

    componentDidMount() {
        this.props.invokeJapanDataWebservice(new Page());
    }

    _onRefresh = () => {
        this.props.invokeJapanDataWebservice(new Page());
    }

    onScroll = ({nativeEvent}) => {
        if(this.isCloseToTop(nativeEvent)){

        }
        if(this.isCloseToBottom(nativeEvent)){

            const page = this.props.japanPage;
            ++page.pageNumber;
            if(page.pageNumber < page.totalPages) this.props.invokeJapanDataWebservice(page);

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
                        showPageLoading={this.props.showJapanPageLoading}
                        showLoading={this.props.showJapanLoading}
                        seriesArray={this.props.japanArray}
                        navigate={this.props.navigation.navigate} isCategory/>

                </ScrollView>
            </View>
        )
    }
}

const mapStateToProps = (state, ownProps) => {

    const {
        dashBoardState: {
            showJapanLoading,
            showJapanPageLoading
        },
        categoriesState: {
            japanArray,
            japanPage
        }
    } = state;

    return {
        japanArray,
        japanPage,
        showJapanLoading,
        showJapanPageLoading
    }
}

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({ invokeJapanDataWebservice }, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(JapanScreen);
