
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import {checkNetworkConnection, invokeUserTokenWebservice} from '../services';
import RootNavigator from './RootNavigator';

const mapStateToProps = (state, ownProps) => {

    const {
        deviceState: {
            isNetworkConnectivityAvailable,
            commonInfo
        },
        userState: {
            userInfo,
        },
        dashState: {
            hitArray,
            seriesArray
        }
    } = state;

    return {
        isNetworkConnectivityAvailable,
        commonInfo,
        userInfo,
        hitArray,
        seriesArray
    }
}

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({ checkNetworkConnection, invokeUserTokenWebservice }, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(RootNavigator);
