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
const isMinor = computed(() => age.value < 18)

console.log(isMinor.value)

watchEffect(() => {
    console.log(age.value)
})