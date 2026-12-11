import { Sign } from "../model/Sign.js";
const WORDS = {
  "HOLA": { label:"Hola", source:"INSOR · Una seña para ti · referencia léxica", duration:2600, frames:[[0,0,0,0,0,0],[28,0,8,0,0,0],[52,0,22,0,-8,0],[58,0,25,0,12,0],[52,0,22,0,-8,0],[58,0,25,0,12,0],[0,0,0,0,0,0]] },
  "BUENOS DIAS": { label:"Buenos días", source:"INSOR · Una seña para ti · referencia léxica", duration:3200, frames:[[0,0,0,0,0,0],[24,24,18,18,0,0],[43,43,25,25,-8,-8],[26,26,10,10,8,8],[0,0,0,0,0,0]] },
  "GRACIAS": { label:"Gracias", source:"INSOR · Una seña para ti · referencia léxica", duration:2500, frames:[[0,0,0,0,0,0],[30,0,24,0,12,0],[45,0,28,0,-4,0],[18,0,8,0,0,0],[0,0,0,0,0,0]] }
};
const ALPHABET = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
export class SignCatalogRepository {
  find(key) {
    const word = WORDS[key];
    if (word) return new Sign({ key, ...word, kind:"word", validated:false });
    if (ALPHABET.includes(key)) {
      const n = ALPHABET.indexOf(key)+1;
      const a=((n*17)%51)-25,b=((n*29)%57)-28,c=((n*13)%43)-21,d=((n*23)%47)-23,w=((n*11)%61)-30,x=((n*19)%59)-29;
      return new Sign({ key, label:`Letra ${key}`, source:"Deletreo visual ilustrativo · pendiente de validación LSC", duration:850, kind:"letter", validated:false,
        frames:[[0,0,0,0,0,0],[a,b,c,d,w,x],[a+(n%2?9:-9),b+(n%3?-7:7),c+(n%2?6:-6),d+(n%3?8:-8),w+(n%2?12:-12),x+(n%3?-10:10)],[a,b,c,d,w,x],[0,0,0,0,0,0]] });
    }
    return null;
  }
  tokenize(text) {
    const normalized=text.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[¿?¡!.,;:]/g," ").replace(/\s+/g," ").trim();
    const words=normalized.split(" ").filter(Boolean), out=[];
    for(let i=0;i<words.length;){ if(words[i]==="BUENOS"&&words[i+1]==="DIAS"){out.push("BUENOS DIAS");i+=2;}else{out.push(words[i++]);} }
    return out;
  }
  resolve(text) {
    const detected=this.tokenize(text), sequence=[];
    for(const token of detected) {
      const direct=this.find(token);
      if(direct) sequence.push(direct);
      else for(const char of [...token]) { const sign=this.find(char); if(sign) sequence.push(sign); }
    }
    return { detected, sequence };
  }
}
