"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var _a, _b, _c, _d;
const resultDiv = document.getElementById('result');
(_a = document.getElementById('animeBtn')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', () => __awaiter(void 0, void 0, void 0, function* () {
    const res = yield fetch('https://api.jikan.moe/v4/anime');
    const data = yield res.json();
    const anime = data.data[0];
    resultDiv.innerHTML = `
    <h2>${anime.title}</h2>
    <p>${anime.synopsis}</p>
    <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
  `;
}));
(_b = document.getElementById('boredBtn')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', () => __awaiter(void 0, void 0, void 0, function* () {
    const res = yield fetch('https://bored.api.lewagon.com/api/activity/');
    const data = yield res.json();
    resultDiv.innerHTML = `
    <h2>Suggested Activity</h2>
    <p><strong>${data.activity}</strong></p>
    <p>Type: ${data.type}</p>
  `;
}));
(_c = document.getElementById('dogBtn')) === null || _c === void 0 ? void 0 : _c.addEventListener('click', () => __awaiter(void 0, void 0, void 0, function* () {
    const res = yield fetch('https://dog.ceo/api/breeds/image/random');
    const data = yield res.json();
    resultDiv.innerHTML = `
    <h2>Random Dog</h2>
    <img src="${data.message}" alt="Dog Image">
  `;
}));
(_d = document.getElementById('catFactBtn')) === null || _d === void 0 ? void 0 : _d.addEventListener('click', () => __awaiter(void 0, void 0, void 0, function* () {
    const res = yield fetch('https://catfact.ninja/fact');
    const data = yield res.json();
    resultDiv.innerHTML = `
    <h2>Cat Fact</h2>
    <p>${data.fact}</p>
  `;
}));
