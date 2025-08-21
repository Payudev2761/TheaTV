import React, { Component } from 'react';
import { View, ScrollView, RefreshControl } from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import PropTypes from 'prop-types';
import { Styles } from '../../../../theme';
import {Page} from '../../../../store';
import {invokeKoreanDataWebservice} from '../../../../services';
import { SeriesList } from '../List';
class KoreaScreen extends Component {

    static propTypes = {
        koreaPage: PropTypes.object,
        koreaArray: PropTypes.array,
        showKoreaLoading: PropTypes.bool,
        showKoreaPageLoading: PropTypes.bool,
        invokeKoreanDataWebservice: PropTypes.func,
    };

    componentDidMount() {
        this.props.invokeKoreanDataWebservice(new Page());
    }

    _onRefresh = () => {
        this.props.invokeKoreanDataWebservice(new Page());
    }

    onScroll = ({nativeEvent}) => {
        if(this.isCloseToTop(nativeEvent)){

        }
        if(this.isCloseToBottom(nativeEvent)){

            const page = this.props.koreaPage;
            ++page.pageNumber;
            if(page.pageNumber < page.totalPages) this.props.invokeKoreanDataWebservice(page);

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
                        showPageLoading={this.props.showKoreaPageLoading}
                        showLoading={this.props.showKoreaLoading}
                        seriesArray={this.props.koreaArray}
                        navigate={this.props.navigation.navigate} isCategory/>

                </ScrollView>
            </View>
        )
    }
}

const mapStateToProps = (state, ownProps) => {

    const {
        dashBoardState: {
            showKoreaLoading,
            showKoreaPageLoading
        },
        categoriesState: {
            koreaArray,
            koreaPage
        }
    } = state;

    return {
        koreaArray,
        koreaPage,
        showKoreaLoading,
        showKoreaPageLoading
    }
}

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({ invokeKoreanDataWebservice }, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(KoreaScreen);
