# Zimbrean Rent Car - Implementation Guide for Remaining Features

Этот документ содержит инструкции по реализации оставшихся функций для вашего приложения.

## ✅ Уже реализовано

- [x] Многоязычная поддержка (Русский, Румынский, Английский)
- [x] Страница требований к аренде
- [x] Зелёная подсветка для статуса "Автомобиль выдан"
- [x] Система аутентификации по номеру телефона
- [x] Личный кабинет с управлением бронированиями
- [x] Админ-панель для подтверждения бронирований

## 🔄 Требуемые функции

### 1. Фильтр по цене на странице автопарка

**Файл:** `client/src/pages/Home.tsx`

**Что добавить:**
```tsx
// В компоненте Fleet добавить:
const [minPrice, setMinPrice] = useState(0);
const [maxPrice, setMaxPrice] = useState(500);

// Фильтровать машины:
const filteredCars = cars.filter(car => 
  car.pricePerDay >= minPrice && car.pricePerDay <= maxPrice
);

// UI для фильтра:
<div className="mb-6 flex gap-4">
  <input 
    type="number" 
    placeholder="Min price"
    value={minPrice}
    onChange={(e) => setMinPrice(Number(e.target.value))}
  />
  <input 
    type="number" 
    placeholder="Max price"
    value={maxPrice}
    onChange={(e) => setMaxPrice(Number(e.target.value))}
  />
</div>
```

### 2. Отмена бронирования в личном кабинете

**Файл:** `client/src/pages/Dashboard.tsx` и `server/routers.ts`

**Backend (server/routers.ts):**
```ts
// Добавить процедуру отмены
bookings: router({
  cancelBooking: protectedProcedure
    .input(z.object({ bookingId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      // Проверить, что это бронирование пользователя
      // Обновить статус на "cancelled"
      // Вернуть успех
    }),
})
```

**Frontend (Dashboard.tsx):**
```tsx
// Добавить кнопку отмены в карточку бронирования
const cancelMutation = trpc.bookings.cancelBooking.useMutation();

<Button 
  variant="destructive"
  onClick={() => cancelMutation.mutate({ bookingId: item.booking.id })}
>
  {t("dashboard.cancelBooking")}
</Button>
```

### 3. Профиль пользователя с верификацией

**Новый файл:** `client/src/pages/Profile.tsx`

**Функционал:**
- Отображение информации пользователя (имя, номер телефона, адрес)
- Загрузка фото профиля
- Загрузка документов (паспорт, права)
- Статус верификации (Проверено/Не проверено)
- Дата регистрации
- Количество бронирований

**Backend:**
- Добавить таблицу `userDocuments` в `drizzle/schema.ts`
- Создать процедуры для загрузки документов
- Создать процедуру для получения профиля

### 4. Google OAuth

**Файл:** `server/_core/oauth.ts` и `client/src/pages/Register.tsx`

**Что нужно:**
1. Зарегистрировать приложение в Google Cloud Console
2. Получить Client ID и Client Secret
3. Добавить кнопку "Войти через Google" на странице регистрации
4. Обработать OAuth callback
5. Создать или обновить пользователя при входе через Google

### 5. Адаптация под мобильные устройства

**Файлы:** Все компоненты

**Что проверить:**
- Использовать `md:` и `sm:` breakpoints в Tailwind
- Скрывать элементы на мобильных: `hidden md:block`
- Использовать `flex-col md:flex-row` для адаптивных макетов
- Проверить размер кнопок и полей ввода на мобильных
- Использовать `px-4 md:px-6` для отступов

### 6. Админ-панель для управления авто, офисами и ценовой политикой

**Файл:** `client/src/pages/Admin.tsx`

**Добавить вкладки:**

#### 6.1 Управление автомобилями
```tsx
// Форма для добавления/редактирования авто
- Название
- Категория (Business, Premium, Luxury, Electric)
- Цена за день
- Описание
- Изображение
- Кнопки: Добавить, Редактировать, Удалить
```

