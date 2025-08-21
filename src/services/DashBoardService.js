import {Alert} from 'react-native';
import {IronSource, IronSourceInterstitials, IronSourceRewardedVideo} from '@wowmaking/react-native-iron-source';
import { invokeGetWebService, invokePostWebService, invokeGetVideoService, invokeStorageService, invokeSetStorageService } from '../api';
const _ = require('lodash');
import {Page, Result} from '../store/models/index'
import { VALIDATION_MSG, ACTIONS } from '../store/actions/Constants';
import store from '../store';

export const invokeCommonWebservice = () => {

    return ((dispatch) => {

        invokeGetWebService('/api/common/').then((val) => {
            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {
                    dispatch({
                        type: ACTIONS.UPDATE_COMMON_DATA,
                        commonInfo: val.results[0],
                    });
                    IronSource.setConsent(true);
                    // IronSource.initializeIronSource(val.results[0].ironsource_appkey, 'com.stormsoft.theatv', {
                    IronSource.initializeIronSource('8a19a09d', 'com.stormsoft.theatv', {
                        validateIntegration: false,
                    }).then(() => {
                        IronSourceInterstitials.loadInterstitial();
                        IronSourceRewardedVideo.initializeRewardedVideo();
                    });
                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
            }
        })
        .catch((error) => {
            // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
            //     {text: 'Ok'},
            // ];
            // console.log('Update Token Error: ', error.message);
        });

    });

};

export const invokeUserTokenWebservice = (token) => {

    return ((dispatch) => {

        invokePostWebService('/api/device/', token).then((val) => {

            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {
                    dispatch({
                        type: ACTIONS.UPDATE_TOKEN_DATA,
                        tokenInfo: val.results[0],
                    });
                    // dispatch({
                    //     type: ACTIONS.USER_DATA_LOADED,
                    // });
                    // dispatch(invokeBannerDataWebservice());
                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
            }
        })
        .catch((error) => {
            // console.log('Update Token Error: ', error.message);
        });

    });

};

export const invokeUserDataWebservice = () => {

    return ((dispatch) => {

        dispatch({
            type: ACTIONS.RESET_ALL_LOADING,
        });


        invokeGetWebService('/users/me').then((val) => {
            // console.log('users: ', val)
            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {
                    dispatch({
                        type: ACTIONS.UPDATE_USER_DATA,
                        userInfo: val.results[0],
                    });
                    dispatch({
                        type: ACTIONS.USER_DATA_LOADED,
                    });
                    dispatch(invokeBannerDataWebservice());
                    dispatch(invokeHisDataWebservice());
                } else {
                    // Alert.alert('Failed3', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    // {ok: false, code: 403, message: "OK"}
                    dispatch({ type: ACTIONS.USER_DATA_LOADED });
                    dispatch(invokeBannerDataWebservice());
                    dispatch(invokeHisDataWebservice());
                }
            } else {
                // Alert.alert('Failed2', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.USER_DATA_LOADED });
                dispatch(invokeBannerDataWebservice());
                dispatch(invokeHisDataWebservice());
            }

        })
        .catch((error) => {
            // Alert.alert('Failed1', error.message),[
            //     {text: 'Ok'},
            // ];
            dispatch({ type: ACTIONS.USER_DATA_LOADED });
            dispatch(invokeBannerDataWebservice());
            dispatch(invokeHisDataWebservice());
        });
    });

};

export const invokeBannerDataWebservice = () => {

    return ((dispatch) => {

        dispatch({
            type: ACTIONS.RESET_REFRESH_LOADING,
        });

        invokeGetWebService('/api/movie-ads/').then((val) => {

            if (_.has(val, 'message')) {

                if (val.message === 'OK' && _.has(val, 'results')) {

                    dispatch({
                        type: ACTIONS.UPDATE_BANNER_DATA,
                        bannerArray: val.results,
                    });

                    dispatch({ type: ACTIONS.BANNER_DATA_LOADED });

                    dispatch(invokeHitDataWebservice());

                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.BANNER_DATA_LOADED })
                    dispatch(invokeHitDataWebservice());
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.BANNER_DATA_LOADED })
                dispatch(invokeHitDataWebservice());
            }

        })
        .catch((error) => {
            // Alert.alert('Failed', error.message),[
            //     {text: 'Ok'},
            // ];
            dispatch({ type: ACTIONS.BANNER_DATA_LOADED });
            dispatch(invokeHitDataWebservice());
        });
    });

};

