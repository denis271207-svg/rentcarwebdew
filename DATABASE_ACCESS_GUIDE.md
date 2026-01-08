# Руководство доступа к базе данных Zimbrean Rent Car

## 🔗 Способ 1: Через Management UI Manus (САМЫЙ ПРОСТОЙ)

### Шаг 1: Откройте Management UI
1. В интерфейсе Manus нажмите на кнопку **"Settings"** или иконку ⚙️
2. Перейдите в раздел **"Database"** (База данных)

### Шаг 2: Просмотр данных
В Database UI вы сможете:
- ✅ **Просмотреть все таблицы**: users, cars, offices, bookings, passwordResets
- ✅ **Просмотреть записи** в каждой таблице
- ✅ **Редактировать данные** прямо в интерфейсе
- ✅ **Добавлять новые записи**
- ✅ **Удалять записи**
- ✅ **Фильтровать и сортировать** данные

### Шаг 3: Проверка логов пользователей

**Таблица `users` - содержит:**
```
- id: ID пользователя
- phone: Номер телефона
- name: Имя
- email: Email
- role: Роль (user или admin)
- createdAt: Дата регистрации
- updatedAt: Дата последнего обновления
- lastSignedIn: Последний вход в систему
```

**Таблица `bookings` - содержит:**
```
- id: ID бронирования
- bookingNumber: Номер брони (например: BK-001)
- userId: ID пользователя
- carId: ID автомобиля
- officeId: ID офиса
- pickupDate: Дата получения
- returnDate: Дата возврата
- totalPrice: Общая стоимость
- status: Статус (awaiting_confirmation, confirmed, vehicle_issued, completed, cancelled)
- notes: Примечания клиента
- createdAt: Дата создания брони
- updatedAt: Дата последнего обновления
```

---

## 🔗 Способ 2: Через SQL запросы в Management UI

### Если вы хотите выполнить SQL запросы напрямую:

1. Откройте **Management UI → Database**
2. Найдите кнопку **"SQL Query"** или **"Execute SQL"**
3. Введите SQL команду

### Полезные SQL запросы для проверки логов:

#### 1. Просмотр всех пользователей
```sql
SELECT id, phone, name, role, createdAt, lastSignedIn FROM users;
```

#### 2. Просмотр всех бронирований
```sql
SELECT 
  b.id, 
  b.bookingNumber, 
  u.phone, 
  c.name as car_name, 
  b.status, 
  b.pickupDate, 
  b.returnDate,
  b.totalPrice,
  b.createdAt
FROM bookings b
JOIN users u ON b.userId = u.id
JOIN cars c ON b.carId = c.id
ORDER BY b.createdAt DESC;
```

#### 3. Просмотр новых бронирований (ожидающих подтверждения)
```sql
SELECT 
  b.bookingNumber, 
  u.phone, 
  c.name, 
  b.status, 
  b.pickupDate,
  b.createdAt
FROM bookings b
JOIN users u ON b.userId = u.id
JOIN cars c ON b.carId = c.id
WHERE b.status = 'awaiting_confirmation'
ORDER BY b.createdAt DESC;
```

#### 4. Просмотр активных бронирований
```sql
SELECT 
  b.bookingNumber, 
  u.phone, 
  c.name, 
  b.status, 
  b.pickupDate,
  b.returnDate
FROM bookings b
JOIN users u ON b.userId = u.id
JOIN cars c ON b.carId = c.id
WHERE b.status IN ('confirmed', 'vehicle_issued')
ORDER BY b.pickupDate ASC;
```

#### 5. Просмотр истории входов пользователя
```sql
SELECT phone, name, lastSignedIn, createdAt FROM users ORDER BY lastSignedIn DESC;
```

#### 6. Просмотр всех попыток сброса пароля
```sql
SELECT phone, createdAt, expiresAt FROM passwordResets ORDER BY createdAt DESC LIMIT 10;
```

#### 7. Просмотр статистики по статусам бронирований
```sql
SELECT 
  status, 
  COUNT(*) as count,
  SUM(totalPrice) as total_revenue
FROM bookings
GROUP BY status;
```

#### 8. Просмотр самых популярных автомобилей
```sql
SELECT 
  c.name, 
  c.brand, 
  COUNT(b.id) as bookings_count,
  SUM(b.totalPrice) as total_revenue
FROM bookings b
JOIN cars c ON b.carId = c.id
GROUP BY c.id, c.name, c.brand
ORDER BY bookings_count DESC;
```

#### 9. Просмотр доходов по датам
```sql
SELECT 
  DATE(b.createdAt) as booking_date,
  COUNT(*) as bookings_count,
  SUM(b.totalPrice) as daily_revenue
FROM bookings b
GROUP BY DATE(b.createdAt)
ORDER BY booking_date DESC;
```

#### 10. Найти конкретного пользователя
```sql
SELECT * FROM users WHERE phone = '+373 600 000 00';
```

