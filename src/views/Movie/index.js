
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

import MovieScreen from './MovieScreen';

import {
    invokeEpisodeDataWebservice,
    invokeUpdateViewWebservice,
    invokeSetIndexService,
    invokeHisStorageService,
    invokeFavStorageService,
    invokeLinkDataWebservice,
    invokeItemPlayWebservice,
    invokeEpisodePageDataWebservice,
    invokeLinkCaptionWebservice,
    invokeResetCCWebservice
} from '../../services';

const mapStateToProps = (state, ownProps) => {

    const {
        dashBoardState: {
            showEpisodeLoading,
            showMoviesLoading,
            showCaptionsLoading,
            showEpListLoading
        },
        deviceState: {
            commonInfo,
        },
        episodeState: {
            episodeArray,
            episodeObj,
            selectIndex,
            rowItem,
            showPageEpisodeLoading,
            page
        },
        aboutState: {
            historiesArray,
            favouriteArray
        },
        movieState: {
            movieArray,
            selectVdo,
            captionArray,
            selectCap
        }
    } = state;

    return {
        commonInfo,
        episodeArray,
        episodeObj,
        selectIndex,
        rowItem,
        historiesArray,
        favouriteArray,
        showMoviesLoading,
        showEpisodeLoading,
        selectVdo,
        movieArray,
        showPageEpisodeLoading,
        page,
        showCaptionsLoading,
        captionArray,
        selectCap,
        showEpListLoading
    }
}

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({
        invokeEpisodeDataWebservice,
        invokeUpdateViewWebservice,
        invokeSetIndexService,
        invokeHisStorageService,
        invokeFavStorageService,
        invokeLinkDataWebservice,
        invokeItemPlayWebservice,
        invokeEpisodePageDataWebservice,
        invokeLinkCaptionWebservice,
        invokeResetCCWebservice
    }, dispatch);
}

const Episode = connect(
    mapStateToProps,
    mapDispatchToProps
)(MovieScreen);

export default Episode;