export const invokeHitDataWebservice = () => {

    return ((dispatch) => {
        //
        invokeGetWebService('/api/movie?o=-movie_view&l=20').then((val) => {
            // console.log( 'hits: ',val);
            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {
                    dispatch({
                        type: ACTIONS.UPDATE_HITS_DATA,
                        hitArray: val.results,
                    });
                    dispatch({
                        type: ACTIONS.HITS_DATA_LOADED,
                    });
                    dispatch(invokeSeriesDataWebservice(new Page()));
                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.HITS_DATA_LOADED });
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.HITS_DATA_LOADED });
            }

        })
        .catch((error) => {
            // Alert.alert('Failed', error.message),[
            //     {text: 'Ok'},
            // ];
            dispatch({ type: ACTIONS.HITS_DATA_LOADED });
            dispatch(invokeSeriesDataWebservice(new Page()));
        });
    });

};

export const invokeSeriesDataWebservice = (page: Page) => {
    return ((dispatch) => {

        if(page.pageNumber != 0) dispatch({type: ACTIONS.SERIES_PAGE_LOADING});

        invokeGetWebService(`/api/movie?o=-created_at&l=${page.size}&page=${page.pageNumber}`).then( async (val: Result) => {

            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {
                    page.totalElements = await val.total_count;
                    page.totalPages = await Math.ceil(val.total_count / page.size);
                    dispatch({
                        type: ACTIONS.UPDATE_SERIES_DATA,
                        seriesArray: val.results,
                        page: page
                    });
                    dispatch({ type: ACTIONS.SERIES_DATA_LOADED });
                    if(page.pageNumber != 0) dispatch({type: ACTIONS.SERIES_PAGE_LOADED});
                    // dispatch(invokePostDataWebservice());
                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.SERIES_DATA_LOADED });
                    if(page.pageNumber != 0) dispatch({type: ACTIONS.SERIES_PAGE_LOADED});
                }

            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.SERIES_DATA_LOADED });
                if(page.pageNumber != 0) dispatch({type: ACTIONS.SERIES_PAGE_LOADED});
            }

        })
        .catch((error) => {
            // Alert.alert('Failed', error.message),[
            //     {text: 'Ok'},
            // ];
            dispatch({ type: ACTIONS.SERIES_DATA_LOADED });
            if(page.pageNumber != 0) dispatch({type: ACTIONS.SERIES_PAGE_LOADED});
        });
    });

};

// search
export const invokeSearchDataWebservice = ({text, page}) => {

    return ((dispatch) => {

        if(page.pageNumber <= 0) dispatch({type: ACTIONS.SEARCH_DATA_LOADING});
        else dispatch({type: ACTIONS.SEARCH_PAGE_LOADING});

        invokeGetWebService(`/api/search?q=${text}&page=${page.pageNumber}&l=${page.size}`).then( async (val) => {

            if (_.has(val, 'message')) {

                if (val.message === 'OK' && _.has(val, 'results')) {

                    page.totalElements = await val.total_count;
                    page.totalPages = await Math.ceil(val.total_count / page.size);

                    dispatch({
                        type: ACTIONS.UPDATE_SEARCH_DATA,
                        searchArray: val.results,
                        page: page
                    });

                    dispatch({ type: ACTIONS.SEARCH_DATA_LOADED });

                    if(page.pageNumber != 0) dispatch({type: ACTIONS.SEARCH_PAGE_LOADED});

                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.SEARCH_DATA_LOADED });
                    if(page.pageNumber != 0) dispatch({type: ACTIONS.SEARCH_PAGE_LOADED});
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.SEARCH_DATA_LOADED });
                if(page.pageNumber != 0) dispatch({type: ACTIONS.SEARCH_PAGE_LOADED});
            }

        })
        .catch((error) => {

            if(error.message === 'Network Error') {

                dispatch({ type: ACTIONS.SEARCH_DATA_LOADED });

                if(page.pageNumber != 0) dispatch({type: ACTIONS.SEARCH_PAGE_LOADED});

                Alert.alert('เแจ้งเตือน', 'การเชื่อมต่อขัดข้อง กรุณากลับมาใหม่'),[
                    {text: 'Ok'},
                ];
            }
            // Alert.alert('Failed', error.message),[
            //     {text: 'Ok'},
            // ];
        });

    });

};

