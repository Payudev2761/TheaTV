import React, { PureComponent } from 'react';
import {
    View,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import AnimatedLoader from 'react-native-animated-loader';
export default class AnimateLoading extends PureComponent {
    render() {
        return (
            <View style={styles.container}>
               <AnimatedLoader
                    visible={true}
                    overlayColor="rgba(255,255,255,0.75)"
                    source={require("../assets/loader/loader.json")}
                    animationStyle={styles.lottie}
                    speed={2.5}
                />
            </View>
        );
    }

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    lottie: {
        width: 50,
        height: 50,
    }
});
