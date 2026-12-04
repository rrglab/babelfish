const INPUTS=new Set(["speech","text","email","pdf","image","document"]);
const req=(v,n)=>{if(typeof v!=="string"||!v.trim())throw new TypeError(n+" is required");return v.trim()};

export function intake({kind,content,locale="nb-NO",attachments=[]}){
 kind=req(kind,"kind").toLowerCase();
 if(!INPUTS.has(kind))throw new TypeError("unsupported input");
 return Object.freeze({kind:"babelfish.intake.v1",inputKind:kind,content:req(content,"content"),locale,attachments:Object.freeze([...attachments])});
}

export function interpret({intake,process,candidateFacts={},requiredFacts=[]}){
 if(intake?.kind!=="babelfish.intake.v1")throw new TypeError("valid intake required");
 const missing=requiredFacts.filter(k=>candidateFacts[k]===undefined||candidateFacts[k]===null||candidateFacts[k]==="");
 return Object.freeze({kind:"babelfish.interpretation.v1",process:req(process,"process"),candidateFacts:Object.freeze({...candidateFacts}),missing:Object.freeze(missing),ready:missing.length===0,authoritative:false});
}

export function prepare({interpretation,destination}){
 if(interpretation?.kind!=="babelfish.interpretation.v1")throw new TypeError("valid interpretation required");
 if(!interpretation.ready)return Object.freeze({ready:false,reason:"MISSING_REQUIRED_FACTS",missing:interpretation.missing});
 return Object.freeze({kind:"babelfish.submission-intent.v1",destination:req(destination,"destination"),process:interpretation.process,payload:interpretation.candidateFacts,requiresFreshAuthority:true});
}

export const BABELFISH=Object.freeze({name:"Babel Fish",promise:"Fortell hva som har skjedd. Systemet strukturerer resten.",inputs:Object.freeze([...INPUTS]),flow:Object.freeze(["intake","interpret","identify-process","extract","ask-only-missing","validate","review","authorize","submit","receipt"]),noDirectEffectPath:true});
