import React, { useMemo } from 'react'
import { createSwitchNavigator } from '@react-navigation/core'
import { NavigationContainer } from '@react-navigation/native'
import Config from './config/config'

import useNavigationStateHandler from './lib/hooks/useNavigationStateHandler'
import logger from './lib/logger/js-logger'

import Signup from './components/signup/SignupState'
import SigninInfo from './components/signin/SigninInfo'
import Blurred from './components/common/view/Blurred'
import Welcome from './components/auth/login/WelcomeScreen'
import { AuthContextProvider } from './components/auth/context/AuthContext'

const log = logger.child({ from: 'SignupRouter' })

const generateRouter = () => {
  const initialRouteName = 'Welcome'
  const { enableSelfCustody } = Config

  const routes = {
    Welcome,
    Signup,
  }

  if (enableSelfCustody) {
    Object.assign(routes, { SigninInfo })
  }

  const router = createSwitchNavigator(routes, { initialRouteName })

  log.debug('Generated signup router', { enableSelfCustody, initialRouteName })
  return router
}

const Router = () => {
  const navigationStateHandler = useNavigationStateHandler()

  // will exec once during first render
  const Navigator = useMemo(generateRouter, [])

  return (
    <>
      <Blurred whenDialog>
        <AuthContextProvider>
          <NavigationContainer onStateChange={navigationStateHandler}>
            <Navigator />
          </NavigationContainer>
        </AuthContextProvider>
      </Blurred>
    </>
  )
}

export default Router
