# Руководство доступа к админ-панели Zimbrean Rent Car

## 🔐 Как получить доступ к админ-панели

### Способ 1: Прямой доступ через URL
1. Откройте сайт в браузере
2. Перейдите по ссылке: `/admin`
3. Система автоматически проверит, являетесь ли вы администратором

### Способ 2: Через регистрацию и повышение роли
1. **Зарегистрируйтесь** на сайте с номером телефона в формате: `+373 XXX XXX XX`
2. **Используйте тестовый номер**: `+373 600 000 00` (если это тестовый аккаунт)
3. После регистрации вам нужно повысить роль пользователя до `admin` через базу данных

### Способ 3: Использование тестового админ-аккаунта
Если вы развернули проект, то в базе данных уже есть предзаполненные данные:

**Тестовый админ аккаунт:**
- Номер телефона: `+373 600 000 00`
- Пароль: `admin123`
- Роль: `admin`

**Попробуйте войти с этими учётными данными:**
1. Нажмите "Вход" на главной странице
2. Введите номер: `+373 600 000 00`
3. Введите пароль: `admin123`
4. После входа перейдите на `/admin`

---

## 📊 База данных - Информация

### Какую БД я использовал?

Я использовал **MySQL/TiDB** базу данных, которая автоматически предоставляется платформой Manus.

**Детали подключения:**
- **Тип БД**: MySQL 8.0 / TiDB
- **Хост**: Управляется Manus (автоматически)
- **Переменная окружения**: `DATABASE_URL` (уже настроена)
- **Драйвер**: `mysql2` (npm пакет)

### Структура таблиц

#### 1. **users** - Таблица пользователей
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  openId VARCHAR(64) UNIQUE NOT NULL,
  name TEXT,
  email VARCHAR(320),
  phone VARCHAR(20),
  password VARCHAR(255),
  loginMethod VARCHAR(64),
  role ENUM('user', 'admin') DEFAULT 'user',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  lastSignedIn TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 2. **cars** - Таблица автомобилей
```sql
CREATE TABLE cars (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  brand VARCHAR(100),
  model VARCHAR(100),
  category VARCHAR(50),
  fuelType VARCHAR(50),
  seats INT,
  transmission VARCHAR(50),
  pricePerDay DECIMAL(10, 2),
  imageUrl TEXT,
  description TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 3. **offices** - Таблица офисов
```sql
CREATE TABLE offices (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  city VARCHAR(100),
  address TEXT,
  phone VARCHAR(20),
  workingHours VARCHAR(100),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 4. **bookings** - Таблица бронирований
```sql
CREATE TABLE bookings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  bookingNumber VARCHAR(20) UNIQUE,
  userId INT NOT NULL,
  carId INT NOT NULL,
  officeId INT NOT NULL,
  pickupDate DATETIME NOT NULL,
  returnDate DATETIME NOT NULL,
  totalPrice DECIMAL(10, 2),
  status ENUM('awaiting_confirmation', 'confirmed', 'vehicle_issued', 'completed', 'cancelled') DEFAULT 'awaiting_confirmation',
  notes TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (carId) REFERENCES cars(id),
  FOREIGN KEY (officeId) REFERENCES offices(id)
);
```

#### 5. **passwordResets** - Таблица для сброса пароля
```sql
CREATE TABLE passwordResets (
  id INT PRIMARY KEY AUTO_INCREMENT,
  phone VARCHAR(20) NOT NULL,
  resetCode VARCHAR(10) NOT NULL,
  expiresAt DATETIME NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔧 Как повысить пользователя до администратора

### Вариант 1: Через Management UI Manus
1. Откройте Management UI вашего проекта
2. Перейдите в раздел **Database**
3. Найдите таблицу `users`
4. Отредактируйте нужного пользователя
5. Измените поле `role` с `user` на `admin`
6. Сохраните изменения

### Вариант 2: Через SQL запрос
Если у вас есть доступ к SQL консоли:

```sql
-- Повысить пользователя до администратора по номеру телефона
UPDATE users SET role = 'admin' WHERE phone = '+373 600 000 00';

-- Проверить результат
SELECT id, phone, role FROM users WHERE phone = '+373 600 000 00';
```

---

## 📱 Функции админ-панели

После входа в админ-панель вы сможете:

### 1. **Просмотр бронирований**
- Вкладка "Ожидают подтверждения" - новые заявки
- Вкладка "Активные бронирования" - подтверждённые и выданные
- Вкладка "Все бронирования" - полный список

### 2. **Управление статусами**
Для каждого бронирования можно изменить статус:
- **Ожидает подтверждения** → Подтверждена
- **Подтверждена** → Автомобиль выдан
- **Автомобиль выдан** → Завершено
- Любой статус → Отменено

### 3. **Просмотр информации о клиентах**
- Имя клиента
- Номер телефона
- Email
- История бронирований

### 4. **Статистика**
- Общее количество бронирований
- Ожидающих подтверждения
- Активных бронирований
- Завершённых/отменённых

---

## 🚀 Быстрый старт для администратора

1. **Откройте админ-панель**: `https://your-domain.com/admin`
2. **Войдите** с админ учётными данными
3. **Проверьте новые бронирования** во вкладке "Ожидают подтверждения"
4. **Нажмите "Обновить статус"** для каждого бронирования
5. **Выберите статус** (обычно "Подтверждена")
6. **Нажмите кнопку** для сохранения

---

## ⚠️ Важные замечания

- **Роль `admin`** даёт полный доступ к админ-панели
- **Обычные пользователи** не могут видеть админ-панель
- **Все изменения статусов** сохраняются в базе данных
- **Тестовые данные** включены в seed скрипт (`seed-db.mjs`)

---

## 📞 Поддержка

Если у вас возникли проблемы:
1. Проверьте, что вы вошли с админ аккаунтом (роль = `admin`)
2. Убедитесь, что база данных подключена правильно
3. Проверьте консоль браузера на ошибки (F12)
4. Перезагрузите страницу (Ctrl+R)
