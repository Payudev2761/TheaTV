import React, { Component } from 'react'
import PropTypes from 'prop-types'
import {
    View,
    Animated,
    StyleSheet,
    TouchableWithoutFeedback as Touchable,
    Text,
} from 'react-native';
import {PlayButton} from './PlayButton';
import {ControlBar} from './ControlBar';
// import {Loading} from './Loading';
import {Looding} from './Looding';
import {TopBar} from './TopBar';
import {ProgressBar} from './ProgressBar';
import {PanderVolume} from './PanderVolume';
import { Stop } from "react-native-svg";
import DashProgressBar from "./DashProgressBar";
import Icons from 'react-native-vector-icons/Foundation';
import Ifons from 'react-native-vector-icons/Fontisto';
import Ionicons from 'react-native-vector-icons/Ionicons';


const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 99,
  },
  flex: {
    flex: 1
  },
  volumeContainer: {
      flex: 1,
      // backgroundColor: '#fbbc09',
      alignItems: 'center',
      justifyContent: 'center'
  },
  play: {
      ...StyleSheet.absoluteFillObject,
      zIndex: 100,
  }
})

class Controls extends Component {
  constructor() {
    super()
    this.state = {
      hideControls: false,
      seconds: 0,
      seeking: false,
      isVolume: false,
      isBright: false,
    }
    this.animControls = new Animated.Value(1)
    this.scale = new Animated.Value(1)
    this.progressbar = new Animated.Value(2)
    this.animVolume = new Animated.Value(0);
    this.animBright = new Animated.Value(0);
  }

  componentDidMount() {
    this.setTimer()
  }

  componentWillUnmount() {
    clearInterval(this.timer)
  }

  onSeek(pos) {
    this.props.onSeek(pos)
    if (!this.state.seeking) {
      this.setState({ seeking: true })
    }
  }

  onSeekTen(type) {
    // console.log('type: ', type)
      if(type === 1){
          this.props.seekTo(this.props.currentTime - 10)
      } else {
          this.props.seekTo(this.props.currentTime + 10)
      }
      // this.props.seekTo(10)
  }

  onSeekRelease(pos) {
    this.props.onSeekRelease(pos)
    this.setState({ seeking: false, seconds: 0 })
  }

  onHidePlay(){
    if(this.props.paused && this.state.hideControls){
        this.props.togglePlay()
    }
   this.showControls()
  }

  setTimer() {
    this.timer = setInterval(() => {
      switch (true) {
        case this.state.seeking:
          // do nothing
          break
        case this.props.paused:
          if (this.state.seconds > 0) this.setState({ seconds: 0 })
          break
        case this.state.hideControls:
          break
        case this.state.seconds > this.props.controlDuration:
          this.hideControls()
          break
        default:
          this.setState({ seconds: this.state.seconds + 1 })
      }
    }, 2500)
  }

  showControls() {
    this.setState({ hideControls: false }, () => {
      this.progressbar.setValue(2)
      Animated.parallel([
        Animated.timing(this.animControls, { toValue: 1, duration: 0 }),
        Animated.timing(this.scale, { toValue: 1, duration: 0 })
      ]).start()
    })
  }

  hideControls() {
    Animated.parallel([
      Animated.timing(this.animControls, { toValue: 0, duration: 0 }),
      Animated.timing(this.scale, { toValue: 0.25, duration: 0 })
    ]).start(() => this.setState({ hideControls: true, seconds: 0 }))
  }

