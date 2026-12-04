import {intake,interpret,prepare} from "./babelfish.mjs";
const i=intake({kind:"speech",content:"Synthetic example: report a property sale."});
const m=interpret({intake:i,process:"foreign-property-sale",requiredFacts:["saleDate","salePrice"],candidateFacts:{saleDate:"2025-08-01"}});
console.log({intake:i,interpretation:m,submission:prepare({interpretation:m,destination:"public-authority"})});
