"use client";
import {useLocale} from "./LocaleContext";
import {localePath} from "@/lib/locale";
import {LanguageMenu} from "./LanguageMenu";

export default function LanguageSwitcher(){
 const locale=useLocale();
 return <LanguageMenu value={locale} onChange={next=>{
   const {pathname,search,hash}=window.location;
   window.location.assign(localePath(pathname+search+hash,next));
 }}/>;
}
