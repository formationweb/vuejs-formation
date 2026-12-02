import { useTemplateRef } from "vue";

export function useForm(refName = 'form') {
    const formEl = useTemplateRef<HTMLFormElement>(refName)

    function getValues() {
        return formEl.value ? Object.fromEntries(new FormData(formEl.value)) : {}
    }

    function submit(callback: (values: Record<string, FormDataEntryValue>) => void) {
        const form = formEl.value
        if (!form) return
        if (form.checkValidity()) {
            callback(getValues())
        }
        else {
            form.reportValidity()
        }
    }

    function reset() {
        formEl.value?.reset()
    }

    return {
        getValues,
        reset,
        submit
    }
}