import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import {invokeLinkDataWebservice} from '../../services';
import PlayScreen from './PlayScreen';


const mapStateToProps = (state, ownProps) => {

    const {
        dashBoardState: {
            showMoviesLoading
        },
        deviceState: {
            commonInfo,
        },
        movieState: {
            movieArray
        }
    } = state;

    return {
        showMoviesLoading,
        commonInfo,
        movieArray
    }
}
const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({ invokeLinkDataWebservice  }, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(PlayScreen);
