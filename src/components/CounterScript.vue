<template>
  <section class="">
    <h3 class="text-center font-bold text-xl uppercase">
      Counter <span class="text-blue-500">{{ counter }}</span>
    </h3>
    <h3 class="text-center font-bold text-xl uppercase">
      Square <span class="text-blue-500"> {{ squareCounter }} </span>
    </h3>
    <div class="py-2">
      <button
        class="bg-blue-400 hover:bg-blue-700 px-10 py-3 m-1 rounded-xs text-lg font-bold text-black"
        @click="decrementCounter"
      >
        -1
      </button>
      <button
        class="bg-blue-400 hover:bg-blue-700 px-10 py-3 m-1 rounded-xs text-lg font-bold text-black"
        @click="incrementCounter"
      >
        +1
      </button>
    </div>
  </section>
</template>

<script lang="ts">
import { ref, defineComponent, computed } from "vue";
import { useCounter } from "../composables/useCounter";

export default defineComponent({
  props: {
    value: { type: Number, required: true },
  },
  setup(props) {
    const { counter, squareCounter } = useCounter(props.value);
    const incrementCounter = () => {
      counter.value++;
    };
    const decrementCounter = () => {
      counter.value--;
    };
    return {
      counter,
      squareCounter,
      incrementCounter,
      decrementCounter,
    };
  },
});
</script>

<style scoped></style>
