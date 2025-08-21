import React from 'react'
import PropTypes from 'prop-types'
import { StyleSheet, Text } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { ToggleIcon } from './ToggleIcon';
import { ToggleIconFontisto } from './ToggleIconFontisto';
// import { Time} from './Time';
import { TimeAll } from './TimeAll';
import { Scrubber } from './Scrubber';
import { Resolution } from './Resolution';

// import { ToggleQuarity } from './ToggleQuarity';
// import { ToggleIcon, Time, Scrubber } from './index'

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 35,
    alignSelf: 'stretch',
    justifyContent: 'flex-end'
  }
})

const ControlBar = (props) => {
  const {
    onSeek,
    onSeekRelease,
    progress,
    currentTime,
    duration,
    paused,
    muted,
    fullscreen,
    theme,
    inlineOnly,
    hideFullScreenControl,
    nexted,
    quality
  } = props
  return (
    <LinearGradient colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.75)']} style={styles.container}>
      <ToggleIconFontisto
          paddingLeft
          theme={theme.play}
          onPress={() => props.togglePlay()}
          isOn={!paused}
          iconOff="play"
          iconOn="pause"
          size={19}
      />
      {(nexted && fullscreen) && <ToggleIconFontisto
          paddingLeft
          theme={theme.play}
          onPress={() => props.onNext()}
          isOn={false}
          iconOff="step-forward"
          iconOn="pause"
          size={18}
      />}
      <TimeAll time={duration} currentTime={currentTime} theme={theme.duration} />
      {/*<Time time={currentTime} theme={theme.seconds} />*/}
      <Scrubber
        onSeek={pos => onSeek(pos)}
        onSeekRelease={pos => onSeekRelease(pos)}
        progress={progress}
        theme={{ scrubberThumb: theme.scrubberThumb, scrubberBar: theme.scrubberBar }}
      />
      <ToggleIcon
        paddingLeft
        // paddingRight
        theme={theme.volume}
        onPress={() => props.toggleMute()}
        isOn={muted}
        iconOff="volume-2"
        iconOn="volume"
        size={22}
      />
      {/*<ToggleIcon*/}
          {/*paddingRight*/}
          {/*theme={theme.play}*/}
          {/*onPress={() => {}}*/}
          {/*isOn={false}*/}
          {/*iconOff="trello"*/}
          {/*iconOn="pause"*/}
          {/*size={21}*/}
      {/*/>*/}
      {fullscreen && <Resolution quality={quality} theme={theme.title} onPress={() => props.onQuarity()}/>}
      {/*<Time time={duration} theme={theme.duration} />*/}
      { (!inlineOnly || !hideFullScreenControl) &&
      <ToggleIcon
        paddingLeft
        paddingRight
        onPress={() => props.toggleFS()}
        iconOff="maximize"
        iconOn="minimize"
        isOn={fullscreen}
        theme={theme.fullscreen}
        size={22}
      />}
    </LinearGradient>
  )
}

ControlBar.propTypes = {
  toggleFS: PropTypes.func.isRequired,
  toggleMute: PropTypes.func.isRequired,
  togglePlay: PropTypes.func.isRequired,
  onSeek: PropTypes.func.isRequired,
  onSeekRelease: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  fullscreen: PropTypes.bool.isRequired,
  muted: PropTypes.bool.isRequired,
  paused: PropTypes.bool.isRequired,
  inlineOnly: PropTypes.bool.isRequired,
  hideFullScreenControl: PropTypes.bool,
  progress: PropTypes.number.isRequired,
  currentTime: PropTypes.number.isRequired,
  duration: PropTypes.number.isRequired,
  theme: PropTypes.object.isRequired,
  nexted: PropTypes.bool.isRequired,
  quality: PropTypes.string.isRequired,
  onQuarity: PropTypes.func.isRequired,
}

export { ControlBar }
