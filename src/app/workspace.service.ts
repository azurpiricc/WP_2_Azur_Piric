import { Injectable, signal } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, onAuthStateChanged, Auth } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, Firestore } from 'firebase/firestore';
import { firebaseConfig } from './firebase-config';
import { allIds, themes, Entry } from './models';
interface Profile { name:string; theme:string; selected:string[]; }
@Injectable({providedIn:'root'})
export class WorkspaceService {
  readonly configured = !!(firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId && firebaseConfig.appId);
  private auth?: Auth;
  private db?: Firestore;
  private account = '';
  readonly ready = signal(false);
  readonly demo = signal(false);
  readonly signedIn = signal(false);
  readonly error = signal('');
  readonly pending = signal(0);
  readonly profile = signal<Profile>({name:'',theme:'blue',selected:['habit','sleep','study','water']});
  readonly data = signal<Record<string,unknown>>({});
  constructor(){ if(this.configured){const app=initializeApp(firebaseConfig);this.auth=getAuth(app);this.db=getFirestore(app);} }
  private localRead<T>(key:string, fallback:T):T { try{const s=localStorage.getItem('ipi2:'+key);return s?JSON.parse(s) as T:fallback;}catch{return fallback;} }
  private localWrite(key:string,value:unknown){try{localStorage.setItem('ipi2:'+key,JSON.stringify(value));}catch{this.error.set('Lokalno spremanje nije uspjelo.');}}
  private cleanProfile(p:Partial<Profile>,name:string):Profile {return {name:p.name||name,theme:themes.some(t=>t.id===p.theme)?p.theme!:'blue',selected:Array.isArray(p.selected)?p.selected.filter(id=>allIds.includes(id)):['habit','sleep','study','water']};}
  async login(email:string,password:string,register:boolean,name:string,theme:string){
    if(!this.auth||!this.db) throw new Error('Prvo poveži Firebase prema README uputama.');
    const credential=register?await createUserWithEmailAndPassword(this.auth,email,password):await signInWithEmailAndPassword(this.auth,email,password);
    if(register){await updateProfile(credential.user,{displayName:name});await setDoc(doc(this.db,'users',credential.user.uid),this.cleanProfile({theme},name));}
  }
  async load(demo:boolean){
    this.ready.set(false);this.error.set('');this.demo.set(demo);this.signedIn.set(false);this.data.set({});
    if(demo){this.account='demo';this.profile.set(this.cleanProfile(this.localRead<Partial<Profile>>('demo:profile',{}),'Demo korisnik'));const result:Record<string,unknown>={};for(const id of allIds){const value=this.localRead<unknown>('demo:'+id,null);if(value!==null)result[id]=value;}this.data.set(result);this.signedIn.set(true);this.ready.set(true);return;}
    if(!this.auth||!this.db){this.ready.set(true);return;}
    try{
      const auth=this.auth,db=this.db;
      const user=await new Promise<import('firebase/auth').User|null>((resolve,reject)=>{const unsub=onAuthStateChanged(auth,u=>{unsub();resolve(u);},reject);});
      if(!user){this.ready.set(true);return;}
      this.account=user.uid;const p=await getDoc(doc(db,'users',user.uid));
      this.profile.set(this.cleanProfile(p.exists()?p.data() as Partial<Profile>:{},user.displayName||user.email||'Korisnik'));
      const rows=await Promise.all(allIds.map(async id=>{const snap=await getDoc(doc(db,'users',user.uid,'modules',id));return [id,snap.exists()?snap.data()['value']:null] as const;}));
      this.data.set(Object.fromEntries(rows.filter(([,v])=>v!==null)));this.signedIn.set(true);
    }catch(e){this.error.set('Firebase učitavanje nije uspjelo: '+(e instanceof Error?e.message:String(e)));}
    finally{this.ready.set(true);}
  }
  value<T>(id:string,fallback:T):T {return (this.data()[id]??fallback) as T;}
  entries(id:string):Entry[]{return this.value<Entry[]>(id,[]);}
  private async write(id:string,value:unknown){
    if(this.demo()){this.localWrite('demo:'+id,value);return;}
    if(!this.db||!this.account)return;
    const path=id==='profile'?doc(this.db,'users',this.account):doc(this.db,'users',this.account,'modules',id);
    this.pending.update(n=>n+1);this.error.set('');
    try{await setDoc(path,id==='profile'?value as Profile:{value});}
    catch(e){this.error.set('Spremanje u Firebase nije uspjelo. Provjeri vezu i pravila: '+(e instanceof Error?e.message:String(e)));}
    finally{this.pending.update(n=>n-1);}
  }
  save(id:string,value:unknown){this.data.update(old=>({...old,[id]:value}));void this.write(id,value);}
  setTheme(theme:string){if(!themes.some(t=>t.id===theme))return;this.profile.update(p=>({...p,theme}));void this.write('profile',this.profile());}
  toggle(id:string){this.profile.update(p=>({...p,selected:p.selected.includes(id)?p.selected.filter(x=>x!==id):[...p.selected,id]}));void this.write('profile',this.profile());}
  async logout(){if(this.auth&&!this.demo())await signOut(this.auth);location.href='?view=login';}
}
