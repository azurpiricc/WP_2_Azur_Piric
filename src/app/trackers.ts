import { Component, Directive, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WorkspaceService } from './workspace.service';
import { Entry, modules, dateKey, uid } from './models';
const template = `
<section class="module"><h2>{{info.title}}</h2>
<form class="entry-form" (ngSubmit)="add()">
<label>Datum<input type="date" name="date" [(ngModel)]="date" required></label>
<label>{{info.label}}<input name="text" [(ngModel)]="text" [required]="!info.unit" maxlength="500"></label>
@if(info.unit){<label>{{info.unit}}<input type="number" name="value" [(ngModel)]="amount" [attr.min]="info.min ?? null" [attr.max]="info.max ?? null" step="any" required></label>}
<button>Dodaj zapis</button></form>
@if(error){<p role="alert">{{error}}</p>}
@if(info.id==='finance'){<p>Bilans: {{total().toFixed(2)}} KM</p>}
@if(info.id==='calendar'){<p>Planirani događaji prema datumu:</p>}
@if(!rows().length){<p class="muted">Još nema zapisa.</p>}
@for(e of rows();track e.id){<div class="entry"><div><small>{{e.date}}</small><strong [class.done]="e.done">{{e.text || info.title}}</strong>@if(info.unit){<span>{{e.value}} {{info.unit}}</span>}</div><div class="actions">@if(info.planner){<button class="secondary" (click)="toggle(e.id)">{{e.done?'Vrati':'Završi'}}</button>}<button class="secondary" (click)="edit(e)">Uredi</button><button class="secondary" (click)="remove(e.id)">Obriši</button></div></div>}
</section>`;
@Directive()
abstract class TrackerBase {
  protected service=inject(WorkspaceService);
  abstract readonly kind:string;
  date=dateKey();text='';amount:number|null=null;error='';editId='';
  get info(){return modules.find(m=>m.id===this.kind)!;}
  rows(){return [...this.service.entries(this.kind)].sort((a,b)=>this.kind==='calendar'?a.date.localeCompare(b.date):b.date.localeCompare(a.date));}
  total(){return this.rows().reduce((s,x)=>s+x.value,0);}
  add(){const info=this.info;const value=info.unit?this.amount:0;if(!this.date||(!info.unit&&!this.text.trim())||value===null||!Number.isFinite(value)||value<(info.min??-Infinity)||value>(info.max??Infinity)){this.error='Provjeri datum i unesene vrijednosti.';return;}let rows=this.service.entries(this.kind);const previous=rows.find(e=>e.id===this.editId);const entry:Entry={id:this.editId||uid(),date:this.date,text:this.text.trim(),value,done:previous?.done??false};this.service.save(this.kind,[...rows.filter(e=>e.id!==entry.id),entry]);this.text='';this.amount=null;this.error='';this.editId='';}
  edit(e:Entry){this.editId=e.id;this.date=e.date;this.text=e.text;this.amount=e.value;}
  remove(id:string){this.service.save(this.kind,this.service.entries(this.kind).filter(e=>e.id!==id));if(this.editId===id){this.editId='';this.text='';this.amount=null;}}
  toggle(id:string){this.service.save(this.kind,this.service.entries(this.kind).map(e=>e.id===id?{...e,done:!e.done}:e));}
}
@Component({selector:'app-habit',standalone:true,imports:[FormsModule],template})
export class HabitComponent extends TrackerBase { readonly kind='habit'; }
@Component({selector:'app-sleep',standalone:true,imports:[FormsModule],template})
export class SleepComponent extends TrackerBase { readonly kind='sleep'; }
@Component({selector:'app-study',standalone:true,imports:[FormsModule],template})
export class StudyComponent extends TrackerBase { readonly kind='study'; }
@Component({selector:'app-fitness',standalone:true,imports:[FormsModule],template})
export class FitnessComponent extends TrackerBase { readonly kind='fitness'; }
@Component({selector:'app-tasks',standalone:true,imports:[FormsModule],template})
export class TasksComponent extends TrackerBase { readonly kind='tasks'; }
@Component({selector:'app-meal',standalone:true,imports:[FormsModule],template})
export class MealComponent extends TrackerBase { readonly kind='meal'; }
@Component({selector:'app-mood',standalone:true,imports:[FormsModule],template})
export class MoodComponent extends TrackerBase { readonly kind='mood'; }
@Component({selector:'app-calendar',standalone:true,imports:[FormsModule],template})
export class CalendarComponent extends TrackerBase { readonly kind='calendar'; }
@Component({selector:'app-finance',standalone:true,imports:[FormsModule],template})
export class FinanceComponent extends TrackerBase { readonly kind='finance'; }
@Component({selector:'app-gratitude',standalone:true,imports:[FormsModule],template})
export class GratitudeComponent extends TrackerBase { readonly kind='gratitude'; }
@Component({selector:'app-reflection',standalone:true,imports:[FormsModule],template})
export class ReflectionComponent extends TrackerBase { readonly kind='reflection'; }
@Component({selector:'app-water',standalone:true,imports:[FormsModule],template})
export class WaterComponent extends TrackerBase { readonly kind='water'; }
