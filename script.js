
document.addEventListener('DOMContentLoaded', () => {
  const firstNav = document.querySelector('[data-topic="intro"]');
  showTopic('intro', firstNav);
});

// ═══════════════════════════════════════════════
// PARTICLES INIT
// ═══════════════════════════════════════════════
(function(){
  const container = document.getElementById('particles');
  const colors = ['#00d4ff','#00ff88','#bf00ff','#ffd700'];
  for(let i=0;i<30;i++){
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random()*100+'%';
    p.style.animationDuration = (8+Math.random()*15)+'s';
    p.style.animationDelay = (Math.random()*15)+'s';
    p.style.background = colors[Math.floor(Math.random()*colors.length)];
    p.style.width = p.style.height = (1+Math.random()*2)+'px';
    container.appendChild(p);
  }
})();

// ═══════════════════════════════════════════════
// TOPIC ORDER (for prev/next)
// ═══════════════════════════════════════════════
const topicOrder = ['intro','program','dialogs','memory','operators','decision','ifelse','while','counter','switch','dowhile','breakcontinue','funcmodules','userfunc','funcdef','scope','globalfunc','recursion','arrayintro','arraydecl','refparams','arrayfunc','multidim','eventreg','eventhandlers','eventbubbling','objintro','mathobj','stringobj','dateobj','boolnum','docwin','cookies'];

// ═══════════════════════════════════════════════
// HELPER: build nav buttons
// ═══════════════════════════════════════════════
function navButtons(id){
  const idx = topicOrder.indexOf(id);
  const prev = idx > 0 ? topicOrder[idx-1] : null;
  const next = idx < topicOrder.length-1 ? topicOrder[idx+1] : null;
  return `<div class="nav-bottom">
    ${prev ? `<button class="nav-btn nav-btn-prev" onclick="showTopic('${prev}',null)">← ${navLabel(prev)}</button>` : '<div></div>'}
    ${next ? `<button class="nav-btn nav-btn-next" onclick="showTopic('${next}',null)">${navLabel(next)} →</button>` : ''}
  </div>`;
}
function navLabel(id){ const el = document.querySelector(`[data-topic="${id}"]`); return el ? el.textContent.trim() : id; }

// helper: make a code block with header
function codeBlock(lang, html){
  const cols = {'JavaScript':'#ff5f57','JS':'#ff5f57','HTML':'#28c840','CSS':'#ffbd2e'};
  const c = cols[lang]||'#00d4ff';
  return `<div class="code-wrap">
    <div class="code-header">
      <div class="code-dots">
        <div class="code-dot" style="background:#ff5f57"></div>
        <div class="code-dot" style="background:#ffbd2e"></div>
        <div class="code-dot" style="background:#28c840"></div>
      </div>
      <div class="code-lang">${lang}</div>
      <button class="copy-btn" onclick="copyCode(this)">copy</button>
    </div>
    <pre>${html}</pre>
  </div>`;
}

function copyCode(btn){
  const pre = btn.closest('.code-wrap').querySelector('pre');
  navigator.clipboard.writeText(pre.innerText).then(()=>{
    btn.textContent='✓ copied'; btn.style.color='var(--neon-green)';
    setTimeout(()=>{ btn.textContent='copy'; btn.style.color=''; }, 1500);
  });
}

// ═══════════════════════════════════════════════
// TOPICS CONTENT
// ═══════════════════════════════════════════════
const topics = {};

// ------- INTRO -------
topics.intro = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Introduction to JavaScript</div>
  <div class="topic-meta">
    <span class="badge badge-blue">Unit 1</span>
    <span class="badge badge-green">Foundation</span>
    <span class="badge badge-gold">Telugu-English</span>
  </div>
</div>

<div class="section">
  <div class="section-title">JavaScript అంటే ఏమిటి?</div>
  <div class="section-body">
    <p>JavaScript (JS) ఒక <strong>scripting language</strong> — ఇది browser లో directly run అవుతుంది. మన HTML page ని dynamic గా, interactive గా చేయడానికి వాడతారు.</p>
    <p><em>Imagine చేయండి:</em> మీరు Swiggy app open చేసి "Add to Cart" click చేస్తారు — page reload కాకుండా cart count update అవుతుంది. ఇది JavaScript magic! 🎯</p>
  </div>
</div>

<div class="analogy-box">
  <div class="analogy-part" style="background:rgba(255,87,51,0.08); border-right:1px solid rgba(0,212,255,0.08)">
    <span class="analogy-icon">🏗</span>
    <div class="analogy-name" style="color:#ff7b72">HTML</div>
    <div class="analogy-desc">Building Structure — walls, roof, doors</div>
  </div>
  <div class="analogy-part" style="background:rgba(0,212,255,0.06); border-right:1px solid rgba(0,212,255,0.08)">
    <span class="analogy-icon">🎨</span>
    <div class="analogy-name" style="color:var(--neon-blue)">CSS</div>
    <div class="analogy-desc">Decoration — paint, furniture, style</div>
  </div>
  <div class="analogy-part" style="background:rgba(255,215,0,0.06)">
    <span class="analogy-icon">⚡</span>
    <div class="analogy-name" style="color:var(--neon-gold)">JavaScript</div>
    <div class="analogy-desc">Electricity & Plumbing — functionality!</div>
  </div>
</div>

<div class="section">
  <div class="section-title">JavaScript Features</div>
  <div class="concept-grid">
    <div class="concept-card">
      <div class="concept-card-icon">🌐</div>
      <div class="concept-card-title">Client-Side</div>
      <div class="concept-card-body">Browser లో run అవుతుంది — server అవసరం లేదు. Instant response!</div>
    </div>
    <div class="concept-card">
      <div class="concept-card-icon">📖</div>
      <div class="concept-card-title">Interpreted</div>
      <div class="concept-card-body">Compile అక్కరలేదు — browser line by line read చేస్తుంది</div>
    </div>
    <div class="concept-card">
      <div class="concept-card-icon">🔤</div>
      <div class="concept-card-title">Case Sensitive</div>
      <div class="concept-card-body"><code>name</code> vs <code>Name</code> — different variables గా treat అవుతాయి</div>
    </div>
    <div class="concept-card">
      <div class="concept-card-icon">⚡</div>
      <div class="concept-card-title">Event-Driven</div>
      <div class="concept-card-body">Click, type, hover — user actions కి respond చేస్తుంది</div>
    </div>
    <div class="concept-card">
      <div class="concept-card-icon">📦</div>
      <div class="concept-card-title">Object-Based</div>
      <div class="concept-card-body">Math, String, Date — built-in objects తో powerful operations</div>
    </div>
    <div class="concept-card">
      <div class="concept-card-icon">🔀</div>
      <div class="concept-card-title">Platform Independent</div>
      <div class="concept-card-body">Windows, Mac, Mobile — అన్నింటిలో పని చేస్తుంది</div>
    </div>
  </div>
</div>

<div class="section">
  <div class="section-title">JavaScript ఎక్కడ రాయాలి?</div>
  ${codeBlock('HTML',`<span class="cm">&lt;!-- Method 1: Internal Script --&gt;</span>
&lt;<span class="kw">html</span>&gt;
&lt;<span class="kw">body</span>&gt;
  &lt;<span class="kw">h1</span>&gt;My Page&lt;/<span class="kw">h1</span>&gt;
  &lt;<span class="kw">script</span>&gt;
    <span class="builtin">alert</span>(<span class="str">"Namaste World!"</span>);
    <span class="builtin">console</span>.log(<span class="str">"Hello from JavaScript!"</span>);
  &lt;/<span class="kw">script</span>&gt;
&lt;/<span class="kw">body</span>&gt;
&lt;/<span class="kw">html</span>&gt;

<span class="cm">&lt;!-- Method 2: External File (Best Practice) --&gt;</span>
&lt;<span class="kw">script</span> src=<span class="str">"myScript.js"</span>&gt;&lt;/<span class="kw">script</span>&gt;

<span class="cm">&lt;!-- Method 3: Inline (avoid) --&gt;</span>
&lt;<span class="kw">button</span> onclick=<span class="str">"alert('Clicked!')"</span>&gt;Click Me&lt;/<span class="kw">button</span>&gt;`)}
  <div class="box box-tip"><div class="box-label">💡 Best Practice</div>&lt;script&gt; tag ని &lt;/body&gt; కి ముందు రాయండి — page fast గా load అవుతుంది. HTML parse అయిన తర్వాత JS execute అవుతుంది, so no blocking!</div>
</div>

<div class="section">
  <div class="section-title">JavaScript History Timeline</div>
  <div class="timeline">
    <div class="timeline-item"><div class="timeline-year">1995</div><div class="timeline-text">Brendan Eich (Netscape) 10 రోజుల్లో JavaScript create చేశాడు — initially "Mocha" అని పిలిచారు</div></div>
    <div class="timeline-item"><div class="timeline-year">1997</div><div class="timeline-text">ECMAScript standard గా become అయింది — international standard!</div></div>
    <div class="timeline-item"><div class="timeline-year">2009</div><div class="timeline-text">Node.js తో server-side కూడా JavaScript run అవడం మొదలు అయింది</div></div>
    <div class="timeline-item"><div class="timeline-year">2015 (ES6)</div><div class="timeline-text">Modern features — <code>let</code>, <code>const</code>, arrow functions, classes add అయ్యాయి</div></div>
    <div class="timeline-item"><div class="timeline-year">Today</div><div class="timeline-text">World's most popular programming language — 98% websites use JS!</div></div>
  </div>
</div>

<div class="box box-real"><div class="box-label">🌍 Real World Example</div>Swiggy లో food order చేసేటప్పుడు — "Add to Cart" click చేస్తే page reload కాకుండా cart count update అవుతుంది. Location map real-time update, delivery tracking, payment processing — ఇవన్నీ JavaScript చేస్తుంది!</div>

${navButtons('intro')}`;

// ------- SIMPLE PROGRAM -------
topics.program = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Simple Program in JavaScript</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 1</span><span class="badge badge-green">Basics</span></div>
</div>

<div class="section">
  <div class="section-title">Output Methods — Output ఎలా చూపించాలి?</div>
  ${codeBlock('JavaScript',`<span class="cm">// Method 1: Console లో (Developer Tools)</span>
<span class="builtin">console</span>.log(<span class="str">"Hello, World!"</span>);        <span class="cm">// Most used!</span>
<span class="builtin">console</span>.warn(<span class="str">"Warning message"</span>);     <span class="cm">// Yellow warning</span>
<span class="builtin">console</span>.error(<span class="str">"Error occurred!"</span>);    <span class="cm">// Red error</span>

<span class="cm">// Method 2: Webpage మీద write</span>
<span class="builtin">document</span>.write(<span class="str">"&lt;h2&gt;Hello World!&lt;/h2&gt;"</span>);

<span class="cm">// Method 3: Popup Alert</span>
<span class="builtin">alert</span>(<span class="str">"Welcome!"</span>);`)}
</div>

<div class="section">
  <div class="section-title">Variables — var, let, const</div>
  <div class="section-body"><p>Variable అనేది data store చేయడానికి ఒక container — computer memory లో ఒక labeled box లా imagine చేయండి.</p></div>

  <div class="memory-visual">
    <div class="memory-cell"><div class="mem-addr">0x001</div><div class="mem-val">"Ravi"</div><div class="mem-name">studentName</div></div>
    <div class="memory-cell"><div class="mem-addr">0x002</div><div class="mem-val">20</div><div class="mem-name">age</div></div>
    <div class="memory-cell"><div class="mem-addr">0x003</div><div class="mem-val">"JNTU"</div><div class="mem-name">college</div></div>
    <div class="memory-cell"><div class="mem-addr">0x004</div><div class="mem-val">true</div><div class="mem-name">isStudent</div></div>
  </div>

  ${codeBlock('JavaScript',`<span class="kw">var</span> studentName = <span class="str">"Ravi Kumar"</span>;   <span class="cm">// Old way — function scoped</span>
<span class="kw">let</span> age = <span class="num">20</span>;                    <span class="cm">// Modern — block scoped, changeable</span>
<span class="kw">const</span> college = <span class="str">"JNTU Kakinada"</span>; <span class="cm">// Constant — cannot change!</span>

<span class="builtin">console</span>.log(<span class="str">"Student: "</span> + studentName);
<span class="builtin">console</span>.log(<span class="str">\`Age: \${age} years\`</span>); <span class="cm">// Template literal</span>`)}
</div>

<div class="section">
  <div class="section-title">var vs let vs const తేడా</div>
  <div class="table-wrap"><table>
    <tr><th>Feature</th><th>var</th><th>let</th><th>const</th></tr>
    <tr><td>Scope</td><td>Function scoped</td><td>Block scoped</td><td>Block scoped</td></tr>
    <tr><td>Redeclare</td><td>✅ Yes</td><td>❌ No</td><td>❌ No</td></tr>
    <tr><td>Reassign</td><td>✅ Yes</td><td>✅ Yes</td><td>❌ No</td></tr>
    <tr><td>Hoisting</td><td>Hoisted (undefined)</td><td>TDZ error</td><td>TDZ error</td></tr>
    <tr><td>Use when</td><td>Avoid</td><td>Value changes</td><td>Value fixed</td></tr>
  </table></div>
</div>

<div class="section">
  <div class="section-title">Live Demo — Try It!</div>
  <div class="interactive-demo">
    <p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;">Name enter చేసి greet button click చేయండి:</p>
    <input id="demoName" type="text" placeholder="మీ పేరు enter చేయండి..." style="padding:8px 12px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:13px;width:220px;outline:none;font-family:Inter,sans-serif">
    <button class="demo-btn" onclick="demoGreet()"><span>▶ Run Greet</span></button>
    <button class="demo-btn green-btn" onclick="demoVar()"><span>▶ var vs let</span></button>
    <div class="demo-output" id="demoOut">// Output ఇక్కడ కనిపిస్తుంది...</div>
  </div>
</div>

<div class="box box-real"><div class="box-label">🌍 Real World</div>Banking app లో: account balance (<code>let balance = 5000</code>) — transaction తర్వాత change అవుతుంది కాబట్టి <code>let</code>. Bank name (<code>const bankName = "SBI"</code>) — never changes కాబట్టి <code>const</code>. Loan interest rate (<code>const RATE = 0.07</code>) — fixed!</div>

${navButtons('program')}`;

// ------- DIALOGS -------
topics.dialogs = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Prompt, Alert & Confirm Dialog Boxes</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 1</span><span class="badge badge-purple">Interactive</span></div>
</div>

<div class="section">
  <div class="section-title">మూడు రకాల Dialog Boxes</div>
  <div class="concept-grid">
    <div class="concept-card" style="border-color:rgba(255,215,0,0.2)">
      <div class="concept-card-icon">⚠️</div>
      <div class="concept-card-title" style="color:var(--neon-gold)">alert()</div>
      <div class="concept-card-body">User కి message చూపించడం. OK button మాత్రమే. Returns: undefined</div>
    </div>
    <div class="concept-card" style="border-color:rgba(0,212,255,0.2)">
      <div class="concept-card-icon">📝</div>
      <div class="concept-card-title">prompt()</div>
      <div class="concept-card-body">User దగ్గర input తీసుకోవడం. Text field + OK/Cancel. Returns: string or null</div>
    </div>
    <div class="concept-card" style="border-color:rgba(0,255,136,0.2)">
      <div class="concept-card-icon">❓</div>
      <div class="concept-card-title" style="color:var(--neon-green)">confirm()</div>
      <div class="concept-card-body">Yes/No question అడగడం. OK/Cancel buttons. Returns: true or false</div>
    </div>
  </div>
</div>

<div class="section">
  <div class="section-title">Code Examples</div>
  ${codeBlock('JavaScript',`<span class="cm">// 1. alert() — Simple message box</span>
<span class="builtin">alert</span>(<span class="str">"Welcome to our website! 🎉"</span>);

<span class="cm">// 2. prompt() — User నుండి input తీసుకోవడం</span>
<span class="kw">let</span> userName = <span class="builtin">prompt</span>(<span class="str">"మీ పేరు ఏమిటి?"</span>, <span class="str">"Guest"</span>); <span class="cm">// 2nd arg = default</span>
<span class="builtin">alert</span>(<span class="str">"నమస్కారం, "</span> + userName + <span class="str">"! 🙏"</span>);

<span class="cm">// 3. confirm() — Yes/No</span>
<span class="kw">let</span> answer = <span class="builtin">confirm</span>(<span class="str">"Account delete చేయాలా? ⚠️"</span>);
<span class="kw">if</span> (answer) {
  <span class="builtin">alert</span>(<span class="str">"Account deleted! 🗑"</span>);
} <span class="kw">else</span> {
  <span class="builtin">alert</span>(<span class="str">"Cancel చేసారు. Account safe! ✅"</span>);
}

<span class="cm">// prompt with number input</span>
<span class="kw">let</span> num = <span class="builtin">parseInt</span>(<span class="builtin">prompt</span>(<span class="str">"Number enter చేయండి:"</span>));
<span class="kw">if</span> (!<span class="builtin">isNaN</span>(num)) {
  <span class="builtin">alert</span>(<span class="str">"Square of "</span> + num + <span class="str">" = "</span> + (num * num));
}`)}
</div>

<div class="section">
  <div class="section-title">Live Interactive Demo</div>
  <div class="interactive-demo">
    <button class="demo-btn" onclick="demoAlert()"><span>⚠️ Alert Demo</span></button>
    <button class="demo-btn green-btn" onclick="demoPrompt()"><span>📝 Prompt Demo</span></button>
    <button class="demo-btn purple-btn" onclick="demoConfirm()"><span>❓ Confirm Demo</span></button>
    <div class="demo-output" id="dialogOut">// Click any button to see dialog demo...</div>
  </div>
</div>

<div class="box box-warn"><div class="box-label">⚠️ Note</div>Modern websites తక్కువగా alert/prompt వాడతాయి — user experience interrupt అవుతుంది, ugly గా ఉంటాయి. Custom HTML modals (Bootstrap, SweetAlert2) better alternatives. కానీ learning కి ఇవి perfect!</div>

<div class="box box-real"><div class="box-label">🌍 Real World</div>YouTube లో account delete చేయాలంటే <code>confirm("Are you sure?")</code> వంటి custom popup వస్తుంది. Gmail sign-out, WhatsApp chat delete — అన్నీ confirm pattern follow చేస్తాయి. ATM లో "Proceed? YES/NO" — ఇది confirm() concept!</div>

${navButtons('dialogs')}`;

// ------- MEMORY -------
topics.memory = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Memory Concepts in JavaScript</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 1</span><span class="badge badge-purple">Core Concept</span></div>
</div>

<div class="section">
  <div class="section-title">Data Types — రెండు Categories</div>
  <div class="compare-grid">
    <div class="compare-card good">
      <div class="compare-label">Primitive Types (Stack Memory)</div>
      <div style="font-size:13px;color:#a0e8c0;line-height:1.8">
        • <code>Number</code> — 42, 3.14<br>
        • <code>String</code> — "Hello"<br>
        • <code>Boolean</code> — true, false<br>
        • <code>null</code> — intentionally empty<br>
        • <code>undefined</code> — not assigned<br>
        • <code>Symbol</code> — unique identifier
      </div>
    </div>
    <div class="compare-card bad" style="background:rgba(0,212,255,0.04);border-color:rgba(0,212,255,0.2)">
      <div class="compare-label" style="color:var(--neon-blue)">Reference Types (Heap Memory)</div>
      <div style="font-size:13px;color:#90c0e0;line-height:1.8">
        • <code>Object</code> — {name: "Ravi"}<br>
        • <code>Array</code> — [1, 2, 3]<br>
        • <code>Function</code> — function(){}<br>
        • <code>Date</code> — new Date()<br>
        • <code>RegExp</code> — /pattern/
      </div>
    </div>
  </div>
</div>

<div class="section">
  <div class="section-title">typeof Operator తో Type Check</div>
  ${codeBlock('JavaScript',`<span class="kw">let</span> num = <span class="num">42</span>;
<span class="kw">let</span> name = <span class="str">"Lakshmi"</span>;
<span class="kw">let</span> isStudent = <span class="kw">true</span>;
<span class="kw">let</span> empty = <span class="kw">null</span>;
<span class="kw">let</span> notDefined;

<span class="builtin">console</span>.log(<span class="kw">typeof</span> num);        <span class="cm">// "number"</span>
<span class="builtin">console</span>.log(<span class="kw">typeof</span> name);       <span class="cm">// "string"</span>
<span class="builtin">console</span>.log(<span class="kw">typeof</span> isStudent);   <span class="cm">// "boolean"</span>
<span class="builtin">console</span>.log(<span class="kw">typeof</span> empty);       <span class="cm">// "object" ← JS bug!</span>
<span class="builtin">console</span>.log(<span class="kw">typeof</span> notDefined);  <span class="cm">// "undefined"</span>
<span class="builtin">console</span>.log(<span class="kw">typeof</span> []);          <span class="cm">// "object"</span>
<span class="builtin">console</span>.log(<span class="kw">typeof</span> {});          <span class="cm">// "object"</span>

<span class="cm">// Type Conversion</span>
<span class="builtin">Number</span>(<span class="str">"42"</span>);    <span class="cm">// 42 — string → number</span>
<span class="builtin">String</span>(<span class="num">42</span>);      <span class="cm">// "42" — number → string</span>
<span class="builtin">Boolean</span>(<span class="num">0</span>);      <span class="cm">// false (falsy value)</span>
<span class="builtin">Boolean</span>(<span class="str">""</span>);     <span class="cm">// false (falsy)</span>
<span class="builtin">Boolean</span>(<span class="str">"hi"</span>);   <span class="cm">// true (truthy)</span>
<span class="builtin">Boolean</span>([]);      <span class="cm">// true (empty array = truthy!)</span>`)}
</div>

