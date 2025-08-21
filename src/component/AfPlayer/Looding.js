import React from 'react';
import {
    StyleSheet,
    View,
    Animated,
} from 'react-native';

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    group: {
        width: 100,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    circle: {
        height: 10,
        width: 0,
        margin: 2,
        backgroundColor: 'red', // #fe4c23?
        borderRadius: 0.5,
        borderWidth: 1.1,
        borderColor: 'red', // #ff7423
    },
});

// @flow

type PropsObjectAnimated = {
    value: Animated.Value,
    sizes: Array<number>,
};

const ObjectAnimated = ({ value, sizes }: PropsObjectAnimated) => (
    <Animated.View
        style={[
            styles.circle, {
                transform: [{
                    scale: value.interpolate({
                        inputRange: [0, 1, 2],
                        outputRange: sizes,
                    }),
                }],
            }]}
    />
);

type Props = {
    active: ?boolean;
};

class Looding extends React.Component<Props> {
    constructor(props) {
        super(props);
        this.animatedValue = new Animated.Value(0);
    }

    UNSAFE_componentWillMount() {
        this.animate();
    }

    setTimingAnimated(originalValue, newValue, duration) {
        return Animated.timing(originalValue, {
            toValue: newValue,
            duration,
            useNativeDriver: true,
        });
    }

    animate() {
        Animated.sequence([
            this.setTimingAnimated(this.animatedValue, 1, 350),
            this.setTimingAnimated(this.animatedValue, 2, 350),
            this.setTimingAnimated(this.animatedValue, 0, 350),
        ]).start(() => this.animate());
    }

    render() {
        const { active } = this.props;
        return active ? (
            <View style={styles.container}>
                <View style={styles.group}>
                    <ObjectAnimated
                        value={this.animatedValue}
                        sizes={[1.9, 1, 1]}
                    />
                    <ObjectAnimated
                        value={this.animatedValue}
                        sizes={[1, 1.9, 1]}
                    />
                    <ObjectAnimated
                        value={this.animatedValue}
                        sizes={[1, 1, 1.9]}
                    />
                </View>
            </View>
        ) : <React.Fragment />;
    }
}

export { Looding }