#### 6.2 Управление офисами
```tsx
// Форма для офисов
- Название офиса
- Адрес
- Телефон
- Часы работы
- Кнопки: Добавить, Редактировать, Удалить
```

#### 6.3 Ценовая политика (Скидки)
```tsx
// Таблица со скидками
- От дней: 7
- До дней: 20
- Скидка: 10%
- Статус: Активна/Неактивна

// Кнопки: Добавить, Редактировать, Удалить
```

**Backend процедуры:**
```ts
// cars
cars: router({
  addCar: adminProcedure.input(...).mutation(...),
  updateCar: adminProcedure.input(...).mutation(...),
  deleteCar: adminProcedure.input(...).mutation(...),
  listCars: publicProcedure.query(...),
})

// offices
offices: router({
  addOffice: adminProcedure.input(...).mutation(...),
  updateOffice: adminProcedure.input(...).mutation(...),
  deleteOffice: adminProcedure.input(...).mutation(...),
  listOffices: publicProcedure.query(...),
})

// pricingPolicies
pricingPolicies: router({
  addPolicy: adminProcedure.input(...).mutation(...),
  updatePolicy: adminProcedure.input(...).mutation(...),
  deletePolicy: adminProcedure.input(...).mutation(...),
  listPolicies: publicProcedure.query(...),
  calculateDiscount: publicProcedure.input(...).query(...),
})
```

### 7. Уведомления о верификации

**Что нужно:**
- Когда администратор одобряет верификацию, отправить SMS/Email пользователю
- Использовать `notifyOwner()` функцию для уведомления администратора

**Backend:**
```ts
// В процедуре approveVerification
await notifyOwner({
  title: "Верификация пользователя",
  content: `Пользователь ${user.phone} верифицирован успешно`
});

// Отправить SMS пользователю (требуется Twilio интеграция)
await sendSMS(user.phone, "Ваш аккаунт верифицирован!");
```

### 8. Применение скидок при бронировании

**Файл:** `client/src/pages/BookCar.tsx` и `server/routers.ts`

**Логика:**
1. Вычислить количество дней аренды
2. Проверить наличие применимой скидки в `pricingPolicies`
3. Применить скидку к итоговой цене
4. Отобразить скидку в форме бронирования

```ts
// Backend
const calculatePrice = (carPrice: number, days: number, policies: PricingPolicy[]) => {
  let totalPrice = carPrice * days;
  
  // Найти применимую скидку
  const applicablePolicy = policies.find(p => 
    days >= p.minDays && days <= p.maxDays
  );
  
  if (applicablePolicy) {
    const discount = (totalPrice * applicablePolicy.discountPercentage) / 100;
    totalPrice -= discount;
  }
  
  return totalPrice;
};
```

## 📋 Чек-лист для реализации

- [ ] Фильтр по цене
- [ ] Отмена бронирования
- [ ] Профиль пользователя
- [ ] Google OAuth
- [ ] Адаптация под мобильные
- [ ] Управление авто в админ-панели
- [ ] Управление офисами в админ-панели
- [ ] Ценовая политика (скидки)
- [ ] Уведомления о верификации
- [ ] Применение скидок при бронировании

## 🔗 Полезные ссылки

- [Tailwind CSS Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [tRPC Documentation](https://trpc.io/docs)
- [React Hook Form](https://react-hook-form.com/)
- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)

## 💡 Советы

1. **Тестирование:** Используйте `pnpm test` для запуска тестов
2. **Миграции БД:** После изменения схемы используйте `pnpm db:push`
3. **Типизация:** Убедитесь, что все типы правильно определены в `drizzle/schema.ts`
4. **Переводы:** Добавляйте новые ключи в `client/src/locales/` файлы

## 📞 Контакты для интеграций

Для интеграции SMS/Email уведомлений:
- **Twilio:** https://www.twilio.com/
- **SendGrid:** https://sendgrid.com/
- **Firebase Cloud Messaging:** https://firebase.google.com/docs/cloud-messaging
