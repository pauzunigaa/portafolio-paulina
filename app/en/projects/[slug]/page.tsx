import { CaseContent, caseParams, caseMetadata } from "../../../case";
export const generateStaticParams=caseParams;
export function generateMetadata({params}:{params:Promise<{slug:string}>}){return caseMetadata(params,"en")}
export default function EnglishCasePage({params}:{params:Promise<{slug:string}>}){return <CaseContent params={params} locale="en"/> }
