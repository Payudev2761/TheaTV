import NetInfo from '@react-native-community/netinfo';

import {ACTIONS} from '../store/actions/Constants';

import { invokeCommonWebservice, invokeUserDataWebservice } from './DashBoardService';

/**
 * Checks the internet connection and sets the status in the state of the store
 */
export const checkNetworkConnection = () => {
    let initDate = null;
    return (  (dispatch) => {
        NetInfo.isConnected.addEventListener('connectionChange', async (isConnected) => {
            const { NETWORK_STATUS_CHANGED } = await ACTIONS;
            const isNetworkConnectivityAvailable = await isConnected;
            dispatch({
                type: NETWORK_STATUS_CHANGED,
                isNetworkConnectivityAvailable,
            });

            if (isNetworkConnectivityAvailable) {
                if(initDate === null){
                    initDate = new Date().getTime();
                    dispatch(invokeCommonWebservice());
                    dispatch(invokeUserDataWebservice());
                }
            }
        });
    });
};