export const setClearSearch = () => {
    const { CLEAR_SEARCH_DATA } =  ACTIONS;
    return (  (dispatch) => {
        dispatch({
            type: CLEAR_SEARCH_DATA,
            searchArray: [],
            page: new Page()
        });
        dispatch({
            type: ACTIONS.SEARCH_DATA_LOADED,
        });
    });
};

// Categories
export const invokeKoreanDataWebservice = (page: Page) => {

    return ((dispatch) => {

        if(page.pageNumber <= 0) dispatch({type: ACTIONS.KOREA_DATA_LOADING});
        else dispatch({type: ACTIONS.KOREA_PAGE_LOADING});

        invokeGetWebService(`/api/movie/cate?o=-created_at&page=${page.pageNumber}&l=${page.size}&category_id=5de656b7bd8a1504848fa55c`).then( async (val) => {

            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {

                    page.totalElements = await val.total_count;
                    page.totalPages = await Math.ceil(val.total_count / page.size);

                    dispatch({
                        type: ACTIONS.UPDATE_KOREA_DATA,
                        koreaArray: val.results,
                        koreaPage: page
                    });
                    dispatch({ type: ACTIONS.KOREA_DATA_LOADED});

                    if(page.pageNumber != 0) dispatch({type: ACTIONS.KOREA_PAGE_LOADED});

                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.KOREA_DATA_LOADED });
                    if(page.pageNumber != 0) dispatch({type: ACTIONS.KOREA_PAGE_LOADED});
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.KOREA_DATA_LOADED });
                if(page.pageNumber != 0) dispatch({type: ACTIONS.KOREA_PAGE_LOADED});
            }

        })
        .catch((error) => {
            // Alert.alert('Failed', error.message),[
            //     {text: 'Ok'},
            // ];
            dispatch({ type: ACTIONS.KOREA_DATA_LOADED });
            if(page.pageNumber != 0) dispatch({type: ACTIONS.KOREA_PAGE_LOADED});
        });

    });

}; // ZOOM movies

export const invokeEngDataWebservice = (page: Page) => {

    return ((dispatch) => {

        if(page.pageNumber <= 0) dispatch({type: ACTIONS.ENG_DATA_LOADING});
        else dispatch({type: ACTIONS.ENG_PAGE_LOADING});

        invokeGetWebService(`/api/movie/cate?o=-created_at&page=${page.pageNumber}&l=${page.size}&category_id=5de20dfa1998e37a583a170f`).then( async (val) => {

            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {

                    page.totalElements = await val.total_count;
                    page.totalPages = await Math.ceil(val.total_count / page.size);

                    dispatch({
                        type: ACTIONS.UPDATE_ENG_DATA,
                        engArray: val.results,
                        engPage: page
                    });
                    dispatch({ type: ACTIONS.ENG_DATA_LOADED});

                    if(page.pageNumber != 0) dispatch({type: ACTIONS.ENG_PAGE_LOADED});

                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.ENG_DATA_LOADED });
                    if(page.pageNumber != 0) dispatch({type: ACTIONS.ENG_PAGE_LOADED});
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.ENG_DATA_LOADED });
                if(page.pageNumber != 0) dispatch({type: ACTIONS.ENG_PAGE_LOADED});
            }

        })
            .catch((error) => {
                // Alert.alert('Failed', error.message),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.ENG_DATA_LOADED });
                if(page.pageNumber != 0) dispatch({type: ACTIONS.ENG_PAGE_LOADED});
            });

    });

};

export const invokeChinaDataWebservice = (page: Page) => {

    return ((dispatch) => {

        if(page.pageNumber <= 0) dispatch({type: ACTIONS.CHINA_DATA_LOADING});
        else dispatch({type: ACTIONS.CHINA_PAGE_LOADING});

        invokeGetWebService(`/api/movie/cate?o=-created_at&page=${page.pageNumber}&l=${page.size}&category_id=5de8f7ea3c2955770a0e40d8`).then( async (val) => {

            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {

                    page.totalElements = await val.total_count;
                    page.totalPages = await Math.ceil(val.total_count / page.size);

                    dispatch({
                        type: ACTIONS.UPDATE_CHINA_DATA,
                        chinaArray: val.results,
                        chinaPage: page
                    });
                    dispatch({ type: ACTIONS.CHINA_DATA_LOADED});

                    if(page.pageNumber != 0) dispatch({type: ACTIONS.CHINA_PAGE_LOADED});

                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.CHINA_DATA_LOADED });
                    if(page.pageNumber != 0) dispatch({type: ACTIONS.CHINA_PAGE_LOADED});
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.CHINA_DATA_LOADED });
                if(page.pageNumber != 0) dispatch({type: ACTIONS.CHINA_PAGE_LOADED});
            }

        })
            .catch((error) => {
                // Alert.alert('Failed', error.message),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.CHINA_DATA_LOADED });
                if(page.pageNumber != 0) dispatch({type: ACTIONS.CHINA_PAGE_LOADED});
            });

    });

};

