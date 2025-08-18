import React, { useEffect } from 'react'
import { Portal } from 'react-native-paper'
import { usePostHog } from 'posthog-react-native'

import { NavigationContainer } from '@react-navigation/native'
import { FaceVerification, FaceVerificationError, FaceVerificationIntro } from '..'
import logger from '../../../lib/logger/js-logger'
import { withNavigationOptions } from '../../../lib/utils/navigation'
import { createStackNavigator } from '../../appNavigation/stackNavigation'

import { initAnalytics, setPostHog } from '../../../lib/analytics/analytics'
import Blurred from '../../common/view/Blurred'
import Splash from '../../../components/splash/Splash'
import { VerificationContextProvider } from '../context/VerificationContext'
import NavBar from '../../appNavigation/NavBar'
import FVFlowProvider from './context/FVFlowContext'
import useGiveUpDialog from './hooks/useGiveUpDialog'
import { FVFlowError, FVFlowSuccess } from '.'

const log = logger.child({ from: 'FVRouter' })

export const FVNavigationBar = ({ navigation }) => {
  const { onGiveUp } = useGiveUpDialog(navigation, 'cancelled')

  return <NavBar title="Face Verification" goBack={onGiveUp} />
}

const FVFlowScreens = withNavigationOptions({
  navigationBarHidden: false,
  title: 'Face Verification',
  navigationBar: FVNavigationBar,
})({
  FaceVerificationIntro,
  FaceVerification,
  FaceVerificationError,
  FVFlowSuccess,
  FVFlowError,
})

// will exec once during first render
const RouterWrapper = React.lazy(async () => {
  const Navigator = createStackNavigator(FVFlowScreens, {})

  log.debug('Generated fv router')

  await initAnalytics({ fvflow: true })

  const Container = () => (
    <NavigationContainer>
      <Navigator />
    </NavigationContainer>
  )

  return { default: Container }
})

const Router = () => {
  const posthog = usePostHog()

  useEffect(() => {
    if (posthog) {
      setPostHog(posthog)
    }
  }, [posthog])

  return (
    <>
      <FVFlowProvider>
        <Portal.Host>
          <Blurred whenDialog>
            <VerificationContextProvider>
              <React.Suspense fallback={<Splash />}>
                <RouterWrapper />
              </React.Suspense>
            </VerificationContextProvider>
          </Blurred>
        </Portal.Host>
      </FVFlowProvider>
    </>
  )
}

export default Router
