import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

const Profile = ({route, navigation}: Props) => {
    const {name} = route.params;
    return (
        <View style={styles.container}>
            <Text>Hello, {name}</Text>
            <Pressable style={styles.btn} onPress={() => navigation.replace('Search')}>
                <Text style={{ color: '#ffffff' }}>Go to Search</Text>
            </Pressable>
        </View>
    )
}

export default Profile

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