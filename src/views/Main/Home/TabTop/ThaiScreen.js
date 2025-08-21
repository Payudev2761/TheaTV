import React, { Component } from 'react';
import { View, ScrollView, RefreshControl } from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import PropTypes from 'prop-types';
import { Styles } from '../../../../theme';
import {Page} from '../../../../store';
import {invokeThaiDataWebservice} from '../../../../services';
import { SeriesList } from '../List';
class ThaiScreen extends Component {

    static propTypes = {
        thaiPage: PropTypes.object,
        thaiArray: PropTypes.array,
        showThaiLoading: PropTypes.bool,
        showThaiPageLoading: PropTypes.bool,
        invokeThaiDataWebservice: PropTypes.func,
    };

    componentDidMount() {
        this.props.invokeThaiDataWebservice(new Page());
    }

    _onRefresh = () => {
        this.props.invokeThaiDataWebservice(new Page());
    }

    onScroll = ({nativeEvent}) => {
        if(this.isCloseToTop(nativeEvent)){

        }
        if(this.isCloseToBottom(nativeEvent)){

            const page = this.props.thaiPage;
            ++page.pageNumber;
            if(page.pageNumber < page.totalPages) this.props.invokeThaiDataWebservice(page);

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
                        showPageLoading={this.props.showThaiPageLoading}
                        showLoading={this.props.showThaiLoading}
                        seriesArray={this.props.thaiArray}
                        navigate={this.props.navigation.navigate} isCategory/>

                </ScrollView>
            </View>
        )
    }
}

const mapStateToProps = (state, ownProps) => {

    const {
        dashBoardState: {
            showThaiLoading,
            showThaiPageLoading
        },
        categoriesState: {
            thaiArray,
            thaiPage
        }
    } = state;

    return {
        thaiArray,
        thaiPage,
        showThaiLoading,
        showThaiPageLoading
    }
}

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({ invokeThaiDataWebservice }, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(ThaiScreen);
