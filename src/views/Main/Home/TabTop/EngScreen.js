import React, { Component } from 'react';
import { View, ScrollView, RefreshControl } from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import PropTypes from 'prop-types';
import { Styles } from '../../../../theme';
import {Page} from '../../../../store';
import {invokeEngDataWebservice} from '../../../../services';
import { SeriesList } from '../List';
class EngScreen extends Component {

    static propTypes = {
        engPage: PropTypes.object,
        engArray: PropTypes.array,
        showEngLoading: PropTypes.bool,
        showEngPageLoading: PropTypes.bool,
        invokeEngDataWebservice: PropTypes.func,
    };

    componentDidMount() {
        this.props.invokeEngDataWebservice(new Page());
    }

    _onRefresh = () => {
        this.props.invokeEngDataWebservice(new Page());
    }

    onScroll = ({nativeEvent}) => {
        if(this.isCloseToTop(nativeEvent)){

        }
        if(this.isCloseToBottom(nativeEvent)){

            const page = this.props.engPage;
            ++page.pageNumber;
            if(page.pageNumber < page.totalPages) this.props.invokeEngDataWebservice(page);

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
                        showPageLoading={this.props.showEngPageLoading}
                        showLoading={this.props.showEngLoading}
                        seriesArray={this.props.engArray}
                        navigate={this.props.navigation.navigate} isCategory/>

                </ScrollView>
            </View>
        )
    }
}

const mapStateToProps = (state, ownProps) => {

    const {
        dashBoardState: {
            showEngLoading,
            showEngPageLoading
        },
        categoriesState: {
            engArray,
            engPage
        }
    } = state;

    return {
        engArray,
        engPage,
        showEngLoading,
        showEngPageLoading
    }
}

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({ invokeEngDataWebservice }, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(EngScreen);