export const invokeJapanDataWebservice = (page: Page) => {

    return ((dispatch) => {

        if(page.pageNumber <= 0) dispatch({type: ACTIONS.JAPAN_DATA_LOADING});
        else dispatch({type: ACTIONS.JAPAN_PAGE_LOADING});

        invokeGetWebService(`/api/movie/cate?o=-created_at&page=${page.pageNumber}&l=${page.size}&category_id=5de931e9bf024a0a716292c9`).then( async (val) => {

            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {

                    page.totalElements = await val.total_count;
                    page.totalPages = await Math.ceil(val.total_count / page.size);

                    dispatch({
                        type: ACTIONS.UPDATE_JAPAN_DATA,
                        japanArray: val.results,
                        japanPage: page
                    });
                    dispatch({ type: ACTIONS.JAPAN_DATA_LOADED});

                    if(page.pageNumber != 0) dispatch({type: ACTIONS.JAPAN_PAGE_LOADED});

                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.JAPAN_DATA_LOADED });
                    if(page.pageNumber != 0) dispatch({type: ACTIONS.JAPAN_PAGE_LOADED});
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.JAPAN_DATA_LOADED });
                if(page.pageNumber != 0) dispatch({type: ACTIONS.JAPAN_PAGE_LOADED});
            }

        })
            .catch((error) => {
                // Alert.alert('Failed', error.message),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.JAPAN_DATA_LOADED });
                if(page.pageNumber != 0) dispatch({type: ACTIONS.JAPAN_PAGE_LOADED});
            });

    });

};

export const invokeThaiDataWebservice = (page: Page) => {

    return ((dispatch) => {

        if(page.pageNumber <= 0) dispatch({type: ACTIONS.THAI_DATA_LOADING});
        else dispatch({type: ACTIONS.THAI_PAGE_LOADING});

        invokeGetWebService(`/api/movie/cate?o=-created_at&page=${page.pageNumber}&l=${page.size}&category_id=5de93172bf024a0a716292c8`).then( async (val) => {

            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {

                    page.totalElements = await val.total_count;
                    page.totalPages = await Math.ceil(val.total_count / page.size);

                    dispatch({
                        type: ACTIONS.UPDATE_THAI_DATA,
                        thaiArray: val.results,
                        thaiPage: page
                    });
                    dispatch({ type: ACTIONS.THAI_DATA_LOADED});

                    if(page.pageNumber != 0) dispatch({type: ACTIONS.THAI_PAGE_LOADED});

                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.THAI_DATA_LOADED });
                    if(page.pageNumber != 0) dispatch({type: ACTIONS.THAI_PAGE_LOADED});
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.THAI_DATA_LOADED });
                if(page.pageNumber != 0) dispatch({type: ACTIONS.THAI_PAGE_LOADED});
            }

        })
            .catch((error) => {
                // Alert.alert('Failed', error.message),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.THAI_DATA_LOADED });
                if(page.pageNumber != 0) dispatch({type: ACTIONS.THAI_PAGE_LOADED});
            });

    });

};

