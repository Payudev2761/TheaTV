import React from 'react'
import PropTypes from 'prop-types'
import {
  View,
  StyleSheet,
} from 'react-native'
import Slider from '@react-native-community/slider';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center'
  },
  slider: {
    marginHorizontal: -10,
    // transform:[{scaleX: 10}, { scaleY: 1.2 }] ,
  },
  // thumbStyle: {
  //   width: 15,
  //   height: 15,
  //   borderRadius: 15 / 2,
  //   backgroundColor: "white",
  //   borderColor: "#30a935",
  //   borderWidth: 2
  // },
  // trackStyle: {
  //   borderRadius: 2,
  //   height: 4,
  // }
})

const Scrubber = (props) => {
  const trackColor = 'rgba(255,255,255,0.5)'
  const { progress, theme, onSeek, onSeekRelease } = props
    return (
        <View style={styles.container}>
                <Slider
                    style={styles.slider}
                    onValueChange={val => onSeek(val)}
                    onSlidingComplete={val => onSeekRelease(val)}
                    value={progress}
                    thumbTintColor={theme.scrubberThumb}
                    minimumTrackTintColor={theme.scrubberBar}
                    maximumTrackTintColor={trackColor}
                    // trackStyle={styles.trackStyle}
                    // thumbStyle={styles.thumbStyle}
                />
        </View>
    )
}

Scrubber.propTypes = {
  onSeek: PropTypes.func.isRequired,
  onSeekRelease: PropTypes.func.isRequired,
  progress: PropTypes.number.isRequired,
  theme: PropTypes.object.isRequired
}

export { Scrubber }
