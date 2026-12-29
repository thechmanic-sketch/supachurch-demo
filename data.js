// Sample data for the demo. Every person, number and amount is made up.
const GROUPS=['KwaMashu group','Phoenix group','Durban North group','Young adults','Youth'];
const FUNDS=['Tithe','Offering','Building fund','Missions'];
const SUNDAYS=['2026-11-22','2026-11-29','2026-12-06','2026-12-13','2026-12-20','2026-12-27','2027-01-03'];
const TODAY='2027-01-10';
const PATH=['Joined the church','Finished the welcome class','Baptised','Joined a group','Serving in a calling'];
function sampleData(){
 const people=[
  ['Nomvula Dlamini',0,2016,'1111100',5],['Sipho Dlamini',0,2016,'1101110',4],['Anele Dlamini',4,2016,'1111111',3],['Thandi Mokoena',0,2011,'1111111',5],
  ['Joseph Naidoo',1,2009,'1111111',5],['Lerato Sithole',3,2023,'1011111',4],['Bongani Khumalo',4,2021,'1110100',2],['Rose Mkhize',0,1998,'1110000',5],
  ['Peter Jacobs',1,2014,'1111011',5],['Devi Pillay',1,2006,'1111111',5],['Samuel Mokoena',0,2011,'1110111',5],['Elize Botha',2,2003,'1111101',5],
  ['Zanele Ngcobo',3,2024,'0111110',3],['Ruth Adams',2,2018,'1111111',4],['Themba Zulu',2,2019,'1011111',4],['Mary Peters',1,2022,'1101111',3]
 ].map((p,i)=>({id:i+1,name:p[0],group:GROUPS[p[1]],since:p[2],att:p[3],path:p[4],phone:'082 000 01'+(10+i),status:'member',consent:true,share:[1,4,5,9,10,12,14].includes(i+1)}));
 people.push({id:17,name:'Craig Petersen',group:'Durban North group',since:2027,att:'0000001',path:0,phone:'082 000 0140',status:'pending',consent:true});
 const first=['2026-01-04','2026-02-01','2026-03-01','2026-04-05','2026-05-03','2026-06-07','2026-07-05','2026-08-02','2026-09-06','2026-10-04','2026-11-01','2026-12-06','2027-01-03'];
 let n=0;const gifts=[],g=(pid,d,f,m,a,x)=>gifts.push({id:++n,pid,d,f,m,a,...x});
 first.forEach((d,i)=>{g(1,d,'Tithe',i%4==2?'EFT':'Online',i==8?600:850);if(i%2)g(1,d,'Offering','Cash',100,{c:'Devi Pillay and Samuel Mokoena'});if(i%3==1)g(1,d,'Building fund','EFT',300);
  g(5,d,'Tithe','EFT',1200);g(4,d,'Tithe','Online',700);if(i%2==0)g(12,d,'Building fund','EFT',500);if(i%3==0)g(10,d,'Missions','Online',250);if(i>6)g(14,d,'Offering','Cash',150,{c:'Devi Pillay and Samuel Mokoena'})});
 g(1,'2026-12-20','Missions','Online',200);g(null,'2027-01-05','Tithe','EFT',200,{ref:'CASH DEP 200'});
 gifts.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.id-b.id);
 const c=(id,name,pid,use,duty,team,learn,review)=>({id,name,pid,use,duty,team,learn,review});
 return {user:null,side:'member',seq:200,present:{},regDone:false,read:{},
  church:{name:'Hope Community Church',logo:'',times:'Sundays 09:00 and Wednesdays 18:00',place:'12 Example Road, Durban',phone:'031 000 0100',mail:'office@example.org'},
  people,gifts,pledge:{pid:1,f:'Building fund',goal:3000,by:'December 2027'},
  callings:[
   c(1,'Children’s teacher',1,'That every child is known, taught and safe.','Prepare the lesson by Friday. Mark the class register. Hand each child to the right adult.','Two teachers. Reports to Elize Botha.','Zanele Ngcobo','February 2027'),
   c(2,'Head usher',5,'That nobody walks in unseen or leaves unknown.','Fill the door roster by Wednesday. Hand over visitors’ names the same day.','Six ushers. Reports to Elize Botha.','Lerato Sithole','March 2027'),
   c(3,'Group host, KwaMashu',4,'That each member is known by name.','Host on Wednesdays. Visit those who are missing.','One helper. Reports to the pastor.','Nobody yet','June 2027'),
   c(4,'Secretary',10,'That the records are true and people can find what they need.','Keep the roll, the register and the giving records. Prepare the monthly report.','Two counters. Reports to the council.','Ruth Adams','August 2027'),
   c(5,'Elder',12,'That the church is cared for and led well.','Oversee ministries. Approve new callings.','Three elders.','Nobody yet','January 2028'),
   c(6,'Youth leader',null,'That young people have someone who listens.','Meet on Fridays. Plan one outing a term.','Two helpers. Reports to the pastor.','Nobody yet','One year after starting')],
  jobs:[{id:1,what:'Open the building',pid:9,st:'yes'},{id:2,what:'Scripture reading',pid:3,st:'yes'},{id:3,what:'Closing prayer',pid:null,st:'open'},{id:4,what:'Count the offering',pid:11,st:'yes'},{id:5,what:'Tea after the service',pid:1,st:'ask'}],
  follow:[{id:1,pid:8,why:'In hospital',who:'Thandi Mokoena',by:'Wednesday',found:null}],
  events:[{d:'2027-01-10',t:'09:00',n:'Sunday service',w:'Main hall'},{d:'2027-01-13',t:'18:00',n:'Home groups',w:'In homes'},{d:'2027-01-15',t:'18:30',n:'Youth evening',w:'Church hall'},{d:'2027-01-17',t:'09:00',n:'Sunday service',w:'Main hall'},{d:'2027-01-23',t:'08:00',n:'Church clean-up',w:'Meet at the gate'},{d:'2027-01-24',t:'09:00',n:'Sunday service',w:'Main hall'},{d:'2027-01-31',t:'09:00',n:'Baptism service',w:'Main hall'},{d:'2027-02-13',t:'10:00',n:'Families day',w:'Church grounds'}],
  hymns:[
   [1, "Morning over the Hill", "Written for this demo", "Worship", 4, "The morning climbs above the hill\nand finds the sleeping town;\nthe Lord who kept us through the night\nis sending mercy down.\n\nHe woke the birds before the sun,\nhe counted every star;\nhe knows the road that brought us here\nand loves us as we are.\n\nSo open wide the wooden doors\nand let the people in,\nfor every day he gives is new\nand here our songs begin.", "CM"],
   [2, "The One Who Was Missed", "Written for this demo", "Grace", 6, "A hundred sheep lay down to rest,\nbut one had gone astray;\nthe shepherd left the warm, safe fold\nand searched till break of day.\n\nHe did not ask how far it went\nor why it lost the track;\nhe laid it on his shoulders then\nand sang the whole way back.\n\nO Shepherd, teach our hearts to count\nthe way you count your own,\ntill every empty chair is filled\nand no one walks alone.", "CM"],
   [3, "Bread Enough", "Written for this demo", "Faith", 3, "We brought you little, Lord, today,\na few small loaves of bread;\nyou blessed and broke them in your hands\nand all the crowd was fed.\n\nSo take the little that we hold,\nour time, our work, our song,\nand pass it down from hand to hand\nto feed the hungry throng.\n\nThere is no gift too small for you,\nno heart you cannot use;\nyou fill the baskets to the brim\nwith more than we could lose.", "CM"],
   [4, "When Night Is Long", "Written for this demo", "Comfort", 5, "When night is long and sleep is thin\nand worry will not let us be,\ncome sit beside us, gentle Lord,\nand speak your peace on this rough sea.\n\nYou wept with friends beside a grave,\nyou know the weight that sorrow brings;\nso hide us till the storm has passed\nbeneath the shelter of your wings.\n\nThe dark is deep, but not too deep,\nthe road is steep, but not unknown;\nfor you have walked it all before\nand will not leave us here alone.", "LM"],
   [5, "Down to the Water", "Written for this demo", "Grace", 2, "I step into the water, Lord,\nand leave the old behind;\nthe tide that covers all my shame\nis merciful and kind.\n\nI rise into the morning light,\nmy family on the shore;\nthe love that called me by my name\nwill hold me evermore.\n\nSo walk with me, you saints of God,\nand teach me how to stand;\nwe all came through the same deep sea,\nled by the same strong hand.", "CM"],
   [6, "Grace Ran to Meet Me", "Written for this demo", "Grace", 4, "I walked a road with no way through,\nmy pockets full of all I owed;\nbut grace had seen me from afar\nand ran to meet me on the road.\n\nNo list was read of what I’d done,\nno door was shut, no bill was shown;\nyou put a ring upon my hand\nand called me yours, and brought me home.", "LM"],
   [7, "Before the Mountains", "Written for this demo", "Faith", 3, "The mountain does not hold me up,\nthe mountain too must fall;\nbut you, O God, were here before\nthe making of it all.\n\nSo when the ground beneath me shakes\nI will not be afraid;\nI stand upon the promises\nyour faithful word has made.", "CM"],
   [8, "Send Us through the Door", "Written for this demo", "Prayer", 7, "The song is sung, the word is heard,\nnow send us through the door\nto carry light to every street\nand love our neighbour more.\n\nBe in the taxi and the queue,\nthe classroom and the field;\nin every place we work and wait\nlet mercy be our shield.\n\nAnd when the week has worn us down\nthen call us home again,\nto sing together, young and old,\nand say the loud amen.", "CM"],
   [101,'Amazing Grace','John Newton, 1779','Grace',9],[102,'Holy, Holy, Holy','Reginald Heber, 1826','Worship',7],[103,'Blessed Assurance','Fanny Crosby, 1873','Faith',8],[104,'What a Friend We Have in Jesus','Joseph Scriven, 1855','Prayer',6],[105,'It Is Well with My Soul','Horatio Spafford, 1873','Comfort',5],[106,'Great Is Thy Faithfulness','Thomas Chisholm, 1923','Worship',7],[107,'Lizalis’ idinga lakho','Tiyo Soga, 19th century','Faith',10],[108,'Nkosi Sikelel’ iAfrika','Enoch Sontonga, 1897','Prayer',3],[109,'Abide with Me','Henry Francis Lyte, 1847','Comfort',2],[110,'Be Thou My Vision','Traditional Irish','Prayer',4],[111,'To God Be the Glory','Fanny Crosby, 1875','Worship',6],[112,'When I Survey the Wondrous Cross','Isaac Watts, 1707','Grace',3]
  ].map(h=>({id:h[0],t:h[1],by:h[2],th:h[3],sung:h[4],words:h[5]||'',metre:h[6]||''})),
  web:[],seen:[],set:[1,2,8],log:[['Devi Pillay','Added Zanele Ngcobo to a group'],['Elize Botha','Opened the youth leader calling']]};
}
