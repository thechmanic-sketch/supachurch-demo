// What the secretary can change on the website. Each section says which list it edits and which boxes to show.
// Box kinds: text (default), area, price, date, time, img, shelf, buy, page
const PAGES=['about','leaders','visit','worship','departments','messages','events','news','bible','prayer','store','give','contact'];
const EDIT=[
 {k:'lead',t:'Leadership message',h:'Change this every week',page:'messages',solo:1,f:[['t','Heading'],['by','Who is it from?'],['ref','Bible passage'],['d','Which week?'],['b','The message','area']]},
 {k:'messages',t:'Sunday messages',h:'Add last Sunday’s message',page:'messages',one:'message',top:1,s:'d',f:[['t','Title'],['d','Date, for example 10 January 2027'],['ref','Bible passage'],['by','Who preached?'],['b','What was it about?','area'],['q','Questions to talk about, one on each line','area']]},
 {k:'events',t:'Events and trips',h:'Dates, places and prices',page:'events',one:'event',s:'d',f:[['n','What is it?'],['d','Date','date'],['t','Time','time'],['w','Where?'],['b','A few words','area'],['buy','Does it cost money?','buy'],['img','Picture','img']]},
 {k:'news',t:'News',h:'Short stories about the church',page:'news',one:'story',top:1,s:'d',f:[['t','Heading'],['d','Date, for example 10 January 2027'],['b','The story','area'],['img','Picture (optional)','img']]},
 {k:'photos',t:'Photos',h:'Drop many photos in at once',page:'news',one:'photo',top:1,s:'',f:[['t','What does it show?'],['img','Photo','img']]},
 {k:'leaders',t:'Leaders with photos',h:'Names, roles and pictures',page:'leaders',one:'leader',s:'r',f:[['n','Name'],['r','Role'],['b','One line about them'],['img','Photo','img']]},
 {k:'structure',t:'Who serves where',h:'Pastors, elders, deacons, teams',page:'leaders',one:'team',s:'p',f:[['n','Team'],['p','Names','area'],['b','What do they do?']]},
 {k:'depts',t:'Departments',h:'Women, men, youth, children',page:'departments',one:'department',s:'who',f:[['n','Name'],['who','Who is it for?'],['lead','Who leads it?'],['d','When do they meet?'],['b','A few words','area'],['v','Their verse'],['img','Picture','img']]},
 {k:'services',t:'Services',h:'Days, times and who leads',page:'worship',one:'service',s:'d',f:[['n','Name'],['d','Day and time'],['who','Who leads it?'],['b','A few words','area'],['img','Picture','img']]},
 {k:'choirs',t:'Choirs and praise team',h:'Practice times and leaders',page:'worship',one:'choir',s:'d',f:[['n','Name'],['d','Practice day and time'],['lead','Who leads it?'],['b','A few words','area'],['img','Picture','img']]},
 {k:'help',t:'Weddings, funerals, visits',h:'How the church helps families',page:'worship',one:'service',s:'b',f:[['n','Name'],['b','What people need to know','area']]},
 {k:'store',t:'Church store',h:'Items, prices, sizes and pictures',page:'store',one:'item',top:1,s:'p',f:[['n','Name'],['p','Price in rand','price'],['s','Shelf','shelf'],['b','A few words','area'],['z','Sizes, with commas between (leave empty if none)'],['img','Picture','img']]},
 {k:'slides',t:'Moving pictures at the top',h:'For the Formal design',page:'formal',one:'slide',s:'b',f:[['t','Heading'],['b','A few words','area'],['l','Words on the button'],['go','Where does the button go?','page'],['img','Picture','img']]},
 {k:'pics',t:'Page pictures',h:'Swap the big pictures on each page',page:'sunrise'},
 {k:'faq',t:'Teach the helper',h:'Questions people ask, and your answers',page:'sunrise',one:'answer',top:1,s:'a',f:[['q','The question'],['a','The answer','area']]},
 {k:'words',t:'Welcome and church story',h:'The pastor’s welcome, the story, what to wear',page:'about',flat:[['welcome','The pastor’s welcome (empty line between paragraphs)','lines'],['story','Our story (empty line between paragraphs)','lines'],['wear','What to wear','area'],['parking','Parking','area'],['directions','How to find us','area'],['children','What happens with children','area'],['food','Food parcels','area'],['give','How to give','area']]},
 {k:'beliefs',t:'What we believe',h:'Agree changes with the pastor first',page:'about',one:'belief',s:'ref',f:[['t','Heading'],['b','In plain words','area'],['ref','Bible passage']]},
 {k:'funds',t:'What giving is for',h:'Tithe, offering, building, missions',page:'give',one:'fund',s:'b',f:[['n','Name'],['b','What it pays for','area']]}];
const SLOTS=[['worship','Top of the Sunrise page'],['j-feet','Jesus washing feet'],['hill','Top of About us, and the sign-in page'],['f-teaching','Top of Leaders and Messages'],['choir2','Top of Worship'],['dove','The dove'],['youth','Top of Departments'],['trip','Top of Events'],['birds','Birds at sunrise'],['food','Top of News'],['cross','Top of the Bible page'],['prayer','Top of Prayer'],['anoint','Anointing'],['giving','Top of Give'],['group','Top of Contact'],['lunch','Top of Your first visit'],['praise','Praise team'],['l-pastor','The senior pastor']];
const HOWTO=[
 ['Sign in','Tap ChurchConnect, then choose your own name. The secretary and the assistant secretary each sign in as themselves, so the system knows who changed what.'],
 ['Mark the register','Tap Register. Tap each name as the person arrives. Tap Finish register. People who missed three Sundays go to Follow up by themselves.'],
 ['Change the weekly message','Tap Edit the website, then Leadership message. Type the new words and tap Save.'],
 ['Add an event or a trip','Tap Edit the website, then Events and trips, then Add. Fill in the boxes. If it costs money, choose the ticket from the store.'],
 ['Put in a photo','Open the thing you want to change. Drag a photo from your computer into the box, or tap the box to choose one. Tap Save.'],
 ['Add many photos','Tap Edit the website, then Photos. Drag them all into the big box at once.'],
 ['Change the order','Drag a row up or down. On a phone, use the Up and Down buttons.'],
 ['Take something off','Open it, then tap Remove at the bottom. If it was a mistake, tap Undo straight away.'],
 ['Change a member’s details','Tap Members, tap the name, then Change name or number.'],
 ['Record a gift','Tap Giving, then Record a gift. Cash always needs a second person who counted.'],
 ['Answer the website','Tap From the website. Each visit, prayer or question has one button. Tap it when it is done.'],
 ['Get a store order ready','Tap Store orders. Tap Mark as ready when it is packed, and Mark as collected when it is gone.'],
 ['Write a notice','Tap Notices, then Write something. Say what it is about, tap Draft it for me, check the words and tap Save.'],
 ['Teach the helper','Tap Edit the website, then Teach the helper. Type a question people ask and your answer.']];
