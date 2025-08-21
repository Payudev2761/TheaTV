import {ACTIONS} from '../actions/Constants';

let initialState = {
    showUserLoading: true,
    showBannerLoading: true,
    showHitLoading: true,
    showSeriesLoading: true,
    showPageLoading: false,
    showMoviesLoading: true,
    showSearchLoading: false,
    showPageSearchLoading: false,
    showKoreaLoading: true,
    showChinaLoading: true,
    showJapanLoading: true,
    showEngLoading: true,
    showThaiLoading: true,
    showKoreaPageLoading: false,
    showChinaPageLoading: false,
    showJapanPageLoading: false,
    showEngPageLoading: false,
    showThaiPageLoading: false,
    showEpisodeLoading: true,
    showHisLoading: true,
    showFavLoading: true,
    showTeaserLoading: true,
    showCaptionsLoading: true,
    showEpListLoading: true,

};

const {
    RESET_ALL_LOADING,
    USER_DATA_LOADED,
    RESET_REFRESH_LOADING,
    BANNER_DATA_LOADED,
    HITS_DATA_LOADED,
    SERIES_DATA_LOADED,
    SERIES_PAGE_LOADING,
    SERIES_PAGE_LOADED,
    SEARCH_DATA_LOADED,
    SEARCH_DATA_LOADING,
    SEARCH_PAGE_LOADING,
    SEARCH_PAGE_LOADED,
    MOVIE_DATA_LOADED,
    RESET_MOVIE_LOADING,

    KOREA_DATA_LOADING,
    CHINA_DATA_LOADING,
    JAPAN_DATA_LOADING,
    ENG_DATA_LOADING,
    THAI_DATA_LOADING,

    KOREA_DATA_LOADED,
    CHINA_DATA_LOADED,
    JAPAN_DATA_LOADED,
    ENG_DATA_LOADED,
    THAI_DATA_LOADED,

    KOREA_PAGE_LOADING,
    CHINA_PAGE_LOADING,
    JAPAN_PAGE_LOADING,
    ENG_PAGE_LOADING,
    THAI_PAGE_LOADING,

    KOREA_PAGE_LOADED,
    CHINA_PAGE_LOADED,
    JAPAN_PAGE_LOADED,
    ENG_PAGE_LOADED,
    THAI_PAGE_LOADED,

    EPISODE_DATA_LOADING,
    EPISODE_LIST_LOADING,
    EPISODE_DATA_LOADED,
    EPISODE_LIST_LOADED,
    HIS_DATA_LOADED,
    FAV_DATA_LOADED,
    TEASER_DATA_LOADED,

    CAPTION_DATA_LOADED,
    RESET_CAPTION_LOADING
} = ACTIONS;

export const dashBoardState = (state = initialState, action) => {
    const {
        type,
    } = action;
    switch (type) {
        case RESET_ALL_LOADING:
            return { ...state,
                showUserLoading: true,
            };
        case RESET_REFRESH_LOADING:
            return { ...state,
                showUserLoading: true,
                showBannerLoading: true,
                showHitLoading: true,
                showSeriesLoading: true,
            };
        case USER_DATA_LOADED:
            return { ...state, showUserLoading: false};
        case BANNER_DATA_LOADED:
            return { ...state, showBannerLoading: false};
        case HITS_DATA_LOADED:
            return { ...state, showHitLoading: false};
        case SERIES_DATA_LOADED:
            return { ...state, showSeriesLoading: false};
        case SERIES_PAGE_LOADING:
            return { ...state, showPageLoading: true};
        case SERIES_PAGE_LOADED:
            return { ...state, showPageLoading: false};
        case SEARCH_DATA_LOADING:
            return { ...state, showSearchLoading: true};
        case SEARCH_DATA_LOADED:
            return { ...state, showSearchLoading: false};
        case SEARCH_PAGE_LOADING:
            return { ...state, showPageSearchLoading: true};
        case SEARCH_PAGE_LOADED:
            return { ...state, showPageSearchLoading: false};
        case MOVIE_DATA_LOADED:
            return { ...state, showMoviesLoading: false};
        case RESET_MOVIE_LOADING:
            return { ...state, showMoviesLoading: true};
        // caption
        case CAPTION_DATA_LOADED:
            return { ...state, showCaptionsLoading: false};
        case RESET_CAPTION_LOADING:
            return { ...state, showCaptionsLoading: true};

        case KOREA_DATA_LOADING:
            return { ...state, showKoreaLoading: true};
        case CHINA_DATA_LOADING:
            return { ...state, showChinaLoading: true};
        case JAPAN_DATA_LOADING:
            return { ...state, showJapanLoading: true};
        case ENG_DATA_LOADING:
            return { ...state, showEngLoading: true};
        case THAI_DATA_LOADING:
            return { ...state, showThaiLoading: true};

        case KOREA_DATA_LOADED:
            return { ...state, showKoreaLoading: false};
        case CHINA_DATA_LOADED:
            return { ...state, showChinaLoading: false};
        case JAPAN_DATA_LOADED:
            return { ...state, showJapanLoading: false};
        case ENG_DATA_LOADED:
            return { ...state, showEngLoading: false};
        case THAI_DATA_LOADED:
            return { ...state, showThaiLoading: false};

        case KOREA_PAGE_LOADING:
            return { ...state, showKoreaPageLoading: true};
        case CHINA_PAGE_LOADING:
            return { ...state, showChinaPageLoading: true};
        case JAPAN_PAGE_LOADING:
            return { ...state, showJapanPageLoading: true};
        case ENG_PAGE_LOADING:
            return { ...state, showEngPageLoading: true};
        case THAI_PAGE_LOADING:
            return { ...state, showThaiPageLoading: true};

        case KOREA_PAGE_LOADED:
            return { ...state, showKoreaPageLoading: false};
        case CHINA_PAGE_LOADED:
            return { ...state, showChinaPageLoading: false};
        case JAPAN_PAGE_LOADED:
            return { ...state, showJapanPageLoading: false};
        case ENG_PAGE_LOADED:
            return { ...state, showEngPageLoading: false};
        case THAI_PAGE_LOADED:
            return { ...state, showThaiPageLoading: false};

        case EPISODE_DATA_LOADING:
            return { ...state, showEpisodeLoading: true};
        case EPISODE_DATA_LOADED:
            return { ...state, showEpisodeLoading: false};
        case EPISODE_LIST_LOADING:
            return { ...state, showEpListLoading: true};
        case EPISODE_LIST_LOADED:
            return { ...state, showEpListLoading: false};
        case HIS_DATA_LOADED:
            return { ...state, showHisLoading: false};
        case FAV_DATA_LOADED:
            return { ...state, showFavLoading: false};
        case TEASER_DATA_LOADED:
            return { ...state, showTeaserLoading: false};
        default:
            return state;
    }
};