  hiddenControls() {
    const {volume, brightVolume, muted, fullscreen} = this.props;
    Animated.timing(this.progressbar, { toValue: 0, duration: 100 }).start()
    return (
      <Touchable onPress={() => this.showControls()}>
          <View style={styles.container}>
              <PanderVolume
                  onPress={() => this.onHidePlay()}
                  volume={volume}
                  brightVolume={brightVolume}
                  fullscreen={fullscreen}
                  // isVolume={this.state.isVolume}
                  // isBright={this.state.isBright}
                  onVolume={(v) => this.props.onVolume(v)}
                  onBrightVolume={(v) => this.props.onBrightVolume(v)}
                  onChange={(v) => this.onChange(v)}
                  onComplete={(v) => this.onComplete(v)}
                  onSeekTo={(v) => this.onSeekTen(v)}
              />
              <View style={{flex: 1}}></View>
              {/*'#234458'*/}
              <Animated.View style={styles.volumeContainer}>
                  <View style={{flexDirection: 'row', justifyContent: "center", backgroundColor: (this.props.paused && !this.state.isVolume && !this.state.isBright)?'transparent':'black', opacity: 0.7, borderRadius: 3}}>
                      {this.state.isBright && <View style={{paddingHorizontal: 20, paddingVertical: 5, alignItems: "center"}}>
                          <Ifons
                              style={{opacity: 1, marginBottom: 4}}
                              color='white'
                              name={'day-sunny'}
                              size={39}
                          />
                          <DashProgressBar
                              percent={Math.ceil(brightVolume*100)}
                              width={50} height={10}
                              stopColors={[
                                  <Stop key={1} offset="0%" stopColor="#e3ce6f" />,
                                  <Stop key={4} offset="75%" stopColor="white" />
                              ]}
                              duration={0}
                              unfilledColor={"grey"}
                              segmentWidth={2}
                              gapWidth={2} />
                          {/*<Text style={{ color: 'white'}}>{Math.ceil(brightVolume*100)}</Text>*/}
                      </View>}
                      {(this.props.paused && !this.state.isVolume && !this.state.isBright) && <View style={{zIndex: 105, opacity: 0.7}}><Icons color='white' name={'play-circle'} size={75} /></View>}
                      {this.state.isVolume && <View style={{paddingHorizontal: 20, paddingVertical: 5, alignItems: "center"}}>
                          <Ionicons
                              style={{opacity: 1}}
                              color='white'
                              name={muted? 'ios-volume-mute' : 'ios-volume-high'}
                              size={45}
                          />
                          <DashProgressBar
                              percent={Math.ceil(volume*100)}
                              width={50} height={10}
                              stopColors={[
                                  <Stop key={1} offset="0%" stopColor="#ff55b8" />,
                                  <Stop key={4} offset="75%" stopColor="white" />
                              ]}
                              duration={0}
                              unfilledColor={"grey"}
                              segmentWidth={2}
                              gapWidth={2} />
                          {/*<Text style={{ color: 'white'}}>{Math.ceil(volume*100)}</Text>*/}
                      </View>}
                  </View>
              </Animated.View>
              <Animated.View style={[{flex: 1}, { paddingBottom: this.progressbar }]}>
                  {/*<ProgressBar theme={this.props.theme.progress} progress={this.props.progress} />*/}
              </Animated.View>
          </View>

      </Touchable>
    )
  }

  loading() {
    return (
      <View style={[styles.container, { flex: 1, alignItems: 'center',justifyContent: 'center'}]}>
          <Looding active/>
        {/*<Loading theme={this.props.theme.loading} />*/}
      </View>
    )
  }

  displayedControls() {
    const {
      paused,
      fullscreen,
      muted,
      loading,
      logo,
      more,
      onMorePress,
      title,
      progress,
      currentTime,
      duration,
      theme,
      inlineOnly,
      hideFullScreenControl,
      volume,
      brightVolume,
      nexted,
      quality
    } = this.props

    const { center, ...controlBar } = theme

    return (
      <Touchable onPress={() => this.hideControls()}>
          <View style={styles.container}>
              {/*<PanderVolume onPress={() => this.props.togglePlay()} volume={volume} brightVolume={brightVolume}/>*/}
              <PanderVolume
                  onPress={() => this.hideControls()}
                  volume={volume}
                  brightVolume={brightVolume}
                  fullscreen={fullscreen}
                  // isVolume={this.state.isVolume}
                  // isBright={this.state.isBright}
                  onVolume={(v) => this.props.onVolume(v)}
                  onBrightVolume={(v) => this.props.onBrightVolume(v)}
                  onChange={(v) => this.onChange(v)}
                  onComplete={(v) => this.onComplete(v)}
                  onSeekTo={(v) => this.onSeekTen(v)}
              />
              {/*<Animated.View style={[styles.container, { opacity: this.animControls }]}>*/}
              <Animated.View style={[{flex: 1}, { opacity: this.animControls }]}>
                  <TopBar
                      title={title}
                      logo={logo}
                      more={more}
                      onMorePress={() => onMorePress()}
                      theme={{ title: theme.title, more: theme.more }}
                  />
                  <Animated.View style={[styles.volumeContainer, { transform: [{ scale: this.scale }], }]}>
                      <View style={{flexDirection: 'row',justifyContent: "center", backgroundColor: (this.props.paused && !this.state.isVolume && !this.state.isBright)?'transparent':'black', opacity: 0.7, borderRadius: 3}}>
                          {this.state.isBright && <View style={{paddingHorizontal: 20, paddingVertical: 5, alignItems: "center"}}>
                              <Ifons
                                  style={{opacity: 1, marginBottom: 4}}
                                  color='white'
                                  name={'day-sunny'}
                                  size={39}
                              />
                              <DashProgressBar
                                  percent={Math.ceil(brightVolume*100)}
                                  width={50} height={10}
                                  stopColors={[
                                      <Stop key={1} offset="0%" stopColor="#e3ce6f" />,
                                      <Stop key={4} offset="75%" stopColor="white" />
                                  ]}
                                  duration={0}
                                  unfilledColor={"grey"}
                                  segmentWidth={2}
                                  gapWidth={2} />
                              {/*<Text style={{ color: 'white'}}>{Math.ceil(brightVolume*100)}</Text>*/}
                          </View>}
                          {this.state.isVolume && <View style={{paddingHorizontal: 20, paddingVertical: 5, alignItems: "center"}}>
                              <Ionicons
                                  style={{opacity: 1}}
                                  color='white'
                                  name={muted? 'ios-volume-mute' : 'ios-volume-high'}
                                  size={45}
                              />
                              <DashProgressBar
                                  percent={Math.ceil(volume*100)}
                                  width={50} height={10}
                                  stopColors={[
                                      <Stop key={1} offset="0%" stopColor="#ff55b8" />,
                                      <Stop key={4} offset="75%" stopColor="white" />
                                  ]}
                                  duration={0}
                                  unfilledColor={"grey"}
                                  segmentWidth={2}
                                  gapWidth={2} />
                              {/*<Text style={{ color: 'white'}}>{Math.ceil(volume*100)}</Text>*/}
                          </View>}
                      </View>
                  </Animated.View>
                  {/*<Animated.View style={[styles.flex, { transform: [{ scale: this.scale }] }]}>*/}
                      {/*<PlayButton*/}
                          {/*onPress={() => this.props.togglePlay()}*/}
                          {/*paused={paused}*/}
                          {/*loading={loading}*/}
                          {/*theme={center}*/}
                      {/*/>*/}
                  {/*</Animated.View>*/}
                  <ControlBar
                      toggleFS={() => this.props.toggleFS()}
                      toggleMute={() => this.props.toggleMute()}
                      togglePlay={() => this.props.togglePlay()}
                      onNext={() => this.props.onNext()}
                      onQuarity={() => this.props.onQuarity()}
                      muted={muted}
                      paused={paused}
                      fullscreen={fullscreen}
                      onSeek={pos => this.onSeek(pos)}
                      onSeekRelease={pos => this.onSeekRelease(pos)}
                      progress={progress}
                      currentTime={currentTime}
                      duration={duration}
                      theme={controlBar}
                      inlineOnly={inlineOnly}
                      hideFullScreenControl={hideFullScreenControl}
                      nexted={nexted}
                      quality={quality}
                  />
              </Animated.View>
              {/*<PanderVolume/>*/}
          </View>

      </Touchable>
    )
  }

