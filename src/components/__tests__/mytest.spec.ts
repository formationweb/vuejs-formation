import { USER_SERVICE_TOKEN } from './../../tokens';
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { mount, VueWrapper } from '@vue/test-utils'
import MyTest from '../MyTest.vue'

describe('Tester le composant MyTest', () => {
    let component: VueWrapper
    let spy
    
    beforeEach(() => {
        spy = vi.fn()
        component = mount(MyTest, {
            props: {
                title: 'Mon App'
            },
            provide: {
                [USER_SERVICE_TOKEN]: spy
            }
        })
    })

    test('Titre vaut Mon App', () => {
       // const h1 = component.find('h1')
       // expect(h1.text()).toBe('Mon App')

       expect(component.text()).toContain('Mon App')
    })
}) 