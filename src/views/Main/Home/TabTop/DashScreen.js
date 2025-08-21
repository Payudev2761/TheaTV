import React, { Component } from 'react';
import { View, ScrollView, RefreshControl } from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import PropTypes from 'prop-types';
import { Styles } from '../../../../theme';
import { AnimateLoading } from '../../../../component';
import {invokeBannerDataWebservice, invokeSeriesDataWebservice} from '../../../../services';
import { BannerList, HitList, SeriesList } from '../List';
class DashScreen extends Component {

    static propTypes = {
        showBannerLoading: PropTypes.bool,
        showHitLoading: PropTypes.bool,
        showSeriesLoading: PropTypes.bool,
        showPageLoading: PropTypes.bool,
        bannerArray: PropTypes.array,
        hitArray: PropTypes.array,
        seriesArray: PropTypes.array,
        page: PropTypes.object
    };

    componentDidMount() {

    }

    _onRefresh = () => {
        this.props.invokeBannerDataWebservice();
    }

    onScroll = ({nativeEvent}) => {
        if(this.isCloseToTop(nativeEvent)){
            //do something
            // console.log('isCloseToTop.....');
        }
        if(this.isCloseToBottom(nativeEvent)){
            //do something
            // console.log('isCloseToBottom.....');
            const page = this.props.page;
            ++page.pageNumber
            if(page.pageNumber < page.totalPages) this.props.invokeSeriesDataWebservice(page);

        }

    }
    isCloseToBottom({layoutMeasurement, contentOffset, contentSize}){
        return layoutMeasurement.height + contentOffset.y >= contentSize.height - 20;
    }
    isCloseToTop({layoutMeasurement, contentOffset, contentSize}){
        return contentOffset.y == 0;
    }

    render() {
        if(false) return <AnimateLoading/>;
        return (
            <ScrollView style={Styles.scrollView}
                        showsVerticalScrollIndicator={false}
                        onScroll={this.onScroll}
                        refreshControl={
                            <RefreshControl
                                refreshing={false}
                                onRefresh={this._onRefresh}
                            />
                        }>
                <View style={{paddingBottom: 5}}>

                    {/*<UserDetails*/}
                    {/*showLoading={this.props.showUserLoading}*/}
                    {/*userInfo={this.props.userInfo}/>*/}

                    <BannerList
                        showLoading={this.props.showBannerLoading}
                        bannerArray={this.props.bannerArray}
                        navigate={this.props.navigation.navigate}/>

                    <HitList
                        showLoading={this.props.showHitLoading}
                        hitArray={this.props.hitArray}
                        navigate={this.props.navigation.navigate}/>

                    <SeriesList
                        showLoading={this.props.showSeriesLoading}
                        showPageLoading={this.props.showPageLoading}
                        seriesArray={this.props.seriesArray}
                        navigate={this.props.navigation.navigate}
                        isHome/>

                </View>
            </ScrollView>
        )
    }
}

const mapStateToProps = (state, ownProps) => {

    const {
        dashBoardState: {
            showBannerLoading,
            showHitLoading,
            showSeriesLoading,
            showPageLoading,
        },
        dashState: {
            bannerArray,
            hitArray,
            seriesArray,
            page
        }
    } = state;

    return {
        showBannerLoading,
        showHitLoading,
        showSeriesLoading,
        showPageLoading,
        bannerArray,
        hitArray,
        seriesArray,
        page
    }
}

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({ invokeBannerDataWebservice, invokeSeriesDataWebservice }, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(DashScreen);
