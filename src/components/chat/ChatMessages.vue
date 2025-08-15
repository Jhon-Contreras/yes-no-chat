<template>
  <div ref="chatRef" class="flex-1 overflow-y-auto p-4">
    <div class="flex flex-col space-y-2">
      <ChatBubble v-for="msg in messages" :key="msg.id" v-bind="msg" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { nextTick, ref, watch } from "vue";
import type { ChatMessage } from "../../interfaces/chat-message.interface";
import ChatBubble from "./ChatBubble.vue";

interface Props {
  messages: ChatMessage[];
}

const props = defineProps<Props>();

const chatRef = ref<HTMLDivElement | null>(null);

watch(
  () => props.messages,
  async () => {
    //nextTick → “Nuevo mensaje detectado → espera a que Vue lo pinte → ahora sí hace scroll”.
    await nextTick(); // Espera hasta que el DOM termine de actualizarse antes de ejecutar algo.
    chatRef.value?.scrollTo({
      top: chatRef.value.scrollHeight,
      behavior: "smooth",
    });
  },
  { deep: true } // Para detectar cambios en el array
);
</script>
