export type ThreadsPost = {
  id: string;
  kind: "пост" | "тред";
  topic: string;
  text: string;
};

/**
 * Черновики постов для Threads в голосе бренда EVSEEV.
 * Правятся прямо в админке; изменения хранятся в браузере.
 */
export const THREADS_POSTS: ThreadsPost[] = [
  {
    id: "hat-sex",
    kind: "пост",
    topic: "дроп",
    text: "шапка «SEX» уже у огузков\nа у тебя ещё нет\n\n1490 ₽ → @evs_clo",
  },
  {
    id: "squad-collab",
    kind: "пост",
    topic: "коллаб",
    text: "сделали коллаб с командой SQUAD\n1490 ₽, количество ограниченное\n\nзабрать → @evs_clo",
  },
  {
    id: "random-key-holder",
    kind: "пост",
    topic: "дроп",
    text: "random key holder\nкакой дизайн приедет — узнаешь только при распаковке\n1490 ₽",
  },
  {
    id: "sex-brand-shirt",
    kind: "пост",
    topic: "дроп",
    text: "новая футболка SEX BRAND\n2490 ₽, два цвета\n\nпиши @evs_clo",
  },
  {
    id: "leopard-hat",
    kind: "пост",
    topic: "дроп",
    text: "леопардовая шапка со скрытой биркой\nlimited drop, осталось мало\n1490 ₽",
  },
  {
    id: "merch-question",
    kind: "тред",
    topic: "вовлечение",
    text: "если бы ваш мерч умел говорить, что бы он сказал про ваш аутфит сегодня?\n\nмой бы сказал «наконец-то ты не в чёрном»",
  },
];
