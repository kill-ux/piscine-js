const clone1 = person;
const clone2 = person;
const samePerson = {
  name: person.name,
  age: person.age,
  country: person.country,
};

Object.freeze(samePerson);
person.age = person.age + 1;
person.country = "FR";
