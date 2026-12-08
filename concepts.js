/* const pikachu = ["pikachu", "electric", "1"];
const squirtle = ["squirtle", "water", "1"];
const charmander = ["fire", "1", "charmander"]; */
/* const pikachu = {
  type: "electric",
  generation: 1,
  name: "pikachu",
}; */

function sayHello(pokemon) {
  return `Hello my name is ${pokemon.name}. I am type ${pokemon.type}. I am from gen ${pokemon.generation}`;
}

const obj = {
  soemthing: "hello",
  anotherone: 234,
  thirdOne: true,
  fourthOne: [1, 2, 3, 4, 5],
  fifth: function () {
    return "Hello world";
  },
};

const liftingStats = {
  squats: 325,
  bench: 225,
  deadlifts: 405,
  getStats: function () {
    return `Squats: ${this.squats}`;
  },
};

const pokedex = {
  pikachu: {
    type: "electric",
    generation: 1,
    name: "pikachu",
  },
  charmander: {
    type: "fire",
    generation: 1,
    name: "charmander",
  },
};
console.log(pokedex.charmander.type);
