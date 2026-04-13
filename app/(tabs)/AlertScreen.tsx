import { StyleSheet, Text, View , Button} from 'react-native'
import { useRouter } from "expo-router";

import React from 'react'

const AlertScreen = () => {
  const router = useRouter();
  return (
    <View>
      <Text>AlertScreen</Text>
      <Button title="Go Home" onPress={() => router.push("/")} />
    </View>
  )
}

export default AlertScreen

const styles = StyleSheet.create({})