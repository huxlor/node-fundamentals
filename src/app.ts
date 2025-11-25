// import { emailTemplate } from "./js-foundation/01-template";
// import { getUsersById } from "./js-foundation/03-callbacks";
// import { createUserFactory } from "./js-foundation/04-factory";
// import { getPokemonById } from "./js-foundation/05-promises";
// import { getUUID, getAge, loggerPlugin } from "./plugins";
// // import './js-foundation/02-destructuring';

// console.log(emailTemplate);

// const id = 2;

// getUsersById(id, (error, user) => {
//   if (error) {
//     throw new Error(error);
//   }
//   console.log({ user });
// });

// const createUser = createUserFactory({ getUUID, getAge });
// const user = createUser({
//   name: "John Doe",
//   email: "john.doe@example.com",
//   birthdate: "1993-07-26",
// });

// console.log({ user });

// getPokemonById(id)
//   .then((data) => console.log({ pokemon: data }))
//   .catch((error) => console.log({ error }));

// const logger = loggerPlugin("app");
// logger.log("Hello Log");
// logger.error("Hello Error");
