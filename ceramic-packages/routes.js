// Prime Time service route/section registry. Ours — selectors and labels only; all data lives in this repo.
(()=>{const source='https://freequincy.github.io/ptmd-quote-chatbot/ceramic-packages/';
const routes=[
['mold','Vehicle mold removal','packages','#rates'],
['ceramic','Ceramic coating','packages','#rates'],
['film','Paint protection film','packages','#rates'],
['tint','Window tint','packages','#rates'],
['oil','Mobile oil change','packages','#rates'],
['boat','Boat detailing','packages','#rates'],
['rv','RV & camper detailing','packages','#rates'],
['truck','Semi-truck detailing','packages','#rates'],
['fleet','Fleet detailing','packages','#rates'],
['new-car-prep','New Car Prep','options','.infoRows'],
['collection','Private collections','quote','.subHero'],
['aircraft','Aircraft detailing','quote','.subHero'],
['tesla','Tesla (source alias of New Car Prep)','options','.infoRows']];
const registry=Object.fromEntries(routes.map(([key,label,part,selector])=>[key,{key,label,route:'/services/'+key,sections:{[part]:selector,'before-you-book':'.guidance'},part,alias:key==='tesla'?'new-car-prep':null}]));
globalThis.PTMD_SERVICE_REGISTRY={source,routes:registry};
})();
