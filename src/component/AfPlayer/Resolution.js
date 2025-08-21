import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'

const backgroundColor = 'transparent'
// const backgroundColor = 'red'

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor,
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginLeft: 10,
    // minWidth: 60
  },
  padding: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 1,
      paddingHorizontal: 6,
      borderRadius: 3,
      borderTopWidth: 1.5,
      borderBottomWidth: 1.5,
      borderLeftWidth: 3,
      borderRightWidth: 3,
      borderColor: 'white',
      height: 21,
  }
})

class Resolution extends Component {

  render() {
    return (
      <View style={styles.container}>
          <TouchableOpacity
              onPress={() => this.props.onPress()}
              style={styles.padding}
          >
                  <Text style={{ color: this.props.theme, fontWeight: 'bold', paddingBottom: 2, fontSize: 12 }}>{this.props.quality.toUpperCase()}</Text>
          </TouchableOpacity>
      </View>
    )
  }
}

Resolution.propTypes = {
  onPress: PropTypes.func,
  quality: PropTypes.string.isRequired,
  theme: PropTypes.string.isRequired
}

export { Resolution }
