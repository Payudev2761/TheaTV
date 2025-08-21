import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

import SearchScreen from './SearchScreen';

import { setClearSearch, invokeSearchDataWebservice } from '../../services';

const mapStateToProps = (state, ownProps) => {

    const {
        dashBoardState: {
            showSearchLoading,
            showPageSearchLoading
        },
        searchState: {
            searchArray,
            page
        },
    } = state;

    return {
        showSearchLoading,
        showPageSearchLoading,
        searchArray,
        page
    }
}

const mapDispatchToProps = (dispatch) => {
    return bindActionCreators({
        setClearSearch,
        invokeSearchDataWebservice
    }, dispatch);
}

const Search = connect(
    mapStateToProps,
    mapDispatchToProps
)(SearchScreen);

export default Search;
