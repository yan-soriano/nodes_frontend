# Используем официальный Node.js образ
FROM node:18-alpine

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем файлы package.json и package-lock.json
COPY package.json package-lock.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем остальные файлы проекта
COPY . .

# Строим фронтенд
RUN npm run build

# Устанавливаем переменную окружения для сервера
ENV PORT 3000

# Открываем порт
EXPOSE 3000

# Запускаем сервер
CMD ["npm", "start"]
