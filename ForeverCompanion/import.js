const Store = (()=>{
 const key='forever.companion.v1';
 function validate(s){if(!s||s.schema!=='forever-chronicle'||s.version!==1||!s.character||typeof s.character.name!=='string'||!Number.isFinite(s.character.level))throw Error('Expected a Forever Chronicle version 1 character export.');for(const k of ['quests','equipment','spells','talents','skills','reputations','completedQuestIds']){if(!Array.isArray(s[k]))throw Error('Missing or invalid '+k);if(k!=='completedQuestIds'&&s[k].some(v=>!v||typeof v!=='object'))throw Error('Invalid entry in '+k);}return s;}
 let state;try{state=JSON.parse(localStorage.getItem(key));}catch(e){}if(!state||!state.profiles||!state.profiles[state.active])state={active:'aegus',profiles:{aegus:{name:'Aegus Bëschor',snapshot:validate(window.initialSnapshot),done:{}}}};
 function save(){try{localStorage.setItem(key,JSON.stringify(state));return true;}catch(e){return false;}}
 function ingest(raw){const s=validate(JSON.parse(raw));const c=s.character;const matches=Object.keys(state.profiles).filter(k=>{const p=state.profiles[k].snapshot.character;return p.name===c.name&&p.race===c.race&&p.className===c.className&&p.faction===c.faction;});let id=matches.length===1?matches[0]:null;if(id&& !confirm('Update '+state.profiles[id].name+'? Choose Cancel to create a separate profile.'))id=null;if(!id)id=crypto.randomUUID();state.profiles[id]={name:state.profiles[id]?.name||c.name,snapshot:s,done:state.profiles[id]?.done||{}};state.active=id;return save();}
 return {state,save,ingest,profile:()=>state.profiles[state.active]};
})();
