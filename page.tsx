"use client"
import Image from "next/image";
import { useEffect } from "react";
import { useState } from "react";
import Link from "next/link";
import { resolve } from "path";
function io(ms:number) {
  return new Promise(resolve=>setTimeout(resolve,ms))
  
}
export default function Home() {
  const a = [3,1,44,43,8]
  const t = a.filter(e=>e%(1+1)==0)
  const [n,setn] = useState(false)
  useEffect(()=>{const h = setTimeout(()=>setn(true),3000)
  return alert(33)
  },[]
)
  
  return (
    <>
    {a.map((e,i) => (<div key={i}> {e} </div>))}
    {t.map((r,y)=><h1 key={y}>{r}</h1>)}
    <h1>eee</h1>
    <Link href={"death"} style={{color:"blue"}}>death</Link>
    {n && <h1>yyyy</h1>}
    <h1>666</h1>

    </>
  )
}
