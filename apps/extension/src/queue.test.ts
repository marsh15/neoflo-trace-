import { describe,expect,it } from "vitest";
import type { InteractionEventV1 } from "@neoflo/shared";
import { mergeQueue } from "./queue";
const sessionId="b6462178-e0b1-4d55-bf49-fc56d667bde1";
function event(sequence:number,id=crypto.randomUUID()):InteractionEventV1{return{id,sessionId,sequence,occurredAt:new Date().toISOString(),type:"click",page:{origin:"https://erp.example",path:"/invoice"},valueCaptured:false}}
describe("offline queue",()=>{it("orders batches and deduplicates retry submissions",()=>{const first=event(1);const result=mergeQueue([first],[event(0),first,event(2)]);expect(result.map((item)=>item.sequence)).toEqual([0,1,2])});it("deduplicates a different ID with the same session sequence",()=>{expect(mergeQueue([event(4)],[event(4)])).toHaveLength(1)})});
