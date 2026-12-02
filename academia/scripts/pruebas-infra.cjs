require('dotenv/config');
const {spawn}=require('node:child_process');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const records=[];
async function scenario(port,env,request,status,code) {
  const child=spawn(process.execPath,['dist/index.js'],{env:{...process.env,NODE_ENV:'production',PORT:String(port),...env},stdio:['ignore','pipe','pipe'],windowsHide:true});
  let logs='';child.stdout.on('data',b=>logs+=b);child.stderr.on('data',b=>logs+=b);
  try {
    let ready=false;
    for(let i=0;i<60;i++){
      try{const r=await fetch('http://localhost:'+port+'/health');if(r.ok){ready=true;break;}}catch{}
      await new Promise(r=>setTimeout(r,200));
    }
    assert.ok(ready,'La instancia de prueba no inicio');
    const response=await fetch('http://localhost:'+port+request.url,request.options);
    const body=await response.json();
    assert.equal(response.status,status);assert.equal(body.error.code,code);assert.equal('stack' in body.error,false);
    records.push({prueba:code,status:response.status,body,sinStack:true});
    console.log('OK',code,response.status,'sin stack');
  } finally {child.kill();}
}
(async()=>{
 await scenario(3002,{JWT_SECRET:''},{url:'/auth-citas/login',options:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'ana@citas.test',password:'Clave123*'})}},500,'INTERNAL_ERROR');
 // Una instancia aislada usa un puerto de base cerrado; no apaga la base del usuario.
 await scenario(3003,{DATABASE_URL:'postgresql://prueba:prueba@127.0.0.1:1/prueba?connect_timeout=1'},{url:'/courses'},503,'DATABASE_UNAVAILABLE');
 const healthy=await fetch('http://localhost:3001/courses');assert.equal(healthy.status,200);
 records.push({prueba:'Instancia con conexion correcta',status:200});
 fs.mkdirSync('../docs/pruebas',{recursive:true});
 fs.writeFileSync('../docs/pruebas/resultado-infra.json',JSON.stringify({fecha:new Date().toISOString(),nota:'503 probado con conexion inaccesible en instancia aislada, sin apagar PostgreSQL.',resultados:records},null,2));
})().catch(e=>{console.error(e.message);process.exitCode=1;});
