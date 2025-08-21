import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import {invokeTeaserLinkDataWebservice } from '../../../services';
import TeaserScreen from './TeaserScreen';

const mapStateToProps = (state, ownProps) => {

    const {
        dashBoardState: {
            showTeaserLoading,
            showHitLoading
        },
        dashState: {
            hitArray,
        },
        teaserState: {
            teaserArray
        }
    } = state;

    return {
        showTeaserLoading,
        showHitLoading,
        hitArray,
        teaserArray
    }
}
const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({
        invokeTeaserLinkDataWebservice
    }, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(TeaserScreen);
