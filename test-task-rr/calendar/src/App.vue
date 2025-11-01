<script setup lang="ts">

import Calendar from "@/components/Calendar.vue";
import LanguageSelect from "@/components/LanguageSelect.vue";
import {provide} from "vue";
import {languageState} from "@/providers/LanguageProvider.ts";


provide('language', languageState);

const handleChangeDate = (date: Date ) => {}
</script>

<template>
  <section class="calendarSection">
    <Calendar @changeDate="handleChangeDate" />
    <LanguageSelect/>
  </section>

</template>

<style scoped>
  .calendarSection {
    display: flex;
    gap: 3vw;
  }
</style>