<div class="section">
  <div class="section-title">Falsy vs Truthy Values</div>
  <div class="two-col">
    <div class="box box-warn" style="margin:0"><div class="box-label">❌ Falsy Values (6 only!)</div><code>false</code>, <code>0</code>, <code>""</code>, <code>null</code>, <code>undefined</code>, <code>NaN</code></div>
    <div class="box box-tip" style="margin:0"><div class="box-label">✅ Truthy Values</div>Everything else — <code>"0"</code>, <code>[]</code>, <code>{}</code>, <code>1</code>, <code>"false"</code></div>
  </div>
</div>

<div class="section">
  <div class="section-title">Interactive Type Checker</div>
  <div class="interactive-demo">
    <input id="typeInput" type="text" placeholder="Value enter చేయండి (e.g. 42, true, hello)..." style="padding:8px 12px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:13px;width:280px;outline:none;font-family:Inter,sans-serif">
    <button class="demo-btn" onclick="checkType()"><span>Check Type</span></button>
    <div class="demo-output" id="typeOut">// Type information ఇక్కడ కనిపిస్తుంది...</div>
  </div>
</div>

<div class="box box-real"><div class="box-label">🌍 Real World</div>Flipkart product: price (<code>number</code>), name (<code>string</code>), inStock (<code>boolean</code>), discount (<code>null</code> = no discount). Form inputs always <code>string</code> గా వస్తాయి — so always convert: <code>Number(prompt("Price?"))</code>. Payment amount check: <code>if(isNaN(amount))</code> → invalid!</div>

${navButtons('memory')}`;

// ------- OPERATORS -------
topics.operators = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">JavaScript Operators</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 1</span><span class="badge badge-green">Mathematics</span></div>
</div>

<div class="section">
  <div class="section-title">Arithmetic Operators</div>
  ${codeBlock('JavaScript',`<span class="kw">let</span> a = <span class="num">10</span>, b = <span class="num">3</span>;

<span class="builtin">console</span>.log(a + b);   <span class="cm">// 13  — Addition</span>
<span class="builtin">console</span>.log(a - b);   <span class="cm">// 7   — Subtraction</span>
<span class="builtin">console</span>.log(a * b);   <span class="cm">// 30  — Multiplication</span>
<span class="builtin">console</span>.log(a / b);   <span class="cm">// 3.33 — Division</span>
<span class="builtin">console</span>.log(a % b);   <span class="cm">// 1   — Modulus (remainder 10÷3=1)</span>
<span class="builtin">console</span>.log(a ** b);  <span class="cm">// 1000 — Exponent (10³)</span>

<span class="cm">// Increment / Decrement</span>
<span class="kw">let</span> x = <span class="num">5</span>;
<span class="builtin">console</span>.log(x++); <span class="cm">// 5 (use first, then increment → x=6)</span>
<span class="builtin">console</span>.log(++x); <span class="cm">// 7 (increment first, then use)</span>
<span class="builtin">console</span>.log(x--); <span class="cm">// 7 (use first, then decrement → x=6)</span>`)}
</div>

<div class="section">
  <div class="section-title">Comparison Operators</div>
  ${codeBlock('JavaScript',`<span class="cm">// == vs === (VERY IMPORTANT!)</span>
<span class="num">5</span> == <span class="str">"5"</span>   <span class="cm">// true  — loose, type convert చేస్తుంది</span>
<span class="num">5</span> === <span class="str">"5"</span>  <span class="cm">// false — strict, value + type both check</span>
<span class="num">5</span> != <span class="num">3</span>    <span class="cm">// true</span>
<span class="num">5</span> !== <span class="str">"5"</span>  <span class="cm">// true  — strict not equal</span>
<span class="num">5</span> > <span class="num">3</span>      <span class="cm">// true</span>
<span class="num">5</span> >= <span class="num">5</span>     <span class="cm">// true</span>
<span class="num">3</span> < <span class="num">5</span>      <span class="cm">// true</span>
<span class="num">3</span> <= <span class="num">3</span>     <span class="cm">// true</span>`)}
</div>

<div class="section">
  <div class="section-title">Logical Operators</div>
  ${codeBlock('JavaScript',`<span class="cm">// && — AND (రెండూ true అయితేనే true)</span>
<span class="kw">true</span> && <span class="kw">true</span>   <span class="cm">// true</span>
<span class="kw">true</span> && <span class="kw">false</span>  <span class="cm">// false</span>
<span class="kw">false</span> && <span class="kw">true</span>  <span class="cm">// false</span>

<span class="cm">// || — OR (ఒక్కటైనా true అయితే true)</span>
<span class="kw">true</span> || <span class="kw">false</span>  <span class="cm">// true</span>
<span class="kw">false</span> || <span class="kw">false</span> <span class="cm">// false</span>

<span class="cm">// ! — NOT (reverse)</span>
!<span class="kw">true</span>   <span class="cm">// false</span>
!<span class="kw">false</span>  <span class="cm">// true</span>

<span class="cm">// Real example: Login check</span>
<span class="kw">let</span> username = <span class="str">"ravi"</span>;
<span class="kw">let</span> password = <span class="str">"1234"</span>;
<span class="kw">if</span> (username === <span class="str">"ravi"</span> && password === <span class="str">"1234"</span>) {
  <span class="builtin">alert</span>(<span class="str">"Login Successful! ✅"</span>);
}`)}
</div>

<div class="section">
  <div class="section-title">Assignment & Special Operators</div>
  ${codeBlock('JavaScript',`<span class="cm">// Assignment</span>
<span class="kw">let</span> n = <span class="num">10</span>;
n += <span class="num">5</span>;   <span class="cm">// n = 15  (n = n + 5)</span>
n -= <span class="num">3</span>;   <span class="cm">// n = 12</span>
n *= <span class="num">2</span>;   <span class="cm">// n = 24</span>
n /= <span class="num">4</span>;   <span class="cm">// n = 6</span>
n %= <span class="num">4</span>;   <span class="cm">// n = 2</span>

<span class="cm">// Ternary Operator — short if-else</span>
<span class="kw">let</span> marks = <span class="num">75</span>;
<span class="kw">let</span> result = marks >= <span class="num">60</span> ? <span class="str">"Pass"</span> : <span class="str">"Fail"</span>;
<span class="builtin">console</span>.log(result); <span class="cm">// "Pass"</span>

<span class="cm">// Nullish Coalescing (??) — null/undefined check</span>
<span class="kw">let</span> userCity = <span class="kw">null</span>;
<span class="kw">let</span> city = userCity ?? <span class="str">"Hyderabad"</span>; <span class="cm">// "Hyderabad"</span>

<span class="cm">// Optional Chaining (?.) — safe access</span>
<span class="kw">let</span> user = <span class="kw">null</span>;
<span class="builtin">console</span>.log(user?.name); <span class="cm">// undefined (no error!)</span>`)}
</div>

<div class="section">
  <div class="section-title">Live Calculator</div>
  <div class="interactive-demo">
    <input id="calcA" type="number" value="10" style="width:80px;padding:8px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:14px;text-align:center;outline:none">
    <select id="calcOp" style="padding:8px;background:#0a1628;border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--neon-blue);font-size:16px;cursor:pointer">
      <option>+</option><option>-</option><option>*</option><option>/</option><option>%</option>
    </select>
    <input id="calcB" type="number" value="3" style="width:80px;padding:8px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:14px;text-align:center;outline:none">
    <button class="demo-btn" onclick="calcDemo()"><span>= Calculate</span></button>
    <div class="demo-output" id="calcOut">// Result ఇక్కడ...</div>
  </div>
</div>

<div class="box box-tip"><div class="box-label">💡 Important</div>Always <code>===</code> వాడండి (strict equality). <code>==</code> type conversion చేస్తుంది కాబట్టి unexpected results వస్తాయి. ATM PIN check లో <code>===</code> వాడకపోతే security hole!</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Shopping cart total: <code>totalPrice += itemPrice</code>. Discount eligibility: <code>if(total > 500 && hasCode)</code>. Even/Odd check: <code>if(num % 2 === 0)</code>. Age verify: <code>age >= 18 ? "Adult" : "Minor"</code>.</div>

${navButtons('operators')}`;

// ------- DECISION MAKING -------
topics.decision = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Decision Making in JavaScript</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 1</span><span class="badge badge-gold">Control Flow</span></div>
</div>
<div class="section">
  <div class="section-title">Decision Making అంటే ఏమిటి?</div>
  <div class="section-body"><p>Program లో <strong>conditions</strong> బట్టి different code execute చేయడాన్ని Decision Making అంటారు. Real life లో decisions లా — traffic light green అయితే వెళ్ళు, red అయితే ఆగు!</p></div>
  <div class="flow-diagram">
    <div class="flow-node">Condition Check</div>
    <div class="flow-arrow">→</div>
    <div class="flow-node green">True → Execute Block A</div>
    <div class="flow-arrow">/</div>
    <div class="flow-node red">False → Execute Block B</div>
    <div class="flow-arrow">→</div>
    <div class="flow-node gold">Continue Program</div>
  </div>
</div>
<div class="section">
  <div class="section-title">Types of Decision Statements</div>
  <div class="table-wrap"><table>
    <tr><th>Statement</th><th>Use Case</th><th>Example</th></tr>
    <tr><td><code>if</code></td><td>Single condition</td><td>Age >= 18 check</td></tr>
    <tr><td><code>if...else</code></td><td>Two choices</td><td>Pass or Fail</td></tr>
    <tr><td><code>if...else if</code></td><td>Multiple conditions</td><td>Grade A,B,C,D,F</td></tr>
    <tr><td><code>switch</code></td><td>Fixed values</td><td>Menu selection</td></tr>
    <tr><td>Ternary <code>?:</code></td><td>Quick two-choice</td><td>Short inline decision</td></tr>
  </table></div>
</div>
<div class="section">
  <div class="section-title">Real World Decision Tree</div>
  ${codeBlock('JavaScript',`<span class="cm">// Traffic Light System</span>
<span class="kw">let</span> light = <span class="str">"red"</span>;

<span class="kw">if</span> (light === <span class="str">"green"</span>) {
  <span class="builtin">console</span>.log(<span class="str">"Go! 🟢"</span>);
} <span class="kw">else if</span> (light === <span class="str">"yellow"</span>) {
  <span class="builtin">console</span>.log(<span class="str">"Slow down! 🟡"</span>);
} <span class="kw">else</span> {
  <span class="builtin">console</span>.log(<span class="str">"Stop! 🔴"</span>);
}

<span class="cm">// ATM decision</span>
<span class="kw">let</span> balance = <span class="num">5000</span>;
<span class="kw">let</span> withdraw = <span class="num">3000</span>;

<span class="kw">if</span> (withdraw > balance) {
  <span class="builtin">console</span>.log(<span class="str">"Insufficient balance ❌"</span>);
} <span class="kw">else if</span> (withdraw <= <span class="num">0</span>) {
  <span class="builtin">console</span>.log(<span class="str">"Invalid amount ❌"</span>);
} <span class="kw">else</span> {
  balance -= withdraw;
  <span class="builtin">console</span>.log(<span class="str">"Dispensing ₹"</span> + withdraw + <span class="str">" ✅"</span>);
  <span class="builtin">console</span>.log(<span class="str">"Remaining: ₹"</span> + balance);
}`)}
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Zomato delivery fee — distance > 5km అయితే delivery charge, below 5km అయితే free. Amazon Prime — member అయితే discount, not member అయితే full price. Netflix — subscription active అయితే watch, expired అయితే subscribe page. ఇవన్నీ decision making!</div>
${navButtons('decision')}`;

// ------- IF ELSE -------
topics.ifelse = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">if...else Statement</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 1</span><span class="badge badge-green">Control Flow</span></div>
</div>
<div class="section">
  <div class="section-title">if...else Syntax & Flow</div>
  ${codeBlock('JavaScript',`<span class="cm">// 1. Simple if</span>
<span class="kw">if</span> (condition) {
  <span class="cm">// condition true అయినప్పుడు execute</span>
}

<span class="cm">// 2. if...else</span>
<span class="kw">if</span> (condition) {
  <span class="cm">// true block</span>
} <span class="kw">else</span> {
  <span class="cm">// false block</span>
}

<span class="cm">// 3. if...else if...else (Ladder)</span>
<span class="kw">let</span> marks = <span class="num">78</span>;

<span class="kw">if</span> (marks >= <span class="num">90</span>) {
  <span class="builtin">console</span>.log(<span class="str">"A+ Grade — Outstanding! 🏆"</span>);
} <span class="kw">else if</span> (marks >= <span class="num">80</span>) {
  <span class="builtin">console</span>.log(<span class="str">"A Grade — Excellent! ⭐"</span>);
} <span class="kw">else if</span> (marks >= <span class="num">70</span>) {
  <span class="builtin">console</span>.log(<span class="str">"B Grade — Good! 👍"</span>);
} <span class="kw">else if</span> (marks >= <span class="num">60</span>) {
  <span class="builtin">console</span>.log(<span class="str">"C Grade — Pass ✅"</span>);
} <span class="kw">else</span> {
  <span class="builtin">console</span>.log(<span class="str">"F Grade — Fail ❌"</span>);
}
<span class="cm">// Output: B Grade — Good! 👍</span>`)}
</div>
<div class="section">
  <div class="section-title">Nested if...else</div>
  ${codeBlock('JavaScript',`<span class="cm">// Online Shopping eligibility</span>
<span class="kw">let</span> age = <span class="num">20</span>;
<span class="kw">let</span> hasAccount = <span class="kw">true</span>;
<span class="kw">let</span> cartTotal = <span class="num">1500</span>;

<span class="kw">if</span> (age >= <span class="num">18</span>) {
  <span class="kw">if</span> (hasAccount) {
    <span class="kw">if</span> (cartTotal > <span class="num">500</span>) {
      <span class="builtin">console</span>.log(<span class="str">"Free delivery eligible! 🚀"</span>);
    } <span class="kw">else</span> {
      <span class="builtin">console</span>.log(<span class="str">"Delivery charge: ₹40"</span>);
    }
  } <span class="kw">else</span> {
    <span class="builtin">console</span>.log(<span class="str">"Please create account first"</span>);
  }
} <span class="kw">else</span> {
  <span class="builtin">console</span>.log(<span class="str">"Age 18+ required for ordering"</span>);
}`)}
</div>
<div class="section">
  <div class="section-title">Grade Calculator — Live Demo</div>
  <div class="interactive-demo">
    <input id="gradeInput" type="number" min="0" max="100" placeholder="Marks (0-100)" style="width:160px;padding:8px 12px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:13px;outline:none">
    <button class="demo-btn" onclick="calcGrade()"><span>▶ Get Grade</span></button>
    <div class="demo-output" id="gradeOut">// Enter marks to see grade...</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Paytm money transfer: <code>if(balance >= amount)</code> proceed, else "Insufficient balance". Age verification: if age >= 18 adult content allow. Uber surge pricing: if demand > supply, multiply price. Login: if username === stored && password === stored → grant access!</div>
${navButtons('ifelse')}`;

// ------- WHILE -------
topics.while = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">while Loop</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 1</span><span class="badge badge-gold">Loops</span></div>
</div>
<div class="section">
  <div class="section-title">while Loop అంటే ఏమిటి?</div>
  <div class="section-body"><p>Condition <code>true</code> గా ఉన్నంత వరకు code repeatedly execute అవుతుంది. Condition <strong>మొదటే</strong> check అవుతుంది — Entry Controlled Loop అంటారు.</p></div>
  <div class="flow-diagram">
    <div class="flow-node gold">Start</div>
    <div class="flow-arrow">→</div>
    <div class="flow-node">Check Condition</div>
    <div class="flow-arrow">→</div>
    <div class="flow-node green">True → Execute Body</div>
    <div class="flow-arrow">↻</div>
    <div class="flow-node red">False → Exit Loop</div>
  </div>
</div>
<div class="section">
  <div class="section-title">while Loop Examples</div>
  ${codeBlock('JavaScript',`<span class="cm">// 1 నుండి 5 వరకు print</span>
<span class="kw">let</span> i = <span class="num">1</span>;
<span class="kw">while</span> (i <= <span class="num">5</span>) {
  <span class="builtin">console</span>.log(<span class="str">"Count: "</span> + i);
  i++; <span class="cm">// ⚠️ increment మర్చిపోతే infinite loop!</span>
}
<span class="cm">// Output: 1, 2, 3, 4, 5</span>

<span class="cm">// Sum 1 to 100</span>
<span class="kw">let</span> sum = <span class="num">0</span>, n = <span class="num">1</span>;
<span class="kw">while</span> (n <= <span class="num">100</span>) {
  sum += n;
  n++;
}
<span class="builtin">console</span>.log(<span class="str">"Sum 1-100 = "</span> + sum); <span class="cm">// 5050</span>

<span class="cm">// Password validation</span>
<span class="kw">let</span> attempts = <span class="num">0</span>;
<span class="kw">let</span> password = <span class="str">""</span>;
<span class="kw">while</span> (password !== <span class="str">"secure123"</span> && attempts < <span class="num">3</span>) {
  password = <span class="builtin">prompt</span>(<span class="str">"Password enter చేయండి (attempt "</span> + (attempts+<span class="num">1</span>) + <span class="str">"):"</span>);
  attempts++;
}
<span class="kw">if</span> (password === <span class="str">"secure123"</span>) {
  <span class="builtin">alert</span>(<span class="str">"Welcome! ✅"</span>);
} <span class="kw">else</span> {
  <span class="builtin">alert</span>(<span class="str">"Account locked after 3 attempts! 🔒"</span>);
}`)}
</div>
<div class="section">
  <div class="section-title">Countdown Timer — Live Demo</div>
  <div class="interactive-demo">
    <input id="countFrom" type="number" value="10" min="1" max="100" style="width:80px;padding:8px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:13px;text-align:center;outline:none">
    <button class="demo-btn" onclick="startCountdown()"><span>▶ Start Countdown</span></button>
    <div class="demo-output" id="countOut" style="font-size:24px;font-family:Orbitron,monospace;text-align:center;min-height:60px;display:flex;align-items:center;justify-content:center;">// Press Start!</div>
  </div>
</div>
<div class="box box-warn"><div class="box-label">⚠️ Infinite Loop Warning</div>Increment/decrement మర్చిపోతే loop never stops — browser hang అవుతుంది! Always make sure condition eventually becomes false.</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Netflix buffering: <code>while(!bufferFull)</code> load more data. Game enemy: <code>while(enemyHealth > 0)</code> fight. Stock price: <code>while(marketOpen)</code> update prices. Retry logic: <code>while(retries < 3 && !success)</code> try API again.</div>
${navButtons('while')}`;

// ------- COUNTER -------
topics.counter = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Counter-Controlled Repetition — for Loop</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 1</span><span class="badge badge-gold">Loops</span></div>
</div>
<div class="section">
  <div class="section-title">for Loop Structure</div>
  <div class="section-body"><p>for loop లో initialization, condition, increment — మూడూ ఒకే line లో ఉంటాయి. Exact number of times execute చేయాల్సినప్పుడు best.</p></div>
  ${codeBlock('JavaScript',`<span class="cm">// for loop anatomy</span>
<span class="kw">for</span> (initialization; condition; update) {
  <span class="cm">// loop body</span>
}

<span class="cm">// Example: 1 to 10</span>
<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">1</span>; i <= <span class="num">10</span>; i++) {
  <span class="builtin">console</span>.log(i);
}

<span class="cm">// Sum of 1 to 10</span>
<span class="kw">let</span> sum = <span class="num">0</span>;
<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">1</span>; i <= <span class="num">10</span>; i++) {
  sum += i;
}
<span class="builtin">console</span>.log(<span class="str">"Sum = "</span> + sum); <span class="cm">// 55</span>

<span class="cm">// Reverse loop (countdown)</span>
<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">10</span>; i >= <span class="num">1</span>; i--) {
  <span class="builtin">console</span>.log(i + <span class="str">"..."</span>);
}
<span class="builtin">console</span>.log(<span class="str">"🚀 Launch!"</span>);

<span class="cm">// Step of 2 (even numbers)</span>
<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">2</span>; i <= <span class="num">20</span>; i += <span class="num">2</span>) {
  <span class="builtin">console</span>.log(i); <span class="cm">// 2,4,6...20</span>
}`)}
</div>
<div class="section">
  <div class="section-title">for...of & for...in Loops</div>
  ${codeBlock('JavaScript',`<span class="cm">// for...of — Array values iterate</span>
<span class="kw">let</span> fruits = [<span class="str">"apple"</span>, <span class="str">"banana"</span>, <span class="str">"mango"</span>];
<span class="kw">for</span> (<span class="kw">let</span> fruit <span class="kw">of</span> fruits) {
  <span class="builtin">console</span>.log(fruit);
}

<span class="cm">// for...in — Object keys iterate</span>
<span class="kw">let</span> student = { name: <span class="str">"Ravi"</span>, age: <span class="num">20</span>, city: <span class="str">"HYD"</span> };
<span class="kw">for</span> (<span class="kw">let</span> key <span class="kw">in</span> student) {
  <span class="builtin">console</span>.log(key + <span class="str">": "</span> + student[key]);
}

<span class="cm">// Nested loops — Multiplication table</span>
<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">1</span>; i <= <span class="num">5</span>; i++) {
  <span class="kw">for</span> (<span class="kw">let</span> j = <span class="num">1</span>; j <= <span class="num">10</span>; j++) {
    <span class="builtin">console</span>.log(<span class="str">\`\${i} x \${j} = \${i*j}\`</span>);
  }
}`)}
</div>
<div class="section">
  <div class="section-title">Multiplication Table Generator</div>
  <div class="interactive-demo">
    <input id="tableNum" type="number" value="5" min="1" max="20" style="width:80px;padding:8px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:13px;text-align:center;outline:none">
    <button class="demo-btn" onclick="genTable()"><span>▶ Generate Table</span></button>
    <div class="demo-output" id="tableOut" style="column-count:2;column-gap:20px;">// Table ఇక్కడ...</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Amazon product listing: <code>for(let i=0; i&lt;products.length; i++)</code> each product render చేయడం. Email inbox: each email display. Star rating: <code>for(let i=0; i&lt;5; i++)</code> star icons render. Cricket scorecard: each over stats display.</div>
