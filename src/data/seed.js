// Начальные демо-данные для «Экспедиции знаний»

const todayIso = () => new Date().toISOString().slice(0, 10)

const daysAgoIso = (n) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

export const SUBJECTS = ['Русский язык', 'Математика', 'Чтение', 'Окружающий мир']

export const WEEKDAYS = [
  { key: 'mon', label: 'Понедельник' },
  { key: 'tue', label: 'Вторник' },
  { key: 'wed', label: 'Среда' },
  { key: 'thu', label: 'Четверг' },
  { key: 'fri', label: 'Пятница' },
]

export function buildSeedData() {
  return {
    version: 1,
    children: {
      child1: {
        id: 'child1',
        name: 'Ребёнок 1',
        avatar: '🧑‍🚀',
        xp: 40,
        streak: 2,
        lastActiveDate: daysAgoIso(1),
        activityLog: {
          [daysAgoIso(3)]: true,
          [daysAgoIso(2)]: true,
          [daysAgoIso(1)]: true,
        },
        homeworkStatus: {},
        materialsStudied: [],
        quizResults: {},
        badges: [],
      },
      child2: {
        id: 'child2',
        name: 'Ребёнок 2',
        avatar: '👩‍🚀',
        xp: 15,
        streak: 0,
        lastActiveDate: daysAgoIso(4),
        activityLog: {
          [daysAgoIso(4)]: true,
        },
        homeworkStatus: {},
        materialsStudied: [],
        quizResults: {},
        badges: [],
      },
    },
    schedule: {
      mon: [
        { id: 's1', time: '09:00', subject: 'Русский язык' },
        { id: 's2', time: '10:00', subject: 'Математика' },
      ],
      tue: [
        { id: 's3', time: '09:00', subject: 'Чтение' },
        { id: 's4', time: '10:00', subject: 'Окружающий мир' },
      ],
      wed: [
        { id: 's5', time: '09:00', subject: 'Математика' },
        { id: 's6', time: '10:00', subject: 'Русский язык' },
      ],
      thu: [
        { id: 's7', time: '09:00', subject: 'Чтение' },
        { id: 's8', time: '10:00', subject: 'Математика' },
      ],
      fri: [
        { id: 's9', time: '09:00', subject: 'Окружающий мир' },
        { id: 's10', time: '10:00', subject: 'Русский язык' },
      ],
    },
    homework: [
      {
        id: 'hw1',
        childId: 'child1',
        subject: 'Математика',
        title: 'Решить примеры на сложение стр. 12',
        dueDate: todayIso(),
      },
      {
        id: 'hw2',
        childId: 'child1',
        subject: 'Русский язык',
        title: 'Прописать буквы А, Б, В',
        dueDate: todayIso(),
      },
      {
        id: 'hw3',
        childId: 'child2',
        subject: 'Чтение',
        title: 'Прочитать сказку «Колобок»',
        dueDate: todayIso(),
      },
      {
        id: 'hw4',
        childId: 'child2',
        subject: 'Окружающий мир',
        title: 'Нарисовать любимое животное',
        dueDate: todayIso(),
      },
    ],
    materials: [
      {
        id: 'm1',
        subject: 'Математика',
        title: 'Учебник «Математика. 1 класс», часть 1',
        note: 'Читаем страницы 10-15, считаем вместе с ракетой.',
      },
      {
        id: 'm2',
        subject: 'Чтение',
        title: 'Азбука для первоклассника',
        note: 'Повторяем гласные и согласные буквы.',
      },
      {
        id: 'm3',
        subject: 'Окружающий мир',
        title: 'Атлас «Мир вокруг нас»',
        note: 'Посмотреть раздел про планеты Солнечной системы.',
      },
    ],
    quizzes: [
      {
        id: 'q1',
        subject: 'Математика',
        name: 'Сложение до 10',
        questions: [
          {
            id: 'q1-1',
            text: 'Сколько будет 2 + 3?',
            options: ['4', '5', '6', '7'],
            correctIndex: 1,
          },
          {
            id: 'q1-2',
            text: 'Сколько будет 4 + 4?',
            options: ['9', '7', '8', '6'],
            correctIndex: 2,
          },
          {
            id: 'q1-3',
            text: 'Сколько будет 5 + 1?',
            options: ['6', '5', '7', '4'],
            correctIndex: 0,
          },
        ],
      },
      {
        id: 'q2',
        subject: 'Русский язык',
        name: 'Гласные буквы',
        questions: [
          {
            id: 'q2-1',
            text: 'Какая буква гласная?',
            options: ['Б', 'А', 'В', 'К'],
            correctIndex: 1,
          },
          {
            id: 'q2-2',
            text: 'Сколько гласных букв в слове «мама»?',
            options: ['1', '2', '3', '4'],
            correctIndex: 1,
          },
        ],
      },
      {
        id: 'q3',
        subject: 'Чтение',
        name: 'Сказочные герои',
        questions: [
          {
            id: 'q3-1',
            text: 'Кто укатился от бабушки и дедушки?',
            options: ['Теремок', 'Колобок', 'Репка', 'Курочка'],
            correctIndex: 1,
          },
          {
            id: 'q3-2',
            text: 'Кто тянул репку первым?',
            options: ['Внучка', 'Жучка', 'Дед', 'Кошка'],
            correctIndex: 2,
          },
        ],
      },
      {
        id: 'q4',
        subject: 'Окружающий мир',
        name: 'Планеты и природа',
        questions: [
          {
            id: 'q4-1',
            text: 'Какая планета самая близкая к Солнцу?',
            options: ['Земля', 'Меркурий', 'Марс', 'Юпитер'],
            correctIndex: 1,
          },
          {
            id: 'q4-2',
            text: 'На какой планете мы живём?',
            options: ['Венера', 'Марс', 'Земля', 'Сатурн'],
            correctIndex: 2,
          },
        ],
      },
    ],
  }
}
