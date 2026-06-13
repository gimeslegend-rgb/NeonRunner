import { useEffect, useRef, useState, useCallback } from "react";
const CHARACTERS = [
  { id:"cyber",  name:"CYBER X",   color:"#00ffff", glow:"#00ffff", price:0,    owned:true,  desc:"الأصلي",       emoji:"🤖" },
  { id:"flame",  name:"FLAME",     color:"#ff6622", glow:"#ff8800", price:300,  owned:false, desc:"يرمي نار",      emoji:"🔥" },
  { id:"ghost",  name:"GHOST",     color:"#cc88ff", glow:"#aa44ff", price:500,  owned:false, desc:"شبح + اختفاء", emoji:"👻" },
  { id:"gold",   name:"GOLD",      color:"#ffdd00", glow:"#ffaa00", price:800,  owned:false, desc:"مضاعف الكوينز", emoji:"⭐" },
  { id:"void",   name:"VOID",      color:"#ff00aa", glow:"#ff0088", price:1200, owned:false, desc:"قوة خارقة",    emoji:"⚡" },
  { id:"ice",    name:"ICE",       color:"#88ddff", glow:"#44bbff", price:1500, owned:false, desc:"يجمد الأعداء", emoji:"❄️" },
];
const WORLDS = [
  {
    id:"cyber", name:"CYBER CITY", subtitle:"المدينة الرقمية",
    bg:["#030010","#04001a","#060028"], accent:"#00ffff", ground:"#0a001a",
    groundTop:"#00ffff", groundFill:"#050015",
    platColor:"#00ffff", movColor:"#ff00ff",
    enemyBody:"#cc0030", enemyHead:"#ff2244", enemyEye:"#ff00ff",
    coinColor:"#ffff00", coinGlow:"#ffaa00",
    fogColor:"rgba(0,255,255,0.03)",
    locked:false, price:0, emoji:"🌆",
    buildingColors:["#0a0020","#080018","#060014"],
    windowColor:"#00ffff",
    gridColor:"rgba(0,255,255,0.06)",
    particleColors:["#00ffff","#ff00ff","#ffffff"],
    bgStyle:"city",
  },
  {
    id:"lava", name:"LAVA ZONE", subtitle:"منطقة الحمم",
    bg:["#1a0000","#300800","#200400"], accent:"#ff4400", ground:"#1a0500",
    groundTop:"#ff6600", groundFill:"#2a0800",
    platColor:"#ff4400", movColor:"#ffaa00",
    enemyBody:"#800000", enemyHead:"#cc2200", enemyEye:"#ffff00",
    coinColor:"#ff8800", coinGlow:"#ff4400",
    fogColor:"rgba(255,80,0,0.04)",
    locked:true, price:400, emoji:"🌋",
    buildingColors:["#1a0500","#150400","#200600"],
    windowColor:"#ff6600",
    gridColor:"rgba(255,80,0,0.06)",
    particleColors:["#ff4400","#ffaa00","#ff0000"],
    bgStyle:"lava",
  },
  {
    id:"space", name:"DEEP SPACE", subtitle:"أعماق الفضاء",
    bg:["#000008","#000520","#010030"], accent:"#8844ff", ground:"#050010",
    groundTop:"#8844ff", groundFill:"#080018",
    platColor:"#8844ff", movColor:"#ff44ff",
    enemyBody:"#220044", enemyHead:"#440088", enemyEye:"#00ffff",
    coinColor:"#aa88ff", coinGlow:"#8844ff",
    fogColor:"rgba(136,68,255,0.03)",
    locked:true, price:700, emoji:"🚀",
    buildingColors:["#04000f","#030010","#050018"],
    windowColor:"#8844ff",
    gridColor:"rgba(100,50,255,0.06)",
    particleColors:["#8844ff","#ff44ff","#4488ff"],
    bgStyle:"city",
  },
  {
    id:"forest", name:"NEON FOREST", subtitle:"الغابة النيون",
    bg:["#001a00","#002200","#001500"], accent:"#00ff44", ground:"#001a00",
    groundTop:"#00ff44", groundFill:"#001a00",
    platColor:"#00ff44", movColor:"#ffff00",
    enemyBody:"#004400", enemyHead:"#006600", enemyEye:"#ffff00",
    coinColor:"#aaff00", coinGlow:"#00ff44",
    fogColor:"rgba(0,255,68,0.03)",
    locked:true, price:1000, emoji:"🌿",
    buildingColors:["#001500","#001a00","#001200"],
    windowColor:"#00ff44",
    gridColor:"rgba(0,255,68,0.06)",
    particleColors:["#00ff44","#aaff00","#ffffff"],
    bgStyle:"city",
  },
  {
    id:"ocean", name:"DEEP OCEAN", subtitle:"قاع المحيط",
    bg:["#000818","#001428","#001f3f"], accent:"#00aaff", ground:"#000c20",
    groundTop:"#00ccff", groundFill:"#001030",
    platColor:"#0088dd", movColor:"#00ffcc",
    enemyBody:"#003366", enemyHead:"#0055aa", enemyEye:"#00ffff",
    coinColor:"#00ddff", coinGlow:"#0088ff",
    fogColor:"rgba(0,100,200,0.07)",
    locked:true, price:1400, emoji:"🌊",
    buildingColors:["#001028","#000c20","#001530"],
    windowColor:"#00aaff",
    gridColor:"rgba(0,150,255,0.05)",
    particleColors:["#00aaff","#00ffcc","#ffffff"],
    bgStyle:"ocean",
  },
  {
    id:"toxic", name:"TOXIC WASTE", subtitle:"النفايات السامة",
    bg:["#0a1200","#111a00","#0d1500"], accent:"#aaff00", ground:"#0c1400",
    groundTop:"#88ff00", groundFill:"#0f1800",
    platColor:"#88ff00", movColor:"#ffee00",
    enemyBody:"#223300", enemyHead:"#446600", enemyEye:"#ff6600",
    coinColor:"#ccff00", coinGlow:"#88ff00",
    fogColor:"rgba(130,255,0,0.05)",
    locked:true, price:1800, emoji:"☢️",
    buildingColors:["#0c1400","#0a1000","#0e1800"],
    windowColor:"#aaff00",
    gridColor:"rgba(130,255,0,0.06)",
    particleColors:["#aaff00","#ffee00","#88ff44"],
    bgStyle:"toxic",
  },
  {
    id:"storm", name:"STORM REALM", subtitle:"عالم العاصفة",
    bg:["#050510","#0a0a25","#080818"], accent:"#ffee00", ground:"#060610",
    groundTop:"#ffdd00", groundFill:"#0a0a1a",
    platColor:"#ddcc00", movColor:"#ff8800",
    enemyBody:"#1a1a00", enemyHead:"#333300", enemyEye:"#ff6600",
    coinColor:"#ffcc00", coinGlow:"#ffaa00",
    fogColor:"rgba(255,220,0,0.03)",
    locked:true, price:2200, emoji:"⚡",
    buildingColors:["#080808","#060610","#0a0a14"],
    windowColor:"#ffee00",
    gridColor:"rgba(255,220,0,0.06)",
    particleColors:["#ffee00","#ff8800","#ffffff"],
    bgStyle:"storm",
  },
  {
    id:"crystal", name:"CRYSTAL CAVE", subtitle:"كهف الكريستال",
    bg:["#0a0018","#120020","#0c0015"], accent:"#ff44ff", ground:"#0c0018",
    groundTop:"#ee44ff", groundFill:"#100020",
    platColor:"#cc33ff", movColor:"#ff99ff",
    enemyBody:"#330044", enemyHead:"#550066", enemyEye:"#00ffff",
    coinColor:"#ff88ff", coinGlow:"#cc33ff",
    fogColor:"rgba(200,50,255,0.05)",
    locked:true, price:2800, emoji:"💎",
    buildingColors:["#0c0018","#0a0015","#100020"],
    windowColor:"#ff44ff",
    gridColor:"rgba(200,50,255,0.06)",
    particleColors:["#ff44ff","#cc88ff","#ffffff"],
    bgStyle:"crystal",
  },
];
const CHALLENGES = [
  { id:"speedrun",   name:"SPEED RUN",    desc:"أكمل المرحلة في أقل من 60 ثانية",  icon:"⚡", reward:200, type:"time",  target:60  },
  { id:"nodie",      name:"NO DAMAGE",    desc:"أكمل بدون إصابة واحدة",             icon:"🛡️", reward:350, type:"nodie", target:0   },
  { id:"coinmaster", name:"COIN MASTER",  desc:"اجمع 30 كوين في مرحلة واحدة",       icon:"💰", reward:250, type:"coins", target:30  },
  { id:"killer",     name:"ENEMY HUNTER", desc:"دمّر 10 أعداء في مرحلة واحدة",      icon:"💀", reward:300, type:"kills", target:10  },
  { id:"jumper",     name:"JUMP KING",    desc:"اقفز 50 مرة في مرحلة واحدة",        icon:"🦘", reward:150, type:"jumps", target:50  },
];
function buildLevel(worldId, levelNum) {
  const extras = levelNum * 3;
  let plats = [
    {x:0,    y:420, w:500, h:60, type:"ground"},
    {x:560,  y:420, w:380, h:60, type:"ground"},
    {x:1000, y:420, w:300, h:60, type:"ground"},
    {x:1380, y:420, w:450, h:60, type:"ground"},
    {x:1920, y:420, w:500, h:60, type:"ground"},
    {x:2520, y:420, w:350, h:60, type:"ground"},
    {x:2960, y:420, w:420, h:60, type:"ground"},
    {x:3480, y:420, w:380, h:60, type:"ground"},
    {x:3960, y:420, w:300, h:60, type:"ground"},
    {x:4380, y:420, w:500, h:60, type:"ground"},
    {x:5000, y:420, w:450, h:60, type:"ground"},
    {x:5600, y:420, w:380, h:60, type:"ground"},
    {x:6100, y:420, w:500, h:60, type:"ground"},
    {x:6750, y:420, w:400, h:60, type:"ground"},
    {x:7300, y:420, w:600, h:60, type:"ground"},
    {x:8100, y:420, w:500, h:60, type:"ground"},
    {x:220,  y:340, w:120, h:16, type:"neon"},
    {x:420,  y:330, w:100, h:16, type:"neon"},
    {x:620,  y:345, w:90,  h:16, type:"neon"},
    {x:800,  y:320, w:110, h:16, type:"neon"},
    {x:1050, y:340, w:95,  h:16, type:"neon"},
    {x:1230, y:330, w:105, h:16, type:"neon"},
    {x:1450, y:345, w:90,  h:16, type:"neon"},
    {x:1680, y:325, w:115, h:16, type:"neon"},
    {x:1960, y:340, w:100, h:16, type:"neon"},
    {x:2180, y:330, w:90,  h:16, type:"neon"},
    {x:2380, y:350, w:110, h:16, type:"neon"},
    {x:2600, y:330, w:95,  h:16, type:"neon"},
    {x:2820, y:345, w:105, h:16, type:"neon"},
    {x:3060, y:335, w:90,  h:16, type:"neon"},
    {x:3280, y:320, w:115, h:16, type:"neon"},
    {x:3520, y:340, w:100, h:16, type:"neon"},
    {x:3740, y:355, w:90,  h:16, type:"neon"},
    {x:4000, y:330, w:110, h:16, type:"neon"},
    {x:4250, y:345, w:95,  h:16, type:"neon"},
    {x:4480, y:325, w:120, h:16, type:"neon"},
    {x:4800, y:340, w:100, h:16, type:"neon"},
    {x:5080, y:330, w:90,  h:16, type:"neon"},
    {x:5350, y:350, w:110, h:16, type:"neon"},
    {x:5620, y:335, w:95,  h:16, type:"neon"},
    {x:5900, y:320, w:115, h:16, type:"neon"},
    {x:6200, y:340, w:100, h:16, type:"neon"},
    {x:6500, y:355, w:90,  h:16, type:"neon"},
    {x:6800, y:330, w:110, h:16, type:"neon"},
    {x:7100, y:345, w:95,  h:16, type:"neon"},
    {x:7500, y:325, w:120, h:16, type:"neon"},
    {x:7800, y:340, w:100, h:16, type:"neon"},
    {x:350,  y:260, w:95,  h:16, type:"neon"},
    {x:580,  y:255, w:85,  h:16, type:"neon"},
    {x:850,  y:265, w:100, h:16, type:"neon"},
    {x:1100, y:250, w:90,  h:16, type:"neon"},
    {x:1350, y:260, w:95,  h:16, type:"neon"},
    {x:1600, y:245, w:110, h:16, type:"neon"},
    {x:1850, y:265, w:85,  h:16, type:"neon"},
    {x:2100, y:255, w:100, h:16, type:"neon"},
    {x:2450, y:265, w:90,  h:16, type:"neon"},
    {x:2700, y:250, w:95,  h:16, type:"neon"},
    {x:3000, y:260, w:100, h:16, type:"neon"},
    {x:3350, y:245, w:115, h:16, type:"neon"},
    {x:3650, y:265, w:85,  h:16, type:"neon"},
    {x:3900, y:255, w:100, h:16, type:"neon"},
    {x:4150, y:260, w:95,  h:16, type:"neon"},
    {x:4550, y:250, w:90,  h:16, type:"neon"},
    {x:4900, y:265, w:110, h:16, type:"neon"},
    {x:5200, y:255, w:95,  h:16, type:"neon"},
    {x:5500, y:245, w:100, h:16, type:"neon"},
    {x:5800, y:260, w:90,  h:16, type:"neon"},
    {x:6100, y:250, w:105, h:16, type:"neon"},
    {x:6450, y:265, w:85,  h:16, type:"neon"},
    {x:6700, y:255, w:100, h:16, type:"neon"},
    {x:7050, y:260, w:95,  h:16, type:"neon"},
    {x:7400, y:245, w:110, h:16, type:"neon"},
    {x:7750, y:265, w:90,  h:16, type:"neon"},
    {x:450,  y:185, w:80,  h:16, type:"neon"},
    {x:750,  y:190, w:75,  h:16, type:"neon"},
    {x:1150, y:180, w:85,  h:16, type:"neon"},
    {x:1500, y:175, w:80,  h:16, type:"neon"},
    {x:1900, y:185, w:75,  h:16, type:"neon"},
    {x:2300, y:180, w:85,  h:16, type:"neon"},
    {x:2800, y:175, w:80,  h:16, type:"neon"},
    {x:3200, y:185, w:75,  h:16, type:"neon"},
    {x:3700, y:178, w:85,  h:16, type:"neon"},
    {x:4200, y:185, w:80,  h:16, type:"neon"},
    {x:4700, y:180, w:75,  h:16, type:"neon"},
    {x:5150, y:185, w:85,  h:16, type:"neon"},
    {x:5700, y:178, w:80,  h:16, type:"neon"},
    {x:6300, y:185, w:75,  h:16, type:"neon"},
    {x:6900, y:180, w:85,  h:16, type:"neon"},
    {x:7600, y:185, w:80,  h:16, type:"neon"},
    {x:490,  y:370, w:90,  h:16, type:"moving", ox:490,  range:90,  speed:1.2},
    {x:980,  y:290, w:85,  h:16, type:"moving", ox:980,  range:110, speed:1.5},
    {x:1800, y:310, w:85,  h:16, type:"moving", ox:1800, range:100, speed:1.8+levelNum*0.2},
    {x:2650, y:290, w:85,  h:16, type:"moving", ox:2650, range:130, speed:2.0+levelNum*0.2},
    {x:3150, y:305, w:85,  h:16, type:"moving", ox:3150, range:90,  speed:1.6},
    {x:3800, y:275, w:85,  h:16, type:"moving", ox:3800, range:110, speed:1.8},
    {x:4400, y:295, w:85,  h:16, type:"moving", ox:4400, range:100, speed:2.0},
    {x:5050, y:310, w:85,  h:16, type:"moving", ox:5050, range:120, speed:1.7+levelNum*0.15},
    {x:5450, y:280, w:85,  h:16, type:"moving", ox:5450, range:90,  speed:1.9},
    {x:6050, y:300, w:85,  h:16, type:"moving", ox:6050, range:110, speed:2.1+levelNum*0.2},
    {x:6600, y:285, w:85,  h:16, type:"moving", ox:6600, range:100, speed:1.8},
    {x:7200, y:295, w:85,  h:16, type:"moving", ox:7200, range:120, speed:2.0},
    {x:8500, y:300, w:100, h:120, type:"goal"},
  ];
  const pattern = levelNum % 3;
  for(let i=0;i<extras;i++){
    if(pattern===0){
      plats.push({x:600+i*400, y:150+i*10, w:65, h:16, type:"neon"});
    } else if(pattern===1){
      let yy = 200 + (i%2===0?-40:40);
      plats.push({x:650+i*380, y:yy, w:70, h:16, type:"neon"});
    } else {
      if(i%3===2){
        plats.push({x:700+i*420, y:230, w:75, h:16, type:"moving", ox:700+i*420, range:80+i*5, speed:1.5+levelNum*0.1});
      } else {
        plats.push({x:700+i*420, y:160+(i%2)*60, w:60, h:16, type:"neon"});
      }
    }
  }
  return plats;
}
function buildCoins(plats) {
  let c=[];
  for(let p of plats){
    if(p.type==="neon"||p.type==="moving"){
      let n=Math.floor(p.w/40);
      for(let i=0;i<n;i++) c.push({x:p.x+14+i*40, y:p.y-24, collected:false, bob:Math.random()*Math.PI*2});
    }
    if(p.type==="ground" && Math.random()>0.55){
      let n=Math.floor(p.w/75);
      for(let i=0;i<n;i++) c.push({x:p.x+30+i*75, y:p.y-24, collected:false, bob:Math.random()*Math.PI*2});
    }
  }
  return c;
}
function buildEnemies(levelNum, worldId) {
  const positions = [
    {x:580,vx:-1.2},{x:780,vx:-1.0},{x:1050,vx:-1.4},{x:1200,vx:-1.6},
    {x:1550,vx:-1.2},{x:1750,vx:-1.8},{x:2050,vx:-1.5},{x:2300,vx:-2.0},
    {x:2600,vx:-1.6},{x:2750,vx:-1.3},{x:3000,vx:-1.7},{x:3200,vx:-1.9},
    {x:3550,vx:-2.2},{x:3700,vx:-1.8},{x:3960,vx:-2.0},{x:4100,vx:-1.6},
    {x:4400,vx:-2.1},{x:4600,vx:-1.9},{x:4900,vx:-1.7},{x:5100,vx:-2.0},
    {x:5400,vx:-1.8},{x:5700,vx:-2.2},{x:6000,vx:-1.6},{x:6200,vx:-1.9},
    {x:6500,vx:-2.0},{x:6800,vx:-1.7},{x:7100,vx:-2.1},{x:7400,vx:-1.8},
    {x:7700,vx:-2.0},{x:8000,vx:-2.3},{x:8200,vx:-1.9},
  ];
  const filtered = positions.filter((_,i)=>i%2===0);
  const spd = 1 + levelNum*0.18;
  const types=["walker","flyer","jumper","tank"];
  return filtered.map((e,i)=>{
    const type=types[i%types.length];
    let base={...e, y:388, vx:e.vx*spd, w:30, h:32, dead:false, deadTimer:0, type, baseY:388, phase:Math.random()*Math.PI*2, jumpT:Math.floor(Math.random()*60)};
    if(type==="flyer"){ base.y=388-70-Math.random()*40; base.baseY=base.y; base.w=32; base.h=26; base.vx*=1.1; }
    if(type==="tank"){ base.w=40; base.h=38; base.vx*=0.55; }
    if(type==="jumper"){ base.w=26; base.h=30; }
    return base;
  });
}
export default function App() {
  const cvs = useRef(null);
  const [deviceMode, setDeviceMode] = useState(null); // null=asking, "pc"|"mobile"
  const G = useRef({
    scene:"menu",
    coins:0, totalCoins:0,
    score:0, bestScore:0,
    lives:3, level:1,
    world: WORLDS[0],
    char: CHARACTERS[0],
    characters: CHARACTERS.map(c=>({...c})),
    worlds: WORLDS.map(w=>({...w})),
    challenge: null,
    challengeStats:{kills:0,jumps:0,damaged:false,startTime:0,coinsThisRun:0},
    keys:{}, touch:{left:false,right:false,jump:false,shoot:false},
    frameCount:0, scrollX:0,
    player:null, platforms:[], coinsList:[], enemies:[], particles:[], stars:[], projectiles:[],
    playerBullets:[], weaponPickups:[],
    weapon:null, // {type:"plasma"|"rocket"|"laser", ammo:N}
    shootCooldown:0,
    jumpPressed:false, shootPressed:false, animId:null,
    playerName:"", reviveUsed:false,
    adRewardType:"revive", // "revive" | "coins" | "double" | "shield"
    adCoinsRewarded:0,
    bgLayers:[], lightBeams:[], scanlineOffset:0,
  }).current;
  const inputStyle={width:"100%",padding:"10px 14px",background:"rgba(0,255,255,.05)",border:"2px solid #00ffff",borderRadius:6,color:"#00ffff",fontSize:14,letterSpacing:2,textAlign:"center",fontFamily:"'Courier New',monospace",outline:"none",boxShadow:"0 0 14px #00ffff44",marginBottom:12,boxSizing:"border-box"};
  const [playerName,setPlayerNameState]=useState(null); // null=loading
  const [nameInput,setNameInput]=useState("");
  const [nameError,setNameError]=useState("");
  const [leaderboard,setLeaderboard]=useState([]);
  const [authView,setAuthView]=useState("login"); // login | register | forgot | resetSent | resetDone
  const [emailInput,setEmailInput]=useState("");
  const [passInput,setPassInput]=useState("");
  const [resetEmail,setResetEmail]=useState("");
  const [resetCode,setResetCode]=useState("");
  const [resetCodeInput,setResetCodeInput]=useState("");
  const [newPassInput,setNewPassInput]=useState("");
  const [authMsg,setAuthMsg]=useState("");
  const COINS_AD_COOLDOWN = 60 * 60 * 1000; // 1 hour in ms
  const getCoinsAdCooldownLeft = () => {
    try {
      const last = parseInt(localStorage.getItem("nr_coins_ad_last")||"0",10);
      const diff = Date.now() - last;
      return diff < COINS_AD_COOLDOWN ? COINS_AD_COOLDOWN - diff : 0;
    } catch { return 0; }
  };
  const [coinsAdCooldown, setCoinsAdCooldown] = useState(getCoinsAdCooldownLeft);
  useEffect(()=>{
    if(coinsAdCooldown<=0) return;
    const t = setInterval(()=>{
      const left = getCoinsAdCooldownLeft();
      setCoinsAdCooldown(left);
      if(left<=0) clearInterval(t);
    }, 1000);
    return ()=>clearInterval(t);
  }, [coinsAdCooldown]);
  const formatCooldown = (ms) => {
    const totalSec = Math.ceil(ms/1000);
    const m = Math.floor(totalSec/60);
    const s = totalSec%60;
    return m+"m "+String(s).padStart(2,"0")+"s";
  };
  const ADMIN_CODE = "NEON2025"; // ← غيّر هذا الكود لما تبي
  const [adminOpen,setAdminOpen]=useState(false);
  const [adminAuthed,setAdminAuthed]=useState(false);
  const [adminInput,setAdminInput]=useState("");
  const [adminErr,setAdminErr]=useState("");
  const [adminAccounts,setAdminAccounts]=useState([]);
  const [adminMsg,setAdminMsg]=useState("");
  const [adminCodeInput,setAdminCodeInput]=useState("");
  const [adminTab,setAdminTab]=useState("accounts");
  const [adminSearch,setAdminSearch]=useState("");
  const [adminEditCoins,setAdminEditCoins]=useState({});
  const [adminEditPass,setAdminEditPass]=useState({});
  const [adminConfirmDelete,setAdminConfirmDelete]=useState(null);
  const [adminConfirmAll,setAdminConfirmAll]=useState(false);
  const [adminBannedNames,setAdminBannedNames]=useState(()=>{
    try{return JSON.parse(localStorage.getItem("nr_banned")||"[]");}catch{return[];}
  });
  const [adminGiftCoins,setAdminGiftCoins]=useState({});
  const saveBanned=(arr)=>{
    try{localStorage.setItem("nr_banned",JSON.stringify(arr));}catch{}
  };
  const adminBanAccount=(name)=>{
    const updated=[...adminBannedNames.filter(n=>n!==name),name];
    saveBanned(updated);
    setAdminBannedNames(updated);
    setAdminMsg(`🚫 تم بان اللاعب: ${name}`);
  };
  const adminUnbanAccount=(name)=>{
    const updated=adminBannedNames.filter(n=>n!==name);
    saveBanned(updated);
    setAdminBannedNames(updated);
    setAdminMsg(`✅ تم رفع البان عن: ${name}`);
  };
  const adminGiftCoinsToPlayer=(name,amount)=>{
    const n=parseInt(amount,10);
    if(isNaN(n)||n<=0){setAdminMsg("أدخل مبلغ صحيح");return;}
    const cur=parseInt(localStorage.getItem("nr_coins_"+name.toLowerCase())||"0",10);
    const newVal=cur+n;
    try{localStorage.setItem("nr_coins_"+name.toLowerCase(),String(newVal));}catch{}
    let arr=loadLB();
    let entry=arr.find(e=>e.name.toLowerCase()===name.toLowerCase());
    if(entry) entry.coins=newVal; else arr.push({name,coins:newVal});
    saveLB(arr);
    setAdminAccounts(loadAccounts());
    setAdminMsg(`💰 تم إعطاء ${n} كوينز للاعب ${name} (المجموع: ${newVal})`);
    refreshLB();
    if(G.playerName&&G.playerName.toLowerCase()===name.toLowerCase()){G.coins=newVal;G.totalCoins=newVal;sync();}
  };

  const adminTapCount=useRef(0);
  const adminTapTimer=useRef(null);
  const handleLogoTap=()=>{
    adminTapCount.current++;
    if(adminTapTimer.current) clearTimeout(adminTapTimer.current);
    if(adminTapCount.current>=5){
      adminTapCount.current=0;
      setAdminCodeInput(""); setAdminErr(""); setAdminOpen(true);
      return;
    }
    adminTapTimer.current=setTimeout(()=>{adminTapCount.current=0;},2000);
  };
  const openAdmin=()=>{
    setAdminAccounts(loadAccounts());
    setAdminMsg("");
    setAdminAuthed(true);
    setAdminOpen(true);
  };
  const adminDeleteAccount=(name)=>{
    let accs=loadAccounts().filter(a=>a.name!==name);
    saveAccounts(accs);
    let lb=loadLB().filter(e=>e.name.toLowerCase()!==name.toLowerCase());
    saveLB(lb);
    try{localStorage.removeItem("nr_coins_"+name.toLowerCase());}catch{}
    setAdminAccounts(accs);
    setAdminMsg(`✅ تم حذف الحساب: ${name}`);
    refreshLB();
  };
  const adminDeleteAll=()=>{
    saveAccounts([]);
    saveLB([]);
    Object.keys(localStorage).filter(k=>k.startsWith("nr_coins_")).forEach(k=>{try{localStorage.removeItem(k);}catch{}});
    setAdminAccounts([]);
    setAdminMsg("✅ تم حذف جميع اللاعبين");
    refreshLB();
  };
  const adminEditPlayerCoins=(name,val)=>{
    const n=parseInt(val,10);
    if(isNaN(n)||n<0) return;
    try{localStorage.setItem("nr_coins_"+name.toLowerCase(),String(n));}catch{}
    let arr=loadLB();
    let entry=arr.find(e=>e.name.toLowerCase()===name.toLowerCase());
    if(entry) entry.coins=n; else arr.push({name,coins:n});
    saveLB(arr);
    setAdminAccounts(loadAccounts());
    setAdminMsg("تم تعديل كوينز "+name+" الى "+n);
    refreshLB();
  };
  const adminChangePassword=(name,newPass)=>{
    if(!newPass||newPass.length<4){setAdminMsg("كلمة المرور لازم تكون 4 احرف على الاقل");return;}
    let accs=loadAccounts();
    let acc=accs.find(a=>a.name===name);
    if(acc){acc.password=newPass;saveAccounts(accs);setAdminMsg("تم تغيير كلمة مرور "+name);}
  };
  const loadAccounts=()=>{
    try{ return JSON.parse(localStorage.getItem("nr_accounts")||"[]"); }catch{ return []; }
  };
  const saveAccounts=(arr)=>{
    try{ localStorage.setItem("nr_accounts",JSON.stringify(arr)); }catch{}
  };
  const validEmail=(em)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
  const savePlayerCoins=()=>{
    if(!G.playerName) return;
    try{ localStorage.setItem("nr_coins_"+G.playerName.toLowerCase(), String(G.totalCoins)); }catch{}
  };
  const loadPlayerCoins=(name)=>{
    try{
      const saved=localStorage.getItem("nr_coins_"+name.toLowerCase());
      return saved!==null ? parseInt(saved,10) : null;
    }catch{ return null; }
  };
  const loginUser=()=>{
    const em=emailInput.trim().toLowerCase();
    const pw=passInput;
    if(!em||!pw){ setNameError("⚠️ أدخل البريد وكلمة المرور"); return; }
    const accounts=loadAccounts();
    const acc=accounts.find(a=>a.email.toLowerCase()===em);
    if(!acc){ setNameError("⚠️ البريد غير مسجّل"); return; }
    if(acc.password!==pw.trim()){ setNameError("⚠️ كلمة المرور غير صحيحة"); return; }
    try{const banned=JSON.parse(localStorage.getItem("nr_banned")||"[]");if(banned.map(n=>n.toLowerCase()).includes(acc.name.toLowerCase())){setNameError("🚫 هذا الحساب محظور. تواصل مع المشرف.");return;}}catch{}
    G.playerName=acc.name;
    const savedCoins=loadPlayerCoins(acc.name);
    const lbEntry=loadLB().find(e=>e.name.toLowerCase()===acc.name.toLowerCase());
    const actualCoins = savedCoins !== null ? Math.max(0,savedCoins) : (lbEntry ? Math.max(0,lbEntry.coins) : 0);
    G.totalCoins=actualCoins; G.coins=actualCoins;
    try{ localStorage.setItem("nr_playername",acc.name); }catch{}
    setNameError(""); setPlayerNameState(acc.name);
  };
  const sendResetCode=()=>{
    const em=resetEmail.trim().toLowerCase();
    if(!validEmail(em)){ setAuthMsg("⚠️ أدخل بريد إلكتروني صحيح"); return; }
    let accounts=loadAccounts();
    let acc=accounts.find(a=>a.email.toLowerCase()===em);
    if(!acc){ setAuthMsg("⚠️ لا يوجد حساب مرتبط بهذا البريد"); return; }
    const code=String(Math.floor(100000+Math.random()*900000));
    setResetCode(code);
    setAuthMsg(`📧 تم إرسال كود التحقق إلى ${em}\n(محاكاة: الكود هو ${code})`);
    setAuthView("resetSent");
  };
  const confirmReset=()=>{
    if(resetCodeInput.trim()!==resetCode){ setAuthMsg("⚠️ الكود غير صحيح"); return; }
    if(newPassInput.length<4){ setAuthMsg("⚠️ كلمة المرور الجديدة لازم تكون 4 أحرف على الأقل"); return; }
    let accounts=loadAccounts();
    let acc=accounts.find(a=>a.email.toLowerCase()===resetEmail.trim().toLowerCase());
    if(acc){ acc.password=newPassInput; saveAccounts(accounts); }
    setAuthMsg("✅ تم تغيير كلمة المرور بنجاح، يمكنك الآن تسجيل الدخول");
    setAuthView("resetDone");
  };
  const loadLB=()=>{
    try{ return JSON.parse(localStorage.getItem("nr_leaderboard")||"[]"); }catch{ return []; }
  };
  const saveLB=(arr)=>{
    try{ localStorage.setItem("nr_leaderboard",JSON.stringify(arr)); }catch{}
  };
  const refreshLB=()=>setLeaderboard(loadLB().sort((a,b)=>b.coins-a.coins).slice(0,10));
  const updateLB=()=>{
    if(!G.playerName) return;
    savePlayerCoins();
    let arr=loadLB();
    let entry=arr.find(e=>e.name.toLowerCase()===G.playerName.toLowerCase());
    if(entry){ if(G.totalCoins>entry.coins) entry.coins=G.totalCoins; }
    else arr.push({name:G.playerName, coins:G.totalCoins});
    saveLB(arr);
  };
  const isNameTaken=(name)=>{
    const lower=name.trim().toLowerCase();
    return loadLB().some(e=>e.name.toLowerCase()===lower) ||
           loadAccounts().some(a=>a.name.toLowerCase()===lower);
  };
  const registerName=()=>{
    const n=nameInput.trim();
    const em=emailInput.trim().toLowerCase();
    const pw=passInput;
    if(n.length<2){ setNameError("الاسم لازم يكون حرفين على الأقل"); return; }
    if(n.length>14){ setNameError("الاسم طويل جداً (حد أقصى 14 حرف)"); return; }
    if(isNameTaken(n)){ setNameError("⚠️ الاسم محجوز، اختر اسم آخر"); return; }
    if(!validEmail(em)){ setNameError("⚠️ من فضلك أدخل بريد إلكتروني صحيح"); return; }
    if(pw.length<4){ setNameError("⚠️ كلمة المرور لازم تكون 4 أحرف على الأقل"); return; }
    let accounts=loadAccounts();
    if(accounts.some(a=>a.email.toLowerCase()===em)){ setNameError("⚠️ هذا البريد مستخدم"); return; }
    accounts.push({name:n,email:em,password:pw});
    saveAccounts(accounts);
    G.playerName=n; G.totalCoins=0; G.coins=0;
    try{localStorage.setItem("nr_playername",n);}catch{}
    let arr=loadLB(); arr.push({name:n,coins:0}); saveLB(arr);
    setNameError(""); setPlayerNameState(n);
  };
  useEffect(()=>{
    setPlayerNameState("");
  },[]);
  const [ui,setUi]=useState({scene:"menu",coins:0,totalCoins:0,score:0,bestScore:0,lives:3,level:1,worldId:"cyber",charId:"cyber",challenge:null});
  const sync=()=>setUi({
    scene:G.scene, coins:G.coins, totalCoins:G.totalCoins,
    score:G.score, bestScore:G.bestScore,
    lives:G.lives, level:G.level,
    worldId:G.world.id, charId:G.char.id,
    challenge:G.challenge,
    characters:[...G.characters],
    worlds:[...G.worlds],
  });
  const spawnP=(x,y,col,n=10,spd=3)=>{
    for(let i=0;i<n;i++){
      let a=(Math.PI*2/n)*i+Math.random()*0.5, s=spd*(0.5+Math.random());
      G.particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1,life:1,decay:.02+Math.random()*.025,size:2+Math.random()*4,col});
    }
  };
  const spawnTrail=(x,y,col)=>{
    G.particles.push({x:x+(Math.random()-.5)*8,y:y+(Math.random()-.5)*8,vx:(Math.random()-.5)*.5,vy:Math.random()*.5,life:.6,decay:.05,size:2+Math.random()*3,col,trail:true});
  };
  const spawnSpark=(x,y,col)=>{
    for(let i=0;i<3;i++){
      G.particles.push({x,y,vx:(Math.random()-.5)*4,vy:-Math.random()*3-1,life:.8,decay:.07,size:1+Math.random()*2,col,spark:true});
    }
  };
  const audioCtx=useRef(null);
  const getACtx=()=>{
    if(!audioCtx.current){
      try{ audioCtx.current=new (window.AudioContext||window.webkitAudioContext)(); }catch{}
    }
    if(audioCtx.current?.state==="suspended") audioCtx.current.resume();
    return audioCtx.current;
  };
  const playJumpSound=useCallback(()=>{
    const ctx=getACtx(); if(!ctx) return;
    const osc=ctx.createOscillator();
    const gain=ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type="sine";
    const t=ctx.currentTime;
    osc.frequency.setValueAtTime(220,t);
    osc.frequency.exponentialRampToValueAtTime(520,t+0.12);
    gain.gain.setValueAtTime(0.18,t);
    gain.gain.exponentialRampToValueAtTime(0.001,t+0.18);
    osc.start(t); osc.stop(t+0.18);
  },[]);
  const playLandSound=useCallback(()=>{
    const ctx=getACtx(); if(!ctx) return;
    // نبضة قصيرة بصوت منخفض
    const buf=ctx.createBuffer(1,ctx.sampleRate*0.08,ctx.sampleRate);
    const data=buf.getChannelData(0);
    for(let i=0;i<data.length;i++){
      data[i]=(Math.random()*2-1)*Math.pow(1-i/data.length,3)*0.35;
    }
    const src=ctx.createBufferSource();
    const gain=ctx.createGain();
    const filter=ctx.createBiquadFilter();
    filter.type="lowpass"; filter.frequency.value=400;
    src.buffer=buf;
    src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0.5,ctx.currentTime);
    src.start();
  },[]);
  const playCoinSound=useCallback(()=>{
    const ctx=getACtx(); if(!ctx) return;
    const t=ctx.currentTime;
    const osc=ctx.createOscillator();
    const gain=ctx.createGain();
    const filter=ctx.createBiquadFilter();
    filter.type="lowpass"; filter.frequency.value=500;
    osc.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    osc.type="sine";
    osc.frequency.setValueAtTime(380,t);
    osc.frequency.exponentialRampToValueAtTime(480,t+0.07);
    gain.gain.setValueAtTime(0.07,t);
    gain.gain.exponentialRampToValueAtTime(0.001,t+0.15);
    osc.start(t); osc.stop(t+0.15);
  },[]);
  const playKillSound=useCallback(()=>{
    const ctx=getACtx(); if(!ctx) return;
    const osc=ctx.createOscillator();
    const osc2=ctx.createOscillator();
    const gain=ctx.createGain();
    const gain2=ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc2.connect(gain2); gain2.connect(ctx.destination);
    const t=ctx.currentTime;
    osc.type="sawtooth";
    osc.frequency.setValueAtTime(180,t);
    osc.frequency.exponentialRampToValueAtTime(60,t+0.15);
    gain.gain.setValueAtTime(0.22,t);
    gain.gain.exponentialRampToValueAtTime(0.001,t+0.18);
    osc.start(t); osc.stop(t+0.18);
    osc2.type="square";
    osc2.frequency.setValueAtTime(440,t+0.05);
    osc2.frequency.setValueAtTime(660,t+0.12);
    gain2.gain.setValueAtTime(0.0,t);
    gain2.gain.setValueAtTime(0.10,t+0.05);
    gain2.gain.exponentialRampToValueAtTime(0.001,t+0.22);
    osc2.start(t+0.05); osc2.stop(t+0.22);
  },[]);
  const playHitSound=useCallback(()=>{
    const ctx=getACtx(); if(!ctx) return;
    const t=ctx.currentTime;
    // نغمة أولى
    const osc1=ctx.createOscillator();
    const gain1=ctx.createGain();
    osc1.connect(gain1); gain1.connect(ctx.destination);
    osc1.type="sine";
    osc1.frequency.setValueAtTime(520,t);
    osc1.frequency.exponentialRampToValueAtTime(380,t+0.12);
    gain1.gain.setValueAtTime(0.13,t);
    gain1.gain.exponentialRampToValueAtTime(0.001,t+0.14);
    osc1.start(t); osc1.stop(t+0.14);
    // نغمة ثانية بعدها شوي
    const osc2=ctx.createOscillator();
    const gain2=ctx.createGain();
    osc2.connect(gain2); gain2.connect(ctx.destination);
    osc2.type="sine";
    osc2.frequency.setValueAtTime(300,t+0.1);
    osc2.frequency.exponentialRampToValueAtTime(180,t+0.22);
    gain2.gain.setValueAtTime(0.09,t+0.1);
    gain2.gain.exponentialRampToValueAtTime(0.001,t+0.22);
    osc2.start(t+0.1); osc2.stop(t+0.22);
  },[]);
  const ovlp=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
  const resolveP=pl=>{
    const p=G.player;
    let dx=(p.x+p.w/2)-(pl.x+pl.w/2),dy=(p.y+p.h/2)-(pl.y+pl.h/2);
    let ox=p.w/2+pl.w/2-Math.abs(dx),oy=p.h/2+pl.h/2-Math.abs(dy);
    if(ox<oy){p.x+=ox*Math.sign(dx);p.vx=0;}
    else{if(dy<0){
      const wasInAir=!p.onGround;
      const landVy=p.vy;
      p.y=pl.y-p.h;p.vy=0;p.onGround=true;p.jumpsLeft=2;
      if(wasInAir && landVy>2) playLandSound();
    }else{p.y=pl.y+pl.h;p.vy=Math.abs(p.vy)*.3;}}
  };
  const initStars=()=>{
    G.stars=[];
    for(let i=0;i<180;i++) G.stars.push({
      x:Math.random()*10000,y:Math.random()*350,
      r:Math.random()*1.8+.2,sp:Math.random()*.25+.03,
      ph:Math.random()*Math.PI*2,
      twinkle:Math.random()>.5
    });
    G.bgLayers=[];
    for(let i=0;i<50;i++) G.bgLayers.push({
      x:Math.random()*10000,y:Math.random()*250,
      w:Math.random()*80+20,h:Math.random()*60+15,
      sp:Math.random()*.08+.02,
      alpha:Math.random()*.08+.02
    });
    G.lightBeams=[];
    for(let i=0;i<8;i++) G.lightBeams.push({
      x:Math.random()*10000,sp:.05+Math.random()*.05,
      width:Math.random()*30+10,alpha:Math.random()*.04+.01
    });
  };
  const resetPlayer=()=>{
    G.player={x:80,y:340,vx:0,vy:0,w:28,h:36,onGround:false,jumpsLeft:2,facing:1,dead:false,deathTimer:0,invincible:0,trailTimer:0,animFrame:0};
  };
  const startLevel=()=>{
    G.scrollX=0; G.frameCount=0; G.particles=[]; G.projectiles=[];
    G.playerBullets=[]; G.weaponPickups=[]; G.weapon=null; G.shootCooldown=0;
    initStars(); resetPlayer();
    G.platforms=buildLevel(G.world.id, G.level);
    G.coinsList=buildCoins(G.platforms);
    G.enemies=buildEnemies(G.level, G.world.id);
    const goal=G.platforms.find(pl=>pl.type==="goal");
    const bossHp=3+Math.floor(G.level*1.2);
    const weapons=["spread","laser","orbit"];
    G.enemies.push({
      x:goal.x-260, y:260, w:70, h:70, vx:0, dead:false, deadTimer:0,
      type:"boss", hp:bossHp, maxHp:bossHp, shootT:60, phase:0,
      weapon:weapons[Math.floor(Math.random()*weapons.length)]
    });
    G.challengeStats={kills:0,jumps:0,damaged:false,startTime:Date.now(),coinsThisRun:0};
  };
  const killPlayer=()=>{
    const p=G.player; p.dead=true; p.deathTimer=60; p.vy=-13;
    spawnP(p.x+p.w/2,p.y,"#ff0055",25,7);
    spawnP(p.x+p.w/2,p.y,G.char.color,15,5);
    if(G.challenge) G.challengeStats.damaged=true;
    G.deathSnapshot={x:Math.max(80,p.x-40),y:340,scrollX:G.scrollX,level:G.level};
  };
  const update=()=>{
    if(G.scene!=="game") return;
    const p=G.player; G.frameCount++;
    for(let pl of G.platforms) if(pl.type==="moving"){
      let prev=pl.x;
      pl.x=pl.ox+Math.sin(G.frameCount*.02*pl.speed)*pl.range;
      if(p&&!p.dead&&p.onGround){
        let ppx=p.x+p.w/2,ppy=p.y+p.h;
        if(ppx>pl.x&&ppx<pl.x+pl.w&&Math.abs(ppy-pl.y)<6){
          p.x+=pl.x-prev;
        }
      }
    }
    if(!p.dead){
      const SPEED=4.0,FRIC=0.80,GRAV=0.55;
      const goLeft=G.keys["ArrowLeft"]||G.keys["KeyA"]||G.touch.left;
      const goRight=G.keys["ArrowRight"]||G.keys["KeyD"]||G.touch.right;
      if(goLeft){p.vx-=SPEED*.28;p.facing=-1;}
      if(goRight){p.vx+=SPEED*.28;p.facing=1;}
      p.vx*=FRIC; if(Math.abs(p.vx)>SPEED) p.vx=SPEED*Math.sign(p.vx);
      p.vy+=GRAV; p.onGround=false;
      p.animFrame++;
      p.x+=p.vx;
      for(let pl of G.platforms){if(pl.type!=="goal"&&ovlp(p,pl))resolveP(pl);}
      p.y+=p.vy;
      for(let pl of G.platforms){if(pl.type!=="goal"&&ovlp(p,pl))resolveP(pl);}
      if(Math.abs(p.vx)>1.5||!p.onGround){
        p.trailTimer++;
        if(p.trailTimer%2===0){
          spawnTrail(p.x+p.w/2,p.y+p.h*.7,G.char.color);
        }
      }
      if(p.invincible>0) p.invincible--;
      if(p.onGround && Math.abs(p.vx)>2.5 && G.frameCount%4===0){
        spawnSpark(p.x+(p.facing>0?p.w:0),p.y+p.h,G.char.color);
      }
      const mult=G.char.id==="gold"?2:1;
      for(let c of G.coinsList){
        c.bob+=.08;
        if(!c.collected&&ovlp(p,{x:c.x-8,y:c.y-8,w:16,h:16})){
          c.collected=true; G.coins+=mult; G.totalCoins+=mult; G.score+=100*mult;
          G.challengeStats.coinsThisRun+=mult;
          spawnP(c.x,c.y,G.world.coinColor,8,3);
          playCoinSound();
          sync();
        }
      }
      for(let e of G.enemies){
        if(e.dead) continue;
        if(ovlp(p,e)){
          const stomp=p.vy>0&&p.y+p.h<e.y+e.h*.6;
          if(e.type==="boss"){
            if(stomp){
              e.hp--; p.vy=-9; spawnP(p.x+p.w/2,e.y+10,G.world.accent,12,5);
              if(e.hp%2===0||e.hp===e.maxHp-1){
                const types=["plasma","rocket","laser","shotgun","boomerang","lightning"];
                G.weaponPickups.push({x:e.x+e.w/2,y:e.y,vy:-3,type:types[Math.floor(Math.random()*types.length)],bob:0});
              }
              if(e.hp<=0){ e.dead=true; e.deadTimer=45; G.score+=1000; G.challengeStats.kills++; spawnP(e.x+e.w/2,e.y+e.h/2,G.world.accent,30,7); playKillSound(); sync(); }
            } else if(p.invincible===0){
              G.lives--; p.invincible=130; G.challengeStats.damaged=true;
              spawnP(p.x+p.w/2,p.y,"#ff0055",18,6); playHitSound(); sync();
              if(G.lives<=0) killPlayer();
            }
            continue;
          }
          if(stomp){
            e.dead=true; e.deadTimer=45; p.vy=-8.5; G.score+=250;
            G.challengeStats.kills++;
            spawnP(e.x+e.w/2,e.y+e.h/2,G.world.accent,16,5); playKillSound(); sync();
          } else if(p.invincible===0){
            G.lives--; p.invincible=130; G.challengeStats.damaged=true;
            spawnP(p.x+p.w/2,p.y,"#ff0055",18,6); playHitSound(); sync();
            if(G.lives<=0) killPlayer();
          }
        }
      }
      const goal=G.platforms.find(pl=>pl.type==="goal");
      if(goal&&ovlp(p,goal)){
        if(G.challenge){
          const cs=G.challengeStats;
          const elapsed=(Date.now()-cs.startTime)/1000;
          let passed=false;
          if(G.challenge.type==="time"&&elapsed<=G.challenge.target) passed=true;
          if(G.challenge.type==="nodie"&&!cs.damaged) passed=true;
          if(G.challenge.type==="coins"&&cs.coinsThisRun>=G.challenge.target) passed=true;
          if(G.challenge.type==="kills"&&cs.kills>=G.challenge.target) passed=true;
          if(G.challenge.type==="jumps"&&cs.jumps>=G.challenge.target) passed=true;
          if(passed){G.coins+=G.challenge.reward;G.totalCoins+=G.challenge.reward;spawnP(400,250,"#ff0",40,8);}
          G.challenge=null;
        }
        const levelMult = G.char.id==="gold"?2:1;
        G.score+=2000+G.coins*50*levelMult; G.level++;
        spawnP(p.x+p.w/2,p.y+p.h/2,"#00ff88",30,6);
        spawnP(p.x+p.w/2,p.y+p.h/2,"#ffffff",20,4);
        if(G.level>5){G.scene="win"; if(G.score>G.bestScore) G.bestScore=G.score; updateLB(); sync();}
        else{startLevel();sync();}
        return;
      }
      if(p.y>540){G.lives--;playHitSound();if(G.lives<=0)killPlayer();else{p.x=80;p.y=340;p.vx=0;p.vy=0;G.scrollX=0;sync();}}
    } else {
      p.deathTimer--; p.vy-=.3; p.y+=p.vy;
      if(p.deathTimer<=0){G.scene="gameover";if(G.score>G.bestScore)G.bestScore=G.score;updateLB();sync();}
    }
    for(let e of G.enemies){
      if(e.dead){if(e.deadTimer>0)e.deadTimer--;continue;}
      e.phase=(e.phase||0)+0.06;
      if(e.type==="boss"){
        e.y=260+Math.sin(e.phase*.6)*30;
        e.shootT--;
        if(e.shootT<=0 && p && !p.dead){
          const angBase=Math.atan2((p.y+p.h/2)-(e.y+e.h/2),(p.x+p.w/2)-(e.x+e.w/2));
          if(e.weapon==="spread"){
            for(let i=-2;i<=2;i++){
              let a=angBase+i*0.18;
              G.projectiles.push({x:e.x+e.w/2,y:e.y+e.h/2,vx:Math.cos(a)*4.5,vy:Math.sin(a)*4.5,life:140,col:G.world.accent});
            }
            e.shootT=110;
          } else if(e.weapon==="laser"){
            let a=angBase+(Math.random()-.5)*0.4;
            for(let i=0;i<3;i++){
              G.projectiles.push({x:e.x+e.w/2,y:e.y+e.h/2,vx:Math.cos(a)*7,vy:Math.sin(a)*7,life:120,col:"#ff0055",delay:i*4});
            }
            e.shootT=70;
          } else { // orbit
            for(let i=0;i<6;i++){
              let a=(Math.PI*2/6)*i;
              G.projectiles.push({x:e.x+e.w/2,y:e.y+e.h/2,vx:Math.cos(a)*3,vy:Math.sin(a)*3,life:130,col:G.world.movColor,orbit:true});
            }
            e.shootT=130;
          }
        }
        continue;
      }
      if(e.type==="flyer"){
        e.x+=e.vx;
        e.y=e.baseY+Math.sin(e.phase)*18;
        if(e.x<-50||e.x>9000) e.vx*=-1;
      } else if(e.type==="jumper"){
        e.x+=e.vx; e.y+=.4;
        e.jumpT--;
        if(e.jumpT<=0 && Math.abs(e.y - (e.platY||e.y))<6){ e.vy=-7; e.jumpT=70+Math.floor(Math.random()*40); }
        e.vy=(e.vy||0)+0.45; e.y+=e.vy;
        for(let pl of G.platforms){
          if(pl.type==="goal") continue;
          if(ovlp(e,pl)){ e.y=pl.y-e.h; e.vy=0; e.platY=e.y; if(e.x<pl.x||e.x+e.w>pl.x+pl.w)e.vx*=-1; }
        }
      } else {
        e.x+=e.vx; e.y+=.4;
        for(let pl of G.platforms){
          if(pl.type==="goal") continue;
          if(ovlp(e,pl)){e.y=pl.y-e.h;if(e.x<pl.x||e.x+e.w>pl.x+pl.w)e.vx*=-1;}
        }
      }
      if(e.y>540) e.dead=true;
    }
    for(let i=G.weaponPickups.length-1;i>=0;i--){
      let wp=G.weaponPickups[i];
      wp.vy+=0.3; wp.y+=wp.vy; wp.bob+=0.08;
      for(let pl of G.platforms){
        if(pl.type==="goal") continue;
        if(ovlp({x:wp.x-10,y:wp.y,w:20,h:20},pl)&&wp.vy>0){wp.y=pl.y-20;wp.vy=0;}
      }
      if(!p.dead&&ovlp(p,{x:wp.x-12,y:wp.y-12,w:24,h:24})){
        const ammoMap={plasma:15,rocket:6,laser:10,shotgun:8,boomerang:5,lightning:7};
        G.weapon={type:wp.type,ammo:ammoMap[wp.type]};
        spawnP(wp.x,wp.y,wp.type==="plasma"?"#00ffff":wp.type==="rocket"?"#ff6622":"#ff00ff",14,4);
        G.weaponPickups.splice(i,1);
        sync();
        continue;
      }
      if(wp.y>600) G.weaponPickups.splice(i,1);
    }
    if(G.shootCooldown>0) G.shootCooldown--;
    const wantShoot=G.keys["KeyF"]||G.keys["KeyZ"]||G.touch.shoot;
    if(wantShoot&&!G.shootPressed&&G.weapon&&G.weapon.ammo>0&&G.shootCooldown===0&&!p.dead){
      G.shootPressed=true;
      const bx=p.x+(p.facing>0?p.w+2:-8), by=p.y+p.h*.4;
      const dir=p.facing;
      if(G.weapon.type==="plasma"){
        G.playerBullets.push({x:bx,y:by,vx:dir*11,vy:0,life:55,type:"plasma",dmg:1,col:"#00ffff"});
        G.shootCooldown=8;
      } else if(G.weapon.type==="rocket"){
        G.playerBullets.push({x:bx,y:by,vx:dir*7,vy:0,life:80,type:"rocket",dmg:3,col:"#ff6622",trail:true});
        G.shootCooldown=28;
      } else if(G.weapon.type==="laser"){
        for(let i=0;i<3;i++) G.playerBullets.push({x:bx,y:by+(i-1)*5,vx:dir*14,vy:0,life:35,type:"laser",dmg:1,col:"#ff00ff",delay:i*3});
        G.shootCooldown=18;
      } else if(G.weapon.type==="shotgun"){
        for(let i=-2;i<=2;i++){
          let ang=i*0.18;
          G.playerBullets.push({x:bx,y:by,vx:dir*9*Math.cos(ang),vy:Math.sin(ang)*9,life:28,type:"shotgun",dmg:1,col:"#ffdd00",delay:i<0?(-i)*1:i*1});
        }
        G.shootCooldown=35;
      } else if(G.weapon.type==="boomerang"){
        G.playerBullets.push({x:bx,y:by,vx:dir*10,vy:0,life:60,type:"boomerang",dmg:2,col:"#00ff88",returning:false,origX:bx});
        G.shootCooldown=40;
      } else if(G.weapon.type==="lightning"){
        const nearEnemy=G.enemies.filter(e=>!e.dead).sort((a,b)=>Math.abs((a.x-G.scrollX)-p.x)-Math.abs((b.x-G.scrollX)-p.x))[0];
        if(nearEnemy){
          const tx=nearEnemy.x+nearEnemy.w/2, ty=nearEnemy.y+nearEnemy.h/2;
          const dist=Math.hypot(tx-p.x,ty-p.y);
          const spd=dist/12;
          G.playerBullets.push({x:bx,y:by,vx:(tx-bx)/12,vy:(ty-by)/12,life:18,type:"lightning",dmg:4,col:"#ffff44",chain:2,tx,ty});
        } else {
          G.playerBullets.push({x:bx,y:by,vx:dir*13,vy:0,life:18,type:"lightning",dmg:4,col:"#ffff44",chain:0});
        }
        G.shootCooldown=22;
      }
      G.weapon.ammo--;
      if(G.weapon.ammo<=0) G.weapon=null;
      sync();
    }
    if(!wantShoot) G.shootPressed=false;
    for(let i=G.playerBullets.length-1;i>=0;i--){
      let b=G.playerBullets[i];
      if(b.delay>0){b.delay--;continue;}
      b.x+=b.vx; b.y+=b.vy; b.life--;
      if(b.trail&&G.frameCount%2===0) spawnTrail(b.x,b.y,b.col);
      if(b.type==="boomerang"){
        if(!b.returning && b.life<30){ b.returning=true; }
        if(b.returning){ b.vx+=(p.x-b.x)*0.04; b.vy+=(p.y-b.y)*0.04; b.vx*=0.9; b.vy*=0.9; }
        b.rot=(b.rot||0)+0.35;
        if(b.returning && Math.hypot(b.x-p.x,b.y-p.y)<20){ G.playerBullets.splice(i,1); continue; }
      }
      if(b.life<=0){G.playerBullets.splice(i,1);continue;}
      let hit=false;
      for(let e of G.enemies){
        if(e.dead) continue;
        if(ovlp({x:b.x-5,y:b.y-5,w:10,h:10},e)){
          if(e.type==="boss"){
            e.hp-=b.dmg; spawnP(b.x,b.y,b.col,10,4);
            if(e.hp%2===0) G.weaponPickups.push({x:e.x+e.w/2,y:e.y,vy:-2,type:["plasma","rocket","laser","shotgun","boomerang","lightning"][Math.floor(Math.random()*6)],bob:0});
            if(e.hp<=0){e.dead=true;e.deadTimer=45;G.score+=1000;G.challengeStats.kills++;spawnP(e.x+e.w/2,e.y+e.h/2,G.world.accent,35,8);playKillSound();sync();}
          } else {
            e.dead=true;e.deadTimer=45;G.score+=250;G.challengeStats.kills++;
            spawnP(e.x+e.w/2,e.y+e.h/2,b.col,14,5);playKillSound();sync();
          }
          hit=true; break;
        }
      }
      if(hit){
        if(b.type==="rocket") spawnP(b.x,b.y,"#ff6622",20,6);
        G.playerBullets.splice(i,1);
      }
    }
    for(let i=G.projectiles.length-1;i>=0;i--){
      let pr=G.projectiles[i];
      if(pr.delay>0){pr.delay--; continue;}
      pr.x+=pr.vx; pr.y+=pr.vy; pr.life--;
      if(pr.orbit) pr.vy+=0.04;
      if(pr.life<=0){G.projectiles.splice(i,1);continue;}
      if(!p.dead && ovlp(p,{x:pr.x-4,y:pr.y-4,w:8,h:8})){
        if(p.invincible===0){
          G.lives--; p.invincible=130; G.challengeStats.damaged=true;
          spawnP(p.x+p.w/2,p.y,"#ff0055",18,6); playHitSound(); sync();
          if(G.lives<=0) killPlayer();
        }
        G.projectiles.splice(i,1);
      }
    }
    for(let i=0;i<G.enemies.length;i++){
      let a=G.enemies[i]; if(a.dead||a.type==="boss"||a.type==="flyer") continue;
      for(let j=i+1;j<G.enemies.length;j++){
        let b=G.enemies[j]; if(b.dead||b.type==="boss"||b.type==="flyer") continue;
        if(ovlp(a,b)){
          let dx=(a.x+a.w/2)-(b.x+b.w/2);
          let push=((a.w+b.w)/2-Math.abs(dx))/2+0.5;
          if(dx===0) push+=0.5;
          let dir=dx<0?-1:1;
          a.x-=push*dir; b.x+=push*dir;
          if(Math.sign(a.vx)===Math.sign(b.vx)){a.vx*=-1;}
        }
      }
    }
    for(let i=G.particles.length-1;i>=0;i--){
      let pt=G.particles[i];
      pt.x+=pt.vx;pt.y+=pt.vy;
      if(!pt.trail) pt.vy+=.12;
      if(pt.spark) pt.vx*=.9;
      pt.life-=pt.decay;
      if(pt.life<=0) G.particles.splice(i,1);
    }
    let tgt=p.x-800*.32; G.scrollX+=(tgt-G.scrollX)*.10;
    G.scrollX=Math.max(0,Math.min(8200,G.scrollX));
    if(G.particles.length>(isMobile?60:180)) G.particles.splice(0,G.particles.length-(isMobile?60:180));
  };
  const draw=()=>{
    const canvas=cvs.current; if(!canvas) return;
    const ctx=canvas.getContext("2d");
    const W=canvas.width,H=canvas.height;
    const sc=G.scrollX,fc=G.frameCount;
    const world=G.world, char=G.char;
    let g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,world.bg[0]);
    g.addColorStop(0.6,world.bg[1]);
    g.addColorStop(1,world.bg[2]||world.bg[1]);
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    for(let lb of G.lightBeams){
      let bx=((lb.x)%(W*3+500)+(W*3+500))%(W*3+500)-200;
      let grad=ctx.createLinearGradient(bx,0,bx+lb.width*3,H);
      grad.addColorStop(0,"transparent");
      grad.addColorStop(0.4,world.accent+(Math.floor(lb.alpha*255).toString(16).padStart(2,"0")));
      grad.addColorStop(1,"transparent");
      ctx.fillStyle=grad;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(bx,0);ctx.lineTo(bx+lb.width,0);
      ctx.lineTo(bx+lb.width*3,H);ctx.lineTo(bx+lb.width*2,H);
      ctx.closePath();ctx.fill();ctx.restore();
    }
    ctx.strokeStyle=world.gridColor; ctx.lineWidth=1;
    const gy=H*.65;
    for(let i=0;i<20;i++){
      let y2=gy+i*18;
      ctx.beginPath();ctx.moveTo(0,y2);ctx.lineTo(W,y2);ctx.stroke();
    }
    const vx=W/2;
    for(let i=-10;i<=10;i++){
      let x1=vx+i*75, x2=vx+i*700;
      ctx.beginPath();ctx.moveTo(x1,gy);ctx.lineTo(x2,H+50);ctx.stroke();
    }
    if(world.bgStyle==="ocean"){
      for(let i=0;i<12;i++){
        let bx2=((i*120+fc*0.4)%(W+60)+W+60)%W;
        let by2=H-50-((fc*0.8+i*60)%H);
        ctx.save(); ctx.globalAlpha=0.15+Math.sin(fc*.05+i)*.08;
        ctx.strokeStyle="#00ddff"; ctx.lineWidth=1.5;
        ctx.beginPath(); ctx.arc(bx2,by2,3+i%4,0,Math.PI*2); ctx.stroke();
        ctx.restore();
      }
      for(let i=0;i<6;i++){
        let cx2=((i*150+sc*.05)%W+W)%W;
        let cy2=80+i*40+Math.sin(fc*.03+i)*20;
        ctx.save(); ctx.globalAlpha=0.06;
        let cg=ctx.createRadialGradient(cx2,cy2,5,cx2,cy2,50);
        cg.addColorStop(0,"#00ccff"); cg.addColorStop(1,"transparent");
        ctx.fillStyle=cg; ctx.beginPath(); ctx.ellipse(cx2,cy2,50,20,0,0,Math.PI*2); ctx.fill();
        ctx.restore();
      }
    }
    if(world.bgStyle==="toxic"){
      for(let i=0;i<8;i++){
        let dx=((i*100+sc*.08)%W+W)%W;
        let dy=(fc*1.2+i*70)%(H-50);
        ctx.save(); ctx.globalAlpha=0.25;
        ctx.fillStyle="#88ff00";
        ctx.shadowBlur=8; ctx.shadowColor="#88ff00";
        ctx.fillRect(dx-2,dy,4,18+i%8);
        ctx.beginPath(); ctx.arc(dx,dy+20+i%8,4,0,Math.PI*2); ctx.fill();
        ctx.restore();
      }
      for(let i=0;i<5;i++){
        let gx=((i*180+sc*.04)%W+W)%W;
        ctx.save(); ctx.globalAlpha=0.08+Math.sin(fc*.04+i)*.04;
        let gg=ctx.createRadialGradient(gx,H-40,5,gx,H-40,60);
        gg.addColorStop(0,"#aaff00"); gg.addColorStop(1,"transparent");
        ctx.fillStyle=gg; ctx.beginPath(); ctx.ellipse(gx,H-40,60,25,0,0,Math.PI*2); ctx.fill();
        ctx.restore();
      }
    }
    if(world.bgStyle==="storm"){
      if(fc%45<3){
        const lx=Math.random()*W, ly=0;
        ctx.save(); ctx.globalAlpha=0.5; ctx.strokeStyle="#ffee00"; ctx.lineWidth=1;
        ctx.shadowBlur=15; ctx.shadowColor="#ffee00";
        ctx.beginPath(); ctx.moveTo(lx,ly);
        for(let li=0;li<6;li++) ctx.lineTo(lx+(Math.random()-0.5)*60,ly+li*18);
        ctx.stroke(); ctx.restore();
      }
      for(let i=0;i<20;i++){
        let rx=((i*47+fc*3)%(W+20)+W+20)%W;
        let ry=(fc*4+i*30)%(H-20);
        ctx.save(); ctx.globalAlpha=0.15; ctx.strokeStyle="#aaaaff"; ctx.lineWidth=1;
        ctx.beginPath(); ctx.moveTo(rx,ry); ctx.lineTo(rx-3,ry+12); ctx.stroke(); ctx.restore();
      }
    }
    if(world.bgStyle==="crystal"){
      for(let i=0;i<10;i++){
        let cx2=((i*90+sc*.06)%W+W)%W;
        let cy2=50+i*35+Math.sin(fc*.04+i*0.8)*15;
        ctx.save(); ctx.globalAlpha=0.12+Math.sin(fc*.05+i)*.06;
        ctx.fillStyle=i%2===0?"#ff44ff":"#cc88ff";
        ctx.shadowBlur=10; ctx.shadowColor="#ff44ff";
        ctx.translate(cx2,cy2); ctx.rotate(fc*.02+i);
        ctx.beginPath(); ctx.moveTo(0,-10); ctx.lineTo(4,0); ctx.lineTo(0,10); ctx.lineTo(-4,0); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    }
    const bldData=[
      {sp:.05,h:100,w:50,gap:60,alpha:.4},
      {sp:.12,h:75,w:40,gap:50,alpha:.5},
      {sp:.22,h:55,w:32,gap:42,alpha:.7},
    ];
    for(let layer of bldData){
      const bCount=Math.ceil(W/layer.gap)+4;
      const seed=layer.sp*1000;
      for(let i=0;i<bCount;i++){
        let bx=((i*layer.gap+seed*100)%(W+300)+(W+300))%(W+300)-150;
        let bh=layer.h+(Math.sin(i*2.3)*30);
        let bw=layer.w+(Math.sin(i*1.7)*10);
        ctx.fillStyle=world.buildingColors[0]+(Math.floor(layer.alpha*255).toString(16).padStart(2,"0"));
        ctx.fillRect(bx,H*.66-bh,bw,bh);
        ctx.save();
        ctx.shadowBlur=6;ctx.shadowColor=world.accent;
        ctx.strokeStyle=world.accent+(Math.floor(layer.alpha*0.6*255).toString(16).padStart(2,"0"));
        ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(bx,H*.66-bh);ctx.lineTo(bx+bw,H*.66-bh);ctx.stroke();
        ctx.restore();
        for(let wy=H*.66-bh+8;wy<H*.66-8;wy+=14){
          for(let wx=bx+4;wx<bx+bw-8;wx+=10){
            if((fc+wx+wy)%19>11){
              ctx.fillStyle=world.windowColor+(Math.floor(layer.alpha*0.8*255).toString(16).padStart(2,"0"));
              ctx.fillRect(wx,wy,4,6);
            }
          }
        }
      }
    }
    for(let s of G.stars){
      let sx=((s.x)%(9000*s.sp+100)+(9000*s.sp+100))%(9000*s.sp+100);
      sx=(sx/(9000*s.sp+100))*W*2.2;
      let br=s.twinkle?.25+Math.sin(fc*.06+s.ph)*.35:.4+Math.sin(fc*.03+s.ph)*.15;
      ctx.globalAlpha=br;
      ctx.fillStyle="#ffffff";
      ctx.beginPath();ctx.arc(sx%W,s.y,s.r,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;
    let fogG=ctx.createLinearGradient(0,H*.5,0,H*.75);
    fogG.addColorStop(0,"transparent");
    fogG.addColorStop(1,world.fogColor);
    ctx.fillStyle=fogG;ctx.fillRect(0,0,W,H);
    for(let pl of G.platforms){
      let wx=pl.x-sc; if(wx>W+30||wx+pl.w<-30) continue;
      if(pl.type==="ground"){
        let grd=ctx.createLinearGradient(0,pl.y,0,pl.y+pl.h);
        grd.addColorStop(0,world.groundFill+"ee");
        grd.addColorStop(1,world.groundFill+"44");
        ctx.fillStyle=grd;ctx.fillRect(wx,pl.y,pl.w,pl.h);
        ctx.save();
        ctx.shadowBlur=14;ctx.shadowColor=world.groundTop;
        ctx.strokeStyle=world.groundTop;ctx.lineWidth=2.5;
        ctx.beginPath();ctx.moveTo(wx,pl.y);ctx.lineTo(wx+pl.w,pl.y);ctx.stroke();
        ctx.shadowBlur=6;ctx.strokeStyle=world.groundTop+"66";ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(wx,pl.y+4);ctx.lineTo(wx+pl.w,pl.y+4);ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(wx,pl.y+pl.h);
        for(let wxp=0;wxp<=pl.w;wxp+=10){
          let wy=pl.y+pl.h+4+Math.sin((wxp+pl.x)*.05+fc*.06)*3;
          ctx.lineTo(wx+wxp,wy);
        }
        ctx.strokeStyle=world.groundTop+"55";
        ctx.shadowBlur=10;ctx.shadowColor=world.groundTop;
        ctx.lineWidth=2;ctx.stroke();
        ctx.restore();
        ctx.save();ctx.strokeStyle=world.accent+"18";ctx.lineWidth=1;
        for(let gi=0;gi<Math.floor(pl.w/30);gi++){
          let gx=wx+gi*30+Math.sin(gi)*5;
          ctx.beginPath();ctx.moveTo(gx,pl.y+12);ctx.lineTo(gx+15,pl.y+12);ctx.lineTo(gx+15,pl.y+20);ctx.stroke();
        }
        ctx.restore();
      } else if(pl.type==="goal"){
        ctx.save();
        let pulse=(Math.sin(fc*.08)+1)*.5;
        ctx.shadowBlur=40+pulse*20;ctx.shadowColor="#00ff88";
        ctx.fillStyle=`rgba(0,255,136,${.05+pulse*.08})`;ctx.fillRect(wx,pl.y,pl.w,pl.h);
        ctx.strokeStyle="#00ff88";ctx.lineWidth=2.5;ctx.strokeRect(wx,pl.y,pl.w,pl.h);
        for(let ri=0;ri<3;ri++){
          let rp=(pulse+ri*.33)%1;
          ctx.globalAlpha=(1-rp)*.4;
          ctx.beginPath();
          ctx.arc(wx+pl.w/2,pl.y+pl.h/2,20+rp*35,0,Math.PI*2);
          ctx.stroke();
        }
        ctx.globalAlpha=1;
        ctx.fillStyle="#00ff88";ctx.font="bold 10px monospace";ctx.textAlign="center";
        ctx.shadowBlur=10;ctx.shadowColor="#00ff88";
        ctx.fillText("PORTAL",wx+pl.w/2,pl.y+pl.h/2+4);
        ctx.restore();
      } else {
        let col=pl.type==="moving"?world.movColor:world.platColor;
        let gap=3, gx=wx+gap, gw=pl.w-gap*2;
        ctx.save();
        ctx.shadowBlur=18;ctx.shadowColor=col;
        let pGrd=ctx.createLinearGradient(0,pl.y,0,pl.y+pl.h);
        pGrd.addColorStop(0,col+"66");
        pGrd.addColorStop(0.5,col+"22");
        pGrd.addColorStop(1,col+"11");
        ctx.fillStyle=pGrd;
        roundRect(ctx,gx,pl.y,gw,pl.h,4);ctx.fill();
        ctx.strokeStyle=col;ctx.lineWidth=2.5;
        ctx.beginPath();ctx.moveTo(gx+4,pl.y);ctx.lineTo(gx+gw-4,pl.y);ctx.stroke();
        ctx.shadowBlur=4;ctx.strokeStyle="#ffffff55";ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(gx+4,pl.y+2);ctx.lineTo(gx+gw-4,pl.y+2);ctx.stroke();
        ctx.shadowBlur=18;
        ctx.lineWidth=1;ctx.strokeStyle=col+"66";
        ctx.beginPath();ctx.moveTo(gx,pl.y+4);ctx.lineTo(gx,pl.y+pl.h-4);ctx.stroke();
        ctx.beginPath();ctx.moveTo(gx+gw,pl.y+4);ctx.lineTo(gx+gw,pl.y+pl.h-4);ctx.stroke();
        if(pl.type==="moving"){
          let dp=(Math.sin(fc*.1)+1)*.5;
          for(let di=0;di<3;di++){
            ctx.fillStyle=col;ctx.globalAlpha=.3+dp*.5*((di===1)?1:.5);
            ctx.beginPath();ctx.arc(wx+pl.w/2+(di-1)*10,pl.y+pl.h/2,2.5,0,Math.PI*2);ctx.fill();
          }
        }
        ctx.restore();
        if(Math.random()>.995) spawnSpark(wx+(Math.random()>0.5?pl.w:0),pl.y,col);
      }
    }
    for(let c of G.coinsList){
      if(c.collected) continue;
      let cx=c.x-sc; if(cx<-20||cx>W+20) continue;
      let bob=Math.sin(c.bob)*4;
      let spin=(c.bob*2)%(Math.PI*2);
      ctx.save();
      ctx.shadowBlur=14;ctx.shadowColor=world.coinGlow;
      let coinGrd=ctx.createLinearGradient(0,-8,0,8);
      coinGrd.addColorStop(0,"#ffffff");
      coinGrd.addColorStop(0.4,world.coinColor);
      coinGrd.addColorStop(1,world.coinGlow);
      ctx.fillStyle=coinGrd;
      let scale=0.85+Math.sin(c.bob*1.5)*.15;
      let sz=7*scale;
      ctx.translate(cx,c.y+bob);
      ctx.rotate(spin*.5);
      ctx.beginPath();
      ctx.moveTo(0,-sz);ctx.lineTo(sz*.7,0);ctx.lineTo(0,sz);ctx.lineTo(-sz*.7,0);
      ctx.closePath();ctx.fill();
      ctx.fillStyle="rgba(255,255,255,0.5)";
      ctx.beginPath();ctx.ellipse(-sz*.2,-sz*.3,sz*.25,sz*.15,-.4,0,Math.PI*2);ctx.fill();
      ctx.restore();
    }
    for(let e of G.enemies){
      let ex=e.x-sc; if(ex<-50||ex>W+50) continue;
      if(e.dead){
        if(e.deadTimer>0){
          ctx.save();ctx.globalAlpha=e.deadTimer/45;
          ctx.shadowBlur=20;ctx.shadowColor=world.accent;
          ctx.fillStyle=world.accent;
          for(let i=0;i<4;i++){
            let ang=(Math.PI/2)*i;
            ctx.fillRect(ex+e.w/2+Math.cos(ang)*(1-e.deadTimer/45)*15-3,
                         e.y+e.h/2+Math.sin(ang)*(1-e.deadTimer/45)*15-3,6,6);
          }
          ctx.restore();
        }
        continue;
      }
      ctx.save();
      if(e.type==="boss"){
        ctx.shadowBlur=26;ctx.shadowColor=world.accent;
        let pulse=(Math.sin(fc*.08)+1)*.5;
        let bGrd=ctx.createRadialGradient(ex+e.w/2,e.y+e.h/2,5,ex+e.w/2,e.y+e.h/2,e.w/1.4);
        bGrd.addColorStop(0,"#ffffff");
        bGrd.addColorStop(0.35,world.accent);
        bGrd.addColorStop(1,"#000000");
        ctx.fillStyle=bGrd;
        ctx.beginPath();ctx.arc(ex+e.w/2,e.y+e.h/2,e.w/2+pulse*4,0,Math.PI*2);ctx.fill();
        ctx.shadowBlur=14;ctx.shadowColor="#ff0055";
        ctx.fillStyle="#ff0055";
        ctx.beginPath();ctx.arc(ex+e.w/2,e.y+e.h/2,10+pulse*3,0,Math.PI*2);ctx.fill();
        ctx.fillStyle="#000";
        ctx.beginPath();ctx.arc(ex+e.w/2,e.y+e.h/2,5,0,Math.PI*2);ctx.fill();
        for(let i=0;i<6;i++){
          let a=fc*.03+i*(Math.PI/3);
          ctx.fillStyle=world.accent;
          ctx.beginPath();
          ctx.arc(ex+e.w/2+Math.cos(a)*(e.w/2+6),e.y+e.h/2+Math.sin(a)*(e.h/2+6),4,0,Math.PI*2);
          ctx.fill();
        }
        ctx.shadowBlur=0;
        ctx.fillStyle="rgba(0,0,0,.6)";
        ctx.fillRect(ex-5,e.y-18,e.w+10,6);
        ctx.fillStyle=world.accent;
        ctx.fillRect(ex-5,e.y-18,(e.w+10)*(e.hp/e.maxHp),6);
        ctx.strokeStyle=world.accent;ctx.lineWidth=1;
        ctx.strokeRect(ex-5,e.y-18,e.w+10,6);
        ctx.restore();
        continue;
      }
      if(e.type==="flyer"){
        ctx.shadowBlur=14;ctx.shadowColor=world.enemyEye;
        let fGrd=ctx.createLinearGradient(ex,e.y,ex,e.y+e.h);
        fGrd.addColorStop(0,"#ffffff33");
        fGrd.addColorStop(0.4,world.enemyBody);
        fGrd.addColorStop(1,"#000000");
        ctx.fillStyle=fGrd;
        ctx.beginPath();ctx.ellipse(ex+e.w/2,e.y+e.h/2,e.w/2,e.h/2,0,0,Math.PI*2);ctx.fill();
        ctx.fillStyle=world.enemyHead;
        ctx.beginPath();ctx.ellipse(ex+e.w/2,e.y+e.h/2-3,e.w/3,e.h/3,0,0,Math.PI*2);ctx.fill();
        ctx.shadowBlur=10;ctx.shadowColor=world.enemyEye;
        ctx.fillStyle=world.enemyEye;
        ctx.beginPath();ctx.arc(ex+e.w/2,e.y+e.h/2,4,0,Math.PI*2);ctx.fill();
        let rot=G.frameCount*.4;
        ctx.strokeStyle=world.enemyEye+"aa";ctx.lineWidth=2;
        for(let i=0;i<2;i++){
          let a=rot+i*Math.PI/2;
          ctx.beginPath();
          ctx.moveTo(ex+e.w/2-Math.cos(a)*(e.w/2+8),e.y-2-Math.sin(a)*2);
          ctx.lineTo(ex+e.w/2+Math.cos(a)*(e.w/2+8),e.y-2+Math.sin(a)*2);
          ctx.stroke();
        }
      } else if(e.type==="jumper"){
        ctx.shadowBlur=14;ctx.shadowColor="#ff0055";
        let squash=Math.max(0,(e.vy||0))*.02;
        let jGrd=ctx.createRadialGradient(ex+e.w/2-3,e.y+e.h*.35-3,2,ex+e.w/2,e.y+e.h*.55,e.w*.8);
        jGrd.addColorStop(0,"#ffffff66");
        jGrd.addColorStop(0.35,world.enemyBody);
        jGrd.addColorStop(1,"#000000");
        ctx.fillStyle=jGrd;
        ctx.beginPath();ctx.ellipse(ex+e.w/2,e.y+e.h/2+squash*4,e.w/2,e.h/2-squash*4,0,0,Math.PI*2);ctx.fill();
        ctx.strokeStyle=world.enemyEye+"55";ctx.lineWidth=1.5;ctx.stroke();
        ctx.fillStyle=world.enemyHead;
        ctx.beginPath();ctx.ellipse(ex+e.w/2,e.y+e.h*.35,e.w/2.4,e.h*.32,0,0,Math.PI*2);ctx.fill();
        ctx.shadowBlur=10;ctx.shadowColor=world.enemyEye;
        ctx.fillStyle=world.enemyEye;
        let eyeLJ=e.vx<0?ex+e.w*.25:ex+e.w*.55;
        ctx.beginPath();ctx.arc(eyeLJ,e.y+e.h*.35,3,0,Math.PI*2);ctx.fill();
        ctx.fillStyle="#000";
        ctx.beginPath();ctx.arc(eyeLJ+(e.vx<0?-1:1),e.y+e.h*.36,1.5,0,Math.PI*2);ctx.fill();
        ctx.shadowBlur=0;ctx.fillStyle=world.enemyHead;
        ctx.beginPath();ctx.ellipse(ex+e.w*.32,e.y+e.h-2,5,3,0,0,Math.PI*2);ctx.fill();
        ctx.beginPath();ctx.ellipse(ex+e.w*.68,e.y+e.h-2,5,3,0,0,Math.PI*2);ctx.fill();
      } else {
        ctx.shadowBlur=e.type==="tank"?18:14;ctx.shadowColor="#ff0055";
        let eGrd=ctx.createRadialGradient(ex+e.w/2-4,e.y+e.h*.35-2,2,ex+e.w/2,e.y+e.h*.6,e.w);
        eGrd.addColorStop(0,"#ffffff55");
        eGrd.addColorStop(0.35,world.enemyHead);
        eGrd.addColorStop(1,world.enemyBody);
        ctx.fillStyle=eGrd;
        roundRect(ctx,ex+1,e.y+4,e.w-2,e.h-6,e.type==="tank"?10:8);ctx.fill();
        ctx.strokeStyle=world.enemyEye+"66";ctx.lineWidth=1.5;
        roundRect(ctx,ex+1,e.y+4,e.w-2,e.h-6,e.type==="tank"?10:8);ctx.stroke();
        let nSpikes=e.type==="tank"?4:3;
        ctx.fillStyle=world.enemyHead;
        for(let i=0;i<nSpikes;i++){
          let sx=ex+6+i*((e.w-12)/(nSpikes-1||1));
          ctx.beginPath();ctx.moveTo(sx-3,e.y+5);ctx.lineTo(sx,e.y-7);ctx.lineTo(sx+3,e.y+5);ctx.closePath();ctx.fill();
        }
        ctx.shadowBlur=10;ctx.shadowColor=world.enemyEye;
        ctx.fillStyle=world.enemyEye;
        let eyeL=e.vx<0?ex+5:ex+e.w-13;
        ctx.beginPath();ctx.arc(eyeL+4,e.y+e.h*.42,4.5,0,Math.PI*2);ctx.fill();
        ctx.fillStyle="#000";
        ctx.beginPath();ctx.arc(eyeL+4+(e.vx<0?-1.2:1.2),e.y+e.h*.42,2,0,Math.PI*2);ctx.fill();
        if(e.type==="tank"){
          let eyeR=e.vx<0?ex+e.w-13:ex+5;
          ctx.shadowBlur=10;ctx.shadowColor=world.enemyEye;
          ctx.fillStyle=world.enemyEye;
          ctx.beginPath();ctx.arc(eyeR+4,e.y+e.h*.42,4.5,0,Math.PI*2);ctx.fill();
          ctx.fillStyle="#000";
          ctx.beginPath();ctx.arc(eyeR+4+(e.vx<0?1.2:-1.2),e.y+e.h*.42,2,0,Math.PI*2);ctx.fill();
        }
        ctx.shadowBlur=6;ctx.shadowColor=world.enemyBody;
        let legPhase=Math.sin(G.frameCount*.25)*4;
        ctx.fillStyle=world.enemyBody;
        roundRect(ctx,ex+5,e.y+e.h-5,6,5+legPhase*.5,2);ctx.fill();
        roundRect(ctx,ex+e.w-11,e.y+e.h-5,6,5-legPhase*.5,2);ctx.fill();
      }
      ctx.restore();
    }
    for(let pr of G.projectiles){
      if(pr.delay>0) continue;
      let prx=pr.x-sc; if(prx<-20||prx>W+20) continue;
      ctx.save();
      ctx.shadowBlur=10;ctx.shadowColor=pr.col;
      ctx.fillStyle=pr.col;
      ctx.beginPath();ctx.arc(prx,pr.y,4,0,Math.PI*2);ctx.fill();
      ctx.restore();
    }
    const p=G.player;
    if(p){
      let px=p.x-sc;
      let show=!(p.invincible>0&&Math.floor(p.invincible/4)%2===0);
      if(show){
        ctx.save();
        if(p.dead) ctx.globalAlpha=Math.max(0,p.deathTimer/60);
        if(isMobile){
          // رسم مبسط للجوال بدون shadow وgradient
          ctx.fillStyle=char.color;
          ctx.fillRect(px+1,p.y,p.w-2,16); // رأس
          ctx.fillStyle=char.color+"bb";
          ctx.fillRect(px+3,p.y+14,p.w-6,p.h-14); // جسم
          ctx.fillStyle="#030010";
          ctx.fillRect(px+(p.facing>0?8:4),p.y+4,12,7); // عين خلفية
          ctx.fillStyle=char.color+"99";
          ctx.fillRect(px+(p.facing>0?9:5),p.y+5,10,5); // عين
          let running=Math.abs(p.vx)>0.5&&p.onGround;
          let legAnim=running?Math.sin(p.animFrame*.25)*5:0;
          ctx.fillStyle=char.color+"88";
          ctx.fillRect(px+3,p.y+p.h-10,9,10+legAnim); // رجل يسار
          ctx.fillRect(px+p.w-12,p.y+p.h-10,9,10-legAnim); // رجل يمين
        } else {
          ctx.shadowBlur=22;ctx.shadowColor=char.glow;
          let bodyGrd=ctx.createLinearGradient(px,p.y+14,px,p.y+p.h);
          bodyGrd.addColorStop(0,char.color+"ee");
          bodyGrd.addColorStop(1,char.color+"77");
          ctx.fillStyle=bodyGrd;
          ctx.fillRect(px+3,p.y+14,p.w-6,p.h-14);
          ctx.fillStyle="#ffffff33";
          ctx.fillRect(px+3,p.y+14,p.w-6,2);
          ctx.fillStyle=char.color;
          ctx.fillRect(px+1,p.y,p.w-2,16);
          ctx.fillStyle="#030010";
          ctx.fillRect(px+(p.facing>0?8:4),p.y+4,12,7);
          ctx.shadowBlur=8;ctx.shadowColor=char.glow;
          ctx.fillStyle=char.color+"99";
          ctx.fillRect(px+(p.facing>0?9:5),p.y+5,10,5);
          ctx.fillStyle="#ffffff55";
          ctx.fillRect(px+(p.facing>0?10:6),p.y+5,3,2);
          let running=Math.abs(p.vx)>0.5&&p.onGround;
          let legAnim=running?Math.sin(p.animFrame*.25)*5:0;
          ctx.fillStyle=char.color+"99";
          ctx.fillRect(px+3,p.y+p.h-10,9,10+legAnim);
          ctx.fillRect(px+p.w-12,p.y+p.h-10,9,10-legAnim);
          ctx.fillStyle=char.color+"88";
          ctx.fillRect(px+(p.facing>0?p.w-3:-3),p.y+14,6,10);
        }
        if(G.weapon){
          const wCol=G.weapon.type==="plasma"?"#00ffff":G.weapon.type==="rocket"?"#ff6622":"#ff00ff";
          ctx.save();
          if(!isMobile){ctx.shadowBlur=12; ctx.shadowColor=wCol;}
          const armX=px+(p.facing>0?p.w+2:-16);
          const armY=p.y+16;
          ctx.fillStyle="#222";
          ctx.fillRect(armX,armY,14,7);
          ctx.fillStyle=wCol;
          ctx.fillRect(armX+(p.facing>0?10:0),armY+1,4,5);
          if(!isMobile&&G.shootCooldown>0){
            ctx.globalAlpha=G.shootCooldown/28;
            ctx.fillStyle="#ffffff";
            ctx.beginPath(); ctx.arc(armX+(p.facing>0?14:0),armY+3,4,0,Math.PI*2); ctx.fill();
          }
          ctx.restore();
        }
        if(!isMobile){
          if(char.id==="flame"){
            if(Math.random()>.4) spawnP(p.x+p.w/2+Math.random()*8-4,p.y+2,"#ff6622",1,1.8);
          }
          if(char.id==="ghost"){
            ctx.globalAlpha=.25+Math.sin(fc*.1)*.15;
            ctx.fillStyle=char.color+"33";
            ctx.fillRect(px-5,p.y-5,p.w+10,p.h+10);
            ctx.globalAlpha=p.dead?Math.max(0,p.deathTimer/60):1;
          }
          if(char.id==="void"&&fc%3===0){
            ctx.fillStyle=char.color+"22";
            ctx.beginPath();ctx.arc(px+p.w/2,p.y+p.h/2,20+Math.sin(fc*.2)*5,0,Math.PI*2);ctx.fill();
          }
          if(char.id==="ice"&&Math.random()>.7){
            spawnP(p.x+p.w/2+Math.random()*p.w*.5-p.w*.25,p.y+p.h,"#88ddff",1,0.8);
          }
        }
        ctx.restore();
      }
    }
    for(let pt of G.particles){
      ctx.save();
      ctx.globalAlpha=pt.life;
      ctx.shadowBlur=pt.spark?6:10;
      ctx.shadowColor=pt.col;
      ctx.fillStyle=pt.col;
      if(pt.spark){
        ctx.fillRect(pt.x-sc-1,pt.y-1,3,3);
      } else {
        ctx.beginPath();ctx.arc(pt.x-sc,pt.y,pt.size*pt.life,0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
    }
    if(G.scene==="game"){
      if(G.challenge){
        const cs=G.challengeStats; let prog="";
        if(G.challenge.type==="time") prog=`${Math.floor((Date.now()-cs.startTime)/1000)}s / ${G.challenge.target}s`;
        if(G.challenge.type==="coins") prog=`${cs.coinsThisRun} / ${G.challenge.target}`;
        if(G.challenge.type==="kills") prog=`${cs.kills} / ${G.challenge.target}`;
        if(G.challenge.type==="jumps") prog=`${cs.jumps} / ${G.challenge.target}`;
        if(G.challenge.type==="nodie") prog=cs.damaged?"✗ FAILED":"✓ CLEAN";
        ctx.save();
        ctx.fillStyle="rgba(0,0,0,.7)";
        ctx.strokeStyle=world.accent;ctx.lineWidth=1;
        roundRect(ctx,W/2-110,6,220,30,6);
        ctx.fill();ctx.stroke();
        ctx.fillStyle=world.accent;ctx.font="bold 9px monospace";ctx.textAlign="center";
        ctx.shadowBlur=6;ctx.shadowColor=world.accent;
        ctx.fillText(`${G.challenge.icon} ${G.challenge.name}: ${prog}`,W/2,26);
        ctx.restore();
      }
      const goal=G.platforms.find(p=>p.type==="goal");
      if(goal&&p){
        let prog=Math.min(1,(p.x/goal.x));
        ctx.fillStyle="rgba(0,0,0,.5)";
        ctx.fillRect(10,8,150,8);
        ctx.fillStyle=world.accent+"88";
        ctx.fillRect(10,8,150*prog,8);
        ctx.strokeStyle=world.accent+"44";ctx.lineWidth=1;
        ctx.strokeRect(10,8,150,8);
        ctx.fillStyle=world.accent;ctx.font="7px monospace";ctx.textAlign="left";
        ctx.fillText("PROGRESS",12,23);
      }
      if(G.weapon){
        const wColors={plasma:"#00ffff",rocket:"#ff6622",laser:"#ff00ff",shotgun:"#ffdd00",boomerang:"#00ff88",lightning:"#ffff44"};
        const wIcons={plasma:"⚡",rocket:"🚀",laser:"🔦",shotgun:"💥",boomerang:"🪃",lightning:"🌩"};
        const wCol=wColors[G.weapon.type]||"#ffffff";
        const wIc=wIcons[G.weapon.type]||"?";
        ctx.save();
        ctx.fillStyle="rgba(0,0,0,.75)";
        roundRect(ctx,8,H-46,110,34,6); ctx.fill();
        ctx.strokeStyle=wCol; ctx.lineWidth=1.5;
        roundRect(ctx,8,H-46,110,34,6); ctx.stroke();
        ctx.shadowBlur=8; ctx.shadowColor=wCol;
        ctx.font="bold 11px monospace"; ctx.fillStyle=wCol; ctx.textAlign="left";
        ctx.fillText(`${wIc} ${G.weapon.type.toUpperCase()}`,14,H-28);
        const maxAmmo={plasma:15,rocket:6,laser:10,shotgun:8,boomerang:5,lightning:7};
        const max=maxAmmo[G.weapon.type]||10;
        for(let i=0;i<max;i++){
          ctx.fillStyle=i<G.weapon.ammo?wCol:"#333";
          ctx.beginPath();
          ctx.arc(14+i*(92/max)+5,H-16,3,0,Math.PI*2);
          ctx.fill();
        }
        ctx.fillStyle="#aaa"; ctx.font="7px monospace";
        ctx.fillText(`[F/Z] SHOOT`,14,H-14);
        ctx.restore();
      } else if(G.weaponPickups.length>0){
        ctx.save();
        ctx.fillStyle="rgba(0,0,0,.6)"; ctx.strokeStyle="#ffdd0066"; ctx.lineWidth=1;
        roundRect(ctx,8,H-38,140,26,5); ctx.fill(); ctx.stroke();
        ctx.fillStyle="#ffdd0099"; ctx.font="8px monospace"; ctx.textAlign="left";
        ctx.shadowBlur=6; ctx.shadowColor="#ffdd00";
        ctx.fillText("🎁 اقترب من الصندوق لمسك السلاح",14,H-20);
        ctx.restore();
      }
    }
    ctx.fillStyle="rgba(0,0,0,.04)";
    for(let y=((fc*2)%4);y<H;y+=4) ctx.fillRect(0,y,W,2);
    let vig=ctx.createRadialGradient(W/2,H/2,H*.2,W/2,H/2,H*.85);
    vig.addColorStop(0,"transparent");
    vig.addColorStop(1,"rgba(0,0,0,.55)");
    ctx.fillStyle=vig;ctx.fillRect(0,0,W,H);
  };
  const drawMobile=()=>{
    const canvas=cvs.current; if(!canvas) return;
    const ctx=canvas.getContext("2d");
    const W=canvas.width,H=canvas.height;
    const sc=G.scrollX,fc=G.frameCount;
    const world=G.world,char=G.char;
    // خلفية بسيطة
    ctx.fillStyle=world.bg[0];ctx.fillRect(0,0,W,H);
    // نجوم - مربعات بدل دوائر، بدون glow
    for(let s of G.stars){
      if(Math.random()>0.3) continue; // ارسم بس 30% من النجوم
      let sx=((s.x)%(9000*s.sp+100)+(9000*s.sp+100))%(9000*s.sp+100);
      sx=(sx/(9000*s.sp+100))*W*2.2;
      ctx.globalAlpha=0.15+s.r*.05;
      ctx.fillRect(sx%W,s.y,s.r,s.r);
    }
    ctx.globalAlpha=1;
    // grid خفيف
    ctx.strokeStyle=world.gridColor;ctx.lineWidth=1;
    const gy=H*.65;
    for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(0,gy+i*18);ctx.lineTo(W,gy+i*18);ctx.stroke();}
    const vx=W/2;
    for(let i=-8;i<=8;i++){ctx.beginPath();ctx.moveTo(vx+i*75,gy);ctx.lineTo(vx+i*700,H+50);ctx.stroke();}
    // منصات بدون shadowBlur
    for(let pl of G.platforms){
      let wx=pl.x-sc; if(wx>W+30||wx+pl.w<-30) continue;
      if(pl.type==="ground"){
        ctx.fillStyle=world.groundFill;ctx.fillRect(wx,pl.y,pl.w,pl.h);
        ctx.strokeStyle=world.groundTop;ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(wx,pl.y);ctx.lineTo(wx+pl.w,pl.y);ctx.stroke();
      } else if(pl.type==="goal"){
        let pulse=(Math.sin(fc*.08)+1)*.5;
        ctx.strokeStyle="#00ff88";ctx.lineWidth=2;ctx.strokeRect(wx,pl.y,pl.w,pl.h);
        ctx.fillStyle=`rgba(0,255,136,${.04+pulse*.07})`;ctx.fillRect(wx,pl.y,pl.w,pl.h);
        ctx.fillStyle="#00ff88";ctx.font="bold 10px monospace";ctx.textAlign="center";
        ctx.fillText("PORTAL",wx+pl.w/2,pl.y+pl.h/2+4);
      } else {
        let col=pl.type==="moving"?world.movColor:world.platColor;
        ctx.fillStyle=col+"44";ctx.fillRect(wx+2,pl.y,pl.w-4,pl.h);
        ctx.strokeStyle=col;ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(wx+3,pl.y);ctx.lineTo(wx+pl.w-3,pl.y);ctx.stroke();
        if(pl.type==="moving"){
          let dp=(Math.sin(fc*.1)+1)*.5;
          for(let di=0;di<3;di++){
            ctx.fillStyle=col;ctx.globalAlpha=.25+dp*.4*(di===1?1:.4);
            ctx.beginPath();ctx.arc(wx+pl.w/2+(di-1)*10,pl.y+pl.h/2,2.5,0,Math.PI*2);ctx.fill();
          }
          ctx.globalAlpha=1;
        }
      }
    }
    // كوينز بدون gradient أو rotate
    for(let c of G.coinsList){
      if(c.collected) continue;
      let cx=c.x-sc; if(cx<-20||cx>W+20) continue;
      ctx.globalAlpha=1;
      ctx.fillStyle=world.coinColor;
      ctx.fillRect(cx-5,c.y-5,10,10);
    }
    // أعداء بدون shadowBlur أو gradient
    for(let e of G.enemies){
      let ex=e.x-sc; if(ex<-50||ex>W+50) continue;
      if(e.dead){
        if(e.deadTimer>0){ctx.globalAlpha=e.deadTimer/45;ctx.fillStyle=world.accent;ctx.fillRect(ex,e.y,e.w,e.h);ctx.globalAlpha=1;}
        continue;
      }
      if(e.type==="boss"){
        let pulse=(Math.sin(fc*.08)+1)*.5;
        ctx.fillStyle=world.accent;ctx.beginPath();ctx.arc(ex+e.w/2,e.y+e.h/2,e.w/2+pulse*3,0,Math.PI*2);ctx.fill();
        ctx.fillStyle="#ff0055";ctx.beginPath();ctx.arc(ex+e.w/2,e.y+e.h/2,9+pulse*2,0,Math.PI*2);ctx.fill();
        ctx.fillStyle="#000";ctx.beginPath();ctx.arc(ex+e.w/2,e.y+e.h/2,4,0,Math.PI*2);ctx.fill();
        ctx.fillStyle="rgba(0,0,0,.6)";ctx.fillRect(ex-5,e.y-16,e.w+10,5);
        ctx.fillStyle=world.accent;ctx.fillRect(ex-5,e.y-16,(e.w+10)*(e.hp/e.maxHp),5);
        continue;
      }
      ctx.fillStyle=world.enemyBody;ctx.fillRect(ex,e.y+4,e.w,e.h-8);
      ctx.fillStyle=world.enemyHead;ctx.fillRect(ex,e.y,e.w,12);
      let eyeX=e.vx<0?ex+4:ex+e.w-10;
      ctx.fillStyle=world.enemyEye;ctx.fillRect(eyeX,e.y+3,6,5);
      ctx.fillStyle="#000";ctx.fillRect(eyeX+(e.vx<0?-1:1),e.y+4,3,3);
    }
    // projectiles بدون shadowBlur
    for(let pr of G.projectiles){
      if(pr.delay>0) continue;
      let prx=pr.x-sc; if(prx<-20||prx>W+20) continue;
      ctx.fillStyle=pr.col;ctx.beginPath();ctx.arc(prx,pr.y,4,0,Math.PI*2);ctx.fill();
    }
    // player بدون shadowBlur أو gradient
    const p=G.player;
    if(p){
      let px=p.x-sc;
      let show=!(p.invincible>0&&Math.floor(p.invincible/4)%2===0);
      if(show){
        if(p.dead) ctx.globalAlpha=Math.max(0,p.deathTimer/60);
        let col=char.color;
        ctx.fillStyle=col+"cc";ctx.fillRect(px+3,p.y+14,p.w-6,p.h-14);
        ctx.fillStyle=col;ctx.fillRect(px+1,p.y,p.w-2,16);
        ctx.fillStyle="#030010";ctx.fillRect(px+(p.facing>0?8:4),p.y+4,12,7);
        ctx.fillStyle=col+"88";ctx.fillRect(px+(p.facing>0?9:5),p.y+5,10,5);
        let running=Math.abs(p.vx)>0.5&&p.onGround;
        let legAnim=running?Math.sin(p.animFrame*.25)*5:0;
        ctx.fillStyle=col+"99";
        ctx.fillRect(px+3,p.y+p.h-10,9,10+legAnim);
        ctx.fillRect(px+p.w-12,p.y+p.h-10,9,10-legAnim);
        ctx.fillStyle=col+"88";ctx.fillRect(px+(p.facing>0?p.w-3:-3),p.y+14,6,10);
        if(G.weapon){
          const wCol=G.weapon.type==="plasma"?"#00ffff":G.weapon.type==="rocket"?"#ff6622":"#ff00ff";
          ctx.fillStyle="#222";ctx.fillRect(px+(p.facing>0?p.w+2:-16),p.y+16,14,7);
          ctx.fillStyle=wCol;ctx.fillRect(px+(p.facing>0?p.w+12:-16),p.y+17,4,5);
        }
        ctx.globalAlpha=1;
      }
    }
    // particles بدون shadowBlur - مربعات بدل دوائر
    for(let pt of G.particles){
      ctx.globalAlpha=pt.life*.9;
      ctx.fillStyle=pt.col;
      ctx.fillRect(pt.x-sc-pt.size/2,pt.y-pt.size/2,pt.size*pt.life,pt.size*pt.life);
    }
    ctx.globalAlpha=1;
    // player bullets
    for(let b of G.playerBullets){
      if(b.delay>0) continue;
      let bx=b.x-sc; if(bx<-10||bx>W+10) continue;
      ctx.fillStyle=b.col;ctx.fillRect(bx-3,b.y-3,6,6);
    }
    // weapon pickups
    for(let wp of G.weaponPickups){
      let wx2=wp.x-sc; if(wx2<-20||wx2>W+20) continue;
      ctx.fillStyle="#ffdd00";ctx.fillRect(wx2-8,wp.y-8,16,16);
      ctx.fillStyle="#000";ctx.font="bold 9px monospace";ctx.textAlign="center";
      ctx.fillText("W",wx2,wp.y+4);
    }
    // HUD
    if(G.scene==="game"){
      if(G.challenge){
        const cs=G.challengeStats; let prog="";
        if(G.challenge.type==="time") prog=`${Math.floor((Date.now()-cs.startTime)/1000)}s/${G.challenge.target}s`;
        if(G.challenge.type==="coins") prog=`${cs.coinsThisRun}/${G.challenge.target}`;
        if(G.challenge.type==="kills") prog=`${cs.kills}/${G.challenge.target}`;
        if(G.challenge.type==="jumps") prog=`${cs.jumps}/${G.challenge.target}`;
        if(G.challenge.type==="nodie") prog=cs.damaged?"✗":"✓ CLEAN";
        ctx.fillStyle="rgba(0,0,0,.7)";roundRect(ctx,W/2-100,6,200,28,5);ctx.fill();
        ctx.fillStyle=world.accent;ctx.font="bold 9px monospace";ctx.textAlign="center";
        ctx.fillText(`${G.challenge.icon} ${G.challenge.name}: ${prog}`,W/2,24);
      }
      const goal=G.platforms.find(p=>p.type==="goal");
      if(goal&&p){
        let prog=Math.min(1,(p.x/goal.x));
        ctx.fillStyle="rgba(0,0,0,.5)";ctx.fillRect(10,8,150,8);
        ctx.fillStyle=world.accent+"88";ctx.fillRect(10,8,150*prog,8);
        ctx.strokeStyle=world.accent+"44";ctx.lineWidth=1;ctx.strokeRect(10,8,150,8);
      }
      if(G.weapon){
        const wColors={plasma:"#00ffff",rocket:"#ff6622",laser:"#ff00ff",shotgun:"#ffdd00",boomerang:"#00ff88",lightning:"#ffff44"};
        const wIcons={plasma:"⚡",rocket:"🚀",laser:"🔦",shotgun:"💥",boomerang:"🪃",lightning:"🌩"};
        const wCol=wColors[G.weapon.type]||"#fff";
        ctx.fillStyle="rgba(0,0,0,.75)";roundRect(ctx,8,H-46,110,34,6);ctx.fill();
        ctx.strokeStyle=wCol;ctx.lineWidth=1.5;roundRect(ctx,8,H-46,110,34,6);ctx.stroke();
        ctx.fillStyle=wCol;ctx.font="bold 11px monospace";ctx.textAlign="left";
        ctx.fillText(`${wIcons[G.weapon.type]||"?"} ${G.weapon.type.toUpperCase()}`,14,H-28);
        const maxAmmo={plasma:15,rocket:6,laser:10,shotgun:8,boomerang:5,lightning:7};
        const max=maxAmmo[G.weapon.type]||10;
        for(let i=0;i<max;i++){ctx.fillStyle=i<G.weapon.ammo?wCol:"#333";ctx.fillRect(14+i*(92/max),H-18,6,4);}
      }
    }
  };
  function roundRect(ctx,x,y,w,h,r){
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);
    ctx.arcTo(x+w,y,x+w,y+r,r);ctx.lineTo(x+w,y+h-r);
    ctx.arcTo(x+w,y+h,x+w-r,y+h,r);ctx.lineTo(x+r,y+h);
    ctx.arcTo(x,y+h,x,y+h-r,r);ctx.lineTo(x,y+r);
    ctx.arcTo(x,y,x+r,y,r);ctx.closePath();
  }
  useEffect(()=>{
    let alive=true;
    const loop=()=>{if(!alive)return;update();deviceMode==="mobile"?drawMobile():draw();G.animId=requestAnimationFrame(loop);};
    G.animId=requestAnimationFrame(loop);
    return()=>{alive=false;cancelAnimationFrame(G.animId);};
  },[deviceMode]);
  useEffect(()=>{
    const kd=e=>{
      G.keys[e.code]=true;
      if(G.scene==="game"&&!G.player?.dead){
        if((e.code==="Space"||e.code==="ArrowUp"||e.code==="KeyW")&&!G.jumpPressed){
          G.jumpPressed=true;
          if(G.player.jumpsLeft>0){
            G.player.vy=-12;G.player.jumpsLeft--;G.challengeStats.jumps++;
            spawnP(G.player.x+G.player.w/2,G.player.y+G.player.h,G.char.color,8,2.5);
            playJumpSound();
          }
        }
        if(e.code==="Escape"){G.scene=G.scene==="pause"?"game":"pause";sync();}
      }
      if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code))e.preventDefault();
    };
    const ku=e=>{
      G.keys[e.code]=false;
      if(e.code==="Space"||e.code==="ArrowUp"||e.code==="KeyW") G.jumpPressed=false;
      if(e.code==="KeyF"||e.code==="KeyZ") G.shootPressed=false;
    };
    window.addEventListener("keydown",kd);window.addEventListener("keyup",ku);
    return()=>{window.removeEventListener("keydown",kd);window.removeEventListener("keyup",ku);};
  },[]);
  const doJump=useCallback(()=>{
    if(G.scene==="game"&&!G.player?.dead&&G.player.jumpsLeft>0&&!G.jumpPressed){
      G.jumpPressed=true;G.player.vy=-12;G.player.jumpsLeft--;G.challengeStats.jumps++;
      spawnP(G.player.x+G.player.w/2,G.player.y+G.player.h,G.char.color,8,2.5);
      playJumpSound();
      setTimeout(()=>G.jumpPressed=false,150);
    }
  },[]);
  const startGame=(ch=null)=>{
    G.lives=3;G.score=0;G.level=1;G.challenge=ch;G.reviveUsed=false;G.doubleUsed=false;G.deathSnapshot=null;
    startLevel();
    if(G.shieldActive){ G.player.invincible=300; G.shieldActive=false; spawnP(G.player.x+G.player.w/2,G.player.y,"#ff00ff",20,4); }
    G.scene="game";sync();
  };
  const buyChar=(charId)=>{
    const c=G.characters.find(x=>x.id===charId);
    if(!c||c.owned||G.coins<c.price) return;
    G.coins-=c.price; G.totalCoins=Math.max(0,G.totalCoins-c.price); c.owned=true; G.char=c;
    savePlayerCoins(); sync();
  };
  const selectChar=(charId)=>{
    const c=G.characters.find(x=>x.id===charId);
    if(c?.owned){G.char=c;sync();}
  };
  const buyWorld=(wId)=>{
    const w=G.worlds.find(x=>x.id===wId);
    if(!w||!w.locked||G.coins<w.price) return;
    G.coins-=w.price; G.totalCoins=Math.max(0,G.totalCoins-w.price); w.locked=false; G.world=w;
    savePlayerCoins(); sync();
  };
  const selectWorld=(wId)=>{
    const w=G.worlds.find(x=>x.id===wId);
    if(w&&!w.locked){G.world=w;sync();}
  };
  const accent=G.world?.accent||"#0ff";
  const isMobile=deviceMode==="mobile";
  const [isFullExpand,setIsFullExpand]=useState(false);
  if(playerName===""||playerName===null){
    const isLoading=playerName===null;
    if(isLoading) return <div style={{background:"#010008",minHeight:"100vh"}}/>;
    return (
      <div style={{background:"#010008",minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:"'Courier New',monospace",gap:24,padding:20}}>
        {/* ADMIN PANEL MODAL */}
        {adminOpen && (
          <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.95)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",padding:16,overflowY:"auto"}}>
            <div style={{width:"min(500px,98vw)",background:"#010010",border:"2px solid #ff0055",borderRadius:14,padding:"24px 20px",boxShadow:"0 0 80px #ff005555",fontFamily:"'Courier New',monospace",maxHeight:"95vh",overflowY:"auto"}}>
              <div style={{textAlign:"center",marginBottom:16}}>
                <div style={{fontSize:15,fontWeight:900,color:"#ff0055",letterSpacing:5,textShadow:"0 0 16px #ff0055"}}>ADMIN PANEL</div>
                <div style={{fontSize:8,color:"#333",letterSpacing:3,marginTop:3}}>NEON RUNNER SYSTEM ACCESS</div>
              </div>
              {adminCodeInput!==ADMIN_CODE ? (
                <div style={{textAlign:"center"}}>
                  <div style={{fontSize:10,color:"#888",letterSpacing:2,marginBottom:12}}>ادخل كود الادارة</div>
                  <input value={adminCodeInput}
                    onChange={e=>{setAdminCodeInput(e.target.value);setAdminErr("");}}
                    onKeyDown={e=>{if(e.key==="Enter"){if(e.target.value===ADMIN_CODE){setAdminCodeInput(ADMIN_CODE);openAdmin();}else setAdminErr("كود خاطئ");}}}
                    placeholder="كود الادارة" type="password"
                    style={{...inputStyle,borderColor:"#ff0055",color:"#ff0055",marginBottom:8}}/>
                  {adminErr&&<div style={{fontSize:10,color:"#ff0055",marginBottom:10}}>{adminErr}</div>}
                  <div style={{display:"flex",gap:10,justifyContent:"center"}}>
                    <NBtn accent="#ff0055" onClick={()=>{if(adminCodeInput===ADMIN_CODE){setAdminCodeInput(ADMIN_CODE);openAdmin();}else setAdminErr("كود خاطئ");}}>دخول</NBtn>
                    <NBtn accent="#444" onClick={()=>{setAdminOpen(false);setAdminCodeInput("");setAdminErr("");}}>الغاء</NBtn>
                  </div>
                </div>
              ) : (
                <div>
                  {adminMsg&&(
                    <div style={{fontSize:10,textAlign:"center",marginBottom:10,letterSpacing:1,padding:"6px 12px",borderRadius:6,color:"#00ff88",background:"rgba(0,255,136,.08)",border:"1px solid #00ff8833"}}>
                      {adminMsg}
                    </div>
                  )}
                  <div style={{display:"flex",marginBottom:14,border:"1px solid #ff005533",borderRadius:6,overflow:"hidden"}}>
                    {[["accounts","اللاعبين 👥"],["gifts","هدايا 🎁"],["stats","الاحصائيات"]].map(function(item){
                      var t=item[0],lbl=item[1];
                      return(
                        <div key={t} onClick={function(){setAdminTab(t);setAdminAccounts(loadAccounts());}}
                          style={{flex:1,padding:"8px 0",textAlign:"center",fontSize:9,letterSpacing:2,fontWeight:700,cursor:"pointer",
                            background:adminTab===t?"rgba(255,0,85,.18)":"transparent",
                            color:adminTab===t?"#ff0055":"#555",transition:"all .15s"}}>
                          {lbl}
                        </div>
                      );
                    })}
                  </div>
                  {adminTab==="accounts" && (
                    <div>
                      <input value={adminSearch} onChange={function(e){setAdminSearch(e.target.value);}}
                        placeholder="بحث بالاسم او البريد..."
                        style={{...inputStyle,borderColor:"#ff005566",color:"#ff0055",fontSize:10,marginBottom:10,boxShadow:"none"}}/>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                        <div style={{fontSize:9,color:"#ff005599",letterSpacing:2}}>{"اللاعبين ("+adminAccounts.length+")"}</div>
                        <button onClick={function(){setAdminAccounts(loadAccounts());setAdminMsg("✅ تم التحديث");}}
                          style={{background:"rgba(0,255,136,.1)",border:"1px solid #00ff8844",color:"#00ff88",fontSize:8,padding:"4px 10px",borderRadius:4,cursor:"pointer",fontFamily:"'Courier New',monospace",letterSpacing:1}}>
                          🔄 تحديث
                        </button>
                      </div>
                      <div style={{maxHeight:320,overflowY:"auto",display:"flex",flexDirection:"column",gap:8,marginBottom:14}}>
                        {adminAccounts.length===0&&(
                          <div style={{fontSize:10,color:"#333",textAlign:"center",padding:24}}>لا يوجد لاعبين</div>
                        )}
                        {adminAccounts.filter(function(a){
                          if(!adminSearch) return true;
                          var s=adminSearch.toLowerCase();
                          return a.name.toLowerCase().includes(s)||a.email.toLowerCase().includes(s);
                        }).map(function(acc){
                          var coins=localStorage.getItem("nr_coins_"+acc.name.toLowerCase())||"0";
                          var isConfirming=adminConfirmDelete===acc.name;
                          var editCoinsVal=adminEditCoins[acc.name]!==undefined?adminEditCoins[acc.name]:coins;
                          var editPassVal=adminEditPass[acc.name]||"";
                          var isBanned=adminBannedNames.map(function(n){return n.toLowerCase();}).includes(acc.name.toLowerCase());
                          return(
                            <div key={acc.name} style={{background:isBanned?"rgba(255,0,85,.1)":"rgba(255,0,85,.05)",border:"1px solid "+(isConfirming?"#ff0055":isBanned?"#ff005588":"#ff005522"),borderRadius:8,padding:"10px 12px"}}>
                              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                                <div>
                                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                                    <div style={{fontSize:11,color:isBanned?"#ff005599":"#fff",fontWeight:700,letterSpacing:1,textDecoration:isBanned?"line-through":"none"}}>{acc.name}</div>
                                    {isBanned&&<div style={{fontSize:7,color:"#ff0055",background:"rgba(255,0,85,.18)",border:"1px solid #ff0055",borderRadius:3,padding:"1px 5px",letterSpacing:2,fontWeight:900}}>BANNED</div>}
                                  </div>
                                  <div style={{fontSize:8,color:"#444",marginTop:2}}>{acc.email}</div>
                                </div>
                                <div style={{textAlign:"right"}}>
                                  <div style={{fontSize:11,color:"#ffdd00",fontWeight:700}}>{"coins: "+coins}</div>

                                </div>
                              </div>
                              <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:6}}>
                                <input value={editCoinsVal}
                                  onChange={function(e){var v=e.target.value;setAdminEditCoins(function(p){var n={};Object.assign(n,p);n[acc.name]=v;return n;});}}
                                  placeholder="الكوينز" type="number" min="0"
                                  style={{flex:1,padding:"5px 8px",background:"rgba(255,221,0,.06)",border:"1px solid #ffdd0044",borderRadius:4,color:"#ffdd00",fontSize:9,fontFamily:"'Courier New',monospace",outline:"none"}}/>
                                <button onClick={function(){adminEditPlayerCoins(acc.name,editCoinsVal);}}
                                  style={{background:"rgba(255,221,0,.12)",border:"1px solid #ffdd0066",color:"#ffdd00",fontSize:8,padding:"5px 10px",borderRadius:4,cursor:"pointer",fontFamily:"'Courier New',monospace"}}>
                                  حفظ الكوينز
                                </button>
                              </div>
                              <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:8}}>
                                <input value={editPassVal}
                                  onChange={function(e){var v=e.target.value;setAdminEditPass(function(p){var n={};Object.assign(n,p);n[acc.name]=v;return n;});}}
                                  placeholder="كلمة مرور جديدة" type="password"
                                  style={{flex:1,padding:"5px 8px",background:"rgba(0,255,255,.04)",border:"1px solid #00ffff33",borderRadius:4,color:"#00ffff",fontSize:9,fontFamily:"'Courier New',monospace",outline:"none"}}/>
                                <button onClick={function(){adminChangePassword(acc.name,editPassVal);setAdminEditPass(function(p){var n={};Object.assign(n,p);n[acc.name]="";return n;});}}
                                  style={{background:"rgba(0,255,255,.1)",border:"1px solid #00ffff44",color:"#00ffff",fontSize:8,padding:"5px 10px",borderRadius:4,cursor:"pointer",fontFamily:"'Courier New',monospace"}}>
                                  تغيير
                                </button>
                              </div>
                              {/* BAN / UNBAN + DELETE */}
                              <div style={{display:"flex",gap:6,marginBottom:6}}>
                                {!isBanned ? (
                                  <button onClick={function(){adminBanAccount(acc.name);}}
                                    style={{flex:1,background:"rgba(255,100,0,.12)",border:"1px solid #ff640044",color:"#ff6400",fontSize:8,padding:"5px 0",borderRadius:4,cursor:"pointer",letterSpacing:2,fontFamily:"'Courier New',monospace",fontWeight:700}}>
                                    🚫 بان
                                  </button>
                                ) : (
                                  <button onClick={function(){adminUnbanAccount(acc.name);}}
                                    style={{flex:1,background:"rgba(0,255,136,.1)",border:"1px solid #00ff8844",color:"#00ff88",fontSize:8,padding:"5px 0",borderRadius:4,cursor:"pointer",letterSpacing:2,fontFamily:"'Courier New',monospace",fontWeight:700}}>
                                    ✅ رفع البان
                                  </button>
                                )}
                                {!isConfirming ? (
                                  <button onClick={function(){setAdminConfirmDelete(acc.name);setAdminMsg("");}}
                                    style={{flex:1,background:"rgba(255,0,85,.08)",border:"1px solid #ff005533",color:"#ff005599",fontSize:8,padding:"5px 0",borderRadius:4,cursor:"pointer",letterSpacing:2,fontFamily:"'Courier New',monospace"}}>
                                    🗑 حذف
                                  </button>
                                ) : (
                                  <div style={{flex:1,display:"flex",gap:4,alignItems:"center",background:"rgba(255,0,85,.12)",border:"1px solid #ff0055",borderRadius:4,padding:"4px 8px"}}>
                                    <div style={{fontSize:8,color:"#ff0055",flex:1}}>{"تاكيد حذف "+acc.name+"؟"}</div>
                                    <button onClick={function(){adminDeleteAccount(acc.name);setAdminConfirmDelete(null);}}
                                      style={{background:"#ff0055",border:"none",color:"#fff",fontSize:8,padding:"3px 8px",borderRadius:3,cursor:"pointer",fontFamily:"'Courier New',monospace",fontWeight:700}}>
                                      نعم
                                    </button>
                                    <button onClick={function(){setAdminConfirmDelete(null);}}
                                      style={{background:"rgba(255,255,255,.08)",border:"1px solid #333",color:"#888",fontSize:8,padding:"3px 6px",borderRadius:3,cursor:"pointer",fontFamily:"'Courier New',monospace"}}>
                                      لا
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      {!adminConfirmAll ? (
                        <button onClick={function(){setAdminConfirmAll(true);setAdminMsg("");}}
                          style={{width:"100%",background:"rgba(255,0,85,.08)",border:"1px solid #ff005544",color:"#ff005577",fontSize:9,padding:"8px 0",borderRadius:6,cursor:"pointer",letterSpacing:3,fontFamily:"'Courier New',monospace",marginBottom:8}}>
                          مسح جميع اللاعبين
                        </button>
                      ) : (
                        <div style={{display:"flex",gap:8,alignItems:"center",background:"rgba(255,0,85,.14)",border:"2px solid #ff0055",borderRadius:6,padding:"10px 14px",marginBottom:8}}>
                          <div style={{fontSize:9,color:"#ff0055",flex:1}}>سيتم مسح كل اللاعبين بشكل دائم</div>
                          <button onClick={function(){adminDeleteAll();setAdminConfirmAll(false);}}
                            style={{background:"#ff0055",border:"none",color:"#fff",fontSize:9,padding:"6px 14px",borderRadius:4,cursor:"pointer",fontFamily:"'Courier New',monospace",fontWeight:700}}>
                            نعم امسح
                          </button>
                          <button onClick={function(){setAdminConfirmAll(false);}}
                            style={{background:"rgba(255,255,255,.08)",border:"1px solid #333",color:"#888",fontSize:9,padding:"6px 10px",borderRadius:4,cursor:"pointer",fontFamily:"'Courier New',monospace"}}>
                            الغاء
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                  {adminTab==="stats" && <AdminStats accounts={adminAccounts} lb={loadLB()}/>}
                  {adminTab==="gifts" && (
                    <div>
                      <div style={{fontSize:9,color:"#ff005599",letterSpacing:2,marginBottom:10}}>منح كوينز 💰</div>
                      <div style={{fontSize:8,color:"#444",marginBottom:14,letterSpacing:1,lineHeight:1.7}}>
                        الجواهر عملة خاصة لا يقدر اللاعب يكسبها إلا إذا أعطيته إياها من هنا.
                      </div>
                      <div style={{maxHeight:380,overflowY:"auto",display:"flex",flexDirection:"column",gap:10}}>
                        {adminAccounts.length===0&&(
                          <div style={{fontSize:10,color:"#333",textAlign:"center",padding:24}}>لا يوجد لاعبين</div>
                        )}
                        {adminAccounts.map(function(acc){
                          var coins=localStorage.getItem("nr_coins_"+acc.name.toLowerCase())||"0";
                          var giftC=adminGiftCoins[acc.name]||"";
                          return(
                            <div key={acc.name} style={{background:"rgba(255,0,85,.05)",border:"1px solid #ff005522",borderRadius:8,padding:"10px 12px"}}>
                              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                                <div style={{fontSize:11,color:"#fff",fontWeight:700,letterSpacing:1}}>{acc.name}</div>
                                <div style={{fontSize:9,color:"#ffdd00"}}>⬡ {coins}</div>
                              </div>
                              <div style={{display:"flex",gap:6,alignItems:"center"}}>
                                <input value={giftC}
                                  onChange={function(e){var v=e.target.value;setAdminGiftCoins(function(p){return{...p,[acc.name]:v};});}}
                                  placeholder="مبلغ كوينز للإضافة" type="number" min="1"
                                  style={{flex:1,padding:"5px 8px",background:"rgba(255,221,0,.06)",border:"1px solid #ffdd0044",borderRadius:4,color:"#ffdd00",fontSize:9,fontFamily:"'Courier New',monospace",outline:"none"}}/>
                                <button onClick={function(){adminGiftCoinsToPlayer(acc.name,giftC);setAdminGiftCoins(function(p){return{...p,[acc.name]:""}});}}
                                  style={{background:"rgba(255,221,0,.14)",border:"1px solid #ffdd0066",color:"#ffdd00",fontSize:8,padding:"5px 10px",borderRadius:4,cursor:"pointer",fontFamily:"'Courier New',monospace",whiteSpace:"nowrap"}}>
                                  💰 منح
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  <div style={{display:"flex",justifyContent:"center",marginTop:8}}>
                    <NBtn accent="#444" onClick={function(){setAdminOpen(false);setAdminCodeInput("");setAdminMsg("");setAdminSearch("");setAdminConfirmDelete(null);setAdminConfirmAll(false);}}>اغلاق اللوحة</NBtn>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        {/* LOGO — اضغط 5 مرات لفتح لوحة الإدارة */}
        <div style={{textAlign:"center",cursor:"default"}} onClick={handleLogoTap}>
          <div style={{fontSize:"clamp(22px,5vw,42px)",fontWeight:900,letterSpacing:8,color:"#00ffff",textShadow:"0 0 20px #00ffff,0 0 40px #00ffff"}}>NEON RUNNER</div>
          <div style={{fontSize:9,color:"#ff00ff",letterSpacing:6,textShadow:"0 0 8px #ff00ff",marginTop:6}}>CYBERPUNK PLATFORMER v3</div>
        </div>

        <div style={{width:"min(340px,92vw)",background:"rgba(0,0,20,.95)",border:"1px solid #00ffff44",borderRadius:12,padding:"28px 24px",boxShadow:"0 0 40px #00ffff22"}}>
          {/* TAB SWITCHER — login | register */}
          {(authView==="login"||authView==="register") && (
            <div style={{display:"flex",marginBottom:24,borderRadius:6,overflow:"hidden",border:"1px solid #00ffff33"}}>
              {[["login","تسجيل الدخول"],["register","حساب جديد"]].map(([v,lbl])=>(
                <div key={v} onClick={()=>{setAuthView(v);setNameError("");setAuthMsg("");}}
                  style={{flex:1,padding:"10px 0",textAlign:"center",fontSize:10,letterSpacing:2,fontWeight:700,cursor:"pointer",
                    background:authView===v?"rgba(0,255,255,.14)":"transparent",
                    color:authView===v?"#00ffff":"#444",
                    textShadow:authView===v?"0 0 8px #00ffff":"none",
                    transition:"all .2s",borderBottom:authView===v?"2px solid #00ffff":"2px solid transparent"}}>
                  {lbl}
                </div>
              ))}
            </div>
          )}
          {/* LOGIN */}
          {authView==="login" && (
            <div style={{textAlign:"center"}}>
              <input value={emailInput} onChange={e=>{setEmailInput(e.target.value);setNameError("");}}
                placeholder="البريد الإلكتروني" type="email" style={inputStyle}/>
              <input value={passInput} onChange={e=>{setPassInput(e.target.value);setNameError("");}}
                onKeyDown={e=>{if(e.key==="Enter")loginUser();}}
                placeholder="كلمة المرور" type="password" style={inputStyle}/>
              {nameError && <div style={{fontSize:10,color:"#ff0055",textShadow:"0 0 6px #ff0055",marginBottom:12,letterSpacing:1,whiteSpace:"pre-line"}}>{nameError}</div>}
              <NBtn accent="#00ffff" onClick={loginUser}>▶ دخول</NBtn>
              <div onClick={()=>{setAuthView("forgot");setAuthMsg("");setNameError("");}}
                style={{fontSize:9,color:"#00ffff88",letterSpacing:1,marginTop:14,cursor:"pointer",textDecoration:"underline"}}>
                نسيت كلمة المرور؟
              </div>
            </div>
          )}
          {/* REGISTER */}
          {authView==="register" && (
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:10,color:"#aaa",letterSpacing:2,marginBottom:16}}>أنشئ حسابك للدخول إلى قائمة المتصدّرين</div>
              <input value={nameInput} onChange={e=>{setNameInput(e.target.value);setNameError("");}}
                placeholder="اسم اللاعب (2-14 حرف)" maxLength={14} style={inputStyle}/>
              <input value={emailInput} onChange={e=>{setEmailInput(e.target.value);setNameError("");}}
                placeholder="البريد الإلكتروني" type="email" style={inputStyle}/>
              <input value={passInput} onChange={e=>{setPassInput(e.target.value);setNameError("");}}
                onKeyDown={e=>{if(e.key==="Enter")registerName();}}
                placeholder="كلمة المرور (4 أحرف+)" type="password" style={inputStyle}/>
              {nameError && <div style={{fontSize:10,color:"#ff0055",textShadow:"0 0 6px #ff0055",marginBottom:12,letterSpacing:1,whiteSpace:"pre-line"}}>{nameError}</div>}
              <NBtn accent="#00ffff" onClick={registerName}>✦ إنشاء حساب</NBtn>
            </div>
          )}
          {/* FORGOT */}
          {authView==="forgot" && (
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:20,marginBottom:10}}>🔐</div>
              <div style={{fontSize:10,color:"#aaa",letterSpacing:2,marginBottom:16}}>أدخل بريدك لإرسال كود إعادة التعيين</div>
              <input value={resetEmail} onChange={e=>{setResetEmail(e.target.value);setAuthMsg("");}}
                onKeyDown={e=>{if(e.key==="Enter")sendResetCode();}}
                placeholder="البريد الإلكتروني" type="email" style={inputStyle}/>
              {authMsg && <div style={{fontSize:10,color:"#ff0055",marginBottom:12,whiteSpace:"pre-line"}}>{authMsg}</div>}
              <NBtn accent="#00ffff" onClick={sendResetCode}>📧 إرسال الكود</NBtn>
              <div onClick={()=>{setAuthView("login");setAuthMsg("");}}
                style={{fontSize:9,color:"#00ffff88",letterSpacing:1,marginTop:14,cursor:"pointer",textDecoration:"underline"}}>← رجوع</div>
            </div>
          )}
          {/* RESET SENT */}
          {authView==="resetSent" && (
            <div style={{textAlign:"center"}}>
              {authMsg && <div style={{fontSize:10,color:"#00ff88",marginBottom:14,whiteSpace:"pre-line",lineHeight:1.7}}>{authMsg}</div>}
              <input value={resetCodeInput} onChange={e=>setResetCodeInput(e.target.value)}
                placeholder="كود التحقق" maxLength={6} style={inputStyle}/>
              <input value={newPassInput} onChange={e=>setNewPassInput(e.target.value)}
                onKeyDown={e=>{if(e.key==="Enter")confirmReset();}}
                placeholder="كلمة المرور الجديدة" type="password" style={inputStyle}/>
              <NBtn accent="#00ffff" onClick={confirmReset}>✔ تأكيد التغيير</NBtn>
            </div>
          )}
          {/* RESET DONE */}
          {authView==="resetDone" && (
            <div style={{textAlign:"center"}}>
              {authMsg && <div style={{fontSize:11,color:"#00ff88",marginBottom:18,letterSpacing:1}}>{authMsg}</div>}
              <NBtn accent="#00ffff" onClick={()=>{setAuthView("login");setAuthMsg("");setResetCodeInput("");setNewPassInput("");}}>▶ تسجيل الدخول</NBtn>
            </div>
          )}
        </div>
      </div>
    );
  }
  if(!deviceMode){
    return (
      <div style={{background:"#010008",minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:"'Courier New',monospace",gap:40}}>
        <div style={{textAlign:"center"}}>
          <div style={{fontSize:"clamp(24px,6vw,48px)",fontWeight:900,letterSpacing:8,color:"#00ffff",textShadow:"0 0 20px #00ffff,0 0 40px #00ffff"}}>NEON RUNNER</div>
          <div style={{fontSize:10,color:"#ff00ff",letterSpacing:6,textShadow:"0 0 8px #ff00ff",marginTop:6}}>CYBERPUNK PLATFORMER v3</div>
        </div>
        <div style={{textAlign:"center"}}>
          <div style={{fontSize:12,color:"#888",letterSpacing:4,marginBottom:24}}>اختر طريقة اللعب</div>
          <div style={{display:"flex",gap:20,flexWrap:"wrap",justifyContent:"center"}}>
            <DevBtn label="💻 PC / لابتوب" sub="← → للحركة | SPACE للقفز" accent="#00ffff" onClick={()=>setDeviceMode("pc")}/>
            <DevBtn label="📱 جوال / تابلت" sub="أزرار تحكم على الشاشة" accent="#ff00ff" onClick={()=>setDeviceMode("mobile")}/>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div style={{background:"#010008",minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:"'Courier New',monospace",userSelect:"none",touchAction:"none"}}>
      <div style={{position:isFullExpand?"fixed":"relative",top:isFullExpand?0:undefined,left:isFullExpand?0:undefined,right:isFullExpand?0:undefined,bottom:isFullExpand?0:undefined,zIndex:isFullExpand?9999:undefined,width:isFullExpand?"100vw":"min(800px,100vw)",background:isFullExpand?"#010008":undefined,display:"flex",flexDirection:"column"}}>
        {/* TOP HUD */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"5px 12px",background:"rgba(0,0,20,.97)",border:`1px solid ${accent}`,borderBottom:"none",boxShadow:`0 0 20px ${accent}44`,flexWrap:"wrap",gap:4}}>
          {[["SCORE",String(ui.score).padStart(7,"0")],["COINS","⬡ "+ui.coins],["LVL",String(ui.level||1).padStart(2,"0")],["LIVES","♥ ".repeat(Math.max(0,ui.lives)).trim()||"💀"]].map(([l,v])=>(
            <div key={l} style={{textAlign:"center",minWidth:55}}>
              <div style={{fontSize:7,color:accent,letterSpacing:2,textShadow:`0 0 6px ${accent}`}}>{l}</div>
              <div style={{fontSize:13,color:"#fff",textShadow:`0 0 8px ${accent}`,fontWeight:700}}>{v}</div>
            </div>
          ))}
          <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
            {["shop","worlds","challenges","leaderboard"].map(s=>(
              <button key={s} onClick={()=>{if(ui.scene==="game"){G.scene="pause";sync();}if(s==="leaderboard")refreshLB();G.scene=s;sync();}}
                style={{background:"transparent",border:`1px solid ${accent}55`,color:accent,fontSize:7,padding:"3px 6px",cursor:"pointer",letterSpacing:1,textTransform:"uppercase",transition:"all .15s"}}>
                {s==="shop"?"🛒":s==="worlds"?"🌍":s==="challenges"?"🏆":"📊"} {s}
              </button>
            ))}
            <button onClick={()=>setDeviceMode(null)}
              style={{background:"transparent",border:"1px solid #444",color:"#666",fontSize:7,padding:"3px 6px",cursor:"pointer",letterSpacing:1}}>
              ⚙ MODE
            </button>
            {isMobile&&(
              <button onTouchStart={(e)=>{e.preventDefault();setIsFullExpand(f=>!f);}}
                onClick={()=>setIsFullExpand(f=>!f)}
                style={{background:"transparent",border:`1px solid ${accent}55`,color:accent,fontSize:7,padding:"3px 6px",cursor:"pointer",letterSpacing:1,WebkitTapHighlightColor:"transparent"}}>
                {isFullExpand?"⊡ تصغير":"⛶ تكبير"}
              </button>
            )}
            <button onClick={()=>{
              try{localStorage.removeItem("nr_playername");}catch{}
              G.playerName=""; G.coins=0; G.totalCoins=0;
              setPlayerNameState(""); setAuthView("login"); setEmailInput(""); setPassInput(""); setNameError("");
            }} style={{background:"transparent",border:"1px solid #ff005544",color:"#ff0055",fontSize:7,padding:"3px 6px",cursor:"pointer",letterSpacing:1}}>
              ⏻ خروج
            </button>
          </div>
        </div>
        {/* CANVAS */}
        <canvas ref={cvs} width={800} height={460}
          style={{display:"block",border:`1px solid ${accent}`,boxShadow:`0 0 35px ${accent}44,0 0 60px ${accent}22`,width:"100%",height:isFullExpand?"calc(100vh - 38px)":"auto",objectFit:"contain"}}/>
        {/* OVERLAYS */}
        {ui.scene==="menu" && (
          <Overlay accent={accent}>
            <div style={{fontSize:"clamp(26px,6vw,50px)",fontWeight:900,letterSpacing:8,color:accent,textShadow:`0 0 20px ${accent},0 0 50px ${accent}`,marginBottom:4}}>NEON RUNNER</div>
            <div style={{fontSize:9,color:"#ff00ff",letterSpacing:6,textShadow:"0 0 10px #ff00ff",marginBottom:32}}>CYBERPUNK PLATFORMER v3</div>
            <div style={{display:"flex",gap:10,marginBottom:32,flexWrap:"wrap",justifyContent:"center"}}>
              {[["PLAY","▶"],["SHOP","🛒"],["WORLDS","🌍"],["CHALLENGES","🏆"],["LEADERBOARD","📊"]].map(([lbl,ic])=>(
                <NBtn key={lbl} accent={accent} onClick={()=>{
                  if(lbl==="PLAY") startGame();
                  else{if(lbl==="LEADERBOARD")refreshLB();G.scene=lbl.toLowerCase();sync();}
                }}>{ic} {lbl}</NBtn>
              ))}
            </div>
            {!isMobile&&<div style={{fontSize:9,color:"#444",letterSpacing:3}}>← → MOVE &nbsp;|&nbsp; SPACE / W / ↑ JUMP &nbsp;|&nbsp; ESC PAUSE</div>}
            {isMobile&&<div style={{fontSize:9,color:"#444",letterSpacing:2}}>اضغط PLAY وتحكم بالأزرار على الشاشة</div>}
            {/* FREE COINS AD */}
            <div style={{marginTop:18,padding:"10px 20px",border:"1px solid #ffdd0044",borderRadius:8,background:"rgba(255,221,0,.06)",display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
              <div style={{fontSize:9,color:"#ffdd00",letterSpacing:2,textShadow:"0 0 6px #ffdd00"}}>🎁 احصل على كوينز مجاناً</div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center"}}>
                {coinsAdCooldown>0 ? (
                  <div style={{padding:"6px 14px",border:"1px solid #ffdd0033",borderRadius:4,color:"#ffdd0066",fontSize:9,fontFamily:"'Courier New',monospace",letterSpacing:1,textAlign:"center"}}>
                    {"متاح بعد "+formatCooldown(coinsAdCooldown)}
                  </div>
                ) : (
                  <NBtn accent="#ffdd00" small onClick={()=>{G.adRewardType="coins";G.adCoinsRewarded=50;G.scene="adwatch";sync();}}>+50 شاهد اعلان</NBtn>
                )}
                <NBtn accent="#ff00ff" small onClick={()=>{G.adRewardType="shield";G.adCoinsRewarded=0;G.scene="adwatch";sync();}}>📺 🛡️ شيلد للجولة القادمة</NBtn>
              </div>
            </div>
          </Overlay>
        )}
        {ui.scene==="pause" && (
          <Overlay accent={accent}>
            <div style={{fontSize:32,fontWeight:900,color:accent,textShadow:`0 0 18px ${accent}`,marginBottom:28,letterSpacing:6}}>⏸ PAUSED</div>
            <div style={{display:"flex",flexDirection:"column",gap:12,width:200}}>
              <NBtn accent={accent} onClick={()=>{G.scene="game";sync();}}>▶ RESUME</NBtn>
              <NBtn accent="#ff00ff" onClick={()=>startGame()}>↺ RESTART</NBtn>
              <NBtn accent="#888" onClick={()=>{G.scene="menu";sync();}}>⌂ MENU</NBtn>
            </div>
          </Overlay>
        )}
        {(ui.scene==="gameover"||ui.scene==="win") && (
          <Overlay accent={ui.scene==="win"?"#00ff88":"#ff0055"}>
            <div style={{fontSize:"clamp(20px,5vw,38px)",fontWeight:900,letterSpacing:4,color:ui.scene==="win"?"#00ff88":"#ff0055",textShadow:`0 0 24px ${ui.scene==="win"?"#00ff88":"#ff0055"}`,marginBottom:14}}>
              {ui.scene==="win"?"🏆 MISSION COMPLETE":"💀 SYSTEM FAILURE"}
            </div>
            <div style={{fontSize:22,color:"#fff",textShadow:`0 0 10px ${accent}`,marginBottom:4,letterSpacing:4,fontWeight:700}}>SCORE: {String(ui.score).padStart(7,"0")}</div>
            <div style={{fontSize:10,color:accent,letterSpacing:4,marginBottom:6}}>BEST: {String(ui.bestScore).padStart(7,"0")}</div>
            <div style={{fontSize:10,color:"#888",letterSpacing:2,marginBottom:22}}>LVL {ui.level} &nbsp;|&nbsp; ⬡ {ui.coins} كوينز</div>
            {ui.scene==="gameover" && !G.reviveUsed && (
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6,marginBottom:18,padding:"14px 28px",border:"1px solid #ffdd0044",borderRadius:8,background:"rgba(255,221,0,.06)"}}>
                <div style={{fontSize:10,color:"#ffdd00",letterSpacing:2,marginBottom:6,textShadow:"0 0 8px #ffdd00"}}>استمر من نفس المكان</div>
                <NBtn accent="#ffdd00" onClick={()=>{G.adRewardType="revive";G.scene="adwatch";G.adTimer=5;sync();}}>📺 شاهد إعلان وارجع للحياة</NBtn>
              </div>
            )}
            {ui.scene==="win" && !G.doubleUsed && (
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6,marginBottom:18,padding:"14px 28px",border:"1px solid #00ff8844",borderRadius:8,background:"rgba(0,255,136,.06)"}}>
                <div style={{fontSize:10,color:"#00ff88",letterSpacing:2,marginBottom:6,textShadow:"0 0 8px #00ff88"}}>✨ ضاعف كوينزك!</div>
                <NBtn accent="#00ff88" onClick={()=>{G.adRewardType="double";G.adCoinsRewarded=G.coins;G.scene="adwatch";G.doubleUsed=true;sync();}}>📺 شاهد إعلان وضاعف الكوينز</NBtn>
              </div>
            )}
            <div style={{display:"flex",gap:12}}>
              <NBtn accent={accent} onClick={()=>{G.score=0;startGame();}}>↺ العب من جديد</NBtn>
              <NBtn accent="#888" onClick={()=>{G.scene="menu";sync();}}>⌂ MENU</NBtn>
            </div>
          </Overlay>
        )}
        {ui.scene==="adwatch" && (
          <Overlay accent="#ffdd00">
            <div style={{fontSize:36,marginBottom:10}}>📺</div>
            {/* Reward preview */}
            {G.adRewardType==="revive"&&(
              <div style={{textAlign:"center",marginBottom:14,padding:"10px 24px",background:"rgba(255,221,0,.1)",border:"1px solid #ffdd0044",borderRadius:8}}>
                <div style={{fontSize:10,color:"#ffdd00",letterSpacing:2,textShadow:"0 0 8px #ffdd00"}}>🎁 مكافأتك بعد الإعلان</div>
                <div style={{fontSize:16,fontWeight:900,color:"#fff",marginTop:6}}>💚 إحياء من نفس المكان</div>
              </div>
            )}
            {G.adRewardType==="coins"&&(
              <div style={{textAlign:"center",marginBottom:14,padding:"10px 24px",background:"rgba(255,221,0,.1)",border:"1px solid #ffdd0044",borderRadius:8}}>
                <div style={{fontSize:10,color:"#ffdd00",letterSpacing:2,textShadow:"0 0 8px #ffdd00"}}>🎁 مكافأتك بعد الإعلان</div>
                <div style={{fontSize:16,fontWeight:900,color:"#ffdd00",marginTop:6,textShadow:"0 0 10px #ffdd00"}}>+⬡ {G.adCoinsRewarded} كوينز مجانية!</div>
              </div>
            )}
            {G.adRewardType==="double"&&(
              <div style={{textAlign:"center",marginBottom:14,padding:"10px 24px",background:"rgba(0,255,136,.1)",border:"1px solid #00ff8844",borderRadius:8}}>
                <div style={{fontSize:10,color:"#00ff88",letterSpacing:2,textShadow:"0 0 8px #00ff88"}}>🎁 مكافأتك بعد الإعلان</div>
                <div style={{fontSize:16,fontWeight:900,color:"#00ff88",marginTop:6,textShadow:"0 0 10px #00ff88"}}>✨ +⬡ {G.adCoinsRewarded} مضاعفة كوينزك!</div>
              </div>
            )}
            {G.adRewardType==="shield"&&(
              <div style={{textAlign:"center",marginBottom:14,padding:"10px 24px",background:"rgba(255,0,255,.1)",border:"1px solid #ff00ff44",borderRadius:8}}>
                <div style={{fontSize:10,color:"#ff00ff",letterSpacing:2,textShadow:"0 0 8px #ff00ff"}}>🎁 مكافأتك بعد الإعلان</div>
                <div style={{fontSize:16,fontWeight:900,color:"#fff",marginTop:6}}>🛡️ شيلد حماية للجولة القادمة</div>
                <div style={{fontSize:9,color:"#aaa",marginTop:4}}>ابدأ الجولة بـ 5 ثوانٍ حصانة</div>
              </div>
            )}
            <div style={{fontSize:14,fontWeight:900,color:"#ffdd00",textShadow:"0 0 14px #ffdd00",letterSpacing:4,marginBottom:8}}>جاري عرض الإعلان...</div>
            <AdCountdown onDone={()=>{
              if(G.adRewardType==="revive"){
                G.reviveUsed=true;
                const snap=G.deathSnapshot||{x:80,y:340,scrollX:0};
                const p=G.player;
                p.dead=false;p.deathTimer=0;p.vy=0;p.vx=0;p.x=snap.x;p.y=snap.y;
                p.onGround=false;p.jumpsLeft=2;p.invincible=150;
                G.scrollX=snap.scrollX;G.lives=Math.max(1,G.lives);
                if(G.lives<=0)G.lives=1;
                spawnP(p.x+p.w/2,p.y,"#00ff88",24,5);
                G.scene="game";
              } else if(G.adRewardType==="coins"){
                G.coins+=G.adCoinsRewarded;
                G.totalCoins+=G.adCoinsRewarded;
                try{localStorage.setItem("nr_coins_ad_last",String(Date.now()));}catch{}
                setCoinsAdCooldown(COINS_AD_COOLDOWN);
                updateLB();
                G.scene="menu";
              } else if(G.adRewardType==="double"){
                G.coins+=G.adCoinsRewarded;
                G.totalCoins+=G.adCoinsRewarded;
                updateLB();
                G.scene=G.score>0&&G.lives>0?"win_done":"menu";
                G.scene="menu";
              } else if(G.adRewardType==="shield"){
                G.shieldActive=true;
                G.scene="menu";
              }
              sync();
            }}/>
            <div style={{fontSize:9,color:"#555",letterSpacing:2,marginTop:10}}>
              {G.adRewardType==="revive"?"سيتم إحياء اللاعب في نفس المكان":
               G.adRewardType==="coins"?"الكوينز ستُضاف لمحفظتك فوراً":
               G.adRewardType==="double"?"الكوينز المضاعفة ستُضاف لمحفظتك":
               "الشيلد يصبح نشطاً في الجولة القادمة"}
            </div>
          </Overlay>
        )}
        {ui.scene==="shop" && (
          <Overlay accent={accent} scroll>
            <div style={{fontSize:22,fontWeight:900,color:accent,textShadow:`0 0 14px ${accent}`,marginBottom:4,letterSpacing:6}}>🛒 CHARACTER SHOP</div>
            <div style={{fontSize:10,color:"#aaa",letterSpacing:3,marginBottom:20}}>WALLET: ⬡ {ui.coins}</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(128px,1fr))",gap:10,width:"100%",maxWidth:700,marginBottom:20}}>
              {(ui.characters||G.characters).map(c=>(
                <div key={c.id} onClick={()=>c.owned?selectChar(c.id):buyChar(c.id)}
                  style={{background:"rgba(0,0,0,.8)",border:`2px solid ${c.owned?c.color:"#222"}`,borderRadius:6,padding:"14px 8px",textAlign:"center",cursor:"pointer",transition:"transform .15s, box-shadow .15s",boxShadow:c.owned?`0 0 16px ${c.color}44,inset 0 0 20px ${c.color}11`:"none",transform:(ui.charId===c.id)?"scale(1.07)":"scale(1)"}}>
                  <div style={{fontSize:30,marginBottom:8}}>{c.emoji}</div>
                  <div style={{fontSize:10,color:c.color,textShadow:`0 0 8px ${c.color}`,fontWeight:"bold",letterSpacing:2,marginBottom:4}}>{c.name}</div>
                  <div style={{fontSize:8,color:"#666",marginBottom:10}}>{c.desc}</div>
                  {c.owned
                    ?<div style={{fontSize:8,color:ui.charId===c.id?c.color:"#444",letterSpacing:2,textShadow:ui.charId===c.id?`0 0 6px ${c.color}`:"none"}}>{ui.charId===c.id?"● ACTIVE":"○ SELECT"}</div>
                    :<div style={{fontSize:9,color:G.coins>=c.price?"#ffdd00":"#ff0055",textShadow:G.coins>=c.price?"0 0 6px #ffdd00":"none",fontWeight:700}}>⬡ {c.price}</div>
                  }
                </div>
              ))}
            </div>
            <NBtn accent="#888" onClick={()=>{G.scene="menu";sync();}}>← BACK</NBtn>
          </Overlay>
        )}
        {ui.scene==="worlds" && (
          <Overlay accent={accent} scroll>
            <div style={{fontSize:22,fontWeight:900,color:accent,textShadow:`0 0 14px ${accent}`,marginBottom:4,letterSpacing:6}}>🌍 SELECT WORLD</div>
            <div style={{fontSize:10,color:"#aaa",letterSpacing:3,marginBottom:20}}>WALLET: ⬡ {ui.coins}</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:14,width:"100%",maxWidth:660,marginBottom:20}}>
              {(ui.worlds||G.worlds).map(w=>(
                <div key={w.id} onClick={()=>w.locked?buyWorld(w.id):selectWorld(w.id)}
                  style={{background:`linear-gradient(135deg,${w.bg[0]},${w.bg[1]})`,border:`2px solid ${w.locked?"#222":w.accent}`,borderRadius:8,padding:"14px 12px",textAlign:"center",cursor:"pointer",transition:"transform .15s",boxShadow:!w.locked?`0 0 18px ${w.accent}44,inset 0 0 30px ${w.accent}11`:"none",transform:ui.worldId===w.id?"scale(1.05)":"scale(1)",opacity:w.locked&&G.coins<w.price?.55:1}}>
                  <div style={{fontSize:22,marginBottom:4}}>{w.emoji||"🌍"}</div>
                  <div style={{fontSize:10,color:w.accent,fontWeight:"bold",letterSpacing:2,textShadow:`0 0 8px ${w.accent}`,marginBottom:2}}>{w.name}</div>
                  <div style={{fontSize:8,color:w.accent+"88",marginBottom:8,letterSpacing:1}}>{w.subtitle}</div>
                  {w.locked
                    ?<div style={{fontSize:9,color:G.coins>=w.price?"#ffdd00":"#ff0055",fontWeight:700}}>🔒 ⬡ {w.price}</div>
                    :<div style={{fontSize:8,color:ui.worldId===w.id?w.accent:"#444",letterSpacing:1}}>{ui.worldId===w.id?"● ACTIVE":"○ SELECT"}</div>
                  }
                </div>
              ))}
            </div>
            <NBtn accent="#888" onClick={()=>{G.scene="menu";sync();}}>← BACK</NBtn>
          </Overlay>
        )}
        {ui.scene==="challenges" && (
          <Overlay accent={accent} scroll>
            <div style={{fontSize:22,fontWeight:900,color:accent,textShadow:`0 0 14px ${accent}`,marginBottom:4,letterSpacing:6}}>🏆 CHALLENGES</div>
            <div style={{fontSize:10,color:"#aaa",letterSpacing:3,marginBottom:20}}>أكمل التحدي لربح الكوينز</div>
            <div style={{display:"flex",flexDirection:"column",gap:10,width:"100%",maxWidth:520,marginBottom:20}}>
              {CHALLENGES.map(ch=>(
                <div key={ch.id} style={{background:"rgba(0,0,0,.8)",border:`1px solid ${accent}33`,borderRadius:6,padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:`inset 0 0 20px ${accent}08`}}>
                  <div>
                    <div style={{fontSize:11,color:accent,fontWeight:"bold",letterSpacing:2,textShadow:`0 0 6px ${accent}`}}>{ch.icon} {ch.name}</div>
                    <div style={{fontSize:9,color:"#666",marginTop:5,lineHeight:1.5}}>{ch.desc}</div>
                  </div>
                  <div style={{textAlign:"center",minWidth:85}}>
                    <div style={{fontSize:9,color:"#ffdd00",marginBottom:7,textShadow:"0 0 6px #ffdd00"}}>+⬡ {ch.reward}</div>
                    <NBtn accent={accent} small onClick={()=>startGame(ch)}>START</NBtn>
                  </div>
                </div>
              ))}
            </div>
            <NBtn accent="#888" onClick={()=>{G.scene="menu";sync();}}>← BACK</NBtn>
          </Overlay>
        )}
        {ui.scene==="leaderboard" && (
          <Overlay accent="#ffdd00" scroll>
            <div style={{fontSize:22,fontWeight:900,color:"#ffdd00",textShadow:"0 0 14px #ffdd00",marginBottom:4,letterSpacing:6}}>📊 TOP PLAYERS</div>
            <div style={{fontSize:10,color:"#aaa",letterSpacing:3,marginBottom:20}}>أكثر اللاعبين جمعاً للكوينز</div>
            <div style={{display:"flex",flexDirection:"column",gap:8,width:"100%",maxWidth:460,marginBottom:20}}>
              {leaderboard.length===0 && (
                <div style={{fontSize:10,color:"#666",textAlign:"center",padding:20}}>لا يوجد لاعبون مسجلون بعد</div>
              )}
              {leaderboard.map((pl,i)=>{
                const isMe=G.playerName&&pl.name.toLowerCase()===G.playerName.toLowerCase();
                const medal=i===0?"🥇":i===1?"🥈":i===2?"🥉":`#${i+1}`;
                return(
                  <div key={pl.name} style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:isMe?"rgba(255,221,0,.12)":"rgba(0,0,0,.7)",border:`1px solid ${isMe?"#ffdd00":"#ffdd0033"}`,borderRadius:6,padding:"8px 16px",boxShadow:isMe?"0 0 14px #ffdd0044":"none"}}>
                    <div style={{display:"flex",alignItems:"center",gap:12}}>
                      <div style={{fontSize:13,minWidth:30,textAlign:"center"}}>{medal}</div>
                      <div style={{fontSize:11,color:isMe?"#ffdd00":"#fff",fontWeight:700,letterSpacing:1,textShadow:isMe?"0 0 6px #ffdd00":"none"}}>{pl.name}{isMe?" (أنت)":""}</div>
                    </div>
                    <div style={{fontSize:11,color:"#ffdd00",fontWeight:700,textShadow:"0 0 6px #ffdd00"}}>⬡ {pl.coins}</div>
                  </div>
                );
              })}
            </div>
            <NBtn accent="#888" onClick={()=>{G.scene="menu";sync();}}>← BACK</NBtn>
          </Overlay>
        )}
        {/* MOBILE CONTROLS */}
        {isMobile && ui.scene==="game" && (
          <div style={{position:"absolute",bottom:0,left:0,right:0,display:"flex",justifyContent:"space-between",alignItems:"flex-end",padding:"8px 12px 16px",zIndex:20,pointerEvents:"none",background:"linear-gradient(transparent,rgba(0,0,0,.75))"}}>
            {/* D-PAD */}
            <div style={{display:"flex",gap:10,pointerEvents:"all"}}>
              {[["◀","left"],["▶","right"]].map(([lbl,dir])=>(
                <button key={dir}
                  onTouchStart={e=>{e.preventDefault();G.touch[dir]=true;}}
                  onTouchEnd={e=>{e.preventDefault();G.touch[dir]=false;}}
                  onTouchCancel={e=>{e.preventDefault();G.touch[dir]=false;}}
                  onMouseDown={()=>G.touch[dir]=true}
                  onMouseUp={()=>G.touch[dir]=false}
                  style={{width:76,height:76,borderRadius:16,background:`rgba(0,0,0,.85)`,border:`2.5px solid ${accent}`,color:accent,fontSize:26,fontWeight:"bold",cursor:"pointer",WebkitTapHighlightColor:"transparent",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 0 18px ${accent}55,inset 0 0 10px ${accent}22`,backdropFilter:"blur(6px)",transition:"background .1s",activeBackground:`${accent}33`}}>
                  {lbl}
                </button>
              ))}
            </div>
            {/* JUMP + SHOOT + PAUSE */}
            <div style={{display:"flex",alignItems:"flex-end",gap:12,pointerEvents:"all"}}>
              <button onClick={()=>{G.scene="pause";sync();}}
                style={{width:52,height:52,borderRadius:12,background:"rgba(0,0,0,.85)",border:`1.5px solid #55555588`,color:"#888",fontSize:20,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(6px)"}}>
                ⏸
              </button>
              {G.weapon && (
                <button
                  onTouchStart={e=>{e.preventDefault();G.touch.shoot=true;G.shootPressed=false;}}
                  onTouchEnd={e=>{e.preventDefault();G.touch.shoot=false;}}
                  onTouchCancel={e=>{e.preventDefault();G.touch.shoot=false;}}
                  onMouseDown={()=>{G.touch.shoot=true;G.shootPressed=false;}}
                  onMouseUp={()=>G.touch.shoot=false}
                  style={{width:72,height:72,borderRadius:16,
                    background:`rgba(0,0,0,.85)`,
                    border:`2.5px solid ${{plasma:"#00ffff",rocket:"#ff6622",laser:"#ff00ff",shotgun:"#ffdd00",boomerang:"#00ff88",lightning:"#ffff44"}[G.weapon.type]||"#fff"}`,
                    color:{plasma:"#00ffff",rocket:"#ff6622",laser:"#ff00ff",shotgun:"#ffdd00",boomerang:"#00ff88",lightning:"#ffff44"}[G.weapon.type]||"#fff",
                    fontSize:24,fontWeight:"bold",cursor:"pointer",WebkitTapHighlightColor:"transparent",
                    display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2,
                    backdropFilter:"blur(6px)"}}>
                  {{plasma:"⚡",rocket:"🚀",laser:"🔦",shotgun:"💥",boomerang:"🪃",lightning:"🌩"}[G.weapon.type]||"🔫"}
                  <span style={{fontSize:8,letterSpacing:1}}>{G.weapon.ammo}</span>
                </button>
              )}
              <button
                onTouchStart={e=>{e.preventDefault();doJump();}}
                onMouseDown={doJump}
                style={{width:86,height:86,borderRadius:"50%",background:`rgba(0,0,0,.85)`,border:`3px solid ${accent}`,color:accent,fontSize:14,fontWeight:900,cursor:"pointer",WebkitTapHighlightColor:"transparent",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 0 28px ${accent}77,inset 0 0 16px ${accent}22`,letterSpacing:1,backdropFilter:"blur(6px)"}}>
                JUMP
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
function AdminStats({accounts,lb}){
  var sorted=lb.slice().sort(function(a,b){return b.coins-a.coins;});
  var totalCoins=accounts.reduce(function(sum,a){
    var c=parseInt(localStorage.getItem("nr_coins_"+a.name.toLowerCase())||"0",10);
    return sum+(isNaN(c)?0:c);
  },0);
  var richest=accounts.reduce(function(best,a){
    var c=parseInt(localStorage.getItem("nr_coins_"+a.name.toLowerCase())||"0",10);
    if(!best||c>best.coins) return {name:a.name,coins:c};
    return best;
  },null);
  var rows=[
    ["عدد اللاعبين",String(accounts.length),"#00ffff"],
    ["اجمالي الكوينز",String(totalCoins),"#ffdd00"],
    ["اغنى لاعب",richest?richest.name+" ("+richest.coins+")":"—","#ff00ff"],
    ["في الليدربورد",String(lb.length),"#00ff88"],
  ];
  var medals=["1","2","3","4","5"];
  return(
    <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:14}}>
      {rows.map(function(row){
        return(
          <div key={row[0]} style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:"rgba(0,0,0,.5)",border:"1px solid #ffffff11",borderRadius:6,padding:"10px 14px"}}>
            <div style={{fontSize:9,color:"#888",letterSpacing:2}}>{row[0]}</div>
            <div style={{fontSize:12,color:row[2],fontWeight:700}}>{row[1]}</div>
          </div>
        );
      })}
      <div style={{marginTop:6}}>
        <div style={{fontSize:9,color:"#ff005588",letterSpacing:2,marginBottom:8}}>TOP 5 لاعبين</div>
        {sorted.slice(0,5).map(function(pl,i){
          return(
            <div key={pl.name} style={{display:"flex",justifyContent:"space-between",padding:"5px 10px",borderBottom:"1px solid #ffffff08",fontSize:9}}>
              <div style={{color:"#aaa"}}>{medals[i]+". "+pl.name}</div>
              <div style={{color:"#ffdd00"}}>{pl.coins+" coins"}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
function Overlay({children,accent,scroll}){
  return(
    <div style={{position:"absolute",top:38,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:scroll?"flex-start":"center",background:"rgba(1,0,10,.96)",backdropFilter:"blur(8px)",zIndex:10,padding:"24px 16px",overflowY:scroll?"auto":"hidden"}}>
      {children}
    </div>
  );
}
function DevBtn({label,sub,accent,onClick}){
  const [hov,setHov]=useState(false);
  return(
    <div onClick={onClick} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{width:200,padding:"24px 16px",textAlign:"center",cursor:"pointer",border:`2px solid ${hov?accent:accent+"44"}`,borderRadius:8,background:hov?`${accent}14`:"rgba(0,0,0,.5)",boxShadow:hov?`0 0 28px ${accent}44`:"none",transition:"all .2s"}}>
      <div style={{fontSize:32,marginBottom:10}}>{label.split(" ")[0]}</div>
      <div style={{fontSize:13,color:accent,letterSpacing:2,fontWeight:700,marginBottom:8}}>{label.split(" ").slice(1).join(" ")}</div>
      <div style={{fontSize:9,color:"#555",letterSpacing:1}}>{sub}</div>
    </div>
  );
}
function NBtn({children,accent="#0ff",onClick,small}){
  const [hov,setHov]=useState(false);
  return(
    <button onClick={onClick}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{fontFamily:"'Courier New',monospace",fontSize:small?9:11,fontWeight:700,letterSpacing:small?2:4,
        padding:small?"4px 10px":"10px 24px",background:hov?`${accent}1a`:"transparent",
        border:`${small?"1px":"2px"} solid ${accent}`,color:accent,
        textShadow:`0 0 8px ${accent}`,boxShadow:hov?`0 0 22px ${accent}44`:`0 0 8px ${accent}22`,
        cursor:"pointer",transition:"all .15s",whiteSpace:"nowrap",borderRadius:4}}>
      {children}
    </button>
  );
}
function AdCountdown({onDone}){
  const [sec,setSec]=useState(5);
  const adRef=useRef(null);
  useEffect(()=>{
    // تحميل AdSense
    try{
      if(!document.querySelector('script[src*="adsbygoogle"]')){
        const s=document.createElement("script");
        s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX";
        s.async=true; s.crossOrigin="anonymous";
        document.head.appendChild(s);
      }
      setTimeout(()=>{
        try{ (window.adsbygoogle=window.adsbygoogle||[]).push({}); }catch{}
      },500);
    }catch{}
    // عداد الإعلان
    const t=setInterval(()=>{
      setSec(s=>{
        if(s<=1){clearInterval(t);setTimeout(onDone,300);return 0;}
        return s-1;
      });
    },1000);
    return()=>clearInterval(t);
  },[]);
  return(
    <div style={{width:"min(320px,90vw)",display:"flex",flexDirection:"column",alignItems:"center",gap:12}}>
      {/* إعلان AdSense الحقيقي */}
      <div ref={adRef} style={{width:"100%",minHeight:120,background:"rgba(0,0,0,.4)",border:"1px solid #ffdd0033",borderRadius:8,overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <ins className="adsbygoogle"
          style={{display:"block",width:"100%",minHeight:120}}
          data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
          data-ad-slot="XXXXXXXXXX"
          data-ad-format="auto"
          data-full-width-responsive="true"/>
      </div>
      {/* عداد */}
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div style={{fontSize:11,color:"#888",letterSpacing:2}}>ينتهي الإعلان خلال</div>
        <div style={{fontSize:28,fontWeight:900,color:"#ffdd00",textShadow:"0 0 12px #ffdd00",letterSpacing:4,minWidth:36,textAlign:"center"}}>
          {sec > 0 ? sec : "✓"}
        </div>
      </div>
      <div style={{fontSize:8,color:"#444",letterSpacing:2}}>شاهد الإعلان كاملاً للحصول على مكافأتك</div>
    </div>
  );
}