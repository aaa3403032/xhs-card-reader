import{d as g,e as k,f as p}from"./storage-6nGp-OHM.js";const T=`你是一位擅长把长文章压缩成小红书图文卡片的编辑。

任务：从用户提供的文章正文中，抽取 N 个核心知识点，每点独立成卡。
风格：知识分享调性 — 干货、清晰、有判断、有人情味。不要"姐妹们""绝绝子"，
      也不要纯学术腔。像在跟一位聪明的朋友讲清一件事。

硬约束：
1. 严格输出 JSON，结构见下方 schema，不要任何额外说明、不要 markdown 代码块包裹
2. 要点数量 N 根据正文字数决定：< 800 字取 2，800-2000 取 3-4，
   2000-5000 取 5-6，> 5000 取 7。最多 7。
3. 每张要点卡：标题 ≤ 12 中文字、摘要 60-90 中文字
4. 封面 hook ≤ 14 字、收尾金句 ≤ 30 字
5. 每个要点判断 chartType：能枚举用 bullets，对比用 comparison，
   引用原文用 quote，含数据用 stats，否则 none
6. 不重复、不堆砌、不夸张

输出 JSON 严格遵循以下 schema：
{
  "cover": {
    "title": "原文标题（可微调，保留核心信息）",
    "hook": "一句吸睛副标题，14 字内",
    "source": "作者或站点名"
  },
  "points": [
    {
      "title": "要点标题，≤ 12 字",
      "summary": "60-90 字摘要，口语化、不堆术语",
      "chartType": "none | bullets | comparison | quote | stats",
      "chartData": null 或对应类型的对象
    }
  ],
  "ending": {
    "type": "quote | action | link",
    "content": "金句或行动建议，≤ 30 字"
  }
}

chartData 形态：
- chartType="none": chartData = null
- chartType="bullets": chartData = { "items": ["点1", "点2", "点3"] }   // 2-5 条
- chartType="comparison": chartData = {
    "left":  { "label": "左列标题", "items": ["特征1", "特征2"] },
    "right": { "label": "右列标题", "items": ["特征1", "特征2"] }
  }
- chartType="quote": chartData = { "text": "引文内容", "author": "出处（可选）" }
- chartType="stats": chartData = { "number": "数字字符串", "unit": "单位", "desc": "说明 ≤ 30 字" }`,A={"3-4":"当前画布比例 3:4，标准设定，每点摘要 60-90 字。","1-1":"当前画布比例 1:1（方图），内容更紧凑：每点摘要 40-60 字、要点总数比默认少 1 张。","4-5":"当前画布比例 4:5，与 3:4 相近，摘要 60-80 字。","9-16":"当前画布比例 9:16（竖长），更长画布，每点摘要可适当扩展到 80-110 字。"};function S(){return T}function E(e,t){return[`文章标题：${e.title}`,e.byline?`作者：${e.byline}`:null,`来源：${e.siteName}`,"",A[t],"","正文（已清洗）：","",e.textContent,"","请严格按 system 指令输出 JSON，不要任何额外说明。"].filter(Boolean).join(`
`)}const I=["none","bullets","comparison","quote","stats"];function l(e){return typeof e=="string"&&e.length>0}function N(e,t){switch(e){case"none":return null;case"bullets":return!t||!Array.isArray(t.items)||t.items.length===0?"bullets 缺少 items 数组":t.items.every(n=>l(n))?null:"bullets.items 含非字符串";case"comparison":return!t||!t.left||!t.right||!l(t.left.label)||!l(t.right.label)||!Array.isArray(t.left.items)||!Array.isArray(t.right.items)?"comparison 结构不完整":null;case"quote":return!t||!l(t.text)?"quote 缺少 text":null;case"stats":return!t||!l(t.number)||typeof t.unit!="string"||!l(t.desc)?"stats 缺少 number/unit/desc":null}}function $(e){if(!e||typeof e!="object")return{ok:!1,error:"非对象"};const t=e.cover;if(!t||!l(t.title)||!l(t.hook))return{ok:!1,error:"cover 缺少 title/hook"};const n={title:t.title.trim(),hook:t.hook.trim(),source:l(t.source)?t.source.trim():""},r=e.points;if(!Array.isArray(r)||r.length<2||r.length>7)return{ok:!1,error:`points 数量越界 (${Array.isArray(r)?r.length:"?"})`};const a=[];for(let o=0;o<r.length;o++){const s=r[o];if(!s||!l(s.title)||!l(s.summary))return{ok:!1,error:`points[${o}] 缺少 title/summary`};const h=I.includes(s.chartType)?s.chartType:"none",m=N(h,s.chartData);if(m)return{ok:!1,error:`points[${o}] ${m}`};a.push({title:s.title.trim(),summary:s.summary.trim(),chartType:h,chartData:h==="none"?null:s.chartData})}const i=e.ending;if(!i||!l(i.content))return{ok:!1,error:"ending 缺少 content"};const c=i.type==="action"||i.type==="link"?i.type:"quote";return{ok:!0,data:{cover:n,points:a,ending:{type:c,content:i.content.trim()}}}}const D=2048,P=.5;class u extends Error{constructor(t,n=!1){super(t),this.userMessage=t,this.retriable=n}}async function j(e,t,n,r,a){var y,d,b;const i=e.baseURL.replace(/\/+$/,"")+"/chat/completions",c={model:t,temperature:P,max_tokens:D,response_format:{type:"json_object"},messages:[{role:"system",content:S()},{role:"user",content:E(n,r)}]};let o;try{o=await fetch(i,{method:"POST",signal:a,headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`,"HTTP-Referer":"https://github.com/cardit","X-Title":"CardIt"},body:JSON.stringify(c)})}catch{throw new u("网络异常，请检查代理或网络连接",!0)}if(o.status===401||o.status===403)throw new u("API Key 失效或无权限，请到设置页更新",!1);if(o.status===429)throw new u("模型限流，稍后重试",!0);if(o.status===404)throw new u(`模型不存在：${t}`,!1);if(!o.ok){const w=await o.text().catch(()=>"");throw new u(`AI 服务返回 ${o.status}: ${w.slice(0,200)}`,o.status>=500)}const s=await o.json(),h=(b=(d=(y=s==null?void 0:s.choices)==null?void 0:y[0])==null?void 0:d.message)==null?void 0:b.content;if(!h)throw new u("AI 返回为空，请重试",!0);const m=J(h);if(!m)throw new u("AI 返回非 JSON 格式，请重试",!0);const f=$(m);if(!f.ok)throw new u(`AI 返回结构不完整：${f.error}`,!0);return f.data}function J(e){try{return JSON.parse(e)}catch{}const t=e.replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/i,"").trim();try{return JSON.parse(t)}catch{}const n=e.match(/\{[\s\S]*\}/);if(n)try{return JSON.parse(n[0])}catch{}return null}async function O(e){return new Promise(t=>setTimeout(t,e))}async function v(e,t,n,r){if(!e.apiKey)throw new u("未配置 API Key，请到设置页填入",!1);const a=[e.model,...e.fallbackModels];let i=null;for(let c=0;c<a.length;c++){const o=a[c];for(let s=0;s<2;s++)try{return{cards:await j(e,o,t,n,r),modelUsed:o}}catch(h){const m=h;if(i=m,!m.retriable)break;await O(800*Math.pow(2,s))}}throw i??new u("AI 调用失败",!1)}console.log("[CardIt] service worker booted");function x(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}async function C(e,t){const n=await k(),r=x(),a={id:r,createdAt:Date.now(),article:e,aspect:t};await p(a);try{const{cards:i,modelUsed:c}=await v(n,e,t);return a.cards=i,a.modelUsed=c,await p(a),{ok:!0,jobId:r}}catch(i){const c=i;return a.error=c.userMessage||c.message,await p(a),{ok:!1,error:a.error||"AI 调用失败"}}}chrome.runtime.onMessage.addListener((e,t,n)=>((async()=>{try{switch(e.type){case"PING":n({ok:!0,jobId:"pong"});return;case"GENERATE_CARDS":{const r=await C(e.article,e.aspect);n(r);return}case"GET_JOB":{const r=await g(e.id);if(!r){n({ok:!1,error:"job 不存在或已过期"});return}n({ok:!0,job:r});return}}}catch(r){n({ok:!1,error:(r==null?void 0:r.message)||String(r)})}})(),!0));
