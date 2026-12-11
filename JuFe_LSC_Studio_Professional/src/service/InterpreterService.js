export class InterpreterService {
  constructor(catalog){this.catalog=catalog;}
  prepare(text){if(!text?.trim()) throw new Error("Escribe una frase antes de interpretar.");return this.catalog.resolve(text);}
}