${navButtons('counter')}`;

// ------- SWITCH -------
topics.switch = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">switch Statement</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 1</span><span class="badge badge-purple">Multi-Choice</span></div>
</div>
<div class="section">
  <div class="section-title">switch అంటే ఏమిటి?</div>
  <div class="section-body"><p>Multiple if...else if chains కి clean alternative. ఒక value ని multiple cases తో compare చేస్తుంది. <strong>break</strong> మర్చిపోతే fall-through అవుతుంది!</p></div>
  ${codeBlock('JavaScript',`<span class="kw">let</span> day = <span class="num">3</span>;

<span class="kw">switch</span>(day) {
  <span class="kw">case</span> <span class="num">1</span>: <span class="builtin">console</span>.log(<span class="str">"Monday 💼"</span>);   <span class="kw">break</span>;
  <span class="kw">case</span> <span class="num">2</span>: <span class="builtin">console</span>.log(<span class="str">"Tuesday 📚"</span>);   <span class="kw">break</span>;
  <span class="kw">case</span> <span class="num">3</span>: <span class="builtin">console</span>.log(<span class="str">"Wednesday 🔥"</span>); <span class="kw">break</span>;
  <span class="kw">case</span> <span class="num">4</span>: <span class="builtin">console</span>.log(<span class="str">"Thursday 💡"</span>);  <span class="kw">break</span>;
  <span class="kw">case</span> <span class="num">5</span>: <span class="builtin">console</span>.log(<span class="str">"Friday 🎉"</span>);    <span class="kw">break</span>;
  <span class="kw">case</span> <span class="num">6</span>:
  <span class="kw">case</span> <span class="num">7</span>: <span class="cm">// Both 6 and 7 same output</span>
    <span class="builtin">console</span>.log(<span class="str">"Weekend! 🏖️"</span>); <span class="kw">break</span>;
  <span class="kw">default</span>: <span class="builtin">console</span>.log(<span class="str">"Invalid day"</span>);
}

<span class="cm">// Zomato order status</span>
<span class="kw">let</span> status = <span class="str">"preparing"</span>;
<span class="kw">switch</span>(status) {
  <span class="kw">case</span> <span class="str">"placed"</span>:   <span class="builtin">console</span>.log(<span class="str">"Order received! 📋"</span>); <span class="kw">break</span>;
  <span class="kw">case</span> <span class="str">"preparing"</span>:<span class="builtin">console</span>.log(<span class="str">"Chef is cooking... 👨‍🍳"</span>); <span class="kw">break</span>;
  <span class="kw">case</span> <span class="str">"delivery"</span>: <span class="builtin">console</span>.log(<span class="str">"On the way! 🏍️"</span>); <span class="kw">break</span>;
  <span class="kw">case</span> <span class="str">"delivered"</span>:<span class="builtin">console</span>.log(<span class="str">"Enjoy your meal! 😋"</span>); <span class="kw">break</span>;
  <span class="kw">default</span>: <span class="builtin">console</span>.log(<span class="str">"Unknown status"</span>);
}`)}
</div>
<div class="section">
  <div class="section-title">ATM Menu — Interactive Demo</div>
  <div class="interactive-demo">
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="demo-btn" onclick="atmDemo('withdraw')"><span>1. Withdraw</span></button>
      <button class="demo-btn green-btn" onclick="atmDemo('balance')"><span>2. Balance</span></button>
      <button class="demo-btn purple-btn" onclick="atmDemo('deposit')"><span>3. Deposit</span></button>
      <button class="demo-btn" style="border-color:rgba(255,51,102,0.4);color:var(--neon-red);background:rgba(255,51,102,0.1)" onclick="atmDemo('exit')"><span>4. Exit</span></button>
    </div>
    <div class="demo-output" id="atmOut">// ATM menu click చేయండి...</div>
  </div>
</div>
<div class="box box-warn"><div class="box-label">⚠️ break మర్చిపోతే!</div>break లేకపోతే matching case తర్వాత అన్ని cases execute అవుతాయి — fall-through! ఇది intentionally కూడా వాడవచ్చు (case 6, case 7 same output లా).</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Swiggy/Zomato order tracking, Calculator operations (+,-,*,/), Phone menu (1-Call, 2-SMS, 3-Settings), Language selection, Payment method (UPI/Card/Cash) — అన్నీ switch statement perfect examples!</div>
${navButtons('switch')}`;

// ------- DO WHILE -------
topics.dowhile = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">do...while Statement</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 1</span><span class="badge badge-gold">Loops</span></div>
</div>
<div class="section">
  <div class="section-title">do...while అంటే ఏమిటి?</div>
  <div class="section-body"><p>while loop తో తేడా: condition చివర check అవుతుంది — Exit Controlled Loop. Code <strong>కనీసం ఒక్కసారైనా</strong> execute అవుతుంది, condition ఏమైనా సరే!</p></div>
  <div class="compare-grid">
    <div class="compare-card good">
      <div class="compare-label">while Loop</div>
      <div style="font-size:12px;color:#a0e8c0;line-height:1.8;font-family:JetBrains Mono,monospace">
        Check → Execute<br>
        0 or more times<br>
        Entry controlled
      </div>
    </div>
    <div class="compare-card" style="background:rgba(0,212,255,0.04);border-color:rgba(0,212,255,0.2)">
      <div class="compare-label" style="color:var(--neon-blue)">do...while Loop</div>
      <div style="font-size:12px;color:#90c0e0;line-height:1.8;font-family:JetBrains Mono,monospace">
        Execute → Check<br>
        1 or more times<br>
        Exit controlled
      </div>
    </div>
  </div>
</div>
<div class="section">
  <div class="section-title">do...while Examples</div>
  ${codeBlock('JavaScript',`<span class="cm">// Basic do...while</span>
<span class="kw">let</span> count = <span class="num">1</span>;
<span class="kw">do</span> {
  <span class="builtin">console</span>.log(<span class="str">"Count: "</span> + count);
  count++;
} <span class="kw">while</span> (count <= <span class="num">5</span>);

<span class="cm">// Valid number input</span>
<span class="kw">let</span> num;
<span class="kw">do</span> {
  num = <span class="builtin">parseInt</span>(<span class="builtin">prompt</span>(<span class="str">"1-10 మధ్య number enter:"</span>));
} <span class="kw">while</span> (num < <span class="num">1</span> || num > <span class="num">10</span> || <span class="builtin">isNaN</span>(num));
<span class="builtin">alert</span>(<span class="str">"Valid number: "</span> + num);

<span class="cm">// OTP verification (at least once)</span>
<span class="kw">let</span> otp, attempts = <span class="num">0</span>;
<span class="kw">const</span> correctOTP = <span class="str">"457823"</span>;

<span class="kw">do</span> {
  otp = <span class="builtin">prompt</span>(<span class="str">"OTP enter చేయండి (attempt "</span> + (++attempts) + <span class="str">/3):"</span>);
} <span class="kw">while</span> (otp !== correctOTP && attempts < <span class="num">3</span>);

<span class="kw">if</span> (otp === correctOTP) {
  <span class="builtin">alert</span>(<span class="str">"Verified! ✅"</span>);
} <span class="kw">else</span> {
  <span class="builtin">alert</span>(<span class="str">"Max attempts exceeded! 🔒"</span>);
}`)}
</div>
<div class="section">
  <div class="section-title">Number Guesser Game</div>
  <div class="interactive-demo">
    <p style="font-size:12px;color:var(--text-muted);margin-bottom:10px">1-100 మధ్య secret number guess చేయండి!</p>
    <input id="guessInput" type="number" min="1" max="100" placeholder="Your guess..." style="width:140px;padding:8px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:13px;text-align:center;outline:none">
    <button class="demo-btn" onclick="makeGuess()"><span>▶ Guess!</span></button>
    <button class="demo-btn green-btn" onclick="newGame()"><span>🔄 New Game</span></button>
    <div class="demo-output" id="guessOut">// New Game click చేసి start చేయండి!</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>OTP verification — కనీసం ఒక్కసారి OTP enter చేయాల్సి ఉంటుంది. ATM menu — కనీసం ఒక్కసారి show అవుతుంది. Game — కనీసం ఒక్కసారి play అయిన తర్వాత "Play again?" అడుగుతుంది. Form submission — one attempt minimum!</div>
${navButtons('dowhile')}`;

// ------- BREAK CONTINUE -------
topics.breakcontinue = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">break and continue Statements</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 1</span><span class="badge badge-red">Loop Control</span></div>
</div>
<div class="section">
  <div class="section-title">break — Loop ని ఆపడం</div>
  ${codeBlock('JavaScript',`<span class="cm">// break — immediately exit the loop</span>
<span class="kw">let</span> fruits = [<span class="str">"apple"</span>, <span class="str">"banana"</span>, <span class="str">"mango"</span>, <span class="str">"grapes"</span>, <span class="str">"kiwi"</span>];

<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">0</span>; i < fruits.length; i++) {
  <span class="kw">if</span> (fruits[i] === <span class="str">"mango"</span>) {
    <span class="builtin">console</span>.log(<span class="str">"Found mango at index: "</span> + i);
    <span class="kw">break</span>; <span class="cm">// Found! Stop searching — save time!</span>
  }
  <span class="builtin">console</span>.log(<span class="str">"Checking: "</span> + fruits[i]);
}
<span class="cm">// Output: Checking apple, Checking banana, Found mango at index: 2</span>

<span class="cm">// break in while</span>
<span class="kw">let</span> i = <span class="num">0</span>;
<span class="kw">while</span> (<span class="kw">true</span>) { <span class="cm">// Infinite loop!</span>
  <span class="kw">if</span> (i >= <span class="num">5</span>) <span class="kw">break</span>; <span class="cm">// break తో exit</span>
  <span class="builtin">console</span>.log(i);
  i++;
}`)}
</div>
<div class="section">
  <div class="section-title">continue — Iteration Skip చేయడం</div>
  ${codeBlock('JavaScript',`<span class="cm">// continue — skip this iteration, go to next</span>
<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">1</span>; i <= <span class="num">10</span>; i++) {
  <span class="kw">if</span> (i % <span class="num">2</span> !== <span class="num">0</span>) {
    <span class="kw">continue</span>; <span class="cm">// Odd? Skip!</span>
  }
  <span class="builtin">console</span>.log(i); <span class="cm">// Only even: 2,4,6,8,10</span>
}

<span class="cm">// Skip negative numbers</span>
<span class="kw">let</span> nums = [<span class="num">5</span>, -<span class="num">3</span>, <span class="num">8</span>, -<span class="num">1</span>, <span class="num">12</span>, -<span class="num">7</span>, <span class="num">4</span>];
<span class="kw">let</span> sum = <span class="num">0</span>;
<span class="kw">for</span> (<span class="kw">let</span> n <span class="kw">of</span> nums) {
  <span class="kw">if</span> (n < <span class="num">0</span>) <span class="kw">continue</span>; <span class="cm">// Negative? Skip!</span>
  sum += n;
}
<span class="builtin">console</span>.log(<span class="str">"Positive sum: "</span> + sum); <span class="cm">// 5+8+12+4 = 29</span>

<span class="cm">// Filter spam emails</span>
<span class="kw">let</span> emails = [<span class="str">"real@gmail.com"</span>, <span class="str">"spam@bad.com"</span>, <span class="str">"user@yahoo.com"</span>];
<span class="kw">for</span> (<span class="kw">let</span> email <span class="kw">of</span> emails) {
  <span class="kw">if</span> (email.includes(<span class="str">"bad.com"</span>)) <span class="kw">continue</span>; <span class="cm">// Skip spam</span>
  <span class="builtin">console</span>.log(<span class="str">"Valid: "</span> + email);
}`)}
</div>
<div class="section">
  <div class="section-title">break vs continue Demo</div>
  <div class="interactive-demo">
    <button class="demo-btn" onclick="breakDemo()"><span>▶ break Demo</span></button>
    <button class="demo-btn green-btn" onclick="continueDemo()"><span>▶ continue Demo</span></button>
    <div class="demo-output" id="bcOut" style="min-height:80px;">// Click to see difference...</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div><strong>break:</strong> Google search — first exact match వచ్చాక stop. Shopping — out of stock item లో search stop. <strong><br>continue:</strong> Instagram — blocked user posts skip. WhatsApp — deleted message skip. Email — spam filter skip. Performance improvement కోసం both important!</div>
${navButtons('breakcontinue')}`;

// ------- FUNCTIONS -------
topics.funcmodules = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Program Modules in JavaScript</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 2</span><span class="badge badge-green">Functions</span></div>
</div>
<div class="section">
  <div class="section-title">Functions అంటే ఏమిటి?</div>
  <div class="section-body"><p>Function అనేది <strong>reusable block of code</strong>. ఒకే code ని పదే పదే రాయకుండా, function గా define చేసి ఎక్కడైనా call చేయవచ్చు.</p></div>
  <div class="stat-row">
    <div class="stat-card"><div class="stat-val" style="color:var(--neon-green)">DRY</div><div class="stat-lbl">Don't Repeat Yourself</div></div>
    <div class="stat-card"><div class="stat-val" style="color:var(--neon-blue)">Reuse</div><div class="stat-lbl">Write Once Use Many</div></div>
    <div class="stat-card"><div class="stat-val" style="color:var(--neon-gold)">Clean</div><div class="stat-lbl">Organized Code</div></div>
    <div class="stat-card"><div class="stat-val" style="color:#d080ff)">Debug</div><div class="stat-lbl">Easy to Fix</div></div>
  </div>
</div>
<div class="section">
  <div class="section-title">Function Basics</div>
  ${codeBlock('JavaScript',`<span class="cm">// Without function — repetition!</span>
<span class="builtin">console</span>.log(<span class="str">"నమస్కారం, Sita! 🙏"</span>);
<span class="builtin">console</span>.log(<span class="str">"నమస్కారం, Ramu! 🙏"</span>);
<span class="builtin">console</span>.log(<span class="str">"నమస్కారం, Lakshmi! 🙏"</span>);

<span class="cm">// With function — reuse!</span>
<span class="kw">function</span> <span class="fn">greet</span>(name) {
  <span class="builtin">console</span>.log(<span class="str">\`నమస్కారం, \${name}! 🙏\`</span>);
}

<span class="fn">greet</span>(<span class="str">"Sita"</span>);    <span class="cm">// Call 1</span>
<span class="fn">greet</span>(<span class="str">"Ramu"</span>);    <span class="cm">// Call 2</span>
<span class="fn">greet</span>(<span class="str">"Lakshmi"</span>); <span class="cm">// Call 3</span>

<span class="cm">// Function with return value</span>
<span class="kw">function</span> <span class="fn">add</span>(a, b) {
  <span class="kw">return</span> a + b; <span class="cm">// Result return చేయడం</span>
}

<span class="kw">let</span> result = <span class="fn">add</span>(<span class="num">10</span>, <span class="num">20</span>);
<span class="builtin">console</span>.log(result); <span class="cm">// 30</span>

<span class="cm">// Multiple parameters</span>
<span class="kw">function</span> <span class="fn">calcBMI</span>(weight, height) {
  <span class="kw">return</span> (weight / (height * height)).toFixed(<span class="num">2</span>);
}
<span class="builtin">console</span>.log(<span class="fn">calcBMI</span>(<span class="num">70</span>, <span class="num">1.75</span>)); <span class="cm">// 22.86</span>`)}
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Google Maps distance function — same <code>calculateDistance(from, to)</code> Hyderabad→Vijayawada, Vijayawada→Chennai రెండు times వాడతారు. Calculator button — same <code>calculate()</code> function different numbers కి. Bank interest — same <code>calcInterest(amount, rate, years)</code> అందరికీ!</div>
${navButtons('funcmodules')}`;

topics.userfunc = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Programmer-Defined Functions</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 2</span><span class="badge badge-green">Functions</span></div>
</div>
<div class="section">
  <div class="section-title">మూడు రకాల Function Definitions</div>
  ${codeBlock('JavaScript',`<span class="cm">// 1. Function Declaration — hoisted!</span>
<span class="fn">sayHello</span>(); <span class="cm">// Before definition లో కూడా call చేయవచ్చు!</span>
<span class="kw">function</span> <span class="fn">sayHello</span>() {
  <span class="builtin">console</span>.log(<span class="str">"Hello! 👋"</span>);
}

<span class="cm">// 2. Function Expression — not hoisted</span>
<span class="kw">const</span> multiply = <span class="kw">function</span>(a, b) {
  <span class="kw">return</span> a * b;
};
<span class="builtin">console</span>.log(<span class="fn">multiply</span>(<span class="num">5</span>, <span class="num">6</span>)); <span class="cm">// 30</span>

<span class="cm">// 3. Arrow Function — modern ES6+</span>
<span class="kw">const</span> square = (n) => n * n;
<span class="kw">const</span> greet = (name) => <span class="str">\`Hello, \${name}!\`</span>;
<span class="kw">const</span> addTwo = (a, b) => {
  <span class="kw">let</span> result = a + b;
  <span class="kw">return</span> result;
};

<span class="cm">// Default parameters — ES6</span>
<span class="kw">function</span> <span class="fn">welcome</span>(name = <span class="str">"Guest"</span>, emoji = <span class="str">"🎉"</span>) {
  <span class="kw">return</span> <span class="str">\`Welcome, \${name}! \${emoji}\`</span>;
}
<span class="builtin">console</span>.log(<span class="fn">welcome</span>());           <span class="cm">// Welcome, Guest! 🎉</span>
<span class="builtin">console</span>.log(<span class="fn">welcome</span>(<span class="str">"Ravi"</span>));     <span class="cm">// Welcome, Ravi! 🎉</span>
<span class="builtin">console</span>.log(<span class="fn">welcome</span>(<span class="str">"Priya"</span>,<span class="str">"🌟"</span>)); <span class="cm">// Welcome, Priya! 🌟</span>

<span class="cm">// Rest parameters — variable arguments</span>
<span class="kw">function</span> <span class="fn">sumAll</span>(...nums) {
  <span class="kw">return</span> nums.reduce((total, n) => total + n, <span class="num">0</span>);
}
<span class="builtin">console</span>.log(<span class="fn">sumAll</span>(<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>,<span class="num">4</span>,<span class="num">5</span>)); <span class="cm">// 15</span>`)}
</div>
<div class="section">
  <div class="section-title">Function Demo</div>
  <div class="interactive-demo">
    <input id="funcInput" type="text" placeholder="Enter name..." style="width:150px;padding:8px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:13px;outline:none">
    <button class="demo-btn" onclick="funcDemo()"><span>▶ Run</span></button>
    <button class="demo-btn green-btn" onclick="arrowDemo()"><span>▶ Arrow fn</span></button>
    <div class="demo-output" id="funcOut">// Demos here...</div>
  </div>
</div>
${navButtons('userfunc')}`;

topics.funcdef = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Function Definition & Parameters</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 2</span><span class="badge badge-green">Functions</span></div>
</div>
<div class="section">
  <div class="section-title">Function Anatomy</div>
  ${codeBlock('JavaScript',`<span class="cm">//  keyword   name    parameters</span>
<span class="kw">function</span>   <span class="fn">greet</span>  (name, greeting) {
  <span class="kw">return</span> <span class="str">\`\${greeting}, \${name}!\`</span>; <span class="cm">// return value</span>
}                                   <span class="cm">// function body</span>

<span class="cm">// Call with arguments</span>
<span class="kw">let</span> msg = <span class="fn">greet</span>(<span class="str">"Ravi"</span>, <span class="str">"నమస్కారం"</span>);
<span class="builtin">console</span>.log(msg);

<span class="cm">// Higher-Order Functions</span>
<span class="kw">function</span> <span class="fn">applyTwice</span>(fn, value) {
  <span class="kw">return</span> <span class="fn">fn</span>(<span class="fn">fn</span>(value)); <span class="cm">// function as argument!</span>
}
<span class="kw">const</span> double = x => x * <span class="num">2</span>;
<span class="builtin">console</span>.log(<span class="fn">applyTwice</span>(double, <span class="num">3</span>)); <span class="cm">// 12 (3→6→12)</span>

<span class="cm">// IIFE — Immediately Invoked Function Expression</span>
(<span class="kw">function</span>() {
  <span class="builtin">console</span>.log(<span class="str">"I run immediately!"</span>);
})();

<span class="cm">// Callback function</span>
<span class="kw">function</span> <span class="fn">calculate</span>(a, b, operation) {
  <span class="kw">return</span> <span class="fn">operation</span>(a, b);
}
<span class="builtin">console</span>.log(<span class="fn">calculate</span>(<span class="num">10</span>, <span class="num">5</span>, (a,b) => a+b)); <span class="cm">// 15</span>
<span class="builtin">console</span>.log(<span class="fn">calculate</span>(<span class="num">10</span>, <span class="num">5</span>, (a,b) => a*b)); <span class="cm">// 50</span>`)}
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Array.forEach(), Array.map(), Array.filter() — ఇవన్నీ callback functions వాడతాయి. Event listeners కూడా callbacks. React component lifecycle — useEffect callback. setTimeout, setInterval — callbacks!</div>
${navButtons('funcdef')}`;

topics.scope = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Scope Rules in JavaScript</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 2</span><span class="badge badge-purple">Scope</span></div>
</div>
<div class="section">
  <div class="section-title">Scope అంటే ఏమిటి?</div>
  <div class="section-body"><p>Variable accessible అయ్యే region/area ని <strong>Scope</strong> అంటారు. JavaScript లో 3 రకాల scopes ఉన్నాయి.</p></div>
  ${codeBlock('JavaScript',`<span class="cm">// 1. Global Scope — Everywhere accessible</span>
