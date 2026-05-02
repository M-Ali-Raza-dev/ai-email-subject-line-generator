function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1500);}
function copy(text){navigator.clipboard.writeText(text).then(()=>toast('Copied!'));}
const TEMPLATES = {
  Professional: ['Quick question about {x}','{x} â€” quick idea','{x} on your radar?','Re: {x}','{x} for {company}?'],
  Curious: ['Did you know this about {x}?','What if {x}?','Why aren''t more people doing {x}?','{x}: 3 questions'],
  Casual: ['Hey â€” about {x}','{x} (real quick)','Just thinking about {x}','Random {x} idea'],
  Urgent: ['Last chance: {x}','{x} closes soon','Don''t miss this {x} window','24h left on {x}'],
  Friendly: ['{x}, made simple','A little gift: {x}','You''ll love this {x} idea','Saw this and thought of {x}']
};
document.getElementById('go').onclick = () => {
  const topic = document.getElementById('topic').value.trim();
  if(!topic) return toast('Enter a topic');
  const tone = document.getElementById('tone').value;
  const count = +document.getElementById('count').value;
  const pool = TEMPLATES[tone];
  const x = topic.length > 40 ? topic.split(' ').slice(0,5).join(' ') : topic;
  const out = [];
  for(let i=0;i<count;i++){ out.push(pool[i % pool.length].replace(/\{x\}/g,x).replace(/\{company\}/g,'your team')); }
  document.getElementById('out').innerHTML = out.map(s=><div class="output-item"><span>\</span><button onclick="copy('\')">Copy</button></div>).join('');
};