import {reactive} from "vue";
import {languageList} from "@/const";

export interface ILanguageState {
  current: string
}

export const languageState = reactive<ILanguageState>({
  current:  languageList[0].key,
});
