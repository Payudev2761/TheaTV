import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import {invokeHisDataWebservice,invokeFavDataWebservice, invokeHisStorageService, invokeFavStorageService } from '../../../services';
import AboutScreen from './AboutScreen';


const mapStateToProps = (state, ownProps) => {

    const {
        dashBoardState: {
            showHisLoading,
            showFavLoading,
        },
        aboutState: {
            historiesArray,
            favouriteArray
        }
    } = state;

    return {
        showHisLoading,
        showFavLoading,
        historiesArray,
        favouriteArray
    }
}
const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({
        invokeHisDataWebservice,
        invokeFavDataWebservice,
        invokeHisStorageService,
        invokeFavStorageService
    }, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(AboutScreen);
