import Counter from '@/components/Counter'
import DataView from '@/components/DataView'
import Favorites from '@/components/Favorites'
import Language from '@/components/Language'
import Random from '@/components/Random'
import store from '@/redux/store'
import { Slot } from 'expo-router'
import React from 'react'
import { ScrollView, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { Provider } from 'react-redux'

export default function RootLayout() {
  return (
    <Provider store={store}>
      {/* <SafeAreaView>
        <ScrollView>
          <Counter/>
          <Random/>
          <DataView/>
          <Favorites/>
          <Language/>
      </ScrollView>
      </SafeAreaView> */}
      <Slot/>
    </Provider>
  )
}
