"use client";
import Alert from "@/components/ui/Alert";
import { subscribeNotifications, type Message } from "@/lib/notifications";
import { useEffect, useState } from "react";
function Notice({item,dismiss}:{item:Message;dismiss:()=>void}){useEffect(()=>{const timer=setTimeout(dismiss,item.kind==="error"?10000:6000);return()=>clearTimeout(timer);},[dismiss,item.kind]);return <Alert kind={item.kind} message={item.message} onDismiss={dismiss} />;}
export default function Notifications(){const[messages,setMessages]=useState<Message[]>([]);useEffect(()=>subscribeNotifications(message=>setMessages(previous=>[...previous.slice(-3),message])),[]);return <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3" aria-label="Notifications">{messages.map(item=><Notice key={item.id} item={item} dismiss={()=>setMessages(previous=>previous.filter(message=>message.id!==item.id))} />)}</div>;}
