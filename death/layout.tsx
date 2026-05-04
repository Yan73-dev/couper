import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Home from "./page";


export default function Yan(){
    return <>
    <html lang="en">
    <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Document</title>
    </head>
    <body>
        <Home/>
    </body>
    </html></>
}