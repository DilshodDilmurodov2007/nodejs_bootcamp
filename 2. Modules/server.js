// This will allow us to use that function from
// this (server.js) file, and we can use it right here.
const { greet } = require('./greet')
const {person1, person2, person3} = require("./people")

greet(person1)
console.log({person1, person2, person3})
/*
{person1: "Dan", person2: "Kirk", person3: "Carl"}
*/
