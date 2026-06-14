/*
 ```javascript
const inventory = [
  { id: 1, name: "Laptop Pro 16", price: 45000, category: "Laptops", stock: 5 },
  { id: 2, name: "Wireless Mouse", price: 1200, category: "Accessories", stock: 15 },
  { id: 3, name: "Gaming Monitor", price: 12000, category: "Monitors", stock: 0 },
  { id: 4, name: "USB-C Cable", price: 450, category: "Accessories", stock: 50 },
  { id: 5, name: "Mechanical Keyboard", price: 3500, category: "Accessories", stock: 8 },
  { id: 6, name: "Smartphone X", price: 28000, category: "Phones", stock: 3 },
];
```

---

## 1. Фільтрація та пошук — `getAvailableAccessories`

Адміністратор хоче бачити список аксесуарів, які зараз є в наявності, щоб сформувати звіт для відділу закупівель.

**Картина задачі словами:**
Потрібно взяти весь список товарів і відсіяти лише ті, що належать до категорії `"Accessories"` ТА мають залишок на складі більше нуля.

**Запитання для роздумів:**
> - Який метод масиву найкраще підходить для створення підмножини даних на основі умови? - `filter()` для створення нового масиву з елементами, ща відповідають умові. Підмножні дані - це новий масив з елементами, які відповідають певній умові. Умова в методі `filter()` задається у вигляді колбек-функції, яка повертає `true` для елементів, які потрібно включити в новий масив, і `false` для тих, які потрібно виключити. Колбек-функції - це функції, які передаються як аргументи іншим функціям і викликаються всередині цих функцій для виконання певної задачі. У випадку методу `filter()`, колбек-функція використовується для визначення, чи повинен кожен елемент масиву бути включеним у новий масив на основі заданої умови. Умова може бути будь-якою логічною перевіркою, наприклад, перевірка категорії та наявності товару на складі.

> - Як об'єднати дві умови (категорія і наявність) в одному колбеку? - Використовуючи логічний оператор `&&` для об'єднання двох умов. Логічний оператор `&&` повертає `true`, якщо обидві умови є істинними, і `false`, якщо хоча б одна з них є хибною. У цьому випадку, щоб товар був включений у новий масив, він повинен належати до категорії `"Accessories"` і мати `stock > 0`. Тому колбек-функція для методу `filter()` буде виглядати так:  


> - Що поверне метод `filter`, якщо жоден товар не підійде під умови? - Метод 'filter()' поверне порожній масив

**Ваше завдання:**
- Створіть змінну `availableAccessories`.
- Використовуючи метод `filter`, виберіть з масиву `inventory` товари, у яких `category === "Accessories"` і `stock > 0`.
- Виведіть результат у консоль.

_Методи: `filter()`, логічне `&&`_

---
 */

const inventory = [
  { id: 1, name: "Laptop Pro 16", price: 45000, category: "Laptops", stock: 5 },
  {
    id: 2,
    name: "Wireless Mouse",
    price: 1200,
    category: "Accessories",
    stock: 15,
  },
  {
    id: 3,
    name: "Gaming Monitor",
    price: 12000,
    category: "Monitors",
    stock: 0,
  },
  {
    id: 4,
    name: "USB-C Cable",
    price: 450,
    category: "Accessories",
    stock: 50,
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: 3500,
    category: "Accessories",
    stock: 8,
  },
  { id: 6, name: "Smartphone X", price: 28000, category: "Phones", stock: 3 },
];
const availableAccessories = inventory.filter(
  (item) => item.category === "Accessories" && item.stock > 0,
);
console.log(availableAccessories);

