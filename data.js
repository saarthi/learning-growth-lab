// All reach / lift / price / confidence / trust / speed values are the candidate's HYPOTHESES, not company data.
const CANDIDATE = "Aarthi Srinivasan"; // put your name here
const BASE = { dau: 64.9, bookingsPerDau: 20 }; // Q3 2026 DAU (M); FY26 bookings guide $1,296M / 64.9M ≈ $20
const PILLARS = [
  { id:"trust", name:"Protect the long view", weight:30, source:"Take the Long View + 'never at the expense of learners' (job post)", test:"Would a learner thank us for this in a year?" },
  { id:"habit", name:"Grow the daily habit", weight:30, source:"DAUs, one of the role's two hero metrics", test:"Does it bring people back tomorrow and finish more lessons?" },
  { id:"revenue", name:"Earn revenue that adds value", weight:25, source:"Revenue, the other hero metric; free learning stays free", test:"Does paying make the experience better, not the free one worse?" },
  { id:"speed", name:"Learn fast, then double down", weight:15, source:"Ship It, Show Don't Tell, The Green Machine", test:"Can a polished V1 give a clear A/B answer in weeks?" }
];
// reach = share of DAU exposed; lift = relative DAU change among exposed; take = share of exposed who buy per year; price = $ per buyer per year
const EXPERIMENTS = [
  {id:"persona",type:"Growth",name:"Persona-based experience",idea:"Adults skip kid-style puzzles and costumes; kids keep them.",today:"Lesson content adapts; the surrounding experience is largely shared.",reach:.70,lift:.012,take:0,price:0,conf:.6,trust:5,speed:3,metric:"D14 retention by persona",guard:"Lesson completion; persona is user-editable",stop:"No D14 gain in 2 of 3 largest personas"},
  {id:"aibites",type:"Growth",name:"AI & daily news bites",idea:"Two-minute lessons on AI news, AI startups and how to vibe code.",today:"Not a current subject in the materials reviewed.",reach:.25,lift:.010,take:0,price:0,conf:.35,trust:4,speed:2,metric:"Week-4 return to the AI track",guard:"Fact-check pass rate; core course minutes",stop:"Under 20% of starters return in week 4"},
  {id:"powerhour",type:"Growth",name:"Chosen 3x power window",idea:"Learner picks a daily time that earns 3x XP.",today:"XP boosts exist; the learner-chosen time is the new part.",reach:.60,lift:.006,take:0,price:0,conf:.6,trust:4,speed:5,metric:"Share of days with a lesson",guard:"Notification opt-outs; new material per XP",stop:"XP rises but days active do not"},
  {id:"modes",type:"Growth",name:"Audio-only and video-only modes",idea:"Learn on a commute, or watch without typing or speaking.",today:"DuoRadio and Video Call exist; a whole-session mode is the new part.",reach:.35,lift:.010,take:0,price:0,conf:.5,trust:5,speed:2,metric:"Sessions per DAU; new dayparts",guard:"Learning-check accuracy",stop:"Sessions only shift from standard mode"},
  {id:"boostbuy",type:"Monetization",name:"Buy extra 3x time",idea:"One-time purchase of 15 more boosted minutes.",today:"Boosts exist as rewards; test a paid extension.",reach:.40,lift:0,take:.006,price:8,conf:.5,trust:3,speed:5,metric:"IAP bookings per exposed user",guard:"Leaderboard fairness; D14 retention",stop:"Free learners disengage from leagues"},
  {id:"avatar",type:"Monetization",name:"Avatar collections shop",idea:"Buy or earn outfits; shown by persona.",today:"Avatar Collections launched in 2026 and won on lesson completion.",reach:.50,lift:.003,take:.015,price:9,conf:.7,trust:4,speed:4,metric:"IAP bookings; lessons per DAU",guard:"No random paid boxes; age rules",stop:"Second event shows novelty decay"},
  {id:"streak",type:"Monetization",name:"Streak and gem bundle",idea:"Package the existing streak and gem purchases.",today:"Both already exist; this tests packaging only.",reach:.60,lift:.002,take:.008,price:6,conf:.6,trust:3,speed:5,metric:"Gem bookings per streak holder",guard:"Reported streak anxiety; churn",stop:"Revenue is only pulled forward"},
  {id:"pair",type:"Monetization",name:"Partner pass (joint plan)",idea:"Two people, one plan, a shared goal.",today:"Super Family and Friend Streaks exist; a two-person plan is new.",reach:.30,lift:.008,take:.0015,price:60,conf:.4,trust:4,speed:3,metric:"Both partners active in week 4",guard:"One-sided pairs; refund rate",stop:"Over half of pairs become one-sided"},
  {id:"exchange",type:"Growth",name:"Language exchange (30 min)",idea:"Book a 30-minute session with a native speaker who is learning your language: 15 minutes each way, English and Spanish first.",today:"Video Call practises with an AI character. I found no scheduled human-to-human practice in the materials I reviewed.",reach:.12,lift:.03,take:0,price:0,conf:.3,trust:3,speed:2,metric:"Week-4 retention of matched learners vs a waitlist",guard:"Reports per 1,000 sessions; no-show rate; adults 18+ only",stop:"Reports exceed the safety limit, or no retention gain vs the waitlist"},
  {id:"segments",type:"Monetization",name:"Pay to pick a segment",idea:"Buy a travel or work unit without finishing earlier ones.",today:"The Path is deliberately sequential.",reach:.20,lift:-.003,take:.004,price:10,conf:.4,trust:2,speed:2,metric:"Pack purchases; completion",guard:"Path progress; pass rate in pack",stop:"Learners fail pack content or leave the Path"},
  {id:"banner",type:"Monetization",name:"Start and end banner (AdMob)",idea:"A banner for a few seconds on the lesson start and finish screens, never during learning.",today:"Free tier already shows ads between lessons.",policy:"This goes against Duolingo's restraint on ads: the Handbook warns that more ads can drive learners away. Designed to limit the harm and run only as a small, reversible test.",reach:.85,lift:-.005,take:1,price:.4,conf:.5,trust:2,speed:5,metric:"Net ad bookings after churn",guard:"DAU and completion holdout; free adults only",stop:"Any significant DAU or completion loss"},
  {id:"onetap",type:"Monetization",name:"Buy at the hot moment",idea:"One screen, one price, buy. No extra pitch pages.",today:"In my own purchase attempt, extra insight screens came before checkout.",reach:.80,lift:0,take:.0015,price:70,conf:.7,trust:4,speed:4,metric:"Checkout completion; bookings per DAU",guard:"Refunds; accidental purchases",stop:"Refunds rise or LTV falls"}
];
const PERSONAS = [
  {id:"teen",age:"13–17",name:"Collector Kai",who:"School student, phone only, plays games daily",drive:"Status, friends, collecting",friction:"Summer and school breaks break habits",path:["Pick a character goal","3x window after school","Friend streak on day 3","Collection event on day 14","Family plan (a parent buys)"],pay:"Parent-approved family plan. No impulse prompts, no targeted ads.",home:{title:"Today's quest",cards:["Puzzle piece 4 of 9","Friend streak: 3 days","3x XP at 4:00 PM"]}},
  {id:"student",age:"18–29",name:"Prover Priya",who:"Student or early career; often learning English",drive:"Jobs, admissions, proof of level",friction:"Exams and new jobs crowd out time",path:["Set a target score","10-minute plan","Speaking practice by day 5","Score check on day 30","Super, then English Test"],pay:"Super when speaking practice starts; test fee at application time.",home:{title:"Road to your target score",cards:["Score 62 → goal 90","Speaking drill: job interview","Weekly progress report"]}},
  {id:"pro",age:"30–49",name:"Busy Ben",who:"Working professional, commutes, time-poor",drive:"Useful skills, keeping up with AI",friction:"Kid-style games feel like a waste",path:["Choose calm mode","Audio session on commute","AI bite at lunch","Weekly recap on day 7","Annual Super in one tap"],pay:"Saves time: no ads, audio mode, one-tap checkout.",home:{title:"Your 7 minutes",cards:["Audio: café ordering (3 min)","AI bite: what is a context window?","Calm mode: no puzzles or costumes"]}},
  {id:"explorer",age:"50+",name:"Traveler Tess",who:"Experienced learner with a trip or brain-health goal",drive:"Travel, staying sharp, consistency",friction:"Cluttered screens and time pressure",path:["Name the trip","Larger text, no timers","Travel phrases in week 1","Streak partner by day 10","Partner pass before the trip"],pay:"Partner pass tied to a shared trip.",home:{title:"Italy in 84 days",cards:["Phrase of the day: ordering dinner","Partner: Sam practised today","No timers, larger text"]}}
];
function score(exps, weights){
  const rows = exps.map(e=>{
    const dau = BASE.dau*e.reach*e.lift;                 // M DAU
    const direct = BASE.dau*e.reach*e.take*e.price;      // $M / yr
    const total = direct + dau*BASE.bookingsPerDau;      // $M / yr
    return {...e,dau,direct,total,adj:total*e.conf};
  });
  const maxH = Math.max(...rows.map(r=>Math.max(0,r.dau*r.conf)),1e-9);
  const maxR = Math.max(...rows.map(r=>Math.max(0,r.direct*r.conf)),1e-9);
  const sum = Object.values(weights).reduce((a,b)=>a+b,0)||1;
  rows.forEach(r=>{
    r.s = {trust:r.trust, habit:5*Math.sqrt(Math.max(0,r.dau*r.conf)/maxH), revenue:5*Math.sqrt(Math.max(0,r.direct*r.conf)/maxR), speed:r.speed};
    r.score = Math.round(Object.keys(weights).reduce((a,k)=>a+weights[k]*r.s[k]/5,0)/sum*100);
    r.gated = r.trust<=2;
  });
  return rows.sort((a,b)=>(a.gated-b.gated)||(b.score-a.score));
}
if(typeof module!=="undefined") module.exports={BASE,PILLARS,EXPERIMENTS,PERSONAS,score};

// Deck tab: set ONE of these. Google Slides: File > Share > Publish to web > Embed, copy the src URL.
// Or upload an exported PDF next to index.html and set DECK_PDF="deck.pdf".
const DECK_EMBED="https://docs.google.com/presentation/d/e/2PACX-1vTULKtWi2EF2XprkXzASOtfSYxTYVtB7EeLkl8NyIHSeM39OgkU1rFfL2IFVrFcQtRB8fIs9_qYbjhy/pubembed?start=false&loop=false&delayms=3000";
const DECK_PDF="";