<span class="kw">let</span> globalUser = <span class="str">"Ravi"</span>; <span class="cm">// Global</span>

<span class="kw">function</span> <span class="fn">outer</span>() {
  <span class="cm">// 2. Function Scope — Only inside function</span>
  <span class="kw">let</span> funcVar = <span class="str">"Function"</span>;
  <span class="builtin">console</span>.log(globalUser);  <span class="cm">// ✅ Global accessible</span>
  <span class="builtin">console</span>.log(funcVar);     <span class="cm">// ✅ Local accessible</span>

  <span class="kw">function</span> <span class="fn">inner</span>() {
    <span class="cm">// 3. Closure — inner sees outer's vars</span>
    <span class="builtin">console</span>.log(globalUser); <span class="cm">// ✅ Grandparent accessible</span>
    <span class="builtin">console</span>.log(funcVar);    <span class="cm">// ✅ Parent accessible</span>
  }
  <span class="fn">inner</span>();
}

<span class="fn">outer</span>();
<span class="cm">// console.log(funcVar); // ❌ ERROR: not accessible outside</span>

<span class="cm">// Block scope with let/const</span>
{
  <span class="kw">let</span> blockVar = <span class="str">"Block"</span>;
  <span class="builtin">console</span>.log(blockVar); <span class="cm">// ✅</span>
}
<span class="cm">// console.log(blockVar); // ❌ ERROR!</span>

<span class="cm">// Closure example</span>
<span class="kw">function</span> <span class="fn">counter</span>() {
  <span class="kw">let</span> count = <span class="num">0</span>; <span class="cm">// private!</span>
  <span class="kw">return</span> () => ++count;
}
<span class="kw">const</span> inc = <span class="fn">counter</span>();
<span class="builtin">console</span>.log(<span class="fn">inc</span>()); <span class="cm">// 1</span>
<span class="builtin">console</span>.log(<span class="fn">inc</span>()); <span class="cm">// 2</span>
<span class="builtin">console</span>.log(<span class="fn">inc</span>()); <span class="cm">// 3</span>`)}
</div>
<div class="section">
  <div class="section-title">🔬 Scope Visualizer — Live Demo</div>
  <div class="interactive-demo">
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">
      <button class="demo-btn" onclick="scopeDemo('global')"><span>🌍 Global</span></button>
      <button class="demo-btn green-btn" onclick="scopeDemo('local')"><span>🏠 Local</span></button>
      <button class="demo-btn purple-btn" onclick="scopeDemo('closure')"><span>🔒 Closure</span></button>
      <button class="demo-btn" style="border-color:rgba(255,140,0,0.4);color:var(--neon-orange);background:rgba(255,140,0,0.1)" onclick="scopeDemo('block')"><span>📦 Block</span></button>
    </div>
    <div class="demo-output" id="scopeOut">// Scope type select చేయండి to see what's accessible...</div>
  </div>
</div>
<div class="section">
  <div class="section-title">🔒 Closure Counter — Private Variable</div>
  <div class="interactive-demo">
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <button class="demo-btn" onclick="closureInc()"><span>+1 Increment</span></button>
      <button class="demo-btn" style="border-color:rgba(255,51,102,0.4);color:var(--neon-red);background:rgba(255,51,102,0.1)" onclick="closureReset()"><span>Reset</span></button>
      <div id="closureDisplay" style="font-family:'JetBrains Mono',monospace;font-size:28px;font-weight:700;color:var(--neon-green);padding:4px 16px;background:rgba(0,255,136,0.07);border:1px solid rgba(0,255,136,0.2);border-radius:8px;">0</div>
    </div>
    <div class="demo-output" id="closureOut">// Closure counter — count is PRIVATE variable! Direct access impossible.</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Facebook — User ID global scope (accessible everywhere). Payment details — local function scope (security). Bank account balance — closure pattern (private, only accessible through methods). React useState — closure based!</div>
${navButtons('scope')}`;

topics.globalfunc = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Global Functions in JavaScript</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 2</span><span class="badge badge-gold">Built-in</span></div>
</div>
<div class="section">
  <div class="section-title">JavaScript Built-in Global Functions</div>
  ${codeBlock('JavaScript',`<span class="cm">// parseInt() — string to integer</span>
<span class="builtin">parseInt</span>(<span class="str">"42"</span>);       <span class="cm">// 42</span>
<span class="builtin">parseInt</span>(<span class="str">"42.9"</span>);     <span class="cm">// 42 (decimal cut)</span>
<span class="builtin">parseInt</span>(<span class="str">"42abc"</span>);    <span class="cm">// 42 (stops at non-digit)</span>
<span class="builtin">parseInt</span>(<span class="str">"abc"</span>);      <span class="cm">// NaN</span>
<span class="builtin">parseInt</span>(<span class="str">"0xFF"</span>, <span class="num">16</span>); <span class="cm">// 255 (hex)</span>
<span class="builtin">parseInt</span>(<span class="str">"111"</span>, <span class="num">2</span>);   <span class="cm">// 7 (binary)</span>

<span class="cm">// parseFloat() — string to float</span>
<span class="builtin">parseFloat</span>(<span class="str">"3.14"</span>);  <span class="cm">// 3.14</span>
<span class="builtin">parseFloat</span>(<span class="str">"3.14kg"</span>);<span class="cm">// 3.14</span>

<span class="cm">// isNaN() — check if Not a Number</span>
<span class="builtin">isNaN</span>(<span class="str">"hello"</span>); <span class="cm">// true</span>
<span class="builtin">isNaN</span>(<span class="num">42</span>);      <span class="cm">// false</span>
<span class="builtin">isNaN</span>(<span class="str">"42"</span>);    <span class="cm">// false (converts to 42)</span>

<span class="cm">// isFinite() — check if finite</span>
<span class="builtin">isFinite</span>(<span class="num">42</span>);    <span class="cm">// true</span>
<span class="builtin">isFinite</span>(<span class="num">1</span>/<span class="num">0</span>);  <span class="cm">// false (Infinity)</span>

<span class="cm">// encodeURIComponent / decodeURIComponent</span>
<span class="kw">let</span> url = <span class="builtin">encodeURIComponent</span>(<span class="str">"Hello World &amp; more"</span>);
<span class="cm">// "Hello%20World%20%26%20more"</span>
<span class="builtin">decodeURIComponent</span>(url); <span class="cm">// "Hello World & more"</span>

<span class="cm">// eval() — execute string as code (AVOID!)</span>
<span class="cm">// eval("2 + 2"); // 4 — dangerous security risk!</span>`)}
</div>
<div class="section">
  <div class="section-title">🔧 Type Converter — Live Demo</div>
  <div class="interactive-demo">
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px">
      <input id="convertInput" type="text" value="42.75abc" placeholder="Value enter చేయండి..." style="flex:1;min-width:140px;padding:8px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:13px;outline:none">
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="demo-btn" onclick="globalFuncDemo('int')"><span>parseInt()</span></button>
      <button class="demo-btn green-btn" onclick="globalFuncDemo('float')"><span>parseFloat()</span></button>
      <button class="demo-btn purple-btn" onclick="globalFuncDemo('nan')"><span>isNaN()</span></button>
      <button class="demo-btn" style="border-color:rgba(255,215,0,0.4);color:var(--neon-gold);background:rgba(255,215,0,0.1)" onclick="globalFuncDemo('encode')"><span>encodeURI()</span></button>
    </div>
    <div class="demo-output" id="gfOut">// Function demo ఇక్కడ చూడండి...</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Form validation: <code>if(isNaN(price))</code> → invalid price. URL parameters: <code>encodeURIComponent(searchQuery)</code> for Google search. Age input: <code>parseInt(ageField.value)</code>. Payment: <code>parseFloat(amountField.value)</code>. Distance: <code>isFinite(calculated)</code> — not infinity!</div>
${navButtons('globalfunc')}`;

topics.recursion = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Recursion in JavaScript</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 2</span><span class="badge badge-red">Advanced</span></div>
</div>
<div class="section">
  <div class="section-title">Recursion అంటే ఏమిటి?</div>
  <div class="section-body"><p>Function తనకు తానే call చేసుకోవడాన్ని <strong>Recursion</strong> అంటారు. Russian dolls లా — doll లో doll లో doll — కానీ smallest doll దగ్గర ఆగాలి!</p>
  <p>రెండు parts: <strong>Base case</strong> (stop condition) + <strong>Recursive case</strong> (self call)</p></div>
</div>
<div class="section">
  <div class="section-title">Recursion Examples</div>
  ${codeBlock('JavaScript',`<span class="cm">// Factorial: n! = n × (n-1) × ... × 1</span>
<span class="kw">function</span> <span class="fn">factorial</span>(n) {
  <span class="kw">if</span> (n <= <span class="num">1</span>) <span class="kw">return</span> <span class="num">1</span>; <span class="cm">// Base case — STOP!</span>
  <span class="kw">return</span> n * <span class="fn">factorial</span>(n - <span class="num">1</span>);   <span class="cm">// Recursive call</span>
}
<span class="builtin">console</span>.log(<span class="fn">factorial</span>(<span class="num">5</span>)); <span class="cm">// 120</span>
<span class="cm">// 5 × factorial(4)</span>
<span class="cm">// 5 × 4 × factorial(3)</span>
<span class="cm">// 5 × 4 × 3 × factorial(2)</span>
<span class="cm">// 5 × 4 × 3 × 2 × 1 = 120</span>

<span class="cm">// Fibonacci: 0,1,1,2,3,5,8,13,21...</span>
<span class="kw">function</span> <span class="fn">fibonacci</span>(n) {
  <span class="kw">if</span> (n <= <span class="num">1</span>) <span class="kw">return</span> n; <span class="cm">// Base case</span>
  <span class="kw">return</span> <span class="fn">fibonacci</span>(n-<span class="num">1</span>) + <span class="fn">fibonacci</span>(n-<span class="num">2</span>);
}
<span class="builtin">console</span>.log(<span class="fn">fibonacci</span>(<span class="num">7</span>)); <span class="cm">// 13</span>

<span class="cm">// Power: base^exp</span>
<span class="kw">function</span> <span class="fn">power</span>(base, exp) {
  <span class="kw">if</span> (exp === <span class="num">0</span>) <span class="kw">return</span> <span class="num">1</span>;
  <span class="kw">return</span> base * <span class="fn">power</span>(base, exp - <span class="num">1</span>);
}
<span class="builtin">console</span>.log(<span class="fn">power</span>(<span class="num">2</span>, <span class="num">8</span>)); <span class="cm">// 256</span>`)}
</div>
<div class="section">
  <div class="section-title">Factorial Calculator</div>
  <div class="interactive-demo">
    <input id="facInput" type="number" value="5" min="0" max="12" style="width:80px;padding:8px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:13px;text-align:center;outline:none">
    <button class="demo-btn" onclick="calcFactorial()"><span>▶ Factorial</span></button>
    <button class="demo-btn green-btn" onclick="calcFib()"><span>▶ Fibonacci</span></button>
    <div class="demo-output" id="facOut" style="min-height:80px;">// Result here...</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>File system navigation (folder లో folder), JSON nested data processing, DOM tree traversal, Organization hierarchy (CEO→Manager→Employee), Maze solving, Merge sort algorithm — అన్నీ recursion వాడతాయి!</div>
${navButtons('recursion')}`;

// ------- ARRAYS -------
topics.arrayintro = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Introduction to Arrays</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 3</span><span class="badge badge-green">Data Structures</span></div>
</div>
<div class="section">
  <div class="section-title">Array అంటే ఏమిటి?</div>
  <div class="section-body"><p>Array అనేది multiple values ని ఒక variable లో ordered గా store చేసే data structure. ప్రతి item కి index ఉంటుంది — <strong>0 నుండి మొదలు</strong> (zero-based).</p></div>
  <div class="memory-visual">
    <div class="memory-cell"><div class="mem-addr">Index: 0</div><div class="mem-val" style="color:var(--neon-green)">"apple"</div><div class="mem-name">fruits[0]</div></div>
    <div class="memory-cell"><div class="mem-addr">Index: 1</div><div class="mem-val" style="color:var(--neon-blue)">"banana"</div><div class="mem-name">fruits[1]</div></div>
    <div class="memory-cell"><div class="mem-addr">Index: 2</div><div class="mem-val" style="color:var(--neon-gold)">"mango"</div><div class="mem-name">fruits[2]</div></div>
    <div class="memory-cell"><div class="mem-addr">Index: 3</div><div class="mem-val" style="color:#d080ff">"grapes"</div><div class="mem-name">fruits[3]</div></div>
  </div>
</div>
<div class="section">
  <div class="section-title">Array Methods</div>
  ${codeBlock('JavaScript',`<span class="kw">let</span> fruits = [<span class="str">"apple"</span>, <span class="str">"banana"</span>, <span class="str">"mango"</span>];

<span class="cm">// Access</span>
fruits[<span class="num">0</span>];        <span class="cm">// "apple"</span>
fruits[fruits.length - <span class="num">1</span>]; <span class="cm">// Last item</span>

<span class="cm">// Add/Remove</span>
fruits.push(<span class="str">"grapes"</span>);    <span class="cm">// End లో add → returns new length</span>
fruits.pop();              <span class="cm">// End నుండి remove → returns removed</span>
fruits.unshift(<span class="str">"kiwi"</span>);  <span class="cm">// Start లో add</span>
fruits.shift();            <span class="cm">// Start నుండి remove</span>

<span class="cm">// Search</span>
fruits.indexOf(<span class="str">"mango"</span>);    <span class="cm">// 2 (index)</span>
fruits.includes(<span class="str">"banana"</span>);  <span class="cm">// true</span>
fruits.find(f => f.length > <span class="num">5</span>); <span class="cm">// "banana"</span>

<span class="cm">// Transform</span>
fruits.map(f => f.toUpperCase()); <span class="cm">// ["APPLE","BANANA","MANGO"]</span>
fruits.filter(f => f.length > <span class="num">5</span>); <span class="cm">// ["banana","grapes"]</span>
fruits.sort();              <span class="cm">// Alphabetical sort</span>
fruits.reverse();           <span class="cm">// Reverse</span>
fruits.join(", ");          <span class="cm">// "apple, banana, mango"</span>
fruits.slice(<span class="num">1</span>, <span class="num">3</span>);        <span class="cm">// ["banana","mango"] (no modify)</span>
fruits.splice(<span class="num">1</span>, <span class="num">1</span>, <span class="str">"pear"</span>); <span class="cm">// Remove 1 at idx 1, add "pear"</span>

<span class="cm">// Reduce — sum all</span>
<span class="kw">let</span> nums = [<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>,<span class="num">4</span>,<span class="num">5</span>];
<span class="kw">let</span> sum = nums.reduce((acc, val) => acc + val, <span class="num">0</span>); <span class="cm">// 15</span>`)}
</div>
<div class="section">
  <div class="section-title">Array Playground</div>
  <div class="interactive-demo">
    <div id="arrayDisplay" style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap"></div>
    <button class="demo-btn" onclick="arrPush()"><span>push(item)</span></button>
    <button class="demo-btn green-btn" onclick="arrPop()"><span>pop()</span></button>
    <button class="demo-btn purple-btn" onclick="arrSort()"><span>sort()</span></button>
    <button class="demo-btn" onclick="arrReverse()" style="border-color:rgba(255,215,0,0.4);color:var(--neon-gold);background:rgba(255,215,0,0.1)"><span>reverse()</span></button>
    <div class="demo-output" id="arrOut">// Array operations here...</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Ola nearby drivers array — sort() for nearest. Swiggy restaurant list — filter() for veg only. Instagram feed — push() when new post loads. Amazon cart — splice() when item removed. Flipkart search — find() for specific product!</div>
${navButtons('arrayintro')}`;

topics.arraydecl = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Declaring & Allocating Arrays</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 3</span><span class="badge badge-green">Arrays</span></div>
</div>
<div class="section">
  <div class="section-title">Array Declaration Methods</div>
  ${codeBlock('JavaScript',`<span class="cm">// Method 1: Array Literal (Most Common)</span>
<span class="kw">let</span> nums = [<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>, <span class="num">40</span>, <span class="num">50</span>];
<span class="kw">let</span> mixed = [<span class="num">1</span>, <span class="str">"hello"</span>, <span class="kw">true</span>, <span class="kw">null</span>]; <span class="cm">// Mixed types OK</span>
<span class="kw">let</span> empty = [];                             <span class="cm">// Empty array</span>

<span class="cm">// Method 2: Array Constructor</span>
<span class="kw">let</span> arr = <span class="kw">new</span> Array(<span class="num">5</span>);         <span class="cm">// 5 empty slots</span>
<span class="kw">let</span> arr2 = <span class="kw">new</span> Array(<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>); <span class="cm">// [1,2,3]</span>

<span class="cm">// Method 3: Array.from()</span>
<span class="kw">let</span> from1 = Array.from(<span class="str">"Hello"</span>); <span class="cm">// ['H','e','l','l','o']</span>
<span class="kw">let</span> from2 = Array.from({length:<span class="num">5</span>}, (_,i) => i+<span class="num">1</span>); <span class="cm">// [1,2,3,4,5]</span>

<span class="cm">// Method 4: Array.of()</span>
<span class="kw">let</span> of1 = Array.of(<span class="num">7</span>); <span class="cm">// [7] (not 7 empty slots!)</span>

<span class="cm">// Spread operator</span>
<span class="kw">let</span> original = [<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>];
<span class="kw">let</span> copy = [...original];     <span class="cm">// True copy!</span>
<span class="kw">let</span> merged = [...original, ...[<span class="num">4</span>,<span class="num">5</span>]]; <span class="cm">// [1,2,3,4,5]</span>

<span class="cm">// Destructuring</span>
<span class="kw">let</span> [first, second, ...rest] = [<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>, <span class="num">40</span>];
<span class="builtin">console</span>.log(first);  <span class="cm">// 10</span>
<span class="builtin">console</span>.log(second); <span class="cm">// 20</span>
<span class="builtin">console</span>.log(rest);   <span class="cm">// [30, 40]</span>`)}
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>API response data — <code>Array.from(response.data)</code>. Create grid — <code>Array.from({length:10}, (_,i)=>i)</code>. Combine search results — spread operator merge. React props destructuring!</div>
${navButtons('arraydecl')}`;

topics.refparams = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">References & Reference Parameters</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 3</span><span class="badge badge-red">Important</span></div>
</div>
<div class="section">
  <div class="section-title">Pass by Value vs Pass by Reference</div>
  ${codeBlock('JavaScript',`<span class="cm">// PRIMITIVE — Pass by Value (copy)</span>
<span class="kw">function</span> <span class="fn">changeValue</span>(x) {
  x = <span class="num">100</span>; <span class="cm">// Copy ని change చేస్తుంది</span>
}
<span class="kw">let</span> num = <span class="num">50</span>;
<span class="fn">changeValue</span>(num);
<span class="builtin">console</span>.log(num); <span class="cm">// Still 50! Original unchanged</span>

<span class="cm">// ARRAY/OBJECT — Pass by Reference (same memory)</span>
<span class="kw">function</span> <span class="fn">changeArray</span>(arr) {
  arr.push(<span class="num">99</span>); <span class="cm">// Original modify అవుతుంది!</span>
}
<span class="kw">let</span> myArr = [<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>];
<span class="fn">changeArray</span>(myArr);
<span class="builtin">console</span>.log(myArr); <span class="cm">// [1, 2, 3, 99] — Changed!</span>

<span class="cm">// To avoid — use spread operator</span>
<span class="kw">function</span> <span class="fn">safePush</span>(arr, item) {
  <span class="kw">return</span> [...arr, item]; <span class="cm">// New array return!</span>
}
<span class="kw">let</span> original = [<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>];
<span class="kw">let</span> newArr = <span class="fn">safePush</span>(original, <span class="num">4</span>);
<span class="builtin">console</span>.log(original); <span class="cm">// [1,2,3] — Unchanged!</span>
<span class="builtin">console</span>.log(newArr);   <span class="cm">// [1,2,3,4]</span>`)}
</div>
<div class="box box-tip"><div class="box-label">💡 Immutability</div>React, Redux లో state ని directly modify చేయకూడదు — always spread operator తో new array/object create చేయాలి. ఇది performance optimization కి crucial!</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Redux state: <code>return [...state, newItem]</code> — never <code>state.push()</code>. Banking: transaction history array — direct modify dangerous, always create new record!</div>
${navButtons('refparams')}`;

topics.arrayfunc = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Passing Arrays to Functions</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 3</span><span class="badge badge-green">Arrays</span></div>
</div>
<div class="section">
  <div class="section-title">Array Function Examples</div>
  ${codeBlock('JavaScript',`<span class="cm">// Shopping cart total</span>
<span class="kw">function</span> <span class="fn">calculateTotal</span>(prices) {
  <span class="kw">return</span> prices.reduce((sum, p) => sum + p, <span class="num">0</span>);
}
<span class="kw">let</span> cart = [<span class="num">299</span>, <span class="num">599</span>, <span class="num">149</span>, <span class="num">899</span>];
<span class="builtin">console</span>.log(<span class="fn">calculateTotal</span>(cart)); <span class="cm">// 1946</span>

<span class="cm">// Filter products by category</span>
<span class="kw">function</span> <span class="fn">filterCategory</span>(products, category) {
  <span class="kw">return</span> products.filter(p => p.category === category);
}
<span class="kw">let</span> items = [
  {name:<span class="str">"Shirt"</span>, category:<span class="str">"clothing"</span>},
  {name:<span class="str">"Phone"</span>, category:<span class="str">"electronics"</span>},
  {name:<span class="str">"Jeans"</span>, category:<span class="str">"clothing"</span>}
];
<span class="builtin">console</span>.log(<span class="fn">filterCategory</span>(items, <span class="str">"clothing"</span>));

