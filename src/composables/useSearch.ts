import { computed, ref, type DefineProps } from "vue";

type Props = DefineProps<{
    userName: string
}, never>

type Emits = (eventName: 'onSearch', eventValue: string) => void

export function useSearch(props: Props, emits: Emits) {
  const names = ref(["ana", "ben", "jim"]);
  const localUserName = ref(props.userName);
  const namesFiltered = computed(() => {
    return names.value.filter((name) => name.includes(localUserName.value));
  });

  function search() {
    emits("onSearch", localUserName.value);
  }

  return {
    names,
    localUserName,
    namesFiltered,
    search
  }
}
