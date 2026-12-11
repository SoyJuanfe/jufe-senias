const KEY="jufeFavorites";
export class FavoritesRepository {
  getAll(){try{return JSON.parse(localStorage.getItem(KEY)||"[]");}catch{return [];}}
  toggle(value){const all=this.getAll();const next=all.includes(value)?all.filter(x=>x!==value):[value,...all];localStorage.setItem(KEY,JSON.stringify(next));return next;}
}
