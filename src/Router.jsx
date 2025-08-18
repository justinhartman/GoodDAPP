// @flow
import React from 'react'
import { createNavigator, StackRouter } from '@react-navigation/core'
import { Portal } from 'react-native-paper'
import { NavigationContainer } from '@react-navigation/native'

import AddWebApp from './components/common/view/AddWebApp'
import Blurred from './components/common/view/Blurred'

import About from './components/about/AboutState'
import BackupWallet from './components/backupWallet/BackupWalletState'
import ExportWallet from './components/backupWallet/ExportWalletData'
import AppNavigation from './components/appNavigation/AppNavigation'
import AppSwitch from './components/appSwitch/AppSwitch'

import { navigationConfig } from './components/appNavigation/navigationConfig'
import useNavigationStateHandler from './lib/hooks/useNavigationStateHandler'

import { isInstalledApp } from './lib/utils/platform'
import { VerificationContextProvider } from './components/faceVerification/context/VerificationContext'
import Config from './config/config'

const AppNavigator = createNavigator(
  AppSwitch,
  StackRouter(
    {
      About,
      BackupWallet,
      ExportWallet,
      AppNavigation,
    },
    {
      initialRouteName: 'AppNavigation',
    },
    navigationConfig,
  ),
  navigationConfig,
)

const Router = () => {
  // clear the active dialog state when the route is changing to prevent infinite blurred background
  // for example: when pressing browser history back button while feed card is opened - the route will be changed, but dialogData is still inside undux store
  const navigationStateHandler = useNavigationStateHandler()

  return (
    <React.Fragment>
      {!isInstalledApp && !Config.isDeltaApp && <AddWebApp />}
      <Portal.Host>
        <Blurred whenDialog>
          <VerificationContextProvider>
            <NavigationContainer onStateChange={navigationStateHandler}>
              <AppNavigator />
            </NavigationContainer>
          </VerificationContextProvider>
        </Blurred>
      </Portal.Host>
    </React.Fragment>
  )
}
export default Router
