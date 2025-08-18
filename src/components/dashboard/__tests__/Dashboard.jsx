import { NavigationContainer } from '@react-navigation/native'
import React from 'react'
import renderer from 'react-test-renderer'

import { StoresWrapper, withThemeProvider, withUserStorage } from '../../../__tests__/__util__'
import { createStackNavigator, getComponentWithMocks } from './__util__'

jest.setTimeout(25000)

const DashboardScreen = withThemeProvider(withUserStorage(getComponentWithMocks('../Dashboard')))

const Stack = createStackNavigator()

const AppNavigation = () => (
  <StoresWrapper>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
    </Stack.Navigator>
  </StoresWrapper>
)

describe('Dashboard', () => {
  it('matches snapshot', async () => {
    const WebRouter = () => (
      <NavigationContainer>
        <AppNavigation />
      </NavigationContainer>
    )

    let component

    // eslint-disable-next-line require-await
    await renderer.act(async () => (component = renderer.create(<WebRouter />)))
    const tree = component.toJSON()
    expect(tree).toMatchSnapshot()
  })
})
