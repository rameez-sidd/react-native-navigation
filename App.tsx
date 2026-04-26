import { Alert, StyleSheet, Text } from 'react-native'
import React from 'react'
import Home from './src/screens/Home'
import { SafeAreaView } from 'react-native-safe-area-context'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Profile from './src/screens/Profile'
import { NavigationContainer } from '@react-navigation/native'
import Search from './src/screens/Search'
import { RootStackParamList } from './types'
import Temp from './src/screens/Temp'
import MyButton from './src/components/MyButton'
import { getHeaderTitle } from '@react-navigation/elements'
import CustomHeader from './src/components/CustomHeader'
import MyHeader from './src/components/CustomHeader'

const Stack = createNativeStackNavigator<RootStackParamList>();

const StackNavigator = () => {
    return (
        <Stack.Navigator initialRouteName='Home' screenOptions={{
            headerStyle: { backgroundColor: '#dff5faf8' },
            headerTintColor: 'red',
            headerTitleStyle: { fontWeight: 'bold' },
            header: ({ navigation, route, options, back }) => {
                return (
                    <MyHeader
                        title={route.name}
                        onBackPress={navigation.goBack}
                        showBack={!!back}
                    />
                );
            },

        }}
        >

            <Stack.Screen
                name='Home'
                component={Home}
                options={{

                }}

            />
            <Stack.Screen name='Profile' component={Profile} options={{
                title: "Hello World",
                headerTitleAlign: 'center',
                headerRight: MyButton,
                headerTintColor: "red"
            }} />
            <Stack.Screen name='Search' component={Search} options={{
                headerSearchBarOptions: {
                    placeholder: "Search here...",
                },
            }} />
        </Stack.Navigator>
    )
}

const App = () => {
    return (
        <NavigationContainer>
            <StackNavigator />
        </NavigationContainer>
        // <Text style={{ marginTop: 100, fontSize: 30, backgroundColor: 'red' }}>
        //     APP IS WORKING
        // </Text>
    )
}

export default App

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    }
})