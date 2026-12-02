require('dotenv/config');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const prisma = new PrismaClient();
const base = process.env.API_URL || 'http://localhost:3000';
const marker = `qa-${Date.now()}`;
const password = crypto.randomBytes(16).toString('hex');
const results = [];
const ids = { users: [], academia: [], especialidades: [], citas: [], courses: [] };
async function check(label, url, status, { method = 'GET', body, token, code, raw } = {}) {
  const response = await fetch(base + url, {
    method, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: raw !== undefined ? raw : body === undefined ? undefined : JSON.stringify(body)
  });
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;
  const ok = response.status === status && (!code || data?.error?.code === code);
  results.push({ prueba: label, esperado: status, obtenido: response.status, code: data?.error?.code, ok });
  console.log(`${ok ? 'OK' : 'FALLA'} ${label}: ${response.status}${data?.error?.code ? ' '+data.error.code : ''}`);
  assert.ok(ok, label);
  if (status >= 400) {
    assert.equal(typeof data.error.message, 'string');
    assert.equal('stack' in data.error, false, 'Las pruebas deben ejecutarse con NODE_ENV=production');
  }
  return data;
}
async function login(email, academic = false) {
  return (await check('Login '+(academic ? 'academico' : 'medico'), academic ? '/auth/login' : '/auth-citas/login', 200,
    { method: 'POST', body: { email, password } })).token;
}
async function main() {
  const spec = await check('Contrato OpenAPI', '/api-docs.json', 200);
  const expected = ['/auth/register','/auth/login','/auth/me','/auth-citas/register','/auth-citas/login','/auth-citas/me','/auth-citas/doctores'];
  for (const resource of ['courses','instructors','pacientes','doctores','especialidades','citas']) expected.push('/'+resource,'/'+resource+'/{id}');
  for (const key of expected) assert.ok(spec.paths[key], 'Falta documentar '+key);
  let operations=0;
  for (const [url, item] of Object.entries(spec.paths)) for (const [verb, op] of Object.entries(item)) {
    if (!['get','post','put','delete'].includes(verb)) continue;
    operations++;
    assert.ok(op.summary && op.tags && op.responses, `${verb} ${url}`);
  }
  assert.equal(operations, 39);
  function refs(value) {
    if (!value || typeof value !== 'object') return;
    if (value.$ref) {
      let target=spec;
      for (const part of value.$ref.slice(2).split('/')) target=target?.[part];
      assert.ok(target,'Referencia rota: '+value.$ref);
    }
    Object.values(value).forEach(refs);
  }
  refs(spec);
  for (const name of ['User','UsuarioCita','Paciente','Doctor','Cita']) assert.equal('password' in spec.components.schemas[name].properties,false);
  const ui = await fetch(base+'/api-docs/'); assert.equal(ui.status,200);
  await check('Salud', '/health',200);
  await check('Ruta inexistente','/no-existe',404,{code:'ROUTE_NOT_FOUND'});
  await check('JSON mal escrito','/auth-citas/login',400,{method:'POST',raw:'{',code:'INVALID_JSON'});
  const bad = await check('Multiples campos invalidos','/auth-citas/register',400,{method:'POST',body:{name:'A',email:'mal',password:'1',phone:''},code:'VALIDATION_ERROR'});
  assert.ok(bad.error.details.length>=2);
  await check('Token medico ausente','/citas',401,{code:'TOKEN_MISSING'});
  await check('Token medico falso','/citas',401,{token:'abc.def.ghi',code:'TOKEN_INVALID'});
  const admin=await prisma.usuarioCita.create({data:{name:marker,email:marker+'-admin@test.edu',password:await bcrypt.hash(password,10),role:'ADMIN'}});
  ids.users.push(admin.id);
  const a=await login(admin.email);
  const academic=await prisma.user.create({data:{name:marker,email:marker+'-acad@test.edu',password:await bcrypt.hash(password,10),role:'ADMIN'}});
  ids.academia.push(academic.id);
  const aa=await login(academic.email,true);
  await check('Token academico no sirve en citas','/citas',401,{token:aa,code:'TOKEN_INVALID'});
  await check('Token medico no sirve en academia','/auth/me',401,{token:a,code:'TOKEN_INVALID'});
  const esp=await check('Crear especialidad','/especialidades',201,{method:'POST',token:a,body:{name:marker,description:'Medicina de prueba'}}); ids.especialidades.push(esp.id);
  const patient=await check('Registro medico descarta ADMIN','/auth-citas/register',201,{method:'POST',body:{name:marker,email:marker+'-pac@test.edu',password,phone:'3001234567',role:'ADMIN'}}); ids.users.push(patient.id);
  assert.equal(patient.role,'PACIENTE'); assert.equal('password' in patient,false);
  const patient2=await check('Segundo paciente','/auth-citas/register',201,{method:'POST',body:{name:marker,email:marker+'-pac2@test.edu',password,phone:'3001234568'}});ids.users.push(patient2.id);
  const pt=await login(patient.email), pt2=await login(patient2.email);
  const p=await prisma.paciente.findUnique({where:{usuarioId:patient.id}});
  await check('Correo repetido','/auth-citas/register',409,{method:'POST',body:{name:marker,email:patient.email,password,phone:'1'},code:'EMAIL_TAKEN'});
  await check('Paciente no crea doctor','/auth-citas/doctores',403,{method:'POST',token:pt,body:{},code:'FORBIDDEN_ROLE'});
  const doctors=[];
  for(let i=0;i<2;i++) {
    const d=await check('Crear cuenta doctor '+i,'/auth-citas/doctores',201,{method:'POST',token:a,body:{name:marker,email:marker+'-doc'+i+'@test.edu',password,especialidadId:esp.id}});
    ids.users.push(d.id); doctors.push({user:d,token:await login(d.email),profile:await prisma.doctor.findUnique({where:{usuarioId:d.id}})});
  }
  const [d1,d2]=doctors;
  await check('Paciente no lee perfil ajeno','/pacientes/'+p.id,403,{token:pt2,code:'NOT_PATIENT_OWNER'});
  await check('Paciente modifica su perfil','/pacientes/'+p.id,200,{method:'PUT',token:pt,body:{name:'Paciente actualizado'}});
  await check('Cuenta sincronizada','/auth-citas/me',200,{token:pt}).then(u=>assert.equal(u.name,'Paciente actualizado'));
  await check('Doctor no modifica otro doctor','/doctores/'+d2.profile.id,403,{method:'PUT',token:d1.token,body:{name:'Otro'},code:'NOT_DOCTOR_OWNER'});
  await check('Doctor no administra especialidades','/especialidades/'+esp.id,403,{method:'PUT',token:d1.token,body:{name:'Cambio'},code:'FORBIDDEN_ROLE'});
  await check('ID invalido','/doctores/abc',400,{code:'VALIDATION_ERROR'});
  await check('Actualizacion vacia','/doctores/'+d1.profile.id,400,{method:'PUT',token:d1.token,body:{},code:'VALIDATION_ERROR'});
  await check('Recurso inexistente','/doctores/2147483647',404,{code:'DOCTOR_NOT_FOUND'});
  await check('Relacion invalida','/doctores',409,{method:'POST',token:a,body:{name:marker,email:marker+'-orphan@test.edu',especialidadId:2147483647},code:'RELATION_CONFLICT'});
  const fechaHora=new Date(Date.now()+86400000).toISOString();
  const cita=await check('Doctor crea cita a su nombre','/citas',201,{method:'POST',token:d1.token,body:{pacienteId:p.id,doctorId:d2.profile.id,fechaHora}}); ids.citas.push(cita.id);
  assert.equal(cita.doctorId,d1.profile.id);
  await check('Horario duplicado','/citas',409,{method:'POST',token:d1.token,body:{pacienteId:p.id,fechaHora},code:'CITA_SLOT_TAKEN'});
  await check('Paciente no crea citas','/citas',403,{method:'POST',token:pt,body:{pacienteId:p.id,fechaHora},code:'FORBIDDEN_ROLE'});
  await check('Paciente ve su cita','/citas/'+cita.id,200,{token:pt});
  await check('Otro paciente no ve cita','/citas/'+cita.id,403,{token:pt2,code:'NOT_CITA_OWNER'});
  await check('Lista filtrada de otro doctor','/citas',200,{token:d2.token}).then(items=>assert.ok(!items.some(c=>c.id===cita.id)));
  await check('Otro doctor no edita cita','/citas/'+cita.id,403,{method:'PUT',token:d2.token,body:{status:'COMPLETADA'},code:'NOT_CITA_OWNER'});
  await check('Otro doctor no elimina cita','/citas/'+cita.id,403,{method:'DELETE',token:d2.token,code:'NOT_CITA_OWNER'});
  await check('Doctor atiende paciente','/pacientes/'+p.id,200,{token:d1.token});
  await check('Dueño edita cita','/citas/'+cita.id,200,{method:'PUT',token:d1.token,body:{status:'COMPLETADA'}});
  await check('No eliminar especialidad con doctores','/especialidades/'+esp.id,409,{method:'DELETE',token:a,code:'RELATION_CONFLICT'});
  await check('No eliminar paciente con citas','/pacientes/'+p.id,409,{method:'DELETE',token:a,code:'RELATION_CONFLICT'});
  await check('Dueño elimina cita','/citas/'+cita.id,204,{method:'DELETE',token:d1.token});
  await check('Cita eliminada','/citas/'+cita.id,404,{token:a,code:'CITA_NOT_FOUND'});
  const course=await check('Academia convierte capacity texto','/courses',201,{method:'POST',token:aa,body:{title:marker,capacity:'30'}}); ids.courses.push(course.id);assert.equal(course.capacity,30);
  await check('Academia capacity invalida','/courses',400,{method:'POST',token:aa,body:{title:marker,capacity:'abc'},code:'VALIDATION_ERROR'});
  await check('Academia correo invalido','/auth/register',400,{method:'POST',body:{name:'Ana',email:'mal',password},code:'VALIDATION_ERROR'});
  console.log(`Verificadas ${results.length} respuestas HTTP y 39 operaciones documentadas.`);
}
main().catch(error=>{ console.error(error.message);process.exitCode=1; }).finally(async()=>{
  try {
    await prisma.cita.deleteMany({where:{id:{in:ids.citas}}});
    await prisma.course.deleteMany({where:{id:{in:ids.courses}}});
    await prisma.doctor.deleteMany({where:{usuarioId:{in:ids.users}}});
    await prisma.paciente.deleteMany({where:{usuarioId:{in:ids.users}}});
    await prisma.usuarioCita.deleteMany({where:{id:{in:ids.users}}});
    await prisma.user.deleteMany({where:{id:{in:ids.academia}}});
    await prisma.especialidad.deleteMany({where:{id:{in:ids.especialidades}}});
    const dir=path.resolve(__dirname,'../../docs/pruebas');fs.mkdirSync(dir,{recursive:true});
    fs.writeFileSync(path.join(dir,'resultado-api.json'),JSON.stringify({fecha:new Date().toISOString(),base,resultados:results},null,2));
  } finally { await prisma.$disconnect(); }
});
