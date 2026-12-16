// Ingredient equivalence and search terms shared across local and online discovery.
const aliases={'advocaat':'advocaat','orange liqueur':'triple sec','white crème de cacao':'white creme de cacao','green crème de menthe':'green creme de menthe','double cream':'cream','single cream':'cream','coffee liqueur':'coffee liqueur'};
// Canonical keys normalise accents and equivalent ingredient names.
function canonical(n){n=norm(n).normalize('NFD').replace(/[\u0300-\u036f]/g,'');return ({'triple sec':'orange liqueur','cointreau':'orange liqueur','kahlua':'coffee liqueur','tia maria':'coffee liqueur','coffee liquor':'coffee liqueur','double cream':'cream','single cream':'cream','heavy cream':'cream','elmlea double':'cream','diluted cherry syrup':'cherry syrup','fresh lime juice':'lime juice','fresh lemon juice':'lemon juice'})[n]||n}
// Split the case-insensitive OR operator into alternatives; one requirement can match any alternative.
const alternatives=n=>String(n).split(/\s+or\s+/i).map(x=>x.trim()).filter(Boolean);
const keys=n=>alternatives(n).map(canonical);
const matches=(a,b)=>keys(a).some(k=>keys(b).includes(k));
// Expand selected ingredients into terms recognised by the external API.
function ingredientTerms(selected){return [...new Set(selected.flatMap(alternatives).flatMap(n=>{let k=canonical(n);return k==='coffee liqueur'?['Coffee liqueur','Kahlua','Tia Maria']:k==='orange liqueur'?['Triple sec','Cointreau','Orange liqueur']:k==='cream'?['Cream','Double cream','Heavy cream']:k==='cherry syrup'?['Cherry syrup']: [aliases[norm(n)]||n]}))]}