<span class="cm">// Find max/min</span>
<span class="kw">function</span> <span class="fn">findMax</span>(nums) {
  <span class="kw">return</span> Math.max(...nums);
}
<span class="kw">let</span> scores = [<span class="num">85</span>, <span class="num">92</span>, <span class="num">78</span>, <span class="num">96</span>, <span class="num">88</span>];
<span class="builtin">console</span>.log(<span class="fn">findMax</span>(scores)); <span class="cm">// 96</span>

<span class="cm">// Sort students by marks</span>
<span class="kw">function</span> <span class="fn">rankStudents</span>(students) {
  <span class="kw">return</span> [...students].sort((a,b) => b.marks - a.marks);
}
<span class="kw">let</span> students = [
  {name:<span class="str">"Ravi"</span>, marks:<span class="num">85</span>},
  {name:<span class="str">"Priya"</span>, marks:<span class="num">92</span>},
  {name:<span class="str">"Kumar"</span>, marks:<span class="num">78</span>}
];
<span class="builtin">console</span>.log(<span class="fn">rankStudents</span>(students));
<span class="cm">// [{Priya:92}, {Ravi:85}, {Kumar:78}]</span>`)}
</div>
<div class="section">
  <div class="section-title">🛒 Shopping Cart — map/filter/reduce Demo</div>
  <div class="interactive-demo">
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">
      <button class="demo-btn" onclick="arrFuncDemo('map')"><span>map() — Apply Discount</span></button>
      <button class="demo-btn green-btn" onclick="arrFuncDemo('filter')"><span>filter() — Under ₹500</span></button>
      <button class="demo-btn purple-btn" onclick="arrFuncDemo('reduce')"><span>reduce() — Total</span></button>
      <button class="demo-btn" style="border-color:rgba(255,215,0,0.4);color:var(--neon-gold);background:rgba(255,215,0,0.1)" onclick="arrFuncDemo('find')"><span>find() — Search</span></button>
    </div>
    <div class="demo-output" id="arrFuncOut">// Shopping cart array methods demo...</div>
  </div>
</div>
<div class="section">
  <div class="section-title">🏆 Student Ranker — Sort Demo</div>
  <div class="interactive-demo">
    <button class="demo-btn" onclick="studentRankDemo()"><span>▶ Rank Students by Marks</span></button>
    <button class="demo-btn green-btn" onclick="studentTopperDemo()"><span>🥇 Find Topper</span></button>
    <div class="demo-output" id="rankOut">// Student data sort demo...</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>E-commerce search filter, Student grade ranking, Stock market high/low, Cricket player batting average calculation, Hospital patient record sorting — all use arrays with functions!</div>
${navButtons('arrayfunc')}`;

topics.multidim = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Multidimensional Arrays</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 3</span><span class="badge badge-purple">2D Arrays</span></div>
</div>
<div class="section">
  <div class="section-title">2D Array — Array of Arrays</div>
  ${codeBlock('JavaScript',`<span class="cm">// 3x3 Matrix</span>
<span class="kw">let</span> matrix = [
  [<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>],   <span class="cm">// Row 0</span>
  [<span class="num">4</span>, <span class="num">5</span>, <span class="num">6</span>],   <span class="cm">// Row 1</span>
  [<span class="num">7</span>, <span class="num">8</span>, <span class="num">9</span>]    <span class="cm">// Row 2</span>
];
<span class="builtin">console</span>.log(matrix[<span class="num">0</span>][<span class="num">0</span>]); <span class="cm">// 1</span>
<span class="builtin">console</span>.log(matrix[<span class="num">1</span>][<span class="num">2</span>]); <span class="cm">// 6</span>
<span class="builtin">console</span>.log(matrix[<span class="num">2</span>][<span class="num">1</span>]); <span class="cm">// 8</span>

<span class="cm">// Cinema seats — booked=true</span>
<span class="kw">let</span> seats = [
  [<span class="kw">false</span>, <span class="kw">true</span>,  <span class="kw">false</span>, <span class="kw">true</span> ],  <span class="cm">// Row A</span>
  [<span class="kw">true</span>,  <span class="kw">false</span>, <span class="kw">false</span>, <span class="kw">false</span>],  <span class="cm">// Row B</span>
  [<span class="kw">false</span>, <span class="kw">false</span>, <span class="kw">true</span>,  <span class="kw">false</span>]   <span class="cm">// Row C</span>
];
seats[<span class="num">1</span>][<span class="num">2</span>] = <span class="kw">true</span>; <span class="cm">// Book B3</span>

<span class="cm">// Nested loop to display</span>
<span class="kw">for</span> (<span class="kw">let</span> row = <span class="num">0</span>; row < seats.length; row++) {
  <span class="kw">let</span> rowStr = <span class="str">\`Row \${String.fromCharCode(65+row)}: \`</span>;
  <span class="kw">for</span> (<span class="kw">let</span> col = <span class="num">0</span>; col < seats[row].length; col++) {
    rowStr += seats[row][col] ? <span class="str">"🔴"</span> : <span class="str">"🟢"</span>;
  }
  <span class="builtin">console</span>.log(rowStr);
}</span>`)}
</div>
<div class="section">
  <div class="section-title">Seat Booking Simulator</div>
  <div class="interactive-demo">
    <div id="seatGrid" style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;max-width:200px;margin-bottom:10px"></div>
    <button class="demo-btn" onclick="initSeats()"><span>🎬 Init Seats</span></button>
    <div class="demo-output" id="seatOut">// Click "Init Seats" to start!</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>BookMyShow seat selection (2D array). Excel spreadsheet data. Chess board (8×8). Tic-tac-toe (3×3). Battleship game (10×10). Sudoku puzzle (9×9). Image pixels (width × height × 3 colors)!</div>
${navButtons('multidim')}`;

// ------- EVENTS -------
topics.eventreg = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Registering Event Handlers</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 4</span><span class="badge badge-green">Events</span></div>
</div>
<div class="section">
  <div class="section-title">Events అంటే ఏమిటి?</div>
  <div class="section-body"><p>User webpage తో interact చేసినప్పుడు — click, type, scroll, hover — ఇవన్నీ <strong>events</strong>. JavaScript events ని "listen" చేసి respond చేస్తుంది.</p></div>
  ${codeBlock('JavaScript',`<span class="cm">// Method 1: addEventListener — Best Practice!</span>
<span class="kw">let</span> btn = document.getElementById(<span class="str">"myBtn"</span>);

btn.addEventListener(<span class="str">"click"</span>, <span class="kw">function</span>(event) {
  <span class="builtin">console</span>.log(<span class="str">"Button clicked!"</span>);
  <span class="builtin">console</span>.log(event.target);   <span class="cm">// Clicked element</span>
  <span class="builtin">console</span>.log(event.clientX);  <span class="cm">// Mouse X position</span>
});

<span class="cm">// Arrow function</span>
btn.addEventListener(<span class="str">"click"</span>, (e) => {
  e.target.style.background = <span class="str">"blue"</span>;
});

<span class="cm">// Multiple events</span>
btn.addEventListener(<span class="str">"mouseenter"</span>, () => btn.style.color = <span class="str">"red"</span>);
btn.addEventListener(<span class="str">"mouseleave"</span>, () => btn.style.color = <span class="str">"black"</span>);
btn.addEventListener(<span class="str">"keydown"</span>, (e) => {
  <span class="builtin">console</span>.log(<span class="str">"Key pressed: "</span> + e.key);
});

<span class="cm">// Remove event listener</span>
<span class="kw">function</span> <span class="fn">clickHandler</span>() { <span class="builtin">console</span>.log(<span class="str">"Clicked!"</span>); }
btn.addEventListener(<span class="str">"click"</span>, clickHandler);
btn.removeEventListener(<span class="str">"click"</span>, clickHandler); <span class="cm">// Remove</span>

<span class="cm">// Event delegation — parent manages children</span>
document.getElementById(<span class="str">"list"</span>).addEventListener(<span class="str">"click"</span>, (e) => {
  <span class="kw">if</span> (e.target.tagName === <span class="str">"LI"</span>) {
    <span class="builtin">console</span>.log(<span class="str">"List item: "</span> + e.target.textContent);
  }
});</span>`)}
</div>
<div class="section">
  <div class="section-title">Event Listener Playground</div>
  <div class="interactive-demo">
    <div id="eventBox" style="width:100%;height:80px;background:rgba(0,212,255,0.05);border:2px dashed rgba(0,212,255,0.2);border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all 0.3s;font-size:13px;color:var(--text-muted)">
      Hover, Click, or Double-click here!
    </div>
    <div class="demo-output" id="eventOut">// Events ఇక్కడ log అవుతాయి...</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Flipkart "Buy Now" — click event. Search bar typing — keyup event for live suggestions. Form submit — submit event for validation. Scroll to bottom — scroll event for infinite load. Image hover — mouseenter/leave for zoom effect!</div>
${navButtons('eventreg')}`;

topics.eventhandlers = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Event Handlers — onload, onmouseover, onfocus...</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 4</span><span class="badge badge-green">Events</span></div>
</div>
<div class="section">
  <div class="section-title">Common Event Types</div>
  <div class="table-wrap"><table>
    <tr><th>Event</th><th>Trigger</th><th>Real Usage</th></tr>
    <tr><td><code>load</code></td><td>Page/resource loaded</td><td>Welcome popup, hide spinner</td></tr>
    <tr><td><code>mouseover</code></td><td>Mouse enters element</td><td>Show tooltip, highlight</td></tr>
    <tr><td><code>mouseout</code></td><td>Mouse leaves element</td><td>Hide tooltip</td></tr>
    <tr><td><code>focus</code></td><td>Input gets focus</td><td>Border highlight, show hint</td></tr>
    <tr><td><code>blur</code></td><td>Input loses focus</td><td>Validate input</td></tr>
    <tr><td><code>submit</code></td><td>Form submitted</td><td>Validate before send</td></tr>
    <tr><td><code>reset</code></td><td>Form reset</td><td>Confirm before clear</td></tr>
    <tr><td><code>keyup</code></td><td>Key released</td><td>Live search, char count</td></tr>
    <tr><td><code>change</code></td><td>Value changed</td><td>Dropdown selection</td></tr>
    <tr><td><code>scroll</code></td><td>Page scrolled</td><td>Infinite scroll, back-to-top</td></tr>
    <tr><td><code>resize</code></td><td>Window resized</td><td>Responsive layout update</td></tr>
  </table></div>
</div>
<div class="section">
  <div class="section-title">Code Examples</div>
  ${codeBlock('JavaScript',`<span class="cm">// onload — page ready</span>
window.addEventListener(<span class="str">"load"</span>, () => {
  document.getElementById(<span class="str">"spinner"</span>).style.display = <span class="str">"none"</span>;
  <span class="builtin">console</span>.log(<span class="str">"Page fully loaded!"</span>);
});

<span class="cm">// focus & blur — form validation</span>
<span class="kw">let</span> emailInput = document.getElementById(<span class="str">"email"</span>);
emailInput.addEventListener(<span class="str">"focus"</span>, () => {
  emailInput.style.border = <span class="str">"2px solid #00d4ff"</span>;
  emailInput.nextElementSibling.textContent = <span class="str">"Enter valid email"</span>;
});
emailInput.addEventListener(<span class="str">"blur"</span>, () => {
  emailInput.style.border = <span class="str">"1px solid #ccc"</span>;
  <span class="kw">if</span> (!emailInput.value.includes(<span class="str">"@"</span>)) {
    emailInput.style.borderColor = <span class="str">"red"</span>;
  }
});

<span class="cm">// onsubmit — prevent default, validate</span>
document.getElementById(<span class="str">"myForm"</span>)
  .addEventListener(<span class="str">"submit"</span>, (e) => {
    e.preventDefault(); <span class="cm">// Stop default submit</span>
    <span class="kw">let</span> name = document.getElementById(<span class="str">"name"</span>).value;
    <span class="kw">if</span> (!name.trim()) {
      <span class="builtin">alert</span>(<span class="str">"Name required!"</span>);
      <span class="kw">return</span>;
    }
    <span class="builtin">console</span>.log(<span class="str">"Submitting form for: "</span> + name);
  });

<span class="cm">// keyup — live search</span>
document.getElementById(<span class="str">"search"</span>)
  .addEventListener(<span class="str">"keyup"</span>, (e) => {
    <span class="kw">let</span> query = e.target.value.toLowerCase();
    document.querySelectorAll(<span class="str">".product"</span>).forEach(p => {
      p.style.display = p.textContent.toLowerCase()
        .includes(query) ? <span class="str">"block"</span> : <span class="str">"none"</span>;
    });
  });</span>`)}
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Gmail compose: focus=border blue, blur=validate, submit=send. Amazon search: keyup=live suggestions. YouTube: scroll=load more videos. Online exam: beforeunload=warn if leaving. Payment: focus on card field=show security icon!</div>
${navButtons('eventhandlers')}`;

topics.eventbubbling = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Event Bubbling in JavaScript</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 4</span><span class="badge badge-red">Advanced</span></div>
</div>
<div class="section">
  <div class="section-title">Event Bubbling అంటే ఏమిటి?</div>
  <div class="section-body"><p>Inner element లో event fire అయినప్పుడు, అది parent → grandparent → document వరకు <strong>bubble up</strong> అవుతుంది. చిన్న రాయి water లో వేసినప్పుడు ripples outer గా spread అవడం లా!</p></div>
  <div class="flow-diagram">
    <div class="flow-node red">button click</div>
    <div class="flow-arrow">↑</div>
    <div class="flow-node">div fires</div>
    <div class="flow-arrow">↑</div>
    <div class="flow-node gold">section fires</div>
    <div class="flow-arrow">↑</div>
    <div class="flow-node green">document fires</div>
  </div>
</div>
<div class="section">
  <div class="section-title">Bubbling Code</div>
  ${codeBlock('JavaScript',`<span class="cm">// HTML Structure</span>
<span class="cm">// &lt;div id="outer"&gt;</span>
<span class="cm">//   &lt;div id="inner"&gt;</span>
<span class="cm">//     &lt;button id="btn"&gt;Click&lt;/button&gt;</span>
<span class="cm">//   &lt;/div&gt;</span>
<span class="cm">// &lt;/div&gt;</span>

document.getElementById(<span class="str">"btn"</span>)
  .addEventListener(<span class="str">"click"</span>, () => <span class="builtin">console</span>.log(<span class="str">"1. Button!"</span>));
document.getElementById(<span class="str">"inner"</span>)
  .addEventListener(<span class="str">"click"</span>, () => <span class="builtin">console</span>.log(<span class="str">"2. Inner!"</span>));
document.getElementById(<span class="str">"outer"</span>)
  .addEventListener(<span class="str">"click"</span>, () => <span class="builtin">console</span>.log(<span class="str">"3. Outer!"</span>));

<span class="cm">// Button click చేస్తే output:</span>
<span class="cm">// 1. Button!</span>
<span class="cm">// 2. Inner!</span>
<span class="cm">// 3. Outer!</span>

<span class="cm">// stopPropagation() — Bubble ఆపడం</span>
document.getElementById(<span class="str">"btn"</span>)
  .addEventListener(<span class="str">"click"</span>, (e) => {
    e.stopPropagation(); <span class="cm">// Parent కి bubble కాదు!</span>
    <span class="builtin">console</span>.log(<span class="str">"Only Button!"</span>);
  });

<span class="cm">// preventDefault() — Default action cancel</span>
document.getElementById(<span class="str">"myLink"</span>)
  .addEventListener(<span class="str">"click"</span>, (e) => {
    e.preventDefault(); <span class="cm">// Navigation cancel</span>
    <span class="builtin">console</span>.log(<span class="str">"Link click prevented!"</span>);
  });

<span class="cm">// Event Delegation — One listener for many children</span>
document.getElementById(<span class="str">"todoList"</span>)
  .addEventListener(<span class="str">"click"</span>, (e) => {
    <span class="kw">if</span> (e.target.matches(<span class="str">".delete-btn"</span>)) {
      e.target.closest(<span class="str">"li"</span>).remove(); <span class="cm">// Delete todo item</span>
    }
  });</span>`)}
</div>
<div class="section">
  <div class="section-title">Bubbling Demo</div>
  <div class="interactive-demo">
    <div id="bubbleOuter" style="background:rgba(191,0,255,0.08);border:2px solid rgba(191,0,255,0.3);border-radius:10px;padding:20px;cursor:pointer;text-align:center">
      Outer Div
      <div id="bubbleInner" style="background:rgba(0,212,255,0.08);border:2px solid rgba(0,212,255,0.3);border-radius:8px;padding:15px;margin-top:10px">
        Inner Div
        <button id="bubbleBtn" class="demo-btn" style="margin-top:8px" onclick="event.stopPropagation();bubbleLog('Button (no bubble)')"><span>Click Me (stopPropagation)</span></button>
      </div>
    </div>
    <div class="demo-output" id="bubbleOut">// Click outer, inner, or button to see bubbling...</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Modal close button — stopPropagation prevents modal container click. Dropdown menu — document click listener closes dropdown (bubbling!). Todo list delete — event delegation. Accordion — bubbling to parent handler. Context menu — prevent default on right-click!</div>
${navButtons('eventbubbling')}`;

// ------- OBJECTS -------
topics.objintro = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Introduction to Object Technology</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 5</span><span class="badge badge-gold">OOP</span></div>
</div>
<div class="section">
  <div class="section-title">Objects అంటే ఏమిటి?</div>
  <div class="section-body"><p>Object అనేది related data మరియు functions ని ఒకచోట group చేసే container. Real world entity లా — Car object కి color, speed properties ఉంటాయి, drive() method ఉంటుంది.</p></div>
  ${codeBlock('JavaScript',`<span class="cm">// Object literal</span>
<span class="kw">let</span> student = {
  name: <span class="str">"Ravi Kumar"</span>,     <span class="cm">// Property</span>
  age: <span class="num">20</span>,
  college: <span class="str">"JNTU"</span>,
  grades: [<span class="num">85</span>, <span class="num">90</span>, <span class="num">78</span>],
  address: {                  <span class="cm">// Nested object</span>
    city: <span class="str">"Hyderabad"</span>,
    state: <span class="str">"Telangana"</span>
  },
  getAverage: <span class="kw">function</span>() {   <span class="cm">// Method</span>
    <span class="kw">let</span> sum = this.grades.reduce((a,b) => a+b, <span class="num">0</span>);
    <span class="kw">return</span> (sum / this.grades.length).toFixed(<span class="num">1</span>);
  }
};

<span class="builtin">console</span>.log(student.name);           <span class="cm">// Dot notation</span>
<span class="builtin">console</span>.log(student[<span class="str">"age"</span>]);         <span class="cm">// Bracket notation</span>
<span class="builtin">console</span>.log(student.address.city);    <span class="cm">// Nested access</span>
<span class="builtin">console</span>.log(student.getAverage());    <span class="cm">// Method call: 84.3</span>

<span class="cm">// Add/modify/delete properties</span>
student.email = <span class="str">"ravi@example.com"</span>; <span class="cm">// Add</span>
student.age = <span class="num">21</span>;                    <span class="cm">// Modify</span>
<span class="kw">delete</span> student.college;               <span class="cm">// Delete</span>

<span class="cm">// Object destructuring</span>
<span class="kw">let</span> { name, age, address: { city } } = student;
<span class="builtin">console</span>.log(<span class="str">\`\${name}, \${age}, \${city}\`</span>);</span>`)}
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Every real world thing is an object! User object (name, email, address, cart). Product object (id, name, price, stock). Order object (orderId, items, total, status). API response is always JSON = JavaScript Object Notation!</div>
${navButtons('objintro')}`;

topics.mathobj = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Math Object</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 5</span><span class="badge badge-green">Built-in Objects</span></div>
</div>
<div class="section">
  <div class="section-title">Math Object Methods</div>
  ${codeBlock('JavaScript',`<span class="cm">// Constants</span>
Math.PI;    <span class="cm">// 3.14159... — Circle area: πr²</span>
Math.E;     <span class="cm">// 2.71828... — Euler's number</span>

<span class="cm">// Rounding</span>
Math.round(<span class="num">4.7</span>);   <span class="cm">// 5 — nearest integer</span>
Math.ceil(<span class="num">4.1</span>);    <span class="cm">// 5 — always round up</span>
Math.floor(<span class="num">4.9</span>);   <span class="cm">// 4 — always round down</span>
Math.trunc(<span class="num">4.9</span>);   <span class="cm">// 4 — remove decimal</span>

<span class="cm">// Math operations</span>
Math.abs(-<span class="num">42</span>);     <span class="cm">// 42 — absolute value</span>
Math.sqrt(<span class="num">144</span>);    <span class="cm">// 12 — square root</span>
Math.cbrt(<span class="num">27</span>);     <span class="cm">// 3  — cube root</span>
Math.pow(<span class="num">2</span>, <span class="num">10</span>);   <span class="cm">// 1024 — 2^10</span>
Math.log(<span class="num">1</span>);       <span class="cm">// 0 — natural log</span>
Math.log2(<span class="num">8</span>);      <span class="cm">// 3 — log base 2</span>
Math.log10(<span class="num">1000</span>);  <span class="cm">// 3 — log base 10</span>

<span class="cm">// Min/Max</span>
Math.max(<span class="num">3</span>,<span class="num">8</span>,<span class="num">1</span>,<span class="num">9</span>,<span class="num">5</span>); <span class="cm">// 9</span>
Math.min(<span class="num">3</span>,<span class="num">8</span>,<span class="num">1</span>,<span class="num">9</span>,<span class="num">5</span>); <span class="cm">// 1</span>
Math.max(...[<span class="num">1</span>,<span class="num">5</span>,<span class="num">3</span>]);  <span class="cm">// 5 (with array spread)</span>

