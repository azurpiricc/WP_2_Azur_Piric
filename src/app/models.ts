export const themes = [{id:'blue',label:'Plava'},{id:'green',label:'Zelena'},{id:'dark',label:'Tamna'}];
export interface Entry { id: string; date: string; text: string; value: number; done: boolean; }
export interface ModuleInfo { id: string; title: string; label: string; unit?: string; min?: number; max?: number; planner?: boolean; }
export const modules: ModuleInfo[] = [
 {id:'habit', title:'Habit tracker',label:'Navika',planner:true},
 {id:'sleep', title:'Sleep tracker',label:'Napomena o snu',unit:'sati',min:0,max:24},
 {id:'study', title:'Study planner',label:'Predmet ili tema',unit:'sati',min:0,max:24,planner:true},
 {id:'fitness',title:'Yoga / fitness planner',label:'Aktivnost',unit:'min',min:0,max:1440,planner:true},
 {id:'tasks',title:'Task / project planner',label:'Zadatak',planner:true},
 {id:'meal',title:'Meal planner',label:'Obrok',planner:true},
 {id:'mood',title:'Mood tracker',label:'Opis raspoloženja',unit:'ocjena 1–10',min:1,max:10},
 {id:'calendar',title:'Calendar tracker',label:'Događaj',planner:true},
 {id:'finance',title:'Finance mini-tracker',label:'Opis (+ prihod / − trošak)',unit:'KM',min:-1000000,max:1000000},
 {id:'gratitude',title:'Gratitude journal',label:'Na čemu sam zahvalan?'},
 {id:'reflection',title:'Daily reflection',label:'Osvrt na dan'},
 {id:'water',title:'Water intake',label:'Napomena',unit:'čaše',min:0,max:100}
];
export const funModules = [{id:'bingo',title:'Bingo'},{id:'quiz',title:'Kviz'},{id:'whiteboard',title:'Whiteboard'},{id:'vision',title:'Vision / Visual Board'},{id:'kanban',title:'Kanban'}];
export const allIds = [...modules,...funModules].map(m=>m.id);
export const uid = () => crypto.randomUUID();
export function dateKey(d = new Date()): string { return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export function shiftDate(n:number): string { const d=new Date(); d.setDate(d.getDate()+n); return dateKey(d); }
