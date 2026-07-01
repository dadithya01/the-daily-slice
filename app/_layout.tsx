import React from "react"
import { Slot } from "expo-router"
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context"
import "../global.css"

const RootLayout = () => {
    const insets = useSafeAreaInsets()
    return (
        <SafeAreaView style={{ marginTop: insets.top, flex: 1 }}>
            <Slot />
        </SafeAreaView>
    )
}

export default RootLayout