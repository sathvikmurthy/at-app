import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
    const [swtichColor, setSwitchColor] = useState('#ddd');
    return (
        <View style={styles.container}>
            <Text>Reger | Hallothon Registration App</Text>
            <Button
                title='Scan QR'
                color={swtichColor}
                onPress={() => {
                    setSwitchColor((prev) => {
                        if (prev === '#ddd') {
                            return '#111';
                        } else {
                            return '#ddd';
                        }
                    });
                }}
            />
            <StatusBar style='auto' />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
