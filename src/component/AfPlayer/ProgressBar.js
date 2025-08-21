import React, { Component } from 'react'
import PropTypes from 'prop-types'
import {
    StyleSheet,
    // Animated,
    View,
    ProgressBarAndroid,
} from 'react-native';

const backgroundColor = 'rgba(255,255,255,0.25)'

const styles = StyleSheet.create({
  container: {
      flex: 1,
      justifyContent: 'space-evenly',
  },
  outerBar: {
    flex: 1,
    alignItems: 'flex-end',
    flexDirection: 'row'
  },
  completed: {
    height: 3
  },
  incomplete: {
    height: 3,
    backgroundColor
  }
})

class ProgressBar extends Component {
  constructor() {
    super()
  }

  render() {
    const { progress, theme } = this.props
      return (
          <View style={styles.outerBar}>
              <View style={styles.container}>
                  <ProgressBarAndroid
                      styleAttr="Horizontal"
                      indeterminate={false}
                      animating
                      progress={progress}
                      color={theme}
                  />
              </View>
          </View>
      )
  }
}

ProgressBar.propTypes = {
  progress: PropTypes.number.isRequired,
  theme: PropTypes.string.isRequired
}

export { ProgressBar }