/*
## 2. Глобальний розпродаж — `applyDiscount`

Магазин оголошує акцію: знижка 15% на всі товари дорожче 5000 грн. Потрібно підготувати дані для нових цінників.

**Картина задачі словами:**
Ми створюємо новий список (масив рядків). Для кожного товару перевіряємо ціну: якщо вона висока — рахуємо нову ціну зі знижкою 15%. Результатом має бути масив текстових повідомлень, готових до друку.

**Запитання для роздумів:**
> - Чи змінює метод `map` оригінальний масив `inventory`? Чому це важливо? - Ні, метод `map` не змінює оригінальний масив `inventory`, а створює новий масив з результатами виклику колбек-функції для кожного елемента. Це важливо, тому що ми хочемо зберегти оригінальні дані про товари без змін, а також мати можливість створити новий масив з оновленими цінами для акції, не впливаючи на початкову інформацію.

> - Як обчислити ціну зі знижкою 15%? (Підказка: помножити на 0.85). - Щоб обчислити ціну зі знижкою 15%, потрібно помножити оригінальну ціну на 0.85, оскільки 100% - 15% = 85%, і 85% у десятковому вигляді дорівнює 0.85. Формула для обчислення нової ціни буде виглядати так: `newPrice = originalPrice * 0.85`.
> - Як за допомогою template literals вивести рядок формату `"Товар: ціна грн"`? - Для виведення рядка у форматі `"Товар: ціна грн"` за допомогою template literals, можна використовувати зворотні лапки (backticks) і вставляти змінні всередину рядка за допомогою `${}`. Наприклад, якщо у вас є змінні `itemName` і `finalPrice`, ви можете створити рядок так: `` `${itemName} - нова ціна: ${finalPrice} грн` ``. Це дозволяє легко форматувати рядки з динамічними значеннями.

**Ваше завдання:**
- Створіть масив `salePrices` за допомогою методу `map`.
- Якщо `price > 5000`, нова ціна = `price * 0.85`, інакше ціна залишається без змін.
- Результатом `map` має бути рядок: `` `${item.name} - нова ціна: ${finalPrice} грн` ``.
- Виведіть отриманий масив у консоль.

_Методи: `map()`, тернарний оператор або `if/else`, template literals_
*/
const salePrices = inventory.map((item) => {
  const finalPrice = item.price > 5000 ? item.price * 0.85 : item.price;
  // console.log(finalPrice);
  return `${item.name} - нова ціна: ${finalPrice} грн`;
});
console.log(salePrices);

/*
## 3. Аудит складу — `checkStockStatus`

Керівник хоче швидко дізнатись: чи є у нас дефіцитні позиції та чи не закралася помилка в ціни.

**Картина задачі словами:**
Нам не потрібні всі товари, лише відповіді "так/ні". Чи є хоч один товар, якого 0 на складі? Чи всі товари мають коректну ціну (більше 0)? Також потрібно знайти конкретний товар за його ID для перевірки.

**Запитання для роздумів:**
> - Яка різниця між `some` та `every`? Що вони повертають? - `some` повертає `true`, якщо хоча б один елемент масиву відповідає умові, і `false`, якщо жоден елемент не відповідає. `every` повертає `true`, якщо всі елементи масиву відповідають умові, і `false`, якщо хоча б один елемент не відповідає. Тобто, `some` використовується для перевірки наявності хоча б одного відповідного елемента, тоді як `every` використовується для перевірки того, що всі елементи відповідають певній умові.

> - Що поверне `find`, якщо товару з таким `id` не існує? - Якщо товару з таким `id` не існує, метод `find` поверне `undefined`. Це означає, що жоден елемент масиву не відповідає умові, заданій у колбек-функції. Тому важливо перевіряти результат `find` перед тим, як намагатися отримати властивості знайденого об'єкта, щоб уникнути помилок при доступі до властивостей `undefined`.

> - Чи зупиняє `some` перебір масиву, як тільки знайде першу відповідність?
- Так, метод `some` зупиняє перебір масиву, як тільки знайде першу відповідність, тобто перший елемент, для якого колбек-функція повертає `true`. Це робить `some` ефективним для перевірки наявності хоча б одного відповідного елемента, оскільки він не потребує перевірки всього масиву, якщо вже знайшов потрібний елемент.

**Ваше завдання:**
- За допомогою `some` перевірте, чи є в магазині хоча б один товар з `stock === 0`. Виведіть результат (`true/false`).
- За допомогою `every` перевірте, чи всі товари коштують більше `100` грн.
- За допомогою `find` знайдіть об'єкт товару, у якого `id === 3`. Виведіть його назву у консоль.

_Методи: `some()`, `every()`, `find()`_

const inventory = [
  { id: 1, name: "Laptop Pro 16", price: 45000, category: "Laptops", stock: 5 },
  { id: 2, name: "Wireless Mouse", price: 1200, category: "Accessories", stock: 15 },
  { id: 3, name: "Gaming Monitor", price: 12000, category: "Monitors", stock: 0 },
  { id: 4, name: "USB-C Cable", price: 450, category: "Accessories", stock: 50 },
  { id: 5, name: "Mechanical Keyboard", price: 3500, category: "Accessories", stock: 8 },
  { id: 6, name: "Smartphone X", price: 28000, category: "Phones", stock: 3 },
];
*/
const hasOutOfStock = inventory.some((item) => item.stock === 0);
console.log(hasOutOfStock); //true
const hasCorrectPrice = inventory.every((item) => item.price > 100);
console.log(hasCorrectPrice);
const hasIdWeNeed = inventory.find((item) => item.id === 3);
console.log(hasIdWeNeed.name);

