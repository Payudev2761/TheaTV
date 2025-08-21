import React, {Component} from 'react';
import { connect } from 'react-redux';
import {
    View,
    TouchableWithoutFeedback as  Touchable,
    StyleSheet,
    Image,
    TextInput,
    Dimensions,
    Text
} from 'react-native';
import Icon from 'react-native-vector-icons/EvilIcons';
const {width, height} = Dimensions.get('window');

class Header extends Component {

    constructor(props){
        super(props)
        this.state = {
            text: '',
            data: ''
        }
    }

    _renderNetWorkAlert() {
        if (this.props.isNetworkConnectivityAvailable !== undefined && !this.props.isNetworkConnectivityAvailable) {
            return (
                <View style={{backgroundColor: 'red', alignItems: 'center', justifyContent: 'center', padding: 7}}>
                    <View>
                        <Icon
                            name="exclamation"
                            color="grey"
                            size={25}
                            style={styles.netIcon}
                        />
                        <Text style={{color: 'white', fontSize: 12}}>
                            ไม่มีการเชื่อมต่ออินเทอร์เน็ต
                        </Text>
                    </View>

                </View>
            );
        } else {
            return null;
        }
    }

    render(){
        return (
            <View style={styles.container}>
                <View style={styles.divLogo}>
                    <Image style={styles.logo} source={require('../assets/ser-logo.png')} />
                </View>

                <Touchable onPress={() => this.props.navigation.navigate('Search')}>
                    <View style={styles.searchSection}>
                        <TextInput
                            style={styles.input}
                            placeholder="ใส่ชื่อหนัง ชื่อนักแสดงหรือผู้กับกับ"
                            underlineColorAndroid="transparent"
                            editable={false}
                        />
                        <Icon
                            name="search"
                            color="#000"
                            size={25}
                            style={styles.searchIcon}
                        />
                    </View>
                </Touchable>
                <View style={{position: 'absolute', top: 0, left: 0, right: 0}}>
                    {this._renderNetWorkAlert()}
                </View>
            </View>
        )
    }

};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        height: 45,
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'white',
        paddingLeft: 5,
        paddingRight: 5,

    },
    divLogo: {
        flex: 1,
        marginRight: 5,
        width: null,
        height: 50,
        // paddingVertical: 2
    },
    logo: {
        width: null,
        height: '100%',
    },
    searchSection: {
        flex: 3,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#f6f7f9',
        // borderRadius: 2,
        borderTopLeftRadius: 5,
        borderBottomLeftRadius: 5,
        borderTopRightRadius: 5,
        borderBottomRightRadius: 5,
    },
    searchIcon: {
        padding: 5,
    },
    input: {
        flex: 1,
        marginLeft: 10,
        paddingTop: 0,
        paddingRight: 0,
        paddingBottom: 0,
        paddingLeft: 10,
        backgroundColor: '#f6f7f9',
        color: '#c7cad3',
    },
    netIcon: {
        position: 'absolute',
        top: -1,
        left: -25,
        zIndex: 1,
        backgroundColor:'transparent'
    },
});

const mapStateToProps = (state, ownProps) => {

    const {
        deviceState: {
            isNetworkConnectivityAvailable
        }
    } = state;

    return {
        isNetworkConnectivityAvailable
    }
}
export default connect(mapStateToProps)(Header);
// export default Header;

