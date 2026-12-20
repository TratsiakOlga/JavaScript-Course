'use strict';

let title;
let screens;
let screenPrice;
let adaptive;
let rollback = 25;
let allServicePrices;
let fullPrice;
let servicePercentPrice;
let service1;
let servicePrice1;
let service2;
let servicePrice2;

const isNumber = function (num) {
   if (num === null)
      return false;
   const trimmed = String(num).trim();
   return trimmed !== "" && !isNaN(Number(trimmed)) && isFinite(Number(trimmed)) && Number(trimmed) > 0;
};

const getNumber = function (message) {
   let input;

   do {
      input = prompt(message);
   } while (!isNumber(input));

   return Number(input.trim());
}

const isString = function (str) {
   return typeof str === 'string' && str.trim() !== '' && !/\d/.test(str);
};

const asking = function () {
   while (!isString(title)) {
      title = prompt("Как называется ваш проект?");
   }

   while (!isString(screens)) {
      screens = prompt("Какие типы экранов нужно разработать?");
   }

   screenPrice = getNumber("Сколько будет стоить данная работа?");
   adaptive = confirm("Нужен ли адаптив на сайте?");
};

const getAllServicePrices = function () {
   let sum = 0;

   for (let i = 0; i < 2; i++) {
      if (i === 0) {
         while (!isString(service1)) {
            service1 = prompt("Какой дополнительный тип услуги нужен?");
         }
      } else {
         while (!isString(service2)) {
            service2 = prompt("Какой дополнительный тип услуги нужен?");
         }
      }
      const price = getNumber("Сколько будет стоить данная работа?");

      if (i === 0) {
         servicePrice1 = price;
      } else if (i === 1) {
         servicePrice2 = price;
      }

      sum += price;
   }

   return sum;
};

const getFullPrice = function () {
   return screenPrice + allServicePrices;
};

const getTitle = function (str) {
   let unspace = str.trim();
   return unspace.charAt(0).toUpperCase() + unspace.slice(1).toLowerCase();
};

const getServicePercentPrices = function () {
   let percentPrice = Math.ceil(fullPrice * (rollback / 100));
   return fullPrice - percentPrice;
};

const getRollbackMessage = function (price) {
   if (price >= 30000) {
      return "Даем скидку в 10%";
   } else if (price >= 15000 && price < 30000) {
      return "Даем скидку в 5%";
   } else if (price < 15000 && price > 0) {
      return "Скидка не предусмотрена";
   } else {
      return "Что-то пошло не так";
   }
};

asking();
allServicePrices = getAllServicePrices();
fullPrice = getFullPrice();
servicePercentPrice = getServicePercentPrices();
title = getTitle(title);

console.log(`Наш проект называется: ${title}`);
console.log(`Разработать нужно: ${screens} типы экранов`);
console.log(`Данная работа будет стоить: ${screenPrice} рублей`);
console.log(`Адаптив нужен? Ответ: ${adaptive}`);
console.log('Нужен тип услуги:', service1);
console.log('Будет стоить:', servicePrice1, 'рублей');
console.log('Нужен тип услуги:', service2);
console.log('Будет стоить:', servicePrice2, 'рублей');
console.log(`Стоимость дополнительных услуг allServicePrices составит: ${allServicePrices}`);
console.log(`Общая стоимость работы составит: ${fullPrice}`);
console.log(`Стоимость работы за вычетом отката посреднику составит: ${servicePercentPrice}`);
console.log(getRollbackMessage(fullPrice));