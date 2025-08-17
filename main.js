// main.js
import {moo} from "./moo.js";
import * as cowsay from 'cowsay';
// const cowsay = require('cowsay');
let name = "Ranjith"
console.log(cowsay.say({
    text : moo(name),
}));
