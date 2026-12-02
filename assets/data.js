/* Hermosa Threads: shared data layer for the storefront and the admin panel.
   Everything lives in localStorage so an order placed on the shop shows up in the admin (same origin).
   DEMO DATA: prices are benchmarked against neighbouring labels' public catalogues (1 Dec 2026, p25-p50 band) and are NOT Hermosa's real prices.
   Seed orders / customers are made up for the demo. */
(function(){
const K={products:'ht2_products',orders:'ht2_orders',customers:'ht2_customers',appts:'ht2_appts',coupons:'ht2_coupons',settings:'ht2_settings',news:'ht2_news',cart:'ht2_cart',wish:'ht2_wish',user:'ht2_user',seeded:'ht2_seed_v2',notes:'ht2_notes'};
const read=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const SIZES=['XS','S','M','L','XL','XXL'];
const CATS=[['lehengas','Lehengas'],['sarees-drapes','Sarees & drapes'],['gowns','Gowns'],['cocktail','Cocktail'],['kurta-sets','Kurta sets']];
const OCCASIONS=['Wedding','Reception','Sangeet','Mehendi & Haldi','Cocktail','Engagement','Festive'];
const STATUSES=['New','Confirmed','In production','Ready to ship','Shipped','Delivered','Cancelled'];

const P0=[
 {id:1,slug:'rouge-bridal-lehenga',name:'Rouge Bridal Lehenga',cat:'lehengas',price:112000,a:'red',b:'goldtwirl',colour:'Rouge red',mto:true,weeks:'6 to 8',occ:['Wedding','Reception'],tag:'Made to order',blurb:'A full-circle bridal lehenga in deep rouge with dense sequin work and a flowing red dupatta.'},
 {id:2,slug:'gilded-twirl-lehenga',name:'Gilded Twirl Lehenga',cat:'lehengas',price:94500,a:'goldtwirl',b:'red',colour:'Antique gold',mto:true,weeks:'6 to 8',occ:['Wedding','Sangeet'],tag:'Made to order',blurb:'Liquid-gold sequins that catch the light when you move. Built for the sangeet floor.'},
 {id:3,slug:'champagne-mirror-lehenga',name:'Champagne Mirror Lehenga',cat:'lehengas',price:108000,a:'champ',b:'champ2',colour:'Champagne',mto:true,weeks:'6 to 8',occ:['Reception','Engagement'],tag:'Made to order',blurb:'A soft champagne lehenga with mirror and bead work, paired with a fringe-trimmed blouse.'},
 {id:4,slug:'ivory-heritage-lehenga',name:'Ivory Heritage Lehenga',cat:'lehengas',price:138000,a:'kalam2',b:'kalam',colour:'Ivory multi',mto:true,weeks:'8 to 10',occ:['Wedding','Engagement'],tag:'New',blurb:'An ivory lehenga with a patchwork heritage skirt in rust, indigo and gold.'},
 {id:5,slug:'rose-satin-pre-draped-saree',name:'Rose Satin Pre-draped Saree',cat:'sarees-drapes',price:42500,a:'pink',b:'pinkback',colour:'Rose pink',mto:false,occ:['Cocktail','Reception'],tag:'New',blurb:'A pre-draped satin saree with a sparkling corset blouse and a long flowing pallu. Zip and go.',stock:{XS:2,S:3,M:4,L:3,XL:1,XXL:0}},
 {id:6,slug:'azure-print-drape-saree',name:'Azure Print Drape Saree',cat:'sarees-drapes',price:38000,a:'blue',b:'blue2',colour:'Azure blue',mto:false,occ:['Sangeet','Festive'],tag:'New',blurb:'A printed drape saree with a beaded edge and a sculpted blouse.',stock:{XS:1,S:2,M:3,L:2,XL:2,XXL:1}},
 {id:7,slug:'crystal-petal-corset-gown',name:'Crystal Petal Corset Gown',cat:'gowns',price:64000,a:'crystal',b:null,colour:'Silver',mto:true,weeks:'4 to 6',occ:['Cocktail','Reception'],tag:'Made to order',blurb:'A sculpted corset gown with hand-set crystal petals on the bodice.'},
 {id:8,slug:'noir-fringe-cocktail-dress',name:'Noir Fringe Cocktail Dress',cat:'cocktail',price:24500,compareAt:28500,a:'black',b:'black2',colour:'Noir',mto:false,occ:['Cocktail'],tag:'Sale',blurb:'A beaded halter dress with a fringed hem that moves with you.',stock:{XS:2,S:4,M:4,L:2,XL:1,XXL:0}},
 {id:9,slug:'marigold-haldi-lehenga',name:'Marigold Haldi Lehenga',cat:'lehengas',price:62000,a:'yellow',b:'yellow2',colour:'Marigold',mto:true,weeks:'4 to 6',occ:['Mehendi & Haldi'],tag:'Made to order',blurb:'A sunny marigold lehenga with a soft peach dupatta, made for the haldi.'},
 {id:10,slug:'ivory-pearl-lehenga',name:'Ivory Pearl Lehenga',cat:'lehengas',price:84000,a:'ivlehenga',b:'ivdrape',colour:'Ivory',mto:true,weeks:'6 to 8',occ:['Wedding','Engagement'],tag:'Made to order',blurb:'An ivory lehenga with pearl and thread detail and a net dupatta.'},
 {id:11,slug:'cobalt-sequin-gown',name:'Cobalt Sequin Gown',cat:'gowns',price:58000,a:'cobalt',b:null,colour:'Cobalt blue',mto:false,occ:['Cocktail','Reception'],tag:'New',blurb:'A bias-cut cobalt gown covered in sequins with a cut-out waist.',stock:{XS:1,S:2,M:2,L:1,XL:0,XXL:0}},
 {id:12,slug:'sage-dupatta-set',name:'Sage Dupatta Set',cat:'kurta-sets',price:26500,a:'mint',b:null,colour:'Sage green',mto:false,occ:['Mehendi & Haldi','Festive'],tag:'Ready to ship',blurb:'A sage green kurta set with a soft pink dupatta. Light enough for a day function.',stock:{XS:2,S:4,M:5,L:4,XL:3,XXL:1}},
 {id:13,slug:'pistachio-embroidered-set',name:'Pistachio Embroidered Set',cat:'kurta-sets',price:29500,a:'sage',b:null,colour:'Pistachio',mto:false,occ:['Festive','Sangeet'],tag:'Ready to ship',blurb:'A pistachio embroidered kurta set finished with a blush dupatta.',stock:{XS:1,S:3,M:4,L:3,XL:2,XXL:1}},
 {id:14,slug:'blush-thread-work-kurta-set',name:'Blush Thread-work Kurta Set',cat:'kurta-sets',price:32000,a:'blush',b:'blush2',colour:'Blush',mto:false,occ:['Festive','Mehendi & Haldi'],tag:'Ready to ship',blurb:'A blush kurta set with fine thread-work and a matching dupatta.',stock:{XS:2,S:3,M:3,L:3,XL:2,XXL:1}},
 {id:15,slug:'ivory-drape-lehenga',name:'Ivory Drape Lehenga',cat:'lehengas',price:76000,a:'ivdrape',b:'ivlehenga',colour:'Ivory',mto:true,weeks:'6 to 8',occ:['Engagement','Reception'],tag:'New',blurb:'An ivory lehenga with a draped tissue dupatta and delicate border work.'},
 {id:16,slug:'golden-hour-lehenga',name:'Golden Hour Lehenga',cat:'lehengas',price:98000,a:'champ2',b:'champ',colour:'Gold',mto:true,weeks:'6 to 8',occ:['Reception','Sangeet'],tag:'Made to order',blurb:'A warm gold lehenga in a mirror-work finish, styled with a cape dupatta.'}
];
P0.forEach(p=>{p.sku='HT-'+String(p.id).padStart(3,'0');p.published=true;p.sizes=SIZES;if(p.mto)p.stock=null});

const COUPONS0=[
 {code:'WELCOME10',type:'percent',value:10,min:20000,active:true,uses:0,note:'10% off your first order'},
 {code:'BRIDE2026',type:'flat',value:5000,min:90000,active:true,uses:0,note:'Rs 5,000 off bridal orders above Rs 90,000'},
 {code:'FREESHIP',type:'ship',value:0,min:0,active:false,uses:0,note:'Free shipping'}
];
const SETTINGS0={name:'Hermosa Threads by Shikha Madhok',email:'orders@hermosa.demo',phone:'+91 98733 93007',address:'D-55, 100 Feet Road, Chhatarpur, New Delhi 110074',
 ship:{freeAbove:20000,standard:750,express:1800,pickup:0},advancePct:50,gst:'Prices include GST (to confirm)',currency:'INR',
 payments:{upi:true,card:true,netbanking:true,cod:false},tz:'Asia/Kolkata'};

/* seeded PRNG so the demo data is stable */
function rng(seed){return()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296}}
const NAMES=['Aanya Kapoor','Ishita Malhotra','Meera Sethi','Tanya Arora','Riya Chawla','Simran Bedi','Kritika Anand','Naina Khanna','Prisha Bansal','Avni Gupta','Sara Mehra','Diya Oberoi','Kiara Sood','Mahi Luthra','Anika Dhawan','Zoya Rastogi','Tara Bhasin','Ira Sahni','Vanya Jain','Myra Taneja','Sneha Verma','Pooja Nagpal','Ritika Suri','Jasleen Gill','Aditi Rao'];
const CITIES=[['New Delhi','Delhi','110074'],['Gurugram','Haryana','122001'],['Noida','Uttar Pradesh','201301'],['Jaipur','Rajasthan','302001'],['Chandigarh','Chandigarh','160017'],['Mumbai','Maharashtra','400050'],['Ludhiana','Punjab','141001'],['Dehradun','Uttarakhand','248001'],['Lucknow','Uttar Pradesh','226010'],['Dubai','UAE','00000'],['London','UK','W1U 8EW'],['Toronto','Canada','M5V 2T6']];
function seed(){
 const r=rng(20261202),now=Date.now(),D=864e5,orders=[],cust={};
 let n=1041;
 for(let i=0;i<58;i++){
  const age=Math.floor(Math.pow(r(),.9)*58);               // days ago
  const t=now-age*D-Math.floor(r()*D*.9);
  const nm=NAMES[Math.floor(r()*NAMES.length)],c=CITIES[Math.floor(r()*CITIES.length)];
  const k=1+Math.floor(r()*2),items=[];
  for(let j=0;j<k;j++){const p=P0[Math.floor(r()*P0.length)];if(items.some(x=>x.pid===p.id))continue;
   const size=SIZES[1+Math.floor(r()*4)];items.push({pid:p.id,name:p.name,size,qty:1,price:p.price,img:p.a,mto:p.mto})}
  const sub=items.reduce((a,b)=>a+b.price*b.qty,0);
  const intl=['UAE','UK','Canada'].includes(c[1]);
  const method=intl?'International (quoted)':(r()<.2?'Express':(r()<.1?'Studio pickup':'Standard'));
  const fee=sub>=20000&&method==='Standard'?0:(method==='Express'?1800:method==='Studio pickup'?0:(intl?4500:750));
  const code=r()<.18&&sub>=20000?'WELCOME10':'';const disc=code?Math.round(sub*.1):0;
  const total=sub-disc+fee;
  const hasMto=items.some(x=>x.mto);
  let status;
  if(age>30)status=r()<.08?'Cancelled':'Delivered';
  else if(age>18)status=r()<.7?'Delivered':'Shipped';
  else if(age>10)status=['Shipped','In production','Ready to ship','Delivered'][Math.floor(r()*4)];
  else if(age>3)status=['In production','Confirmed','Ready to ship'][Math.floor(r()*3)];
  else status=['New','New','Confirmed'][Math.floor(r()*3)];
  if(!hasMto&&status==='In production')status='Confirmed';
  const advance=hasMto&&status!=='Delivered'&&status!=='Cancelled'&&status!=='Shipped'&&r()<.7;
  const payStatus=status==='Cancelled'?'Refunded':(advance?'Advance paid':(status==='New'&&r()<.2?'Pending':'Paid'));
  const paid=payStatus==='Paid'?total:payStatus==='Advance paid'?Math.round(total*.5):payStatus==='Refunded'?0:0;
  const method2=['UPI','UPI','Card','Netbanking','Card'][Math.floor(r()*5)];
  const tl=[{s:'New',t}];
  const idx=STATUSES.indexOf(status);
  if(status==='Cancelled'){tl.push({s:'Cancelled',t:t+D*1.2})}
  else for(let q=1;q<=idx;q++)tl.push({s:STATUSES[q],t:t+q*D*(1+r()*2)});
  const email=nm.toLowerCase().replace(' ','.')+'@example.com',phone='+91 9'+String(100000000+Math.floor(r()*899999999)).slice(0,9);
  orders.push({id:'HT-'+(n+i),created:t,status,items,customer:{name:nm,email,phone},ship:{addr:(10+Math.floor(r()*80))+', Sample Street',city:c[0],state:c[1],pin:c[2],country:intl?c[1]:'India',method,fee},
   subtotal:sub,discount:disc,code,total,pay:{method:method2,status:payStatus,paid,advancePct:advance?50:0},notes:'',tracking:['Shipped','Delivered'].includes(status)?'DEMO'+Math.floor(1e7+r()*9e7):'',timeline:tl,demo:true});
  const c0=cust[email]||(cust[email]={email,name:nm,phone,city:c[0],since:t,marketing:r()<.7,demo:true});
  c0.since=Math.min(c0.since,t);
 }
 orders.sort((a,b)=>b.created-a.created);
 const appts=[];const base=new Date();base.setHours(0,0,0,0);
 [['Aanya Kapoor','Wedding / bridal',1,'12:00'],['Meera Sethi','Reception',2,'14:00'],['Riya Chawla','Sangeet',2,'16:00'],['Naina Khanna','Wedding / bridal',4,'12:00'],['Zoya Rastogi','Video call',5,'18:00'],['Avni Gupta','Engagement',7,'14:00']].forEach(([nm,occ,d,tm],i)=>{
  const dt=new Date(base.getTime()+d*D);appts.push({id:'AP-'+(210+i),name:nm,phone:'+91 98'+(10000000+i*1234567),date:dt.toISOString().slice(0,10),time:tm,occasion:occ,note:'',status:i<3?'Confirmed':'Requested',created:now-i*D*.5,demo:true})});
 write(K.orders,orders);write(K.customers,Object.values(cust));write(K.appts,appts);write(K.products,P0);write(K.coupons,COUPONS0);write(K.settings,SETTINGS0);write(K.news,[{email:'guest1@example.com',t:now-5*D},{email:'guest2@example.com',t:now-2*D}]);write(K.seeded,1);
}
if(!read(K.seeded,0))seed();
const reset=()=>{[K.orders,K.customers,K.appts,K.products,K.coupons,K.settings,K.news,K.cart,K.wish,K.user,K.seeded,K.notes].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});seed()};
const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const date=(t,o)=>new Date(t).toLocaleDateString('en-IN',o||{day:'numeric',month:'short',year:'numeric'});
const dtime=t=>new Date(t).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
window.HT={K,read,write,SIZES,CATS,OCCASIONS,STATUSES,money,date,dtime,reset,
 products:()=>read(K.products,P0),saveProducts:v=>write(K.products,v),
 orders:()=>read(K.orders,[]),saveOrders:v=>write(K.orders,v),
 customers:()=>read(K.customers,[]),saveCustomers:v=>write(K.customers,v),
 appts:()=>read(K.appts,[]),saveAppts:v=>write(K.appts,v),
 coupons:()=>read(K.coupons,COUPONS0),saveCoupons:v=>write(K.coupons,v),
 settings:()=>read(K.settings,SETTINGS0),saveSettings:v=>write(K.settings,v),
 catName:s=>(CATS.find(c=>c[0]===s)||[0,s])[1],
 inStock:p=>p.mto||Object.values(p.stock||{}).some(v=>v>0)};
})();
