const KEY="jufeSessionsV2";
export class SessionRepository {
  getAll(){ try{return JSON.parse(localStorage.getItem(KEY)||"[]");}catch{return [];} }
  save(session){ const all=[session,...this.getAll()].slice(0,100); localStorage.setItem(KEY,JSON.stringify(all)); return all; }
  clear(){localStorage.removeItem(KEY);}
}
