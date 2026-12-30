// Exercise the offline page's picker and refresh logic without a browser dependency.
'use strict'
const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const html=fs.readFileSync(path.join(__dirname,'Boards.html'),'utf8')
const tick=()=>new Promise(resolve=>setImmediate(resolve))

function page(){
  let paints=0
  const elements=new Map()
  const element=()=>({
    children:[],
    set innerHTML(s){this.html=s},
    get innerHTML(){return this.html},
    get content(){
      return {querySelectorAll:tag=>tag==='script'
        ?[...this.html.matchAll(/<script>(.*?)<\/script>/gs)].map(m=>({textContent:m[1]})):[]}
    },
    append(el){this.children.push(el)},
    get childElementCount(){return this.children.length},
    get text(){return [this.textContent,...this.children.map(el=>el.text)].join(' ')},
    set text(value){this.textContent=value},
    replaceChildren(...items){this.children=this.options=items},
    removeAttribute(key){if(key==='srcdoc')this.html=''},
    click(){this.clicked=true}
  })
  function q(name){
    if(!elements.has(name))elements.set(name,element())
    return elements.get(name)
  }
  Object.defineProperty(q('iframe'),'srcdoc',{set(value){this.html=value;paints++}})
  let check
  const ctx={
    window:{},location:{},Option:function(text){this.text=text},
    document:{querySelector:q,createElement:element,addEventListener(){}},
    setInterval(fn,ms){check=fn;assert.equal(ms,3000)}
  }
  vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],ctx)
  async function pick(handle,button='#add'){
    ctx.window.showOpenFilePicker=async()=>[handle]
    await q(button).onclick()
    await tick()
  }
  return {q,ctx,pick,refresh:async()=>{check();await tick()},paints:()=>paints}
}
const board=(text,name='Brief.html')=>({name,getFile:async()=>({text})})

test('standalone, active HTML only, unchanged content retains the current view',async()=>{
  const {q,pick,refresh,paints,ctx}=page()
  let text='First',reads=0
  await refresh()
  assert.equal(paints(),0)
  await pick(board(()=>{reads++;return text}))
  assert.match(q('iframe').html,/First/)
  await refresh()
  assert.equal(paints(),1)
  text='Later'
  ctx.document.hidden=true
  await refresh()
  assert.equal(reads,2)
  ctx.document.hidden=false
  await refresh()
  assert.equal(paints(),2)
  assert.match(q('iframe').html,/Later/)
  await pick(board(()=>'source','brief.json'))
  assert.equal(paints(),2)
  assert.equal(q('#boards').options.length,1)
})
test('several games, optional studio, stale reads, missing and relocated files',async()=>{
  const {q,pick,refresh}=page()
  let resolve,broken=false
  await pick(board(()=>new Promise(done=>{resolve=done})))
  await pick(board(()=>{if(broken)throw Error('moved');return 'Second'}))
  resolve('Late arrival')
  await tick()
  assert.match(q('iframe').html,/Second/)
  q('#label').onchange({target:{value:'Harbor'}})
  broken=true
  await refresh()
  assert.equal(q('iframe').hidden,true)
  assert.match(q('#status').textContent,/Reselect/)
  broken=false
  await refresh()
  assert.equal(q('iframe').hidden,false)
  assert.match(q('iframe').html,/Second/)
  await pick(board(()=>'Moved'),'#replace')
  assert.match(q('#boards').options[1].text,/Harbor/)
  assert.match(q('iframe').html,/Moved/)
  await pick(board(()=>'Overview','Studio.html'))
  await pick(board(()=>'Flow','Flow.html'))
  assert.equal(q('#boards').options.length,4)
  q('#boards').selectedIndex=1
  q('#boards').onchange()
  await tick()
  assert.match(q('iframe').html,/Moved/)
  q('#remove').onclick()
  assert.equal(q('#boards').options.length,3)
})
test('manual file fallback never suggests that it watches or regenerates',async()=>{
  const {q,refresh,paints}=page()
  await q('#add').onclick()
  const input=q('#file')
  assert.ok(input.clicked)
  input.files=[{name:'Brief.html',text:async()=>'Manual'}]
  input.onchange()
  await tick()
  await refresh()
  assert.equal(paints(),1)
  assert.match(q('#status').textContent,/Snapshot only/)
  assert.match(html,/<iframe [^>]*sandbox=""/)
  assert.match(q('iframe').html,/default-src 'none'/)
})

test('script-built V1.4 boards use strict JSON only, with lists, maps and nested values',async()=>{
  const {q,pick,refresh,paints}=page()
  const script=data=>'<script>const data='+JSON.stringify(data)+';\nthrow Error("must not run")</script>'
  const overview=q('#overview')
  let content=script({date:'sample',projects:['Harbor'],jobs:[{id:'A1',stage:'review'}],assets:{crate:{title:'<b>Chest</b>'}}})
  await pick(board(()=>content,'Studio.html'))
  assert.match(overview.text,/Harbor.*A1.*review.*crate.*<b>Chest<\/b>/)
  const first=overview.children[0]
  await refresh()
  assert.equal(overview.children[0],first)
  content=script({date:'updated',projects:[],jobs:[],assets:{}})
  await refresh()
  assert.match(overview.text,/updated.*Jobs · 0/)
  await pick(board(()=>script({stamp:'R1',tools:{local:{name:'Tool A'}},flows:[{name:'Prop',steps:['Preview']}]}),'Flow.html'))
  assert.match(overview.text,/R1.*local.*Tool A.*Prop/)
  const flow=overview.children[2].children[1].children[1]
  flow.open=true;flow.ontoggle()
  assert.match(overview.text,/steps/)
  await pick(board(()=>'<script>const data = {"stamp":"R2","flows":[],"tools":["}; x"]}; throw Error("not executed")</script>','Flow.html'))
  assert.match(overview.text,/R2.*}; x/)
  assert.equal(paints(),0)
})
test('unrecognized data, duplicate declarations and expressions never execute or show a stale board',async()=>{
  const {q,pick}=page()
  const json='const data={"stamp":"now","tools":[],"flows":[]};'
  for(const src of ['const data={stamp:"bad"}',json+'\n'+json,'const data={};','const data={"stamp":eval("1")};']){
    await pick(board(()=>'<script>'+src+'</script>','Flow.html'))
    assert.match(q('#overview').text,/Unrecognized snapshot/)
    assert.match(q('#status').textContent,/Unsupported/)
  }
})
