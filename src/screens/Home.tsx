import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';

const Home = () => {
    const navigation = useNavigation<any>();
    return (
        <View style={styles.container}>
            <Text>Home</Text>
            <Pressable style={styles.btn} onPress={() => navigation.navigate('Profile', {name: 'Rameez'})}>
                <Text style={{ color: '#ffffff' }}>Go to Profile</Text>
            </Pressable>
        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btn: {
        backgroundColor: '#6782d9',
        padding: 10,
        marginTop: 20,

    }
})