import React from 'react'
import PropTypes from 'prop-types'
import { View, StyleSheet, TouchableOpacity } from 'react-native'
import Icons from 'react-native-vector-icons/Fontisto'

const backgroundColor = 'transparent'

const styles = StyleSheet.create({
  btnContainer: {
    alignItems: 'center',
    backgroundColor,
    justifyContent: 'center'
  }
})

const ToggleIconFontisto = (props) => {
  const {
    paddingLeft,
    paddingRight,
    isOn,
    iconOn,
    iconOff,
    theme,
    size
  } = props

  const padding = {
    paddingLeft: paddingLeft ? 20 : 0,
    paddingRight: paddingRight ? 20 : 0
  }

  return (
    <View style={styles.btnContainer}>
      <TouchableOpacity
        onPress={() => props.onPress()}
      >
        <Icons
          style={padding}
          name={isOn ? iconOn : iconOff}
          color={theme}
          size={size}
          fontWeight='900'
        />
      </TouchableOpacity>
    </View>
  )
}

ToggleIconFontisto.propTypes = {
  onPress: PropTypes.func,
  isOn: PropTypes.bool,
  iconOff: PropTypes.string.isRequired,
  iconOn: PropTypes.string.isRequired,
  theme: PropTypes.string.isRequired,
  size: PropTypes.number,
  paddingRight: PropTypes.bool,
  paddingLeft: PropTypes.bool
}

ToggleIconFontisto.defaultProps = {
  onPress: undefined,
  isOn: false,
  size: 25,
  paddingRight: false,
  paddingLeft: false
}

export { ToggleIconFontisto }