// Episode
export const invokeEpisodeDataWebservice = (id) => {

    return ((dispatch) => {
        if (store.getState().episodeState.episodeObj?._id !== id) {
        // console.log(store.getState().episodeState.episodeObj?.movie_continue, ' === ' +name)
        // console.log('-----------------')

            dispatch({
                type: ACTIONS.EPISODE_DATA_LOADING,
            });

            invokeGetWebService(`/api/mov/${id}`).then( async (val) => {

                if (_.has(val, 'message')) {
                    if (val.message === 'OK' && _.has(val, 'result')) {
                        const page = new Page();
                        const headObj = await val.result;
                        // const headObj = await val.results.find( item => item.is_head);
                        // page.totalElements = await val.total_count;
                        // page.totalPages = await Math.ceil(val.total_count / page.size);
                        // console.log('headObj: ', headObj)
                        await dispatch({
                            type: ACTIONS.UPDATE_EPISODE_DATA,
                            // episodeArray: [],
                            episodeObj: headObj,
                            // page: page
                        });
                        await dispatch(invokeEpisodeListDataWebservice(id));
                        // await dispatch(invokeSetIndexService(0, headObj));
                        await dispatch(invokeLinkDataWebservice(headObj?.movie_url_th));
                        if(headObj?.movie_url_caption){
                            await dispatch(invokeLinkCaptionWebservice(headObj?.movie_url_caption));
                        } else {
                            dispatch({
                                type: ACTIONS.UPDATE_CAPTION_DATA,
                                captionArray: [],
                                selectCap: {type: 'language', value: 'th'}
                            });
                        }


                        await dispatch({
                            type: ACTIONS.EPISODE_DATA_LOADED,
                        });
                        // dispatch(invokePostDataWebservice());
                    } else {
                        // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                        //     {text: 'Ok'},
                        // ];
                        dispatch({
                            type: ACTIONS.EPISODE_DATA_LOADED,
                        });
                    }
                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({
                        type: ACTIONS.EPISODE_DATA_LOADED,
                    });
                }

            })
                .catch((error) => {
                    // Alert.alert('Failed', error.message),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({
                        type: ACTIONS.EPISODE_DATA_LOADED,
                    });
                });
        }

    });

};
export const invokeEpisodeListDataWebservice = (id) => {

    return ((dispatch) => {

            dispatch({
                type: ACTIONS.EPISODE_LIST_LOADING,
            });

            invokeGetWebService(`/api/episode/mov/${id}`).then( async (val) => {
                // console.log(val)
                if (_.has(val, 'message')) {
                    if (val.message === 'OK' && _.has(val, 'results')) {
                        const page = new Page();
                        // const headObj = await val.result;
                        // const headObj = await val.results.find( item => item.is_head);
                        // page.totalElements = await val.total_count;
                        // page.totalPages = await Math.ceil(val.total_count / page.size);
                        // console.log('headObj: ', headObj)
                        await dispatch({
                            type: ACTIONS.UPDATE_EPISODE_LIST,
                            episodeArray: val.results,
                            page: page
                        });

                        await dispatch(invokeSetIndexService(0, val.results[0]));
                        // await dispatch(invokeLinkDataWebservice(headObj?.movie_url_th));
                        // if(headObj?.movie_url_caption){
                        //     await dispatch(invokeLinkCaptionWebservice(headObj?.movie_url_caption));
                        // } else {
                        //     dispatch({
                        //         type: ACTIONS.UPDATE_CAPTION_DATA,
                        //         captionArray: [],
                        //         selectCap: {type: 'language', value: 'th'}
                        //     });
                        // }


                        await dispatch({
                            type: ACTIONS.EPISODE_LIST_LOADED,
                        });
                        // dispatch(invokePostDataWebservice());
                    } else {
                        // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                        //     {text: 'Ok'},
                        // ];
                        dispatch({
                            type: ACTIONS.EPISODE_LIST_LOADED,
                        });
                    }
                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({
                        type: ACTIONS.EPISODE_LIST_LOADED,
                    });
                }

            })
            .catch((error) => {
                // Alert.alert('Failed', error.message),[
                //     {text: 'Ok'},
                // ];
                dispatch({
                    type: ACTIONS.EPISODE_LIST_LOADED,
                });
            });


    });

};
export const invokeEpisodePageDataWebservice = (page: Page, name) => {

    return ((dispatch) => {
        dispatch({type: ACTIONS.EPISODE_PAGE_LOADING});

        invokeGetWebService(`/api/mov?o=movie_ep&status=0&page=${page.pageNumber}&l=${page.size}&movie_continue=${name}`).then( async (val) => {

            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {

                    page.totalElements = await val.total_count;
                    page.totalPages = await Math.ceil(val.total_count / page.size);

                    dispatch({
                        type: ACTIONS.PAGE_EPISODE_DATA,
                        episodeArray: val.results,
                        page: page
                    });
                    dispatch({ type: ACTIONS.EPISODE_PAGE_LOADED});

                } else {
                    dispatch({ type: ACTIONS.EPISODE_PAGE_LOADED});
                }
            } else {
                dispatch({ type: ACTIONS.EPISODE_PAGE_LOADED});
            }

        })
        .catch((error) => {
            dispatch({ type: ACTIONS.EPISODE_PAGE_LOADED});
        });

    });

};

