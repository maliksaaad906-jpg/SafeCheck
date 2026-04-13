import { StyleSheet, Text, View, Button } from 'react-native';
import { useRouter } from "expo-router";


const SetCheckInScreen = () => {
  const router = useRouter();
  return (
    <View>
      <Text>SetCheckInScreen</Text>
      <Button
        title="Go to Alert"
        onPress={() => router.push("/AlertScreen")}
      />

    </View>
  )
}

export default SetCheckInScreen

const styles = StyleSheet.create({})