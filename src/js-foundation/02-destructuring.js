// Destructuring de arrays en JavaScript

const superheroes = ['Batman', 'Superman', 'Wonder Woman', 'Flash', 'Aquaman'];

// Destructuring básico
const [first, second, third] = superheroes;
console.log('Primeros tres:', first, second, third);

// Saltar elementos
const [, , tercero] = superheroes;
console.log('Solo el tercero:', tercero);

// Rest operator
const [primero, ...resto] = superheroes;
console.log('Primero:', primero);
console.log('Resto:', resto);

// Valores por defecto
const [a, b, c, d, e, f = 'No existe'] = superheroes;
console.log('Con default:', f);

module.exports = {
  superheroes
};