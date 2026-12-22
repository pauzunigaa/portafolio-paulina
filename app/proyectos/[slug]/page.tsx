import { CaseContent, caseParams, caseMetadata } from "../../case";
export const generateStaticParams=caseParams;
export function generateMetadata({params}:{params:Promise<{slug:string}>}){return caseMetadata(params,"es")}
export default function CasePage({params}:{params:Promise<{slug:string}>}){return <CaseContent params={params}/> }
