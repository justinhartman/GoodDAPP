/* eslint-disable prettier/prettier */
import { NavigationContainer } from '@react-navigation/native'
import React from 'react'

const withContainer = Component => props => <Component {...props} />

export const getWebRouterComponentWithRoutes = (routes = {}, data) => {
  const Stack = createStackNavigator()

  const AppNavigation = () => (
    <Stack.Navigator>
      {Object.entries(routes).map(([name, Component]) => (
        <Stack.Screen key={name} name={name}>
          {props => <Component {...props} screenProps={{ routes, data }} />}
        </Stack.Screen>
      ))}
    </Stack.Navigator>
  )

  const Container = () => (
    <NavigationContainer>
      <AppNavigation />
    </NavigationContainer>
  )

  return withContainer(Container)
}

export const getWebRouterComponentWithMocks = (componentPath, data) => {
  const Component = require(`../${componentPath}`).default

  const routes = {
    Component,
  }

  return getWebRouterComponentWithRoutes(routes, data)
}

export const createStackNavigator = () => {
  const Navigator = ({ children }) => <>{children}</>
  const Screen = ({ component: Component, children, ...rest }) => {
    const navigation = {
      navigate: jest.fn(),
      goBack: jest.fn(),
      setParams: jest.fn(),
      setOptions: jest.fn(),
      dispatch: jest.fn(),
    }
    if (Component) {
      const Comp = Component
      return <Comp {...rest} navigation={navigation} />
    }
    return typeof children === 'function' ? children({ navigation }) : children
  }
  return { Navigator, Screen }
}
