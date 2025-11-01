<script>
import {ref, computed, inject} from "vue";
import {dictionary} from "../dictionary/index.js";

export default {
  name: "Calendar",
  props: {
    date: {
      type: String,
      default: null,
    },
  },

  setup(props, { emit }) {
    const languageState = inject('language');
    const currentLanguage = computed(() => languageState.current);

    const monthNames = computed(() => dictionary[currentLanguage.value].monthList);
    const weekDays = computed(() => dictionary[currentLanguage.value].weekDaysList);

    const today = new Date();

    const initYear = props.date
        ? parseInt(props.date.split("-")[0], 10)
        : today.getFullYear();
    const initMonth = props.date
        ? parseInt(props.date.split("-")[1], 10) - 1
        : today.getMonth();
    const initDay = props.date
        ? parseInt(props.date.split("-")[2], 10)
        : today.getDate();

    const currentYear = ref(initYear);
    const currentMonth = ref(initMonth);
    const selectedDay = ref(initDay);
    const language = ref(languageState.current);

    const daysInMonth = computed(() => {
      return new Date(currentYear.value, currentMonth.value + 1, 0).getDate();
    });


    const firstDayOfMonth = computed(() => {
      let day = new Date(currentYear.value, currentMonth.value, 1).getDay();
      return day === 0 ? 6 : day -1;
    });

    const emptyDaysArray = computed(() => {
      return Array.from({ length: firstDayOfMonth.value }, (_, i) => i + 1);
    });

    const prevMonth = () => {
      if (currentMonth.value === 0) {
        currentMonth.value = 11;
        currentYear.value -= 1;
      } else {
        currentMonth.value -= 1;
      }
    };

    const nextMonth = () => {
      if (currentMonth.value === 11) {
        currentMonth.value = 0;
        currentYear.value += 1;
      } else {
        currentMonth.value += 1;
      }
    };

    const onSelectDay = (day) => {
      selectedDay.value = day;
      const selectedDate = new Date(currentYear.value, currentMonth.value, day);
      emit("changeDate", selectedDate);
      return selectedDate
    };

    const isToday = (day) => {
      const todayDate = new Date();
      return (
          day === todayDate.getDate() &&
          currentYear.value === todayDate.getFullYear() &&
          currentMonth.value === todayDate.getMonth()
      );
    };

    return {
      currentYear,
      currentMonth,
      daysInMonth,
      emptyDaysArray,
      weekDays,
      monthNames,
      selectedDay,
      onSelectDay,
      isToday,
      prevMonth,
      nextMonth,
      language,
      firstDayOfMonth
    };
  },
};
</script>

<template>
  <div class="calendar">
    <div class="calendar__header">
      <button @click="prevMonth">«</button>
      <span>{{ monthNames[currentMonth] }} {{ currentYear }}</span>
      <button @click="nextMonth">»</button>
    </div>
    <div class="calendar__weekNamesContainer">
      <div v-for="(day, index) in weekDays" :key="index + day" class="calendar__weekName">
        {{ day }}
      </div>
    </div>
    <div class="calendar__daysContainer">
      <div
          v-for="index in emptyDaysArray"
          :key="'blank-' + index"
          class="calendar__day calendar__day_empty"
      ></div>
      <div
          v-for="day in daysInMonth"
          :key="day"
          :class="['calendar__day', { calendar__day_active: day === selectedDay, calendar__day_today: isToday(day) }]"
          @click="onSelectDay(day)"
      >
        {{ day }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.calendar {
  width: 25vw;
  border: 1px solid #ccc;
  font-family: Arial, sans-serif;
}
.calendar__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
}

.calendar__weekNamesContainer {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  padding-bottom: 15px;
}
.calendar__weekName {
  width: 100%;
  text-align: center;
  font-weight: bold;
}
.calendar__daysContainer {
  display: grid;
  grid-template-columns: repeat(7,1fr);
  row-gap: 8px;
  justify-items: center;
}
.calendar__day {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  cursor: pointer;
  box-sizing: border-box;
}
.calendar__day_empty {
  background: transparent;
  cursor: default;
}
.calendar__day:hover {
  background-color: #f0f0f0;
  border-radius: 50%;
}
.calendar__day_active {
  background-color: blue;
  color: #fff;
  border-radius: 50%;
}
.calendar__day_today {
  border: 1px solid #007bff;
  border-radius: 50%;
}
</style>
