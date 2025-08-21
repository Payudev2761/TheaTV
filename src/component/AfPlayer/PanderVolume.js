import React from 'react'
import PropTypes from 'prop-types'
import {View, StyleSheet, TouchableOpacity, Animated, Dimensions} from 'react-native';
import VerticalSlider from '../VerticalSlider';
// import Icons from 'react-native-vector-icons/MaterialIcons'
const Win = Dimensions.get('window')
const backgroundColor = 'transparent'
let lastTime = new Date().getTime();
const styles = StyleSheet.create({
    containerV: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 99,
        // flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'center',
        // backgroundColor: 'red',
        marginBottom: 40
        // opacity: 0.1,
        // height: this.fullscreen? Win.height - 40 : 180
    },
    sideLeft: {
        flex: 1,
        alignItems: 'flex-start',
        opacity: 0,
        backgroundColor: 'blue',
    },
    sideCenter: {
        flex: 1,
        alignItems: 'center',
        opacity: 0,
        backgroundColor: 'yellow',
    },
    sideRight: {
        flex: 1,
        alignItems: 'flex-end',
        opacity: 0,
        backgroundColor: 'blue',
    },
})

const PanderVolume = props => (
    <View style={[styles.containerV, { opacity: 1 }]}>
        <View style={styles.sideLeft}>
            <VerticalSlider
                value={props.brightVolume}
                valueXY={0.5}
                disabled={false}
                min={0}
                max={1}
                // onChange={(value: number) => {console.log('onChange: ', value.toFixed(2))}}
                // onComplete={(value: number) => {console.log('onComplete: ', value.toFixed(2))}}
                onChange={(value: number) => {
                    props.onChange(1)
                    props.onBrightVolume(value);
                }}
                onComplete={(value: number) => {
                    props.onComplete(1)
                    const time = new Date().getTime();
                    const delta =  time - lastTime;
                    if ( delta < 300 ) {
                        props.onSeekTo(1);
                    } else {
                        if(value === props.brightVolume) props.onPress()
                    }
                    lastTime = time;
                }}
                width={'100%'}
                height={props.fullscreen? Win.height - 40 : 180}
                step={0.01}
                borderRadius={5}
                minimumTrackTintColor={"#DBD5C7"}
                maximumTrackTintColor={"#234458"}
                // showBallIndicator
                ballIndicatorColor={"#234458"}
                ballIndicatorTextColor={"white"}
            />
        </View>
        {/*<View style={styles.sideCenter}></View>*/}
        <View style={[styles.sideRight, {borderLeftWidth: 3, borderLeftColor: 'red', }]}>
            <VerticalSlider
                value={props.volume}
                disabled={false}
                min={0}
                max={1}
                // onChange={(value: number) => {console.log('onChange: ', value.toFixed(2))}}
                // onComplete={(value: number) => {console.log('onComplete: ', value.toFixed(2))}}
                onChange={(value: number) => {
                    props.onChange(2)
                    props.onVolume(value);
                }}
                onComplete={(value: number) => {
                    props.onComplete(2)
                    const time = new Date().getTime();
                    const delta =  time - lastTime;

                    if ( delta < 300 ) {
                        // console.log(delta)
                        props.onSeekTo(2);
                    } else {
                        if(value === props.volume) props.onPress()
                    }
                    lastTime = time;
                }}
                width={'100%'}
                height={props.fullscreen? Win.height - 40 : 180}
                step={0.01}
                borderRadius={5}
                minimumTrackTintColor={"#DBD5C7"}
                maximumTrackTintColor={"#234458"}
                // showBallIndicator
                ballIndicatorColor={"#234458"}
                ballIndicatorTextColor={"white"}
            />
        </View>
    </View>
)

PanderVolume.propTypes = {
  onPress: PropTypes.func.isRequired,
  onVolume: PropTypes.func.isRequired,
  onBrightVolume: PropTypes.func.isRequired,
  volume: PropTypes.number.isRequired,
  brightVolume: PropTypes.number.isRequired,
  // isVolume: PropTypes.bool.isRequired,
  // isBright: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  onComplete: PropTypes.func.isRequired,
  fullscreen: PropTypes.bool.isRequired,
  onSeekTo: PropTypes.func.isRequired,
  // paused: PropTypes.bool.isRequired,
  // theme: PropTypes.string.isRequired
}

export { PanderVolume }
