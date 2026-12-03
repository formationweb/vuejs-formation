import { ref } from 'vue';
import { test, expect } from 'vitest';
import { useExtensionFilter } from '../useExtensionFilter';

test('Test useExtensionFilter', () => {
    const users = ref([
        {
            name: 'ana',
            email: 'ana@gmail.com',
            id: 1
        },
        {
            name: 'ben',
            email: 'ben@gmail.biz',
            id: 2
        }
    ])
    const { extSelected, usersFiltered } = useExtensionFilter(users)
    extSelected.value = 'biz'
    expect(usersFiltered.value.length).toBe(1)
    expect(usersFiltered.value[0]).toHaveProperty('id', 2)
})