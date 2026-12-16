// 线上和本地共用校验与幂等业务逻辑。只持久化用户确认发送的内容。
async function receive(request,store,local=false){
 const reply=(message,status=200)=>Response.json(message,{status,headers:{'Cache-Control':'no-store'}})
 if(request.method!=='POST'||!request.headers.get('content-type')?.startsWith('application/json'))return reply({},405)
 if(request.headers.get('origin')!==new URL(request.url).origin)return reply({},403)
 if(Number(request.headers.get('content-length'))>6000)return reply({},413)
 let data;try{data=await request.json()}catch{return reply({},400)}
 if(!data||typeof data!=='object')return reply({},400)
 const {id,ref,topic,note}=data
 if(typeof id!=='string'||!/^[a-f0-9-]{36}$/i.test(id)||typeof note!=='string'||note.trim().length<5||note.length>900||typeof ref!=='string'||ref.length>200||typeof topic!=='string'||topic.length>50)return reply({},422)
 const receipt=id.slice(0,8).toUpperCase()
 const status=await store({id,ref,topic,note:note.trim(),time:Date.now()})
 if(status===429)return reply({},429)
 return reply({receipt,local})
}

import {DurableObject} from 'cloudflare:workers'
export class Reports extends DurableObject {
 constructor(ctx,env){super(ctx,env);this.sql=ctx.storage.sql
 this.sql.exec("CREATE TABLE IF NOT EXISTS feedback (id TEXT PRIMARY KEY, ref TEXT, topic TEXT, note TEXT, time INTEGER, status TEXT DEFAULT 'received')")}
 fetch(req){
 return receive(req,row=>{
 const {id,ref,topic,note,time}=row
 if(this.sql.exec('SELECT id FROM feedback WHERE id=?',id).toArray().length)return 200
 if(this.sql.exec('SELECT count(*) n FROM feedback WHERE time>?',time-60000).one().n>=45)return 429
 this.sql.exec('INSERT INTO feedback(id,ref,topic,note,time) VALUES (?,?,?,?,?)',id,ref,topic,note,time)
 return 201
 })
 }
}
export default {fetch(req,env){
 if(new URL(req.url).pathname!=='/api/feedback')return env.ASSETS.fetch(req)
 return env.REPORTS.getByName('editorial-inbox').fetch(req)
}}