export const invokeSetIndexService = (index, rowItem) => {

    return (  (dispatch) => {
        dispatch({
            type: ACTIONS.EPISODE_DATA_SELECTED,
            selectIndex: index,
            rowItem: rowItem
        });
    });

};

export const invokeUpdateViewWebservice = (id) => {

    return ((dispatch) => {

        invokePostWebService('/api/movie/view', {movie_id: id}).then((val) => {
            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {
                    // dispatch({
                    //     type: ACTIONS.UPDATE_VIEW_DATA
                    // });
                    // dispatch({
                    //     type: ACTIONS.USER_DATA_LOADED,
                    // });
                    // dispatch(invokeBannerDataWebservice());
                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
            }
        })
            .catch((error) => {
                // console.log('Update Token Error: ', error.message);
            });

    });

};

// Player
export const invokeLinkDataWebservice = (path) => {

    return ((dispatch) => {
        dispatch({
            type: ACTIONS.RESET_MOVIE_LOADING,
        });
        invokeGetVideoService(`${path}`).then((val) => {
            // console.log('LINK: ', val);
            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {
                    // console.log('LINK: ', val.results[0]);
                    dispatch({
                        type: ACTIONS.UPDATE_MOVIE_DATA,
                        movieArray: val.results,
                        selectVdo: val.results[0]
                    });
                    dispatch({
                        type: ACTIONS.MOVIE_DATA_LOADED,
                    });
                    // dispatch(invokePostDataWebservice());
                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({
                        type: ACTIONS.MOVIE_DATA_LOADED,
                    });
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({
                    type: ACTIONS.MOVIE_DATA_LOADED,
                });
            }

        })
        .catch((error) => {
            // Alert.alert('Failed', error.message),[
            //     {text: 'Ok'},
            // ];
            dispatch({
                type: ACTIONS.MOVIE_DATA_LOADED,
            });
        });
    });

};

export const invokeLinkCaptionWebservice = (path) => {

    return ((dispatch) => {
        dispatch({
            type: ACTIONS.RESET_CAPTION_LOADING,
        });
        invokeGetVideoService(`${path}`).then((val) => {
            // console.log('LINK: ', val);
            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {
                    // console.log('LINK: ', val.results[0]);
                    dispatch({
                        type: ACTIONS.UPDATE_CAPTION_DATA,
                        captionArray: val.results,
                        selectCap: {type: 'language', value: val.results[0].language}
                    });
                    dispatch({
                        type: ACTIONS.CAPTION_DATA_LOADED,
                    });
                    // dispatch(invokePostDataWebservice());
                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({
                        type: ACTIONS.UPDATE_CAPTION_DATA,
                        captionArray: [],
                        selectCap: {type: 'language', value: 'th'}
                    });
                    dispatch({
                        type: ACTIONS.CAPTION_DATA_LOADED,
                    });
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({
                    type: ACTIONS.UPDATE_CAPTION_DATA,
                    captionArray: [],
                    selectCap: {type: 'language', value: 'th'}
                });
                dispatch({
                    type: ACTIONS.CAPTION_DATA_LOADED,
                });
            }

        })
            .catch((error) => {
                // Alert.alert('Failed', error.message),[
                //     {text: 'Ok'},
                // ];
                dispatch({
                    type: ACTIONS.UPDATE_CAPTION_DATA,
                    captionArray: [],
                    selectCap: {type: 'language', value: 'th'}
                });
                dispatch({
                    type: ACTIONS.CAPTION_DATA_LOADED,
                });
            });
    });

};
export const invokeItemPlayWebservice = (item) => {
    return ((dispatch) => {
        dispatch({
            type: ACTIONS.MOVIE_DATA_SELECTED,
            selectVdo: item
        });
    });

};

export const invokeResetCCWebservice = () => {
    return ((dispatch) => {
        dispatch({
            type: ACTIONS.UPDATE_CAPTION_DATA,
            captionArray: [],
            selectCap: {type: 'language', value: 'th'}
        });
    });

};

