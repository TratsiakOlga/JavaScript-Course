'use strict';

let title = prompt("Как называется ваш проект?");
let screens = prompt("Какие типы экранов нужно разработать?");
let screenPrice = +prompt("Сколько будет стоить данная работа?");
let adaptive = confirm("Нужен ли адаптив на сайте?");
let service1 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice1 = +prompt("Сколько это будет стоить?");
let service2 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice2 = +prompt("Сколько это будет стоить?");
let rollback = 25;

const getAllServicePrices = function () {
   return servicePrice1 + servicePrice2
};

function getFullPrice() {
   return screenPrice + allServicePrices
}

const getTitle = function (str) {
   let unspace = str.trim();

   if (unspace.length === 0)
      return "";

   return unspace.charAt(0).toUpperCase() + unspace.slice(1).toLowerCase()
}

const getServicePercentPrices = function () {
   let percentPrice = Math.ceil(fullPrice * (rollback / 100));
   return fullPrice - percentPrice
}

const getRollbackMessage = function (price) {
   if (price >= 30000) {
      return "Даем скидку в 10%"
   } else if (price > 15000 && price < 30000) {
      return "Даем скидку в 5%"
   } else if (price < 15000 && price > 0) {
      return "Cкидка не предусмотрена"
   } else {
      return "Что-то пошло не так"
   }
}

let allServicePrices = getAllServicePrices();
let fullPrice = getFullPrice();
let servicePercentPrice = getServicePercentPrices();

console.log(`Наш проект называется: ${title}`);
console.log(`Разработать нужно: ${screens} тип экранов`);
console.log(`Данная работа будет стоить: ${screenPrice} рублей`);
console.log(`Адаптив нужен? Ответ: ${adaptive}.`);
console.log('Нужен тип услуги:', service1);
console.log('Будет стоить:', servicePrice1, 'рублей');
console.log('Нужен тип услуги:', service2);
console.log('Будет стоить:', servicePrice2, 'рублей');
console.log(`Стомость дополнительных услуг составит: ${allServicePrices}`);
console.log(`Общая стоимость работы составит: ${fullPrice}`);
console.log(`Конечный результат вывода функции getTitle:${getTitle(title)}`);
console.log(`Cтоимость работы за вычетом отката посреднику составит: ${servicePercentPrice}`);
console.log(getRollbackMessage(fullPrice));