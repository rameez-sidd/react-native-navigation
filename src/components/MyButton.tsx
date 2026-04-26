import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const MyButton = () => {
  return (
    <Pressable style={styles.btn}>
      <Text>MyButton</Text>
    </Pressable>
  )
}

export default MyButton

const styles = StyleSheet.create({
    btn: {
        backgroundColor: 'red',
        padding: 10
    }
})