function ref(defaultValue) {
    return {
        _value: defaultValue,
        get value() {
            return this._value
        },
        set value(newValue) {
            console.log('new value', newValue)
            this._value = newValue
        }
    }
}

const nom = ref('ana')
nom.value = 'ben'

const age = ref(15)