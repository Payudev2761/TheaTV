import React, { Component } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, TouchableWithoutFeedback, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/EvilIcons';
import PropTypes from 'prop-types';
import { Styles } from '../../theme';
import {SeriesList} from '../Main/Home/List';
const {width, height} = Dimensions.get('window');
export default class SearchScreen extends Component {

    static propTypes = {
        setClearSearch: PropTypes.func,
        invokeSearchDataWebservice: PropTypes.func,
        showSearchLoading: PropTypes.bool,
        searchArray: PropTypes.array,
        page: PropTypes.object,
    };

    constructor(props){
        super(props)
        this.state = {
            text: '',
            data: '',
            typing: false,
            typingTimeout: 0
        }
        super(props);
        this.filter = this.filter.bind(this);
    }

    componentDidMount() {

    }

    componentWillUnmount() {
        this.props.setClearSearch();
    }
    filter(text){
        const self = this;

        if (self.state.typingTimeout) {
            clearTimeout(self.state.typingTimeout);
        }

        self.setState({
            text: text,
            typing: false,
            typingTimeout: setTimeout(function () {
                self.sendToParent(self.state.text);
            }, 1000)
        });

    }
    sendToParent(text) {
        if(text){
            const search = {text: text, page: this.props.page};
            this.props.invokeSearchDataWebservice(search);
        } else {
            this.props.setClearSearch();
        }
    }

    deleteData(){
        this.setState({text: '', data: ''})
        this.props.setClearSearch();
    }

    onScroll = ({nativeEvent}) => {
        if(this.isCloseToTop(nativeEvent)){

        }
        if(this.isCloseToBottom(nativeEvent)){
            const page = this.props.page;
            ++page.pageNumber;
            const search = {text: this.state.text, page: page};
            if(page.pageNumber < page.totalPages) this.props.invokeSearchDataWebservice(search);
        }

    }

    isCloseToBottom({layoutMeasurement, contentOffset, contentSize}){
        return layoutMeasurement.height + contentOffset.y >= contentSize.height - 20;
    }

    isCloseToTop({layoutMeasurement, contentOffset, contentSize}){
        return contentOffset.y == 0;
    }

    render() {
        const {goBack} = this.props.navigation;
        return (
            <View style={Styles.container}>
                <View style={styles.header}>
                    <Icon
                        name="search"
                        color="grey"
                        size={25}
                        style={styles.searchIcon}
                    />
                    <TextInput
                        value={this.state.text}
                        onChangeText={(text) => this.filter(text)}
                        style={styles.input}
                        placeholder="ใส่ชื่อหนัง ใส่ชื่อนักแสดงหรือผู้กำกับ"
                        placeholderTextColor="grey"
                        keyboardAppearance="dark"
                        autoFocus={true}
                    />
                    {this.state.text ?
                        <TouchableWithoutFeedback onPress={() => this.deleteData()}>
                            <Icon
                                name="close-o"
                                color="grey"
                                size={25}
                                style={styles.iconInputClose}
                            />
                        </TouchableWithoutFeedback>
                        : null}
                    {this.state.text? <TouchableWithoutFeedback  onPress={() => this.filter(this.state.text)}>
                        <View>
                            <Text style={styles.cancelButtonText}>ค้นหา</Text>
                        </View>
                    </TouchableWithoutFeedback>: <TouchableWithoutFeedback  onPress={() => goBack()}>
                        <View>
                            <Text style={styles.cancelButtonText}>ยกเลิก</Text>
                        </View>
                    </TouchableWithoutFeedback>}
                </View>
                <ScrollView style={[Styles.scrollView,{backgroundColor: '#F1F1F1F1'}]}
                            showsVerticalScrollIndicator={false}
                            onScroll={this.onScroll}>
                    <SeriesList
                        showLoading={this.props.showSearchLoading}
                        showPageLoading={this.props.showPageSearchLoading}
                        seriesArray={this.props.searchArray}
                        navigate={this.props.navigation.navigate}
                        isSearch
                        isCategory/>
                </ScrollView>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    header: {
        height: 40,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderColor: '#f8f8f8',
        paddingBottom: 5,
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'center',
        position: 'relative'
    },
    searchIcon: {
        position: 'absolute',
        top: 5,
        left: 5,
        zIndex: 1,
        backgroundColor:'transparent'
    },
    iconInputClose: {
        position: 'absolute',
        top: 8,
        right: 70,
        backgroundColor: 'transparent',
        zIndex: 1
    },
    input: {
        width: width - (width / 4),
        height: 40,
        backgroundColor: 'white',
        marginHorizontal: 10,
        paddingLeft: 30,
        borderRadius: 3,
        color: 'grey'
    },
    cancelButtonText: {
        color: '#4f505d'
    },
})