export const invokeItemCCWebservice = (item) => {
    return ((dispatch) => {
        dispatch({
            type: ACTIONS.CAPTION_DATA_SELECTED,
            selectCap: {type: 'language', value: item.language}
        });
    });

};
//About
export const invokeHisDataWebservice = () => {

    return ((dispatch) => {

        invokeStorageService('histories').then((val) => {

            if (_.has(val, 'message')) {

                if (val.message === 'OK' && _.has(val, 'results')) {

                    dispatch({
                        type: ACTIONS.UPDATE_HIS_DATA,
                        historiesArray: val.results,
                    });

                    dispatch({ type: ACTIONS.HIS_DATA_LOADED });

                    dispatch(invokeFavDataWebservice());

                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.HIS_DATA_LOADED })
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.HIS_DATA_LOADED })
            }

        })
            .catch((error) => {
                // Alert.alert('Failed', error.message),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.HIS_DATA_LOADED });
                dispatch(invokeFavDataWebservice());
            });
    });

};
export const invokeFavDataWebservice = () => {

    return ((dispatch) => {

        invokeStorageService('favourites').then((val) => {

            if (_.has(val, 'message')) {

                if (val.message === 'OK' && _.has(val, 'results')) {

                    dispatch({
                        type: ACTIONS.UPDATE_FAV_DATA,
                        favouriteArray: val.results,
                    });

                    dispatch({ type: ACTIONS.FAV_DATA_LOADED });

                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.FAV_DATA_LOADED })
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.FAV_DATA_LOADED })
            }

        })
            .catch((error) => {
                // Alert.alert('Failed', error.message),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.FAV_DATA_LOADED });
            });
    });

};
export const invokeHisStorageService = (array) => {

    return ((dispatch) => {

        invokeSetStorageService('histories', array).then((val) => {

            if (_.has(val, 'message')) {

                if (val.message === 'OK' && _.has(val, 'callback')) {

                    dispatch({
                        type: ACTIONS.UPDATE_HIS_DATA,
                        historiesArray: array,
                    });

                    dispatch({ type: ACTIONS.HIS_DATA_LOADED });

                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.HIS_DATA_LOADED })
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.HIS_DATA_LOADED })
            }

        })
            .catch((error) => {
                // Alert.alert('Failed', error.message),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.HIS_DATA_LOADED });
            });
    });

};
export const invokeFavStorageService = (array) => {

    return ((dispatch) => {

        invokeSetStorageService('favourites', array).then((val) => {

            if (_.has(val, 'message')) {

                if (val.message === 'OK' && _.has(val, 'callback')) {

                    dispatch({
                        type: ACTIONS.UPDATE_FAV_DATA,
                        favouriteArray: array,
                    });

                    dispatch({ type: ACTIONS.FAV_DATA_LOADED });

                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({ type: ACTIONS.FAV_DATA_LOADED })
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.FAV_DATA_LOADED })
            }

        })
            .catch((error) => {
                // Alert.alert('Failed', error.message),[
                //     {text: 'Ok'},
                // ];
                dispatch({ type: ACTIONS.FAV_DATA_LOADED });
            });
    });

};
// Teaser
export const invokeTeaserLinkDataWebservice = (path) => {

    return ((dispatch) => {
        // dispatch({
        //     type: ACTIONS.RESET_MOVIE_LOADING,
        // });
        invokeGetVideoService(`${path}`).then((val) => {
            // console.log('LINK: ', val);
            if (_.has(val, 'message')) {
                if (val.message === 'OK' && _.has(val, 'results')) {
                    dispatch({
                        type: ACTIONS.UPDATE_TEASER_DATA,
                        teaserArray: val.results,
                    });
                    dispatch({
                        type: ACTIONS.TEASER_DATA_LOADED,
                    });
                    // dispatch(invokePostDataWebservice());
                } else {
                    // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                    //     {text: 'Ok'},
                    // ];
                    dispatch({
                        type: ACTIONS.TEASER_DATA_LOADED,
                    });
                }
            } else {
                // Alert.alert('Failed', VALIDATION_MSG.REQ_FAILED),[
                //     {text: 'Ok'},
                // ];
                dispatch({
                    type: ACTIONS.TEASER_DATA_LOADED,
                });
            }

        })
            .catch((error) => {
                // Alert.alert('Failed', error.message),[
                //     {text: 'Ok'},
                // ];
                dispatch({
                    type: ACTIONS.TEASER_DATA_LOADED,
                });
            });
    });

};