<span class="cm">// Random</span>
Math.random();             <span class="cm">// 0 to 0.999...</span>
Math.floor(Math.random() * <span class="num">6</span>) + <span class="num">1</span>; <span class="cm">// Dice: 1-6</span>
Math.floor(Math.random() * <span class="num">100</span>);   <span class="cm">// 0-99</span>

<span class="cm">// Trig (radians)</span>
Math.sin(Math.PI / <span class="num">2</span>); <span class="cm">// 1</span>
Math.cos(<span class="num">0</span>);           <span class="cm">// 1</span>`)}
</div>
<div class="section">
  <div class="section-title">Math Demo</div>
  <div class="interactive-demo">
    <button class="demo-btn" onclick="mathDemo('random')"><span>🎲 Random 1-100</span></button>
    <button class="demo-btn green-btn" onclick="mathDemo('sqrt')"><span>√ Sqrt Demo</span></button>
    <button class="demo-btn purple-btn" onclick="mathDemo('circle')"><span>⭕ Circle Area</span></button>
    <div class="demo-output" id="mathOut">// Math demos...</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Dice in Ludo: <code>Math.floor(Math.random()*6)+1</code>. OTP: 6-digit random. Discount price: <code>Math.round(original * 0.8)</code>. Indian format: display ₹1,00,000. Distance formula: <code>Math.sqrt(dx²+dy²)</code>. Stock portfolio stats!</div>
${navButtons('mathobj')}`;

topics.stringobj = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">String Object & Methods</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 5</span><span class="badge badge-green">Built-in Objects</span></div>
</div>
<div class="section">
  <div class="section-title">String Methods</div>
  ${codeBlock('JavaScript',`<span class="kw">let</span> str = <span class="str">"Hello, JavaScript World!"</span>;

<span class="cm">// Properties</span>
str.length;                  <span class="cm">// 24</span>
str[<span class="num">0</span>];                      <span class="cm">// "H"</span>

<span class="cm">// Case</span>
str.toUpperCase();           <span class="cm">// "HELLO, JAVASCRIPT WORLD!"</span>
str.toLowerCase();           <span class="cm">// "hello, javascript world!"</span>

<span class="cm">// Searching</span>
str.indexOf(<span class="str">"Java"</span>);        <span class="cm">// 7</span>
str.lastIndexOf(<span class="str">"o"</span>);       <span class="cm">// 19</span>
str.includes(<span class="str">"World"</span>);      <span class="cm">// true</span>
str.startsWith(<span class="str">"Hello"</span>);    <span class="cm">// true</span>
str.endsWith(<span class="str">"!"</span>);          <span class="cm">// true</span>
str.search(<span class="str">/java/i</span>);        <span class="cm">// 7 (regex search)</span>

<span class="cm">// Extraction</span>
str.slice(<span class="num">7</span>, <span class="num">17</span>);            <span class="cm">// "JavaScript"</span>
str.substring(<span class="num">0</span>, <span class="num">5</span>);         <span class="cm">// "Hello"</span>
str.at(-<span class="num">1</span>);                  <span class="cm">// "!" (last char)</span>

<span class="cm">// Modify (returns new string — immutable!)</span>
str.replace(<span class="str">"Hello"</span>, <span class="str">"Hi"</span>);    <span class="cm">// "Hi, JavaScript World!"</span>
str.replaceAll(<span class="str">"l"</span>, <span class="str">"L"</span>);      <span class="cm">// All l → L</span>
str.trim();                    <span class="cm">// Remove spaces both ends</span>
str.trimStart();               <span class="cm">// Remove leading spaces</span>
str.split(", ");               <span class="cm">// ["Hello", "JavaScript World!"]</span>
str.padStart(<span class="num">30</span>, <span class="str">"."</span>);       <span class="cm">// ".......Hello, JavaScript World!"</span>
str.padEnd(<span class="num">30</span>, <span class="str">"!"</span>);          <span class="cm">// Pad to 30 chars</span>
str.repeat(<span class="num">2</span>);                <span class="cm">// Repeat twice</span>

<span class="cm">// Template literals</span>
<span class="kw">let</span> name=<span class="str">"Priya"</span>, age=<span class="num">22</span>;
<span class="kw">let</span> msg = <span class="str">\`\${name} is \${age} years old.
She lives in Hyderabad.\`</span>; <span class="cm">// Multiline!</span></span>`)}
</div>
<div class="section">
  <div class="section-title">String Playground</div>
  <div class="interactive-demo">
    <input id="strInput" type="text" value="Hello World" style="width:200px;padding:8px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:13px;outline:none">
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
      <button class="demo-btn" onclick="strDemo('upper')"><span>UPPER</span></button>
      <button class="demo-btn green-btn" onclick="strDemo('reverse')"><span>Reverse</span></button>
      <button class="demo-btn purple-btn" onclick="strDemo('count')"><span>Count</span></button>
      <button class="demo-btn" style="border-color:rgba(255,215,0,0.4);color:var(--neon-gold);background:rgba(255,215,0,0.1)" onclick="strDemo('palindrome')"><span>Palindrome?</span></button>
      <button class="demo-btn" style="border-color:rgba(255,51,102,0.4);color:var(--neon-red);background:rgba(255,51,102,0.1)" onclick="strDemo('words')"><span>Word Count</span></button>
      <button class="demo-btn green-btn" onclick="strDemo('slug')"><span>URL Slug</span></button>
    </div>
    <div class="demo-output" id="strOut">// String operations...</div>
  </div>
</div>
<div class="section">
  <div class="section-title">📱 Phone Number Masker</div>
  <div class="interactive-demo">
    <input id="phoneInput" type="text" value="9876543210" placeholder="10-digit phone" style="width:180px;padding:8px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:13px;outline:none">
    <button class="demo-btn" onclick="phoneMaskDemo()"><span>Mask Number</span></button>
    <div class="demo-output" id="phoneOut">// WhatsApp style masking: ******3210</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>WhatsApp search: <code>includes()</code>. Phone validate: <code>length===10</code>. Username capitalize: <code>str[0].toUpperCase()+str.slice(1)</code>. Credit card mask: <code>"*".repeat(12)+num.slice(-4)</code>. URL slug: <code>title.toLowerCase().replace(/ /g,"-")</code>!</div>
${navButtons('stringobj')}`;

topics.dateobj = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Date Object</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 5</span><span class="badge badge-gold">Date & Time</span></div>
</div>
<div class="section">
  <div class="section-title">Date Object Methods</div>
  ${codeBlock('JavaScript',`<span class="cm">// Create date objects</span>
<span class="kw">let</span> now = <span class="kw">new</span> Date();                    <span class="cm">// Current</span>
<span class="kw">let</span> d1 = <span class="kw">new</span> Date(<span class="str">"2025-05-15"</span>);       <span class="cm">// From string</span>
<span class="kw">let</span> d2 = <span class="kw">new</span> Date(<span class="num">2025</span>, <span class="num">0</span>, <span class="num">15</span>);        <span class="cm">// Year,Month(0-11),Day</span>
<span class="kw">let</span> d3 = <span class="kw">new</span> Date(<span class="num">2025</span>,<span class="num">4</span>,<span class="num">15</span>,<span class="num">10</span>,<span class="num">30</span>,<span class="num">0</span>); <span class="cm">// +hour,min,sec</span>

<span class="cm">// Get methods</span>
now.getFullYear();  <span class="cm">// 2025</span>
now.getMonth();     <span class="cm">// 0-11 (0=Jan!)</span>
now.getDate();      <span class="cm">// 1-31 day of month</span>
now.getDay();       <span class="cm">// 0-6 (0=Sunday)</span>
now.getHours();     <span class="cm">// 0-23</span>
now.getMinutes();   <span class="cm">// 0-59</span>
now.getTime();      <span class="cm">// ms since Jan 1 1970</span>

<span class="cm">// Set methods</span>
now.setFullYear(<span class="num">2026</span>);
now.setMonth(<span class="num">11</span>);       <span class="cm">// December</span>

<span class="cm">// Age Calculator</span>
<span class="kw">function</span> <span class="fn">calculateAge</span>(dob) {
  <span class="kw">let</span> today = <span class="kw">new</span> Date();
  <span class="kw">let</span> age = today.getFullYear() - dob.getFullYear();
  <span class="kw">let</span> m = today.getMonth() - dob.getMonth();
  <span class="kw">if</span> (m < <span class="num">0</span> || (m === <span class="num">0</span> && today.getDate() < dob.getDate())) age--;
  <span class="kw">return</span> age;
}
<span class="builtin">console</span>.log(<span class="fn">calculateAge</span>(<span class="kw">new</span> Date(<span class="str">"2000-08-20"</span>)));

<span class="cm">// Format date</span>
now.toLocaleDateString(<span class="str">"en-IN"</span>);  <span class="cm">// "15/4/2025"</span>
now.toLocaleTimeString(<span class="str">"en-IN"</span>);  <span class="cm">// "10:30:00 am"</span>
now.toISOString();                 <span class="cm">// "2025-04-15T10:30:00.000Z"</span>

<span class="cm">// Time difference</span>
<span class="kw">let</span> past = <span class="kw">new</span> Date(<span class="str">"2025-01-01"</span>);
<span class="kw">let</span> diff = now - past; <span class="cm">// milliseconds</span>
<span class="kw">let</span> days = Math.floor(diff / (<span class="num">1000</span>*<span class="num">60</span>*<span class="num">60</span>*<span class="num">24</span>));</span>`)}
</div>
<div class="section">
  <div class="section-title">Live Clock & Date Tools</div>
  <div class="interactive-demo" style="text-align:center">
    <div id="liveClock" style="font-family:Orbitron,monospace;font-size:28px;color:var(--neon-blue);letter-spacing:4px;text-shadow:0 0 20px rgba(0,212,255,0.5)">--:--:--</div>
    <div id="liveDate" style="font-size:13px;color:var(--text-secondary);margin-top:4px"></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:10px">
      <button class="demo-btn" onclick="startClock()"><span>▶ Start Clock</span></button>
      <button class="demo-btn green-btn" onclick="calcAge()"><span>📅 Calc Age</span></button>
      <button class="demo-btn purple-btn" onclick="daysUntilDemo()"><span>🎆 Days to New Year</span></button>
      <button class="demo-btn" style="border-color:rgba(255,215,0,0.4);color:var(--neon-gold);background:rgba(255,215,0,0.1)" onclick="timeAgoDemo()"><span>⏱ Time Ago</span></button>
    </div>
    <input id="dobInput" type="date" style="margin-top:8px;padding:6px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:12px;outline:none">
    <div class="demo-output" id="dateOut">// Date demos...</div>
  </div>
</div>
<div class="section">
  <div class="section-title">⏳ Countdown Timer</div>
  <div class="interactive-demo">
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <input id="eventName" type="text" value="Diwali 2025" placeholder="Event name" style="width:140px;padding:8px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:12px;outline:none">
      <input id="eventDate" type="date" style="padding:8px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:12px;outline:none">
      <button class="demo-btn" onclick="countdownToEvent()"><span>⏳ Countdown</span></button>
    </div>
    <div class="demo-output" id="eventOut">// Event countdown...</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Swiggy delivery time: order time + 30 mins. "5 min ago": <code>Date.now()-postTime</code>. Birthday reminder. Train ticket valid date check. Expiry date for coupons. Countdown to Diwali/New Year!. Age verification for voting/drinking!</div>
${navButtons('dateobj')}`;

topics.boolnum = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Boolean & Number Objects</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 5</span><span class="badge badge-purple">Objects</span></div>
</div>
<div class="section">
  <div class="section-title">Number Object</div>
  ${codeBlock('JavaScript',`<span class="cm">// Number properties</span>
Number.MAX_VALUE;           <span class="cm">// 1.7976...e+308</span>
Number.MIN_VALUE;           <span class="cm">// 5e-324 (smallest positive)</span>
Number.MAX_SAFE_INTEGER;    <span class="cm">// 9007199254740991</span>
Number.MIN_SAFE_INTEGER;    <span class="cm">// -9007199254740991</span>
Number.POSITIVE_INFINITY;   <span class="cm">// Infinity</span>
Number.NaN;                 <span class="cm">// NaN</span>

<span class="cm">// Number methods</span>
<span class="kw">let</span> price = <span class="num">299.678</span>;
price.toFixed(<span class="num">2</span>);           <span class="cm">// "299.68" (rounds!)</span>
price.toPrecision(<span class="num">4</span>);        <span class="cm">// "299.7"</span>
price.toString();             <span class="cm">// "299.678"</span>
(<span class="num">255</span>).toString(<span class="num">16</span>);          <span class="cm">// "ff" (hex)</span>
(<span class="num">7</span>).toString(<span class="num">2</span>);             <span class="cm">// "111" (binary)</span>

<span class="cm">// Locale formatting</span>
(<span class="num">1500000</span>).toLocaleString(<span class="str">"en-IN"</span>); <span class="cm">// "15,00,000"</span>
(<span class="num">1500000</span>).toLocaleString(<span class="str">"en-US"</span>); <span class="cm">// "1,500,000"</span>

<span class="cm">// Intl.NumberFormat</span>
<span class="kw">new</span> Intl.NumberFormat(<span class="str">"en-IN"</span>, {
  style: <span class="str">"currency"</span>, currency: <span class="str">"INR"</span>
}).format(<span class="num">150000</span>); <span class="cm">// "₹1,50,000.00"</span>

<span class="cm">// Boolean</span>
<span class="cm">// Falsy: false, 0, -0, "", null, undefined, NaN</span>
<span class="cm">// Truthy: everything else</span>
Boolean(<span class="num">0</span>);       <span class="cm">// false</span>
Boolean(<span class="str">""</span>);      <span class="cm">// false</span>
Boolean([]);      <span class="cm">// true (even empty array!)</span>
Boolean({});      <span class="cm">// true (even empty object!)</span>
Boolean(<span class="str">"false"</span>); <span class="cm">// true (non-empty string!)</span></span>`)}
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Amazon price display: <code>price.toFixed(2)</code> → "₹299.00". Indian format: <code>(150000).toLocaleString("en-IN")</code> → "1,50,000". Form validate: <code>isNaN(phone)</code>. Stock price precision: <code>toPrecision(6)</code>. Boolean: user.isLoggedIn, product.inStock, order.isPaid!</div>
${navButtons('boolnum')}`;

topics.docwin = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">document & window Objects</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 5</span><span class="badge badge-green">DOM</span></div>
</div>
<div class="section">
  <div class="section-title">window Object</div>
  ${codeBlock('JavaScript',`<span class="cm">// window — top-level browser object</span>
window.innerWidth;     <span class="cm">// Browser width in px</span>
window.innerHeight;    <span class="cm">// Browser height</span>
window.outerWidth;     <span class="cm">// Entire window width</span>
window.location.href;  <span class="cm">// Current URL</span>
window.location.reload(); <span class="cm">// Reload page</span>
window.history.back(); <span class="cm">// Go back</span>
window.navigator.userAgent; <span class="cm">// Browser info</span>
window.screen.width;   <span class="cm">// Screen resolution</span>

<span class="cm">// Timers (window methods)</span>
<span class="kw">let</span> id1 = setTimeout(() => <span class="builtin">alert</span>(<span class="str">"3 sec!"</span>), <span class="num">3000</span>);
clearTimeout(id1); <span class="cm">// Cancel</span>

<span class="kw">let</span> id2 = setInterval(() => {
  <span class="builtin">console</span>.log(<span class="str">"Every 1 second"</span>);
}, <span class="num">1000</span>);
clearInterval(id2); <span class="cm">// Stop interval</span>

window.open(<span class="str">"https://google.com"</span>, <span class="str">"_blank"</span>);
window.scrollTo({ top: <span class="num">0</span>, behavior: <span class="str">"smooth"</span> });</span>`)}
</div>
<div class="section">
  <div class="section-title">document Object — DOM</div>
  ${codeBlock('JavaScript',`<span class="cm">// document — represents HTML page</span>
document.title;        <span class="cm">// Get/set page title</span>
document.URL;          <span class="cm">// Current URL</span>
document.body;         <span class="cm">// &lt;body&gt; element</span>
document.head;         <span class="cm">// &lt;head&gt; element</span>

<span class="cm">// Finding elements</span>
document.getElementById(<span class="str">"id"</span>);
document.getElementsByClassName(<span class="str">"class"</span>);
document.getElementsByTagName(<span class="str">"p"</span>);
document.querySelector(<span class="str">".class"</span>);      <span class="cm">// First match</span>
document.querySelectorAll(<span class="str">"p.active"</span>); <span class="cm">// All matches</span>

<span class="cm">// Creating elements</span>
<span class="kw">let</span> div = document.createElement(<span class="str">"div"</span>);
div.textContent = <span class="str">"Hello World"</span>;
div.className = <span class="str">"my-class"</span>;
div.id = <span class="str">"myDiv"</span>;
div.setAttribute(<span class="str">"data-id"</span>, <span class="str">"123"</span>);
div.style.color = <span class="str">"blue"</span>;
document.body.appendChild(div);
document.body.removeChild(div);

<span class="cm">// innerHTML vs textContent</span>
div.innerHTML = <span class="str">"&lt;strong&gt;Bold&lt;/strong&gt;"</span>;  <span class="cm">// Renders HTML</span>
div.textContent = <span class="str">"&lt;strong&gt;Bold&lt;/strong&gt;"</span>; <span class="cm">// Shows as text</span></span>`)}
</div>
<div class="section">
  <div class="section-title">DOM Manipulator</div>
  <div class="interactive-demo">
    <button class="demo-btn" onclick="domDemo('create')"><span>+ Create Element</span></button>
    <button class="demo-btn green-btn" onclick="domDemo('color')"><span>🎨 Random Color</span></button>
    <button class="demo-btn purple-btn" onclick="domDemo('title')"><span>📝 Change Title</span></button>
    <div id="domTarget" style="padding:10px;min-height:40px;font-size:13px;color:var(--text-secondary)">// DOM target area...</div>
    <div class="demo-output" id="domOut">// Actions ఇక్కడ log అవుతాయి...</div>
  </div>
</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Responsive design: <code>window.innerWidth &lt; 768</code>. Back-to-top: <code>window.scrollTo(0,0)</code>. Dark mode: <code>document.body.classList.toggle("dark")</code>. Dynamic todo list: createElement+appendChild. Single Page Apps (React, Vue) — all based on DOM manipulation!</div>
${navButtons('docwin')}`;

topics.cookies = ()=>`
<div class="topic-header">
  <div class="topic-header-accent"></div>
  <div class="topic-title">Using Cookies in JavaScript</div>
  <div class="topic-meta"><span class="badge badge-blue">Unit 5</span><span class="badge badge-gold">Storage</span></div>
</div>
<div class="section">
  <div class="section-title">Cookies అంటే ఏమిటి?</div>
  <div class="section-body"><p>Cookies అనేవి browser లో store అయ్యే small text data pieces (max 4KB). Server కూడా read చేయగలదు — authentication కి ideal!</p></div>
  <div class="concept-grid">
    <div class="concept-card"><div class="concept-card-icon">🍪</div><div class="concept-card-title">Cookie</div><div class="concept-card-body">4KB limit, sent to server, expiry settable, domain specific</div></div>
    <div class="concept-card"><div class="concept-card-icon">💾</div><div class="concept-card-title">localStorage</div><div class="concept-card-body">5MB, browser only, permanent until cleared, no expiry</div></div>
    <div class="concept-card"><div class="concept-card-icon">⏱️</div><div class="concept-card-title">sessionStorage</div><div class="concept-card-body">5MB, browser only, cleared on tab close, session only</div></div>
  </div>
</div>
<div class="section">
  <div class="section-title">Cookie CRUD Operations</div>
  ${codeBlock('JavaScript',`<span class="cm">// SET cookie</span>
document.cookie = <span class="str">"username=Ravi; expires=Thu, 31 Dec 2025 23:59:59 UTC; path=/"</span>;

<span class="cm">// Helper functions</span>
<span class="kw">function</span> <span class="fn">setCookie</span>(name, value, days) {
  <span class="kw">let</span> expires = <span class="str">""</span>;
  <span class="kw">if</span> (days) {
    <span class="kw">let</span> date = <span class="kw">new</span> Date();
    date.setTime(date.getTime() + (days*<span class="num">24</span>*<span class="num">60</span>*<span class="num">60</span>*<span class="num">1000</span>));
    expires = <span class="str">"; expires="</span> + date.toUTCString();
  }
  document.cookie = name + <span class="str">"="</span> + encodeURIComponent(value) + expires + <span class="str">"; path=/"</span>;
}

<span class="kw">function</span> <span class="fn">getCookie</span>(name) {
  <span class="kw">let</span> cookies = document.cookie.split(<span class="str">";"</span>);
  <span class="kw">for</span> (<span class="kw">let</span> c <span class="kw">of</span> cookies) {
    <span class="kw">let</span> [key, val] = c.trim().split(<span class="str">"="</span>);
    <span class="kw">if</span> (key === name) <span class="kw">return</span> decodeURIComponent(val);
  }
  <span class="kw">return</span> <span class="kw">null</span>;
}

<span class="kw">function</span> <span class="fn">deleteCookie</span>(name) {
  document.cookie = name + <span class="str">"=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/"</span>;
}

<span class="cm">// Usage</span>
<span class="fn">setCookie</span>(<span class="str">"theme"</span>, <span class="str">"dark"</span>, <span class="num">30</span>);   <span class="cm">// 30 days</span>
<span class="fn">getCookie</span>(<span class="str">"theme"</span>);             <span class="cm">// "dark"</span>
<span class="fn">deleteCookie</span>(<span class="str">"theme"</span>);          <span class="cm">// Delete</span>

<span class="cm">// localStorage (modern alternative)</span>
localStorage.setItem(<span class="str">"cart"</span>, JSON.stringify([<span class="str">"item1"</span>,<span class="str">"item2"</span>]));
<span class="kw">let</span> cart = JSON.parse(localStorage.getItem(<span class="str">"cart"</span>));
localStorage.removeItem(<span class="str">"cart"</span>);
localStorage.clear();</span>`)}
</div>
<div class="section">
  <div class="section-title">Cookie Manager</div>
  <div class="interactive-demo">
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">
      <input id="ckName" type="text" placeholder="Cookie name" style="width:120px;padding:7px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:12px;outline:none">
      <input id="ckValue" type="text" placeholder="Cookie value" style="width:120px;padding:7px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.25);border-radius:8px;color:var(--text-primary);font-size:12px;outline:none">
    </div>
    <button class="demo-btn" onclick="cookieSet()"><span>Set Cookie</span></button>
    <button class="demo-btn green-btn" onclick="cookieGet()"><span>Get Cookie</span></button>
    <button class="demo-btn" style="border-color:rgba(255,51,102,0.4);color:var(--neon-red);background:rgba(255,51,102,0.1)" onclick="cookieDel()"><span>Delete</span></button>
    <div class="demo-output" id="cookieOut">// Cookie operations...</div>
  </div>