// 4. Загальна вартість товарів — `totalInventoryValue`
const totalInventoryValue = inventory.reduce((sum, item) => {
  console.log(sum);
  console.log(item.price);
  let result = sum + item.price;
  return result;
  console.log(result);
}, 0);
console.log(totalInventoryValue);

// const totalInventoryValue = inventory.reduce((sum, item) => sum + item.price, 0);
// console.log (totalInventoryValue)

/*
5. Об'єкт менеджер — `storeManager`

Створіть об'єкт, який буде "керувати" нашим магазином.

**Картина задачі словами:**
Замість того, щоб просто тримати масив десь у коді, ми створимо об'єкт `storeManager`. У нього буде властивість `items` (наш масив) і методи для роботи з ним. Це допоможе нам групувати логіку в одному місці.

**Запитання для роздумів:**
> - Як отримати доступ до властивості `items` зсередини методу об'єкта за допомогою `this`?
> - Чому в методах об'єкта краще використовувати звичайні функції, а не стрілкові (якщо ми плануємо використовувати `this`)?
> - Як метод `push` змінює масив `items`?

**Ваше завдання:**
- Оголосіть об'єкт `storeManager`.
- Додайте йому властивість `items`, куди скопіюйте масив `inventory`.
- Додайте метод `updateStock(productId, newStock)`:
  - Метод має знайти товар за `id` у масиві `this.items` і змінити його `stock` на `newStock`.
  - Якщо товар знайдено, вивести: `"Запас товару [назва] оновлено до [кількість]"`.
- Додайте метод `printInventory()`:
  - Він має вивести в консоль назву та кількість кожного товару у зручному вигляді (використовуй `forEach`).
- Перевірте роботу: викличте `storeManager.updateStock(1, 10)` та `storeManager.printInventory()`.

_Оператори та методи: `this`, `find()`, `forEach()`, об'єкти_

const inventory = [
  { id: 1, name: "Laptop Pro 16", price: 45000, category: "Laptops", stock: 5 },
  { id: 2, name: "Wireless Mouse", price: 1200, category: "Accessories", stock: 15 },
  { id: 3, name: "Gaming Monitor", price: 12000, category: "Monitors", stock: 0 },
  { id: 4, name: "USB-C Cable", price: 450, category: "Accessories", stock: 50 },
  { id: 5, name: "Mechanical Keyboard", price: 3500, category: "Accessories", stock: 8 },
  { id: 6, name: "Smartphone X", price: 28000, category: "Phones", stock: 3 },
];

*/

const storeManager = {
  items: [...inventory],

  updateStock(productId, newStock) {
    const foundedProduct = this.items.find((item) => item.id === productId);

    if (foundedProduct) {
      foundedProduct.stock = newStock;
    }
    //   console.log(foundedProduct);
    // console.log(foundedProduct.stock);
    //   console.log(`Запас товару ${foundedProduct.name} оновлено до ${foundedProduct.stock}`)
    // } else {console.log(`Товар не знайдено.`);
    // }
    foundedProduct
      ? console.log(
          `Запас товару ${foundedProduct.name} оновлено до ${foundedProduct.stock}`,
        )
      : console.log(`Товар не знайдено.`);
  },
  printInventory() {
    const inventoryList = this.items.forEach((item) => {
      console.log(`${item.id}. ${item.name} - ${item.stock}`);
    });
  },
};
storeManager.updateStock(4, 25);
storeManager.printInventory();