  render() {
    if (this.props.loading) return this.loading()
    if (this.state.hideControls) {
      return this.hiddenControls()
    }
    return this.displayedControls()
  }

  onChange(value){
    let state = this.state;
    if( value === 1){
        // state.isBright = true;
        Animated.parallel([
            Animated.timing(this.animVolume, { toValue: 0, duration: 0 }),
            Animated.timing(this.animBright, { toValue: 1, duration: 0 })
        ]).start(() => state.isBright = true)
    } else {
      // state.isVolume = true;
        Animated.parallel([
            Animated.timing(this.animVolume, { toValue: 1, duration: 0 }),
            Animated.timing(this.animBright, { toValue: 0, duration: 0 })
        ]).start(() => state.isVolume = true)
    }
    this.setState(state);
  }

  onComplete(value){
    let state = this.state;
    if( value === 1){
        // state.isBright = false;
        Animated.parallel([
            Animated.timing(this.animVolume, { toValue: 0, duration: 0 }),
            Animated.timing(this.animBright, { toValue: 0, duration: 0 })
        ]).start(() => state.isBright = false)
    } else {
        // state.isVolume = false;
        Animated.parallel([
            Animated.timing(this.animVolume, { toValue: 0, duration: 0 }),
            Animated.timing(this.animBright, { toValue: 0, duration: 0 })
        ]).start(() => state.isVolume = false)
    }
    this.setState(state);
  }
}

Controls.propTypes = {
  toggleFS: PropTypes.func.isRequired,
  toggleMute: PropTypes.func.isRequired,
  togglePlay: PropTypes.func.isRequired,
  onSeek: PropTypes.func.isRequired,
  onSeekRelease: PropTypes.func.isRequired,
  onMorePress: PropTypes.func.isRequired,
  onVolume: PropTypes.func.isRequired,
  onBrightVolume: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  paused: PropTypes.bool.isRequired,
  inlineOnly: PropTypes.bool.isRequired,
  hideFullScreenControl: PropTypes.bool,
  fullscreen: PropTypes.bool.isRequired,
  muted: PropTypes.bool.isRequired,
  more: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  progress: PropTypes.number.isRequired,
  currentTime: PropTypes.number.isRequired,
  duration: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  logo: PropTypes.string,
  theme: PropTypes.object.isRequired,
  volume: PropTypes.number.isRequired,
  brightVolume: PropTypes.number.isRequired,
  nexted: PropTypes.bool.isRequired,
  quality: PropTypes.string.isRequired,
  seekTo: PropTypes.func.isRequired,
  onQuarity: PropTypes.func.isRequired,
}

export { Controls }