</div>
<div class="box box-tip"><div class="box-label">💡 Modern Alternatives</div>localStorage (5MB, permanent), sessionStorage (session only) — cookies కంటే more powerful. కానీ cookies server కి auto-send అవుతాయి — auth sessions, CSRF tokens కి still essential. GDPR comply కి cookie consent required!</div>
<div class="box box-real"><div class="box-label">🌍 Real World</div>Amazon "Remember Me": cookie 30 days. Cart items: localStorage. Dark mode: localStorage. JWT auth token: httpOnly cookie (secure). User language: cookie. Google Analytics tracking: cookies. GDPR "Accept Cookies" popup!</div>

${navButtons('cookies')}`;

// ═══════════════════════════════════════════════
// SHOW TOPIC
// ═══════════════════════════════════════════════
let clockInterval = null;

function showTopic(id, el) {
  if (!topics[id]) return;
  const content = topics[id]();
  document.getElementById('content-area').innerHTML = content;
  document.getElementById('content-area').scrollTop = 0;
  document.querySelector('.main').scrollTop = 0;

  // Update nav
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navEl = el || document.querySelector(`[data-topic="${id}"]`);
  if (navEl) navEl.classList.add('active');
  closeSidebar();

  // Progress
  const idx = topicOrder.indexOf(id);
  const pct = ((idx+1)/topicOrder.length*100).toFixed(1);
  document.getElementById('progressFill').style.width = pct + '%';

  // Post-render inits
  setTimeout(() => {
    if (id === 'program') initDemoGreet();
    if (id === 'arrayintro') initArrayPlayground();
    if (id === 'multidim') initSeats();
    if (id === 'eventreg') initEventBox();
    if (id === 'eventbubbling') initBubbling();
  }, 50);
}

function searchTopics(q) {
  q = q.toLowerCase().trim();
  document.querySelectorAll('.nav-item').forEach(el => {
    el.style.display = (!q || el.textContent.toLowerCase().includes(q)) ? 'flex' : 'none';
  });
  document.querySelectorAll('.nav-unit').forEach(el => el.style.display = q ? 'none' : 'block');
}

// ═══════════════════════════════════════════════
// DEMO FUNCTIONS
// ═══════════════════════════════════════════════
function demoGreet() {
  const name = document.getElementById('demoName')?.value || 'Guest';
  const out = document.getElementById('demoOut');
  out.innerHTML = `<span style="color:var(--neon-green)">// Running greet("${name}")...</span><br>> "నమస్కారం, ${name}! 🙏"`;
}
function demoVar() {
  const out = document.getElementById('demoOut');
  let x = 10; x = 20;
  out.innerHTML = `<span style="color:var(--neon-green)">// var demo</span><br>var x = 10; x = 20; → x = ${x}<br>let: changeable ✅<br>const: cannot reassign ❌`;
}
function initDemoGreet() {}

// ═══════════════════════════════════════════════
// MATH DEMO (completing mathDemo)
// ═══════════════════════════════════════════════
function mathDemo(type) {
  const out = document.getElementById('mathOut');
  if (!out) return;
  switch(type) {
    case 'random':
      const r = Math.floor(Math.random()*100)+1;
      const dice = Math.floor(Math.random()*6)+1;
      out.innerHTML = `Math.random() → ${Math.random().toFixed(6)}<br>Math.floor(Math.random()*100)+1 → ${r}<br>Dice roll (1-6): ${['⚀','⚁','⚂','⚃','⚄','⚅'][dice-1]} (${dice})<br>Every call gives a different result!`;
      break;
    case 'sqrt':
      out.innerHTML = `Math.round(4.7) → ${Math.round(4.7)}<br>Math.ceil(4.1) → ${Math.ceil(4.1)}<br>Math.floor(4.9) → ${Math.floor(4.9)}<br>Math.sqrt(144) → ${Math.sqrt(144)}<br>Math.cbrt(27) → ${Math.cbrt(27)}<br>Math.abs(-42) → ${Math.abs(-42)}`;
      break;
    case 'circle':
      const r2 = 7;
      const area = (Math.PI * r2 * r2).toFixed(4);
      const circumference = (2 * Math.PI * r2).toFixed(4);
      out.innerHTML = `Circle with radius ${r2}:<br>Area = π × r² = ${Math.PI.toFixed(4)} × ${r2}² = ${area}<br>Circumference = 2π × r = ${circumference}<br>Math.PI = ${Math.PI.toFixed(10)}<br>Math.pow(${r2}, 2) = ${Math.pow(r2,2)}`;
      break;
  }
}

// ═══════════════════════════════════════════════
// STRING DEMO
// ═══════════════════════════════════════════════
function strDemo(type) {
  const input = document.getElementById('strInput');
  const out = document.getElementById('strOut');
  if (!out) return;
  const s = (input ? input.value : '') || 'Hello World';
  switch(type) {
    case 'upper':
      out.innerHTML = `Input: "${s}"<br>.toUpperCase() → "${s.toUpperCase()}"<br>.toLowerCase() → "${s.toLowerCase()}"<br>.charAt(0).toUpperCase() → "${s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()}"`;
      break;
    case 'reverse':
      const reversed = s.split('').reverse().join('');
      out.innerHTML = `Input: "${s}"<br>Reversed: "${reversed}"<br>How? split('')→reverse()→join('')<br>["H","e","l","l","o"] → ["o","l","l","e","H"] → "olleH"`;
      break;
    case 'count':
      const charCount = s.length;
      const wordCount = s.trim().split(/\s+/).length;
      const vowels = (s.match(/[aeiouAEIOU]/g)||[]).length;
      out.innerHTML = `Input: "${s}"<br>Characters: ${charCount}<br>Words: ${wordCount}<br>Vowels: ${vowels}<br>Spaces: ${(s.match(/ /g)||[]).length}`;
      break;
    case 'palindrome':
      const clean = s.toLowerCase().replace(/[^a-z0-9]/g,'');
      const isPalin = clean === clean.split('').reverse().join('');
      out.innerHTML = `Input: "${s}"<br>Cleaned: "${clean}"<br>Reversed: "${clean.split('').reverse().join('')}"<br>${isPalin ? '✅ PALINDROME!' : '❌ Not a palindrome'}<br>Try: "racecar", "level", "A man a plan a canal Panama"`;
      break;
    case 'words':
      const words = s.trim().split(/\s+/).filter(w=>w.length>0);
      out.innerHTML = `Input: "${s}"<br>Word count: ${words.length}<br>Words: ${words.map((w,i)=>`[${i}]"${w}"`).join(' ')}<br>Longest: "${words.sort((a,b)=>b.length-a.length)[0]}"`;
      break;
    case 'slug':
      const slug = s.toLowerCase().replace(/[^a-z0-9\s]/g,'').replace(/\s+/g,'-');
      out.innerHTML = `Input: "${s}"<br>URL Slug: "${slug}"<br>How? toLowerCase() → remove special chars → spaces→"-"<br>Used for: Blog URLs, SEO-friendly links`;
      break;
  }
}

function phoneMaskDemo() {
  const phone = document.getElementById('phoneInput')?.value || '9876543210';
  const out = document.getElementById('phoneOut');
  if (!out) return;
  if (phone.length !== 10 || isNaN(phone)) {
    out.innerHTML = '❌ Please enter a valid 10-digit number'; return;
  }
  const masked = '×'.repeat(6) + phone.slice(-4);
  const formatted = `+91 ${phone.slice(0,5)}-${phone.slice(5)}`;
  out.innerHTML = `Original: ${phone}<br>Masked: ${masked} (WhatsApp style)<br>Formatted: ${formatted}<br>How? "*".repeat(6) + phone.slice(-4)`;
}

// ═══════════════════════════════════════════════
// DATE / CLOCK DEMOS
// ═══════════════════════════════════════════════
function startClock() {
  const clockEl = document.getElementById('liveClock');
  const dateEl = document.getElementById('liveDate');
  const out = document.getElementById('dateOut');
  if (!clockEl) return;
  if (clockInterval) clearInterval(clockInterval);
  function tick() {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
    const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    if (dateEl) dateEl.textContent = `${days[now.getDay()]}, ${now.toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'})}`;
    if (out) out.innerHTML = `new Date() running ⟳<br>getHours(): ${now.getHours()}<br>getMinutes(): ${now.getMinutes()}<br>getSeconds(): ${now.getSeconds()}<br>Date.now(): ${Date.now()} ms`;
  }
  tick();
  clockInterval = setInterval(tick, 1000);
}

function calcAge() {
  const dob = document.getElementById('dobInput')?.value;
  const out = document.getElementById('dateOut');
  if (!out) return;
  if (!dob) {
    out.innerHTML = '📅 Please select your Date of Birth above!'; return;
  }
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  const totalDays = Math.floor((today - birth) / (1000*60*60*24));
  out.innerHTML = `DOB: ${birth.toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'})}<br>Age: ${age} years<br>Total days lived: ${totalDays.toLocaleString('en-IN')}<br>Total hours: ${(totalDays*24).toLocaleString('en-IN')}<br>Next birthday: ${new Date(today.getFullYear()+(today>new Date(today.getFullYear(),birth.getMonth(),birth.getDate())?1:0),birth.getMonth(),birth.getDate()).toLocaleDateString('en-IN')}`;
}

function daysUntilDemo() {
  const out = document.getElementById('dateOut');
  if (!out) return;
  const now = new Date();
  const newYear = new Date(`${now.getFullYear()+1}-01-01`);
  const diff = newYear - now;
  const days = Math.ceil(diff / (1000*60*60*24));
  const hours = Math.ceil(diff / (1000*60*60));
  out.innerHTML = `⏳ Countdown to New Year ${newYear.getFullYear()}<br>Days: ${days}<br>Hours: ${hours.toLocaleString('en-IN')}<br>Minutes: ${(Math.ceil(diff/(1000*60))).toLocaleString('en-IN')}<br>Today: ${now.toLocaleDateString('en-IN')}<br>Target: Jan 1, ${newYear.getFullYear()}`;
}

function timeAgoDemo() {
  const out = document.getElementById('dateOut');
  if (!out) return;
  function timeAgo(ms) {
    const sec = Math.floor(ms/1000);
    if (sec < 60) return `${sec} seconds ago`;
    const min = Math.floor(sec/60);
    if (min < 60) return `${min} minute${min>1?'s':''} ago`;
    const hr = Math.floor(min/60);
    if (hr < 24) return `${hr} hour${hr>1?'s':''} ago`;
    const d = Math.floor(hr/24);
    if (d < 30) return `${d} day${d>1?'s':''} ago`;
    return `${Math.floor(d/30)} month${Math.floor(d/30)>1?'s':''} ago`;
  }
  const now = Date.now();
  out.innerHTML = `timeAgo() — "X time ago" format:<br>${timeAgo(30000)} → 30 sec ago<br>${timeAgo(300000)} → 5 min ago<br>${timeAgo(7200000)} → 2 hrs ago<br>${timeAgo(86400000*3)} → 3 days ago<br>${timeAgo(86400000*60)} → 2 months ago<br>Used in: WhatsApp "seen", Instagram "posted X ago", Gmail timestamps!`;
}

function countdownToEvent() {
  const name = document.getElementById('eventName')?.value || 'Event';
  const dateVal = document.getElementById('eventDate')?.value;
  const out = document.getElementById('eventOut');
  if (!out) return;
  if (!dateVal) { out.innerHTML = '📅 Please select an event date!'; return; }
  const target = new Date(dateVal);
  const now = new Date();
  const diff = target - now;
  if (diff < 0) { out.innerHTML = `⏰ ${name} has already passed!`; return; }
  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
  const mins = Math.floor((diff % (1000*60*60)) / (1000*60));
  out.innerHTML = `⏳ Countdown to ${name}<br>📅 ${days} days<br>🕐 ${hours} hours<br>⏱ ${mins} minutes<br>Target: ${target.toLocaleDateString('en-IN',{weekday:'long',day:'2-digit',month:'long',year:'numeric'})}`;
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  hamBtn.style.display = "none";
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('active');
  hamBtn.style.display = "flex";
}

function demoAlert() { const out = document.getElementById('dialogOut'); out.innerHTML = '> alert("Welcome!") called<br>> User sees: [OK] button only<br>> Returns: undefined'; alert('Welcome to our website! 🎉'); }
function demoPrompt() { const name = prompt('మీ పేరు ఏమిటి?', 'Guest'); const out = document.getElementById('dialogOut'); out.innerHTML = `> prompt("మీ పేరు ఏమిటి?")<br>> User entered: "${name}"<br>> Returns: "${name}"`; }
function demoConfirm() { const r = confirm('Account delete చేయాలా?'); const out = document.getElementById('dialogOut'); out.innerHTML = `> confirm("Account delete?")<br>> User clicked: ${r?'OK':'Cancel'}<br> Returns: ${r}`; }

function checkType() {
  const v = document.getElementById('typeInput')?.value || '';
  const out = document.getElementById('typeOut');
  let parsed;
  try { parsed = JSON.parse(v); } catch(e) { parsed = v; }
  const t = typeof parsed;
  const falsy = !parsed;
  out.innerHTML = `Value: "${v}"<br>Parsed: ${JSON.stringify(parsed)}<br>typeof: "${t}"<br>isFalsy: ${falsy}<br>isNaN: ${isNaN(parsed)}<br>Boolean: ${Boolean(parsed)}`;
}

function calcDemo() {
  const a = parseFloat(document.getElementById('calcA').value);
  const b = parseFloat(document.getElementById('calcB').value);
  const op = document.getElementById('calcOp').value;
  const out = document.getElementById('calcOut');
  let result;
  switch(op) {
    case '+': result = a+b; break;
    case '-': result = a-b; break;
    case '*': result = a*b; break;
    case '/': result = b !== 0 ? (a/b).toFixed(4) : 'Cannot divide by 0!'; break;
    case '%': result = a%b; break;
  }
  out.innerHTML = `${a} ${op} ${b} = ${result}`;
}

function calcGrade() {
  const marks = parseInt(document.getElementById('gradeInput')?.value);
  const out = document.getElementById('gradeOut');
  if (isNaN(marks) || marks < 0 || marks > 100) { out.innerHTML = '❌ Please enter valid marks (0-100)'; return; }
  let grade, emoji;
  if (marks >= 90) { grade = 'A+'; emoji = '🏆'; }
  else if (marks >= 80) { grade = 'A'; emoji = '⭐'; }
  else if (marks >= 70) { grade = 'B'; emoji = '👍'; }
  else if (marks >= 60) { grade = 'C'; emoji = '✅'; }
  else { grade = 'F'; emoji = '❌'; }
  out.innerHTML = `Marks: ${marks}/100<br>Grade: ${grade} ${emoji}`;
}

let countdownTimer;
function startCountdown() {
  if (countdownTimer) clearInterval(countdownTimer);
  const from = parseInt(document.getElementById('countFrom').value) || 10;
  let count = from;
  const out = document.getElementById('countOut');
  countdownTimer = setInterval(() => {
    out.innerHTML = count > 0 ? count : '🚀 Launch!';
    out.style.color = count <= 3 ? 'var(--neon-red)' : 'var(--neon-green)';
    if (count <= 0) clearInterval(countdownTimer);
    count--;
  }, 800);
}

function genTable() {
  const n = parseInt(document.getElementById('tableNum').value) || 5;
  const out = document.getElementById('tableOut');
  let html = '';
  for (let i = 1; i <= 10; i++) {
    html += `${n} × ${i} = <span style="color:var(--neon-gold)">${n*i}</span><br>`;
  }
  out.innerHTML = html;
}

function atmDemo(op) {
  const out = document.getElementById('atmOut');
  let balance = 5000;
  switch(op) {
    case 'withdraw': 
      let withdrawAmount = parseInt(prompt("Enter withdraw amount:")) 
      if(isNaN(withdrawAmount) || withdrawAmount <= 0){ out.innerHTML = `<span class="error"> Invalid amount entered!</span>`;} 
      else if(withdrawAmount > balance){out.innerHTML = `<span class="error"> Insufficient Balance!</span><br>Available Balance: ₹${balance.toLocaleString('en-IN')}`;}
      else{ balance -= withdrawAmount;out.innerHTML = `<span class="success"> Withdrawal Successfull </span><br>Withdrawn Amount: ₹${withdrawAmount.toLocaleString('en-IN')}<br>Remaining Balance: ₹${balance.toLocaleString('en-IN')}<br>Transaction ID:TXN${Math.floor(Math.random()*999999)}`;}break;;
    case 'balance': out.innerHTML = `<span class="success"> Account Balance</span><br><br>Current Balance:₹${balance.toLocaleString('en-IN')}<br>Account Number:XXXX${Math.floor(Math.random()*9000)+1000}`; break;
    case 'deposit': 
      let depositAmount = parseInt(prompt("Enter deposit amount:"));
      if(isNaN(depositAmount) || depositAmount <= 0){out.innerHTML = `<span class="error">Invalid deposit amount!</span>`;}
      else{balance += depositAmount;out.innerHTML = `<span class="success">Deposit Successful</span><br><br>Deposited Amount:₹${depositAmount.toLocaleString('en-IN')}<br>Updated Balance:₹${balance.toLocaleString('en-IN')}`;} break;
    case 'exit': out.innerHTML = `Thank you for banking with us!<br> Session ended.`; break;
  }      
}

let secretNum, guessTries;
function newGame() {
  secretNum = Math.floor(Math.random() * 100) + 1;
  guessTries = 0;
  document.getElementById('guessOut').innerHTML = '🎮 New game started! Guess a number 1-100';
  document.getElementById('guessOut').style.color = 'var(--neon-green)';
}
function makeGuess() {
  if (!secretNum) { newGame(); return; }
  const g = parseInt(document.getElementById('guessInput').value);
  const out = document.getElementById('guessOut');
  if (isNaN(g)) { out.innerHTML = '❌ Valid number enter చేయండి!'; return; }
  guessTries++;
  if (g < secretNum) out.innerHTML = `Attempt ${guessTries}: ${g} — Too Low! 📉 Try higher.`;
  else if (g > secretNum) out.innerHTML = `Attempt ${guessTries}: ${g} — Too High! 📈 Try lower.`;
  else out.innerHTML = `🎉 Correct! ${secretNum} in ${guessTries} attempts! 🏆`;
}

function breakDemo() {
  const out = document.getElementById('bcOut');
  let fruits = ['apple','banana','mango','grapes'];
  let log = '', found = -1;
  for (let i = 0; i < fruits.length; i++) {
    if (fruits[i] === 'mango') { found = i; break; }
    log += `Checking: ${fruits[i]}<br>`;
  }
  out.innerHTML = `list of items : ['apple','banana','mango','grapes']<br>Finding Mango<br>`+log + `break! → Found "mango" at index ${found}<br>Remaining items NOT checked (efficient! ✅)`;
}
function continueDemo() {
  const out = document.getElementById('bcOut');
  let result = 'Even numbers only (odd ones skipped):<br>';
  for (let i=1; i<=10; i++) {
    if (i%2!==0) { result += `skip ${i}... `; continue; }
    result += `✅ ${i} <br>`;
  }
  out.innerHTML = result;
}

function funcDemo() {
  const name = document.getElementById('funcInput').value || 'World';
  const out = document.getElementById('funcOut');
  function greet(n) { return `నమస్కారం, ${n}! 🙏`;}
  function calcBMI(w, h) {return (w / (h * h)).toFixed(2);}
  out.innerHTML = `<span class="highlight">Function Example</span><br><br>greet("${name}")<br>Result:"${greet(name)}"<br><br>calcBMI(70, 1.75)<br>BMI:${calcBMI(70,1.75)} kg/m²`;
}

function arrowDemo() {
  const out =document.getElementById('funcOut');
  const square = n => n * n;
  const add = (a, b) => a + b;
  out.innerHTML = `<span class="highlight">Arrow Function Example</span><br><br>const square = n => n * n;<br>square(7) = ${square(7)}<br><br>const add = (a,b) => a+b;<br>add(15, 25) = ${add(15,25)}`;
}

function calcFactorial() {
  const n = parseInt(document.getElementById('facInput')?.value);
  const out = document.getElementById('facOut');
  function fact(n) { return n<=1 ? 1 : n * fact(n-1); }
  if (n < 0 || n > 12) { out.innerHTML = ' 0-12 మధ్య number enter చేయండి'; return; }
  let steps = '';
  for (let i=n; i>=1; i--) steps += `${i}${i>1?' × ':''}`;
  out.innerHTML = `factorial(${n}):<br>${steps} = ${fact(n)}<br>Call stack:<br>fact(${n}) → fact(${n-1}) → ... → fact(1) = 1`;
}
function calcFib() {
  const n = parseInt(document.getElementById('facInput')?.value);
  const out = document.getElementById('facOut');
  function fib(n) { return n<=1 ? n : fib(n-1)+fib(n-2); }
  if (n > 15) { out.innerHTML = ' Max 15 (performance)'; return; }
  let seq = [];
  for (let i=0; i<=n; i++) seq.push(fib(i));
  out.innerHTML = `fibonacci(0 to ${n}):<br>${seq.join(' → ')}<br>fibonacci(${n}) = ${fib(n)}`;
}

