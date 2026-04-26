import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

type Props = {
    title: string;
    onBackPress?: () => void;
    showBack?: boolean;
};

const MyHeader = ({ title, onBackPress, showBack }: Props) => {

    return (
        <View style={styles.container}>
            {showBack && (
                <Pressable onPress={onBackPress}>
                    <Text style={styles.back}>Back</Text>
                </Pressable>
            )}

            <Text style={styles.title}>{title}</Text>
        </View>
    );
};

export default MyHeader;

const styles = StyleSheet.create({
    container: {
        height: 60,
        backgroundColor: 'red',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
    },
    back: {
        color: 'white',
        marginRight: 15,
    },
    title: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});