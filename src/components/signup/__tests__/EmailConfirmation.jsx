import { createSwitchNavigator } from '@react-navigation/core'
import { NavigationContainer } from '@react-navigation/native'
import React from 'react'
import renderer from 'react-test-renderer'
import { StoresWrapper, withThemeProvider } from '../../../__tests__/__util__'

// Note: test renderer must be required after react-native.

import EmailConfirmation from '../EmailConfirmation'

describe('EmailConfirmation', () => {
  it('matches snapshot', async () => {
    const Navigator = createSwitchNavigator({ EmailConfirmation })
    const WebRouter = withThemeProvider(() => (
      <NavigationContainer>
        <Navigator />
      </NavigationContainer>
    ))
    let component

    await renderer.act(
      // eslint-disable-next-line require-await
      async () =>
        (component = renderer.create(
          <StoresWrapper>
            <WebRouter />
          </StoresWrapper>,
        )),
    )
    const tree = component.toJSON()
    expect(tree).toMatchSnapshot()
  })
})