let demoArr;
function initArrayPlayground() {
  demoArr = ['apple', 'banana', 'mango'];
  renderArr();
}
function renderArr() {
  const display = document.getElementById('arrayDisplay');
  if (!display) return;
  display.innerHTML = demoArr.map((item, i) =>
    `<div style="background:rgba(0,212,255,0.1);border:1px solid rgba(0,212,255,0.3);border-radius:6px;padding:6px 10px;font-size:12px;cursor:pointer;transition:all 0.2s" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
      <div style="font-size:9px;color:var(--text-muted)">[${i}]</div>${item}</div>`
  ).join('');
}
function arrPush() {
  const items = ['kiwi','grapes','orange','pear','lemon'];
  const item = items[Math.floor(Math.random()*items.length)];
  demoArr.push(item);
  renderArr();
  document.getElementById('arrOut').innerHTML = `push("${item}") → length: ${demoArr.length}`;
}
function arrPop() {
  const removed = demoArr.pop();
  renderArr();
  document.getElementById('arrOut').innerHTML = `pop() removed: "${removed}" → length: ${demoArr.length}`;
}
function arrSort() {
  demoArr.sort();
  renderArr();
  document.getElementById('arrOut').innerHTML = `sort() → [${demoArr.join(', ')}]`;
}
function arrReverse() {
  demoArr.reverse();
  renderArr();
  document.getElementById('arrOut').innerHTML = `reverse() → [${demoArr.join(', ')}]`;
}

// ═══════════════════════════════════════════════
// SCOPE DEMO FUNCTIONS
// ═══════════════════════════════════════════════
let globalVar = 'Hello from Global!';
let closureCounter = (function(){
  let count = 0;
  return { inc: () => ++count, reset: () => { count = 0; return count; }, get: () => count };
})();

function scopeDemo(type) {
  const out = document.getElementById('scopeOut');
  switch(type) {
    case 'global':
      out.innerHTML = `🌍 Global Scope<br>→ globalVar = "${globalVar}"<br>→ Accessible EVERYWHERE in the file<br>→ window.globalVar = "${globalVar}"<br>✅ Any function can read/write this`;
      break;
    case 'local':
      (function(){
        let localVar = 'I am local!';
        out.innerHTML = `🏠 Local (Function) Scope<br>→ localVar = "${localVar}"<br>→ Only accessible INSIDE this function<br>→ Outside access → ❌ ReferenceError<br>→ Each function call = new scope!`;
      })();
      break;
    case 'closure':
      out.innerHTML = `🔒 Closure Scope<br>→ Inner function can access outer variables<br>→ Outer variable is "remembered" even after outer function ends<br>→ count is PRIVATE — can't access directly<br>→ Only accessible through returned methods<br>→ current count = ${closureCounter.get()}`;
      break;
    case 'block':
      {
        let blockLet = 'block scoped!';
        const blockConst = 'also block scoped!';
        out.innerHTML = `📦 Block Scope (let/const)<br>→ blockLet = "${blockLet}"<br>→ blockConst = "${blockConst}"<br>→ var: ignores blocks ❌<br>→ let/const: block-scoped ✅<br>→ Outside {} → ❌ ReferenceError`;
      }
      break;
  }
}

function closureInc() {
  const val = closureCounter.inc();
  document.getElementById('closureDisplay').textContent = val;
  document.getElementById('closureOut').innerHTML = `+1 clicked → count = ${val}<br>Private variable "count" cannot be accessed directly!<br>Only through returned inc() method.`;
}
function closureReset() {
  closureCounter.reset();
  document.getElementById('closureDisplay').textContent = '0';
  document.getElementById('closureOut').innerHTML = `Reset → count = 0<br>Closure encapsulates state securely!`;
}

// ═══════════════════════════════════════════════
// GLOBAL FUNC DEMO
// ═══════════════════════════════════════════════
function globalFuncDemo(type) {
  const val = document.getElementById('convertInput')?.value || '42.75abc';
  const out = document.getElementById('gfOut');
  switch(type) {
    case 'int':
      out.innerHTML = `parseInt("${val}")<br>→ ${parseInt(val)}<br>Stops at first non-digit, truncates decimal`;
      break;
    case 'float':
      out.innerHTML = `parseFloat("${val}")<br>→ ${parseFloat(val)}<br>Parses decimal numbers too`;
      break;
    case 'nan':
      out.innerHTML = `isNaN("${val}") → ${isNaN(val)}<br>isNaN(42) → ${isNaN(42)}<br>isNaN("hello") → ${isNaN("hello")}<br>Number.isNaN("${val}") → ${Number.isNaN(val)} (stricter)`;
      break;
    case 'encode':
      const encoded = encodeURIComponent(val);
      out.innerHTML = `encodeURIComponent("${val}")<br>→ "${encoded}"<br>decodeURIComponent(...)<br>→ "${decodeURIComponent(encoded)}"`;
      break;
  }
}

// ═══════════════════════════════════════════════
// EVENT BOX INIT
// ═══════════════════════════════════════════════
function initEventBox() {
  const box = document.getElementById('eventBox');
  const out = document.getElementById('eventOut');
  if (!box || !out) return;
  let logLines = [];
  function addLog(msg) {
    const time = new Date().toLocaleTimeString('en',{hour12:false,hour:'2-digit',minute:'2-digit',second:'2-digit'});
    logLines.unshift(`[${time}] ${msg}`);
    if (logLines.length > 5) logLines.pop();
    out.innerHTML = logLines.join('\n');
  }
  box.addEventListener('click', (e) => {
    box.style.background = 'rgba(0,212,255,0.12)';
    addLog(`🖱️ click at (${e.offsetX}, ${e.offsetY})`);
    setTimeout(() => box.style.background = 'rgba(0,212,255,0.05)', 300);
  });
  box.addEventListener('dblclick', () => addLog('🖱️🖱️ dblclick — Double clicked!'));
  box.addEventListener('mouseenter', () => {
    box.style.borderColor = 'rgba(0,255,136,0.5)';
    addLog('🟢 mouseenter — Mouse entered!');
  });
  box.addEventListener('mouseleave', () => {
    box.style.borderColor = 'rgba(0,212,255,0.2)';
    addLog('🔴 mouseleave — Mouse left!');
  });
  box.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    addLog('📋 contextmenu — Right-click! (default prevented)');
  });
}

// ═══════════════════════════════════════════════
// EVENT BUBBLING INIT
// ═══════════════════════════════════════════════
function bubbleLog(msg) {
  const out = document.getElementById('bubbleOut');
  if (!out) return;
  const prev = out.innerHTML.startsWith('//') ? '' : out.innerHTML + '\n';
  out.innerHTML = prev + `↑ ${msg}`;
}
function initBubbling() {
  const outer = document.getElementById('bubbleOuter');
  const inner = document.getElementById('bubbleInner');
  const out = document.getElementById('bubbleOut');
  if (!outer || !inner || !out) return;
  outer.addEventListener('click', (e) => {
    if (e.target === outer) bubbleLog('Outer Div clicked (bubbled from inside OR direct click)');
  });
  inner.addEventListener('click', (e) => {
    if (e.target === inner) { bubbleLog('Inner Div clicked → bubbling to Outer...'); }
  });
}

// ═══════════════════════════════════════════════
// SEAT BOOKING DEMO
// ═══════════════════════════════════════════════
let seatData;
function initSeats() {
  seatData = [
    [false, true, false, true, false],
    [true, false, false, false, true],
    [false, false, true, false, false],
    [false, true, false, false, true],
    [true, false, false, true, false],
  ];
  renderSeats();
  document.getElementById('seatOut').innerHTML = '🟢 Available  🔴 Booked\nClick a seat to toggle booking!';
}
function renderSeats() {
  const grid = document.getElementById('seatGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const rows = ['A','B','C','D','E'];
  seatData.forEach((row, r) => {
    row.forEach((booked, c) => {
      const seat = document.createElement('div');
      seat.textContent = booked ? '🔴' : '🟢';
      seat.title = `Row ${rows[r]}, Seat ${c+1} — ${booked ? 'Booked' : 'Available'}`;
      seat.style.cssText = `cursor:pointer;font-size:20px;text-align:center;padding:2px;border-radius:4px;transition:transform 0.2s`;
      seat.onmouseenter = () => seat.style.transform = 'scale(1.2)';
      seat.onmouseleave = () => seat.style.transform = 'scale(1)';
      seat.onclick = () => {
        seatData[r][c] = !seatData[r][c];
        const action = seatData[r][c] ? 'Booked' : 'Cancelled';
        document.getElementById('seatOut').innerHTML = `✅ Row ${rows[r]}, Seat ${c+1} → ${action}<br>seatData[${r}][${c}] = ${seatData[r][c]}`;
        renderSeats();
      };
      grid.appendChild(seat);
    });
  });
}

// ═══════════════════════════════════════════════
// ARRAY FUNCTION DEMOS (arrayfunc topic)
// ═══════════════════════════════════════════════
const shopCart = [
  {name:'Shirt', price:499, category:'clothing'},
  {name:'Phone Case', price:199, category:'electronics'},
  {name:'Jeans', price:899, category:'clothing'},
  {name:'Earbuds', price:1299, category:'electronics'},
  {name:'Sneakers', price:2499, category:'footwear'},
];

function arrFuncDemo(type) {
  const out = document.getElementById('arrFuncOut');
  switch(type) {
    case 'map':
      const discounted = shopCart.map(item => ({...item, price: Math.round(item.price * 0.9)}));
      out.innerHTML = `map() — Apply 10% Discount:\n` + discounted.map(i=>`  ${i.name}: ₹${shopCart.find(s=>s.name===i.name).price} → ₹${i.price}`).join('\n');
      break;
    case 'filter':
      const cheap = shopCart.filter(i => i.price < 500);
      out.innerHTML = `filter() — Items under ₹500:\n` + cheap.map(i=>`  ✅ ${i.name}: ₹${i.price}`).join('\n') + `\nCount: ${cheap.length} items`;
      break;
    case 'reduce':
      const total = shopCart.reduce((sum, i) => sum + i.price, 0);
      out.innerHTML = `reduce() — Cart Total:\n` + shopCart.map(i=>`  ${i.name}: ₹${i.price}`).join('\n') + `\n────────────\nTotal: ₹${total.toLocaleString('en-IN')}`;
      break;
    case 'find':
      const found = shopCart.find(i => i.category === 'electronics');
      out.innerHTML = `find() — First Electronics item:\n  Name: ${found.name}\n  Price: ₹${found.price}\n  Category: ${found.category}`;
      break;
  }
}

function studentRankDemo() {
  const students = [{name:'Ravi',marks:85},{name:'Priya',marks:92},{name:'Kumar',marks:78},{name:'Anita',marks:96},{name:'Suresh',marks:88}];
  const ranked = [...students].sort((a,b) => b.marks - a.marks);
  const out = document.getElementById('rankOut');
  out.innerHTML = 'Ranked by Marks (High → Low):\n' + ranked.map((s,i) => `  ${['🥇','🥈','🥉','4️⃣','5️⃣'][i]} ${s.name}: ${s.marks}/100`).join('\n');
}
function studentTopperDemo() {
  const students = [{name:'Ravi',marks:85},{name:'Priya',marks:92},{name:'Kumar',marks:78},{name:'Anita',marks:96},{name:'Suresh',marks:88}];
  const topper = students.reduce((best,s) => s.marks > best.marks ? s : best);
  const avg = (students.reduce((sum,s)=>sum+s.marks,0)/students.length).toFixed(1);
  document.getElementById('rankOut').innerHTML = `🥇 Topper: ${topper.name} (${topper.marks}/100)\nClass Average: ${avg}\nTotal Students: ${students.length}`;
}

// ═══════════════════════════════════════════════
// DOM DEMO (docwin topic)
// ═══════════════════════════════════════════════
let domElCount = 0;
function domDemo(type) {
  const target = document.getElementById('domTarget');
  const out = document.getElementById('domOut');
  if (!target || !out) return;
  switch(type) {
    case 'create':
      domElCount++;
      const el = document.createElement('div');
      el.textContent = `📦 Element #${domElCount} — created dynamically!`;
      el.style.cssText = `padding:4px 8px;margin:2px 0;background:rgba(0,212,255,0.08);border-left:2px solid var(--neon-blue);border-radius:4px;font-size:12px;color:var(--neon-blue);animation:fadeSlideIn 0.3s ease`;
      target.appendChild(el);
      out.innerHTML = `createElement("div") + appendChild()<br>Element #${domElCount} added to DOM<br>target.children.length = ${target.children.length}`;
      break;
    case 'color':
      const colors = ['#00d4ff','#00ff88','#bf00ff','#ffd700','#ff3366'];
      const color = colors[Math.floor(Math.random()*colors.length)];
      target.style.borderLeft = `3px solid ${color}`;
      target.style.color = color;
      out.innerHTML = `domTarget.style.color = "${color}"<br>Random color applied!<br>Inline styles directly modify DOM`;
      break;
    case 'title':
      const titles = ['🚀 JS Master!','⚡ Learning Telugu JS','🎯 Notes Edition','🌟 Ultra 3D Edition'];
      const t = titles[Math.floor(Math.random()*titles.length)];
      document.title = t;
      out.innerHTML = `document.title = "${t}"<br>Check your browser tab! 👆<br>document.URL = "${document.URL.substring(0,40)}..."`;
      break;
  }
}

// ═══════════════════════════════════════════════
// COOKIE MANAGER
// ═══════════════════════════════════════════════
function _setCookie(name, value, days) {
  let expires = '';
  if (days) {
    const d = new Date();
    d.setTime(d.getTime() + days*24*60*60*1000);
    expires = '; expires=' + d.toUTCString();
  }
  document.cookie = name + '=' + encodeURIComponent(value) + expires + '; path=/';
}
function _getCookie(name) {
  for (let c of document.cookie.split(';')) {
    const [k,v] = c.trim().split('=');
    if (k === name) return decodeURIComponent(v||'');
  }
  return null;
}
function _deleteCookie(name) {
  document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/';
}
function cookieSet() {
  const name = document.getElementById('ckName')?.value.trim();
  const value = document.getElementById('ckValue')?.value.trim();
  const out = document.getElementById('cookieOut');
  if (!name) { out.innerHTML = '❌ Cookie name required!'; return; }
  _setCookie(name, value, 7);
  out.innerHTML = `✅ Cookie Set!<br>Name: "${name}"<br>Value: "${value}"<br>Expires: 7 days<br>document.cookie updated`;
}
function cookieGet() {
  const name = document.getElementById('ckName')?.value.trim();
  const out = document.getElementById('cookieOut');
  if (!name) { out.innerHTML = '❌ Enter cookie name to get'; return; }
  const val = _getCookie(name);
  out.innerHTML = val !== null
    ? `✅ Cookie Found!<br>Name: "${name}"<br>Value: "${val}"`
    : `❌ Cookie "${name}" not found<br>Either not set or already expired`;
}
function cookieDel() {
  const name = document.getElementById('ckName')?.value.trim();
  const out = document.getElementById('cookieOut');
  if (!name) { out.innerHTML = '❌ Enter cookie name to delete'; return; }
  _deleteCookie(name);
  out.innerHTML = `🗑️ Cookie "${name}" deleted!<br>Set expiry to past date → browser removes it`;
}

// ═══════════════════════════════════════════════
// MATH & STRING & DATE OBJECT DEMOS
// ═══════════════════════════════════════════════
function mathDemo(type) {
  const out = document.getElementById('mathOut');
  if (!out) return;
  switch(type) {
    case 'random':
      const r = Math.floor(Math.random()*100)+1;
      out.innerHTML = `Math.random() → ${Math.random().toFixed(6)}<br>Math.floor(Math.random()*100)+1 → ${r}<br>New random number each time!`;
      break;
    case 'round':
      out.innerHTML = `Math.round(4.5) → ${Math.round(4.5)}<br>Math.ceil(4.1) → ${Math.ceil(4.1)}<br>Math.floor(4.9) → ${Math.floor(4.9)}<br>Math.trunc(-4.7) → ${Math.trunc(-4.7)}`;
      break;
    case 'power':
      out.innerHTML = `Math.pow(2,10) → ${Math.pow(2,10)}<br>Math.sqrt(144) → ${Math.sqrt(144)}<br>Math.cbrt(27) → ${Math.cbrt(27)}<br>Math.abs(-42) → ${Math.abs(-42)}`;
      break;
    case 'minmax':
      const nums = [34,7,89,12,56,3,99,21];
      out.innerHTML = `Array: [${nums}]<br>Math.max(...arr) → ${Math.max(...nums)}<br>Math.min(...arr) → ${Math.min(...nums)}<br>Math.PI → ${Math.PI.toFixed(6)}<br>Math.E → ${Math.E.toFixed(6)}`;
      break;
  }
}

function stringDemo(type) {
  const input = document.getElementById('strInput');
  const out = document.getElementById('strOut');
  if (!out) return;
  const s = input ? input.value || 'Hello World' : 'Hello World';
  switch(type) {
    case 'methods':
      out.innerHTML = `Input: "${s}"<br>.toUpperCase() → "${s.toUpperCase()}"<br>.toLowerCase() → "${s.toLowerCase()}"<br>.trim() → "${s.trim()}"<br>.length → ${s.length}`;
      break;
    case 'search':
      out.innerHTML = `Input: "${s}"<br>.includes("World") → ${s.includes('World')}<br>.startsWith("Hello") → ${s.startsWith('Hello')}<br>.indexOf("o") → ${s.indexOf('o')}<br>.lastIndexOf("o") → ${s.lastIndexOf('o')}`;
      break;
    case 'replace':
      out.innerHTML = `Input: "${s}"<br>.replace("World","JS") → "${s.replace('World','JS')}"<br>.split(" ") → ${JSON.stringify(s.split(' '))}<br>.slice(0,5) → "${s.slice(0,5)}"`;
      break;
    case 'template':
      const name='Ravi', age=20;
      out.innerHTML = `Template Literal:<br>\`Hello \${name}, age \${age}\` → "Hello ${name}, age ${age}"<br>String repeat:<br>"Ha".repeat(5) → "${'Ha'.repeat(5)}"\n\npadStart:\n"5".padStart(4,"0") → "${'5'.padStart(4,'0')}"`;
      break;
  }
}

function dateDemo(type) {
  const out = document.getElementById('dateOut');
  if (!out) return;
  const now = new Date();
  switch(type) {
    case 'now':
      out.innerHTML = `new Date() → ${now.toString()}<br>now.toLocaleDateString() → ${now.toLocaleDateString('en-IN')}<br>now.toLocaleTimeString() → ${now.toLocaleTimeString('en-IN')}<br>Date.now() → ${Date.now()} (ms)`;
      break;
    case 'parts':
      out.innerHTML = `Date Parts:<br>getFullYear() → ${now.getFullYear()}<br>getMonth()+1 → ${now.getMonth()+1} (Jan=0)<br>getDate() → ${now.getDate()}<br>getDay() → ${now.getDay()} (Sun=0)<br>getHours() → ${now.getHours()}<br>getMinutes() → ${now.getMinutes()}`;
      break;
    case 'diff':
      const diwali = new Date(`${now.getFullYear()}-10-20`);
      const diff = Math.ceil((diwali - now) / (1000*60*60*24));
      const bday = new Date('1995-05-15');
      const myAge = Math.floor((now - bday) / (1000*60*60*24*365.25));
      out.innerHTML = `Days until Oct 20 → ${Math.abs(diff)} days\n\nIf born on 15-May-1995:\nAge = ${myAge} years\n\nTimestamp: ${now.getTime()}\nISO: ${now.toISOString()}`;
      break;
    case 'format':
      const opts = { weekday:'long', year:'numeric', month:'long', day:'numeric' };
      out.innerHTML = `Formatted Dates:\n${now.toLocaleDateString('en-IN',opts)}\n${now.toLocaleDateString('te-IN',{weekday:'long',day:'numeric',month:'long'})}\nTime: ${now.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',hour12:true})}`;
      break;
  }
}

function objDemo(type) {
  const out = document.getElementById('objOut');
  if (!out) return;
  const student = { name:'Ravi Kumar', age:20, college:'JNTU', grades:[85,90,78], city:'Hyderabad' };
  switch(type) {
    case 'access':
      out.innerHTML = `student.name → "${student.name}"<br>student["age"] → ${student['age']}<br>student.grades[0] → ${student.grades[0]}<br>student.city → "${student.city}"`;
      break;
    case 'methods':
      out.innerHTML = `Object.keys(student) → [${Object.keys(student).join(', ')}]<br>Object.values(student) → [${student.name}, ${student.age}, ...]<br>Object.entries count → ${Object.entries(student).length} pairs\nhasOwnProperty("name") → ${student.hasOwnProperty('name')}`;
      break;
    case 'spread':
      const updated = {...student, age:21, city:'Vijayawada'};
      out.innerHTML = `Spread — Update without mutation:<br>Original age: ${student.age}<br>Updated: {...student, age:21, city:"Vijayawada"}<br>New age: ${updated.age}, city: "${updated.city}"<br>Original age unchanged: ${student.age} ✅`;
      break;
    case 'destruct':
      const {name, age, grades} = student;
      out.innerHTML = `Destructuring:<br>const {name, age, grades} = student<br>name → "${name}"<br>age → ${age}<br>grades → [${grades}]<br>Average → ${(grades.reduce((a,b)=>a+b,0)/grades.length).toFixed(1)}`;
      break;
  }
}