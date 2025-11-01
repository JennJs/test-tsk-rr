<script setup lang="ts">
import {languageList} from "@/const";
import {inject} from "vue";
import type {ILanguageState} from "@/providers/LanguageProvider.ts";

const languageState = inject<ILanguageState>('language');

if (!languageState) {
  throw new Error('LanguageState is not provided');
}

const changeLanguage = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  languageState.current = target.value;
}
</script>
<template>
  <select class="languageSelect" @change="changeLanguage" v-model="languageState.current">
    <option v-for="language in languageList" :key="language.key" :value="language.key">
      {{language.value}}
    </option>
  </select>
</template>
<style lang="scss" scoped>
  .languageSelect {
    height: fit-content;
    border: none;
    color: black;
    cursor: pointer;
    padding: 5px;
    &:focus {
      outline: none
    }
  }
</style>