---

## 🔗 Способ 3: Прямое подключение к БД (Для опытных пользователей)

### Получение учётных данных подключения

1. Откройте **Management UI → Settings → Database**
2. В нижнем левом углу найдите **"Connection Info"** или **"Database Credentials"**
3. Вы увидите:
   - **Host** (хост БД)
   - **Port** (порт, обычно 3306)
   - **Username** (пользователь БД)
   - **Password** (пароль БД)
   - **Database** (имя БД)

### Подключение через MySQL Client

```bash
# Установите MySQL client (если не установлен)
sudo apt-get install mysql-client

# Подключитесь к БД
mysql -h [HOST] -u [USERNAME] -p[PASSWORD] -D [DATABASE]

# Например:
mysql -h db.example.com -u zimbrean_user -pPassword123 -D zimbrean_db
```

### Подключение через GUI приложение

Вы можете использовать:
- **MySQL Workbench** (бесплатно)
- **DBeaver** (бесплатно)
- **Sequel Pro** (для Mac)
- **HeidiSQL** (для Windows)

**Параметры подключения:**
- Host: [из Connection Info]
- Port: 3306
- Username: [из Connection Info]
- Password: [из Connection Info]
- Database: [имя БД]

---

## 📊 Структура таблиц для логирования

### Таблица `users`
```
id (INT) - первичный ключ
openId (VARCHAR) - ID из OAuth
phone (VARCHAR) - номер телефона
name (TEXT) - имя пользователя
email (VARCHAR) - email
password (VARCHAR) - хеш пароля
role (ENUM) - роль (user/admin)
createdAt (TIMESTAMP) - дата регистрации
updatedAt (TIMESTAMP) - дата последнего обновления
lastSignedIn (TIMESTAMP) - последний вход
```

### Таблица `bookings`
```
id (INT) - первичный ключ
bookingNumber (VARCHAR) - номер брони
userId (INT) - ID пользователя (внешний ключ)
carId (INT) - ID автомобиля (внешний ключ)
officeId (INT) - ID офиса (внешний ключ)
pickupDate (DATETIME) - дата получения
returnDate (DATETIME) - дата возврата
totalPrice (DECIMAL) - стоимость
status (ENUM) - статус брони
notes (TEXT) - примечания
createdAt (TIMESTAMP) - дата создания
updatedAt (TIMESTAMP) - дата обновления
```

### Таблица `passwordResets`
```
id (INT) - первичный ключ
phone (VARCHAR) - номер телефона
resetCode (VARCHAR) - код сброса
expiresAt (DATETIME) - время истечения кода
createdAt (TIMESTAMP) - дата создания
```

---

## 🔍 Как проверить логи действий

### Проверка регистраций
```sql
SELECT phone, name, createdAt FROM users ORDER BY createdAt DESC LIMIT 10;
```

### Проверка входов
```sql
SELECT phone, lastSignedIn FROM users WHERE lastSignedIn > DATE_SUB(NOW(), INTERVAL 7 DAY);
```

### Проверка новых бронирований за последние 24 часа
```sql
SELECT 
  b.bookingNumber, 
  u.phone, 
  c.name, 
  b.createdAt
FROM bookings b
JOIN users u ON b.userId = u.id
JOIN cars c ON b.carId = c.id
WHERE b.createdAt > DATE_SUB(NOW(), INTERVAL 1 DAY)
ORDER BY b.createdAt DESC;
```

### Проверка попыток сброса пароля
```sql
SELECT phone, createdAt FROM passwordResets WHERE createdAt > DATE_SUB(NOW(), INTERVAL 7 DAY);
```

---

## ⚠️ Важные замечания

1. **Безопасность**: Не делитесь учётными данными БД с никем
2. **Резервные копии**: Manus автоматически делает резервные копии
3. **SSL соединение**: Убедитесь, что используется SSL при подключении к БД
4. **Пароли**: Все пароли хранятся в хешированном виде (bcrypt)

---

## 🆘 Решение проблем

### Проблема: Не вижу Database раздел в Management UI
**Решение**: 
- Убедитесь, что вы вошли в аккаунт Manus
- Перезагрузите страницу
- Проверьте, что проект имеет функцию `db` (должна быть указана при создании)

### Проблема: Ошибка подключения к БД
**Решение**:
- Проверьте правильность учётных данных
- Убедитесь, что IP адрес добавлен в whitelist (если требуется)
- Проверьте, что используется правильный порт (обычно 3306)

### Проблема: Не могу выполнить SQL запрос
**Решение**:
- Проверьте синтаксис SQL
- Убедитесь, что таблица существует
- Проверьте права доступа пользователя БД

---

## 📞 Поддержка

Если у вас возникли проблемы с доступом к БД:
1. Проверьте Connection Info в Management UI
2. Убедитесь, что БД запущена
3. Попробуйте переподключиться
4. Обратитесь в поддержку Manus
