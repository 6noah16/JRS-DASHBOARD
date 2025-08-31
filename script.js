{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww29200\viewh18380\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const traders = [\
  \{name:"AtlasFX", status:"live", equity:20000, pnl:1200, risk:"Low"\},\
  \{name:"NexusTrader", status:"idle", equity:15000, pnl:-400, risk:"Med"\},\
  \{name:"PrimeAlpha", status:"live", equity:50000, pnl:3000, risk:"High"\},\
  \{name:"ZenPips", status:"offline", equity:10000, pnl:200, risk:"Low"\},\
  \{name:"EuroRanger", status:"live", equity:30000, pnl:800, risk:"Med"\},\
];\
\
const tbody = document.getElementById("leaderboard-body");\
\
function renderTable() \{\
  tbody.innerHTML = "";\
  traders.sort((a,b)=>b.pnl-a.pnl);\
  traders.forEach((t,i)=>\{\
    const row = document.createElement("tr");\
    row.className = "border-b border-slate-700 hover:bg-slate-800/30";\
    row.innerHTML = `\
      <td class="py-2 px-3">$\{i+1\}</td>\
      <td class="py-2 px-3">$\{t.name\}</td>\
      <td class="py-2 px-3"><span class="status-$\{t.status\}">$\{t.status.toUpperCase()\}</span></td>\
      <td class="py-2 px-3">$\{t.pnl.toLocaleString()\} \'80</td>\
      <td class="py-2 px-3">$\{t.equity.toLocaleString()\} \'80</td>\
      <td class="py-2 px-3">$\{t.risk\}</td>\
    `;\
    tbody.appendChild(row);\
  \});\
\}\
\
// Simulate PnL changes every 2 seconds\
setInterval(()=>\{\
  traders.forEach(t=>\{\
    t.pnl += Math.round((Math.random()-0.5)*200);\
  \});\
  renderTable();\
\}, 2000);\
\
renderTable();\
}