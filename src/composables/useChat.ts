import { ref } from "vue";
import type { ChatMessage } from "../interfaces/chat-message.interface";
import type { YesNoResponse } from "../interfaces/yes-no.response";
import { sleep } from "../helpers/sleep";

export const useChat = () => {
  const messages = ref<ChatMessage[]>([]);

  const getResponse = async () => {
    try {
      const resp = await fetch("https://yesno.wtf/api");
      const data = (await resp.json()) as YesNoResponse;

      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const handleOnMessage = async (text: string) => {
    if (text.length === 0) return;
    messages.value.push({
      id: new Date().getTime(),
      itsMine: true,
      message: text,
    });
    // evalua si termina en ?

    if (!text.endsWith("?")) return;

    const typingMessage: ChatMessage = {
      id: Date.now() + 1,
      itsMine: false,
      message: "Escribiendo...",
    };
    messages.value.push(typingMessage);
    await sleep(1);

    const resp = await getResponse();
    if (!resp) return;

    const { answer, image } = resp;

    // 4️⃣ Reemplazar mensaje temporal por respuesta real
    const index = messages.value.findIndex((m) => m.id === typingMessage.id);
    if (index !== -1) {
      messages.value[index] = {
        ...typingMessage,
        message: answer,
        image: image,
      };
    }
  };
  return {
    // properties
    messages,
    // methods
    handleOnMessage,
  };
};
