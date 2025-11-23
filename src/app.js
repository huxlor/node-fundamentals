const { emailTemplate } = require("./js-foundation/01-template");
const { getUsersById } = require("./js-foundation/03-callbacks");
const { createUserFactory } = require("./js-foundation/04-factory");
const { getUUID, getAge, loggerPlugin } = require("./plugins");
const { getPokemonById } = require("./js-foundation/05-promises");
// require('./js-foundation/02-destructuring');

const id = 2;

getUsersById(id, (error, user) => {
  if (error) {
    throw new Error(error, id);
  }
});

const createUser = createUserFactory({ getUUID, getAge });
const user = createUser({
  name: "John Doe",
  email: "john.doe@example.com",
  birthdate: "1993-07-26",
});

const pokemon = getPokemonById(id)
  .then((data) => console.log({ pokemon: data }))
  .catch((error) => console.log({ error }));


const logger = loggerPlugin("app");
logger.log("Hello Log");
logger.error("Hello Error");