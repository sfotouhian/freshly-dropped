/* Freshly Dropped recipe data. All recipes are original writing for this project; nutrition is a rough per-serving estimate. See README "Recipe sources". */
const mk=(id,title,img,min,serves,diet,skill,meal,cuisine,ings,x={})=>({id,title,img,min,serves,diet,skill,meal,cuisine,ings,...x});
const R=[
 mk('orzo','Creamy lemon orzo','orzo',20,2,'Vegetarian','Beginner','Dinner','Italian',['lemon','peas','spinach'],{veg:1,isNew:1,week:1}),
 mk('tacos','Crispy fish tacos','tacos',20,4,'Fish','Confident','Dinner','Mexican',['lime'],{df:1,week:1,family:1}),
 mk('bowl','Herby green grain bowl','grain-bowl',15,2,'Vegan','Beginner','Lunch','Middle Eastern',['chickpeas','lemon'],{veg:1,vegan:1,df:1,week:1}),
 mk('traybake','Market veg traybake','traybake',35,4,'Vegetarian','Beginner','Dinner','',['feta'],{veg:1,gf:1,week:1}),
 mk('chilli','Veggie chilli','chilli',40,4,'Vegan','Confident','Dinner','Mexican',[],{veg:1,vegan:1,gf:1,df:1,season:1}),
 mk('pie','Winter pie, no fuss','pie',45,4,'Vegetarian',"Chef's challenge",'Dinner','',[],{veg:1,season:1,family:1}),
 mk('miso','Miso noodle soup','miso',20,2,'Vegetarian','Beginner','Lunch','Asian',['spinach'],{veg:1,df:1,season:1}),
 mk('orzobake','One-pan orzo bake','orzo',30,4,'Vegetarian','Beginner','Dinner','Italian',['spinach','feta'],{veg:1,season:1}),
 mk('risotto','Lemon & pea risotto','risotto',20,2,'Vegetarian','Confident','Dinner','Italian',['lemon','peas'],{veg:1,gf:1}),
 mk('couscous','Herby lemon couscous','couscous',12,2,'Vegetarian','Beginner','Lunch','Middle Eastern',['lemon','chickpeas','feta'],{veg:1}),
 mk('flatbreads','Lemon feta flatbreads','flatbreads',15,2,'Vegetarian','Beginner','Lunch','Middle Eastern',['lemon','feta'],{veg:1}),
 mk('lemtacos','Charred lemon tacos','tacos',18,4,'Vegetarian','Beginner','Dinner','Mexican',['lemon'],{veg:1,df:1}),
 mk('lembowl','Lemon herb grain bowl','grain-bowl',15,2,'Vegetarian','Beginner','Lunch','Middle Eastern',['lemon','chickpeas'],{veg:1}),
 mk('lemtray','Lemony veg traybake','traybake',20,4,'Vegetarian','Beginner','Dinner','',['lemon','feta'],{veg:1,gf:1}),
 mk('greens','Spring greens & lemon','veg-box',16,2,'Vegan','Beginner','Lunch','',['lemon','spinach','peas'],{veg:1,vegan:1,gf:1,df:1}),
 mk('soup','Lemon orzo soup','orzo',20,4,'Vegetarian','Beginner','Dinner','Italian',['lemon','spinach'],{veg:1}),
];
const byId=id=>R.find(r=>r.id===id);
const meta=r=>`${r.min} min · Serves ${r.serves} · ${r.diet}`;

/* full recipes: amounts per serving */
const FULL={
 orzo:{title:'Creamy lemon orzo with peas',chips:['20 min','Beginner','520 kcal','Vegetarian'],sticker:'New this week',
  desc:'Silky orzo with lemon, peas and parmesan. One pot, on the table in 20 minutes, a weeknight hero.',
  hint:'psst – already got the lemons? tick “I have it” in the next step',
  ing:[['orzo','orzo','Orzo pasta',75,'g','Pantry'],['peas','frozen peas','Frozen peas',50,'g','Dairy & chilled'],['lemon','lemon (zest + juice)','Lemon',.25,'','Fresh produce'],
   ['garlic','garlic cloves','Garlic cloves',.5,'','Fresh produce'],['stock','vegetable stock','Vegetable stock',200,'ml','Pantry'],['parmesan','parmesan','Parmesan',10,'g','Dairy & chilled'],
   ['spinach','baby spinach','Baby spinach',25,'g','Fresh produce'],['creme','crème fraîche','Crème fraîche',.5,'tbsp','Dairy & chilled'],['oil','olive oil','Olive oil','1 tbsp','','Pantry']],
  pantry:'salt, pepper',
  steps:[['Soften the garlic','Warm the oil in a wide pan. Add the sliced garlic and cook for 1 minute, until fragrant but not brown.',['oil','garlic']],
   ['Toast and simmer the orzo','Stir in the orzo for 30 seconds, then add the stock a ladle at a time. Simmer for 10 minutes, stirring now and then.',['orzo','stock']],
   ['Add the peas and spinach','Tip in the peas and spinach for the last 2 minutes, until the spinach wilts.',['peas','spinach']],
   ['Finish with lemon','Take off the heat. Stir through the crème fraîche, parmesan, lemon zest and juice. Season and serve.',['creme','parmesan','lemon']]],
  nut:[['520','kcal'],['18 g','protein'],['74 g','carbs'],['16 g','fat'],['6 g','fibre'],['1.2 g','salt']]},
 tacos:{title:'Crispy fish tacos',chips:['20 min','Confident','610 kcal','Fish'],sticker:'',
  desc:'Golden fish, crunchy red cabbage and lime in warm corn tortillas. Everyone builds their own.',
  hint:'psst – kids love squeezing the limes',
  ing:[['tortillas','corn tortillas','Corn tortillas',2,'','Pantry'],['fish','white fish fillets','White fish fillets',100,'g','Dairy & chilled'],['limes','limes','Limes',.5,'','Fresh produce'],
   ['coriander','coriander','Coriander','1 bunch','','Fresh produce'],['cabbage','red cabbage','Red cabbage','¼ head','','Fresh produce']],
  pantry:'flour, oil, salt',
  steps:[['Make the slaw','Shred the cabbage finely and toss with the juice of one lime and a pinch of salt.',['cabbage','limes']],
   ['Coat the fish','Cut the fish into strips and dust with seasoned flour.',['fish']],
   ['Fry until golden','Fry in a little oil for 2–3 minutes a side, until crisp and cooked through.',[]],
   ['Build the tacos','Warm the tortillas, pile in slaw and fish, finish with coriander and lime wedges.',['tortillas','coriander']]],
  nut:[['610','kcal'],['34 g','protein'],['62 g','carbs'],['22 g','fat'],['9 g','fibre'],['1.4 g','salt']]}
};
/* the rest of this season's recipes (amounts per serving) */
const PR='Fresh produce',PA='Pantry',DC='Dairy & chilled';
const F2=(title,chips,desc,hint,ing,pantry,steps,nut)=>({title,chips,sticker:'',desc,hint,ing,pantry,steps,nut:nut.map((v,i)=>[v,['kcal','protein','carbs','fat','fibre','salt'][i]])});
Object.assign(FULL,{
 bowl:F2('Herby green grain bowl',['15 min','Beginner','480 kcal','Vegan'],'Nutty bulgur, crunchy cucumber and a lemony tahini dressing. Lunch that keeps you going all afternoon.','psst – make double, it keeps for two days in the fridge',
  [['bulgur','bulgur wheat','Bulgur wheat',60,'g',PA],['chickpeas','chickpeas (drained)','Chickpeas',120,'g',PA],['cucumber','cucumber','Cucumber',.25,'',PR],['herbs','parsley and mint','Parsley & mint','1 bunch','',PR],['lemon','lemon (zest + juice)','Lemon',.5,'',PR],['spinach','baby spinach','Baby spinach',30,'g',PR],['tahini','tahini','Tahini',1,'tbsp',PA]],'olive oil, salt, pepper',
  [['Soak the bulgur','Pour boiling water over the bulgur, cover and leave for 10 minutes until soft.',['bulgur']],['Make the dressing','Whisk the tahini with the lemon juice, a splash of water and a pinch of salt until smooth.',['tahini','lemon']],['Chop and rinse','Dice the cucumber, chop the herbs and rinse the chickpeas.',['cucumber','herbs','chickpeas']],['Build the bowls','Fluff the bulgur, fold in the herbs, top with spinach, chickpeas and cucumber, then drizzle with the dressing.',['spinach']]],
  ['480','17 g','62 g','18 g','13 g','0.6 g']),
 traybake:F2('Market veg traybake',['35 min','Beginner','430 kcal','Vegetarian'],'Sweet potato, peppers and courgette roasted until sticky, finished with salty feta. One tray, almost no washing up.','psst – any veg from the bottom of the fridge works here',
  [['potato','sweet potato','Sweet potatoes',150,'g',PR],['pepper','red pepper','Red peppers',.5,'',PR],['onion','red onion','Red onions',.5,'',PR],['courgette','courgette','Courgettes',.5,'',PR],['paprika','smoked paprika','Smoked paprika',.5,'tsp',PA],['feta','feta','Feta',50,'g',DC]],'olive oil, salt',
  [['Heat the oven','Heat the oven to 220 °C (200 °C fan). Cut the sweet potato, pepper, onion and courgette into chunks.',['potato','pepper','onion','courgette']],['Roast','Toss with oil, paprika and salt on a big tray. Roast for 25 minutes, turning once.',['paprika']],['Add the feta','Crumble over the feta and roast for 5 minutes more, until golden at the edges.',['feta']],['Serve','Scatter with any herbs you have and serve straight from the tray.',[]]],
  ['430','14 g','48 g','20 g','10 g','1.3 g']),
 chilli:F2('Veggie chilli',['40 min','Confident','510 kcal','Vegan'],'Smoky beans, sweet peppers and warm spices, simmered until thick. Even better the next day.','psst – a square of dark chocolate at the end makes it extra rich',
  [['beans','kidney beans (drained)','Kidney beans',120,'g',PA],['tomatoes','chopped tomatoes','Chopped tomatoes',100,'g',PA],['onion','onion','Onions',.5,'',PR],['garlic','garlic cloves','Garlic cloves',.5,'',PR],['pepper','red pepper','Red peppers',.5,'',PR],['cumin','ground cumin','Ground cumin',.5,'tsp',PA],['flakes','chilli flakes','Chilli flakes',.25,'tsp',PA],['rice','long-grain rice','Long-grain rice',70,'g',PA]],'olive oil, salt',
  [['Soften the veg','Chop the onion, pepper and garlic and cook in a little oil for 5 minutes.',['onion','pepper','garlic']],['Toast the spices','Stir in the cumin and chilli flakes for 1 minute, until fragrant.',['cumin','flakes']],['Simmer','Add the tomatoes and beans with a splash of water, then simmer for 25 minutes until thick.',['tomatoes','beans']],['Cook the rice','Meanwhile cook the rice for 12 minutes, drain and serve with the chilli.',['rice']]],
  ['510','19 g','86 g','8 g','17 g','1.1 g']),
 pie:F2('Winter pie, no fuss',['45 min',"Chef's challenge",'620 kcal','Vegetarian'],'Leeks, mushrooms and carrots in a creamy thyme sauce under a golden puff-pastry lid. Sunday dinner on a weeknight.','psst – score the pastry in a criss-cross for extra crunch',
  [['pastry','puff pastry','Puff pastry',.25,'sheet',DC],['leek','leek','Leeks',.5,'',PR],['mushrooms','mushrooms','Mushrooms',100,'g',PR],['carrot','carrot','Carrots',.5,'',PR],['creme','crème fraîche','Crème fraîche',1,'tbsp',DC],['thyme','thyme','Thyme','½ bunch','',PR],['egg','egg (for brushing)','Eggs',.25,'',DC]],'flour, butter, salt, pepper',
  [['Cook the filling','Slice the leek, carrot and mushrooms and soften in a little butter for 10 minutes.',['leek','carrot','mushrooms']],['Make it creamy','Stir in a spoon of flour, then the crème fraîche, thyme leaves and a splash of water. Simmer for 3 minutes.',['creme','thyme']],['Top with pastry','Spoon into a pie dish, lay the pastry over the top and brush with beaten egg.',['pastry','egg']],['Bake','Bake at 200 °C for 25 minutes, until puffed and golden.',[]]],
  ['620','14 g','52 g','38 g','7 g','1.2 g']),
 miso:F2('Miso noodle soup',['20 min','Beginner','390 kcal','Vegetarian'],'Silky udon in a ginger miso broth with tofu and greens. A warm hug in a bowl.','psst – never boil the miso, it loses its flavour',
  [['noodles','udon noodles','Udon noodles',100,'g',PA],['miso','white miso paste','Miso paste',1,'tbsp',DC],['tofu','firm tofu','Firm tofu',75,'g',DC],['spinach','baby spinach','Baby spinach',30,'g',PR],['onions','spring onions','Spring onions',.5,'',PR],['ginger','fresh ginger','Ginger','1 thumb','',PR],['stock','vegetable stock','Vegetable stock',300,'ml',PA],['soy','soy sauce','Soy sauce',1,'tsp',PA]],'sesame oil (optional)',
  [['Warm the broth','Bring the stock to a simmer with the grated ginger for 5 minutes.',['stock','ginger']],['Cook the noodles','Add the noodles and cubed tofu and simmer for 3 minutes.',['noodles','tofu']],['Stir in the miso','Take off the heat and stir in the miso and soy sauce – don’t let it boil again.',['miso','soy']],['Finish','Wilt in the spinach, then top with sliced spring onions.',['spinach','onions']]],
  ['390','18 g','58 g','9 g','5 g','2.4 g']),
 orzobake:F2('One-pan orzo bake',['30 min','Beginner','540 kcal','Vegetarian'],'Orzo, cherry tomatoes and feta baked together until bubbling. Stir, bake, done.','psst – a handful of olives makes it feel like a holiday',
  [['orzo','orzo','Orzo pasta',75,'g',PA],['tomatoes','cherry tomatoes','Cherry tomatoes',100,'g',PR],['spinach','baby spinach','Baby spinach',30,'g',PR],['feta','feta','Feta',40,'g',DC],['garlic','garlic cloves','Garlic cloves',.5,'',PR],['stock','vegetable stock','Vegetable stock',200,'ml',PA],['oregano','dried oregano','Dried oregano',.5,'tsp',PA]],'olive oil, salt, pepper',
  [['Heat the oven','Heat the oven to 200 °C. Halve the tomatoes and slice the garlic.',['tomatoes','garlic']],['Mix in the dish','Stir the orzo, stock, tomatoes, garlic and oregano together in a baking dish.',['orzo','stock','oregano']],['Bake','Crumble over the feta and bake for 20 minutes, until the orzo is tender.',['feta']],['Fold in the spinach','Stir through the spinach until it wilts and serve.',['spinach']]],
  ['540','20 g','78 g','15 g','6 g','1.6 g']),
 risotto:F2('Lemon & pea risotto',['20 min','Confident','520 kcal','Vegetarian'],'Creamy, bright and green. Patience and a wooden spoon are all it takes.','psst – keep the stock hot in a second pan, it cooks faster',
  [['rice','risotto rice','Risotto rice',75,'g',PA],['peas','frozen peas','Frozen peas',60,'g',DC],['lemon','lemon (zest + juice)','Lemon',.25,'',PR],['shallot','shallot','Shallots',.5,'',PR],['stock','vegetable stock','Vegetable stock',250,'ml',PA],['parmesan','parmesan','Parmesan',15,'g',DC]],'butter, olive oil, salt, pepper',
  [['Soften the shallot','Chop the shallot and cook in a little oil for 2 minutes.',['shallot']],['Toast and stir','Stir in the rice for 1 minute, then add the hot stock a ladle at a time, stirring, for 16 minutes.',['rice','stock']],['Add the peas','Stir in the peas for the last 3 minutes.',['peas']],['Finish with lemon','Off the heat, beat in the parmesan, lemon zest and juice and a knob of butter.',['parmesan','lemon']]],
  ['520','16 g','84 g','12 g','6 g','0.9 g']),
 couscous:F2('Herby lemon couscous',['12 min','Beginner','450 kcal','Vegetarian'],'Fluffy couscous with chickpeas, tomatoes, feta and lots of parsley. Ready before the kettle has cooled.','psst – it travels well in a lunchbox',
  [['couscous','couscous','Couscous',70,'g',PA],['chickpeas','chickpeas (drained)','Chickpeas',80,'g',PA],['feta','feta','Feta',30,'g',DC],['lemon','lemon (zest + juice)','Lemon',.25,'',PR],['tomatoes','cherry tomatoes','Cherry tomatoes',60,'g',PR],['parsley','parsley','Parsley','½ bunch','',PR],['stock','hot vegetable stock','Vegetable stock',120,'ml',PA]],'olive oil, salt',
  [['Soak the couscous','Pour the hot stock over the couscous, cover and leave for 5 minutes.',['couscous','stock']],['Chop','Halve the tomatoes, chop the parsley and rinse the chickpeas.',['tomatoes','parsley','chickpeas']],['Mix','Fluff the couscous with a fork and fold everything in with the lemon zest, juice and a little oil.',['lemon']],['Top','Crumble over the feta and serve warm or cold.',['feta']]],
  ['450','18 g','60 g','14 g','8 g','1.4 g']),
 flatbreads:F2('Lemon feta flatbreads',['15 min','Beginner','410 kcal','Vegetarian'],'Warm flatbreads, whipped lemon feta and peppery rocket. Fast, fresh and made for sharing.','psst – the whipped feta is great as a dip too',
  [['bread','flatbreads','Flatbreads',1,'',PA],['feta','feta','Feta',40,'g',DC],['lemon','lemon (zest + juice)','Lemon',.25,'',PR],['rocket','rocket','Rocket',20,'g',PR],['tomatoes','cherry tomatoes','Cherry tomatoes',60,'g',PR],['onion','red onion','Red onions',.25,'',PR]],'olive oil, pepper',
  [['Warm the flatbreads','Toast the flatbreads in a hot dry pan for 1 minute a side.',['bread']],['Whip the feta','Mash the feta with the lemon zest, juice and a splash of oil until creamy.',['feta','lemon']],['Slice','Thinly slice the onion and halve the tomatoes.',['onion','tomatoes']],['Build','Spread with the feta and top with rocket, tomatoes and onion.',['rocket']]],
  ['410','15 g','46 g','18 g','4 g','2.0 g']),
 lemtacos:F2('Charred lemon tacos',['18 min','Beginner','420 kcal','Vegetarian'],'Charred courgette and sweetcorn with a zingy lemon crema. Taco night, no meat needed.','psst – let the veg get properly dark in the pan, that’s the flavour',
  [['tortillas','corn tortillas','Corn tortillas',2,'',PA],['courgette','courgette','Courgettes',.5,'',PR],['corn','sweetcorn','Sweetcorn',60,'g',PA],['lemon','lemon (zest + juice)','Lemon',.25,'',PR],['cream','sour cream','Sour cream',1,'tbsp',DC],['coriander','coriander','Coriander','½ bunch','',PR]],'olive oil, salt',
  [['Char the veg','Cut the courgette into strips and char with the sweetcorn in a hot pan for 6 minutes.',['courgette','corn']],['Lemon crema','Mix the sour cream with the lemon zest and a squeeze of juice.',['cream','lemon']],['Warm the tortillas','Warm the tortillas in the same pan, 30 seconds a side.',['tortillas']],['Build','Fill with the veg, spoon over the crema and finish with coriander.',['coriander']]],
  ['420','12 g','58 g','15 g','9 g','0.8 g']),
 lembowl:F2('Lemon herb grain bowl',['15 min','Beginner','560 kcal','Vegetarian'],'Quinoa, chickpeas and golden halloumi with fresh mint and lemon. Big flavour, little effort.','psst – fry the halloumi last so it’s still squeaky',
  [['quinoa','quinoa','Quinoa',60,'g',PA],['chickpeas','chickpeas (drained)','Chickpeas',100,'g',PA],['lemon','lemon (zest + juice)','Lemon',.5,'',PR],['halloumi','halloumi','Halloumi',50,'g',DC],['cucumber','cucumber','Cucumber',.25,'',PR],['mint','mint','Mint','½ bunch','',PR]],'olive oil, salt',
  [['Cook the quinoa','Simmer the quinoa for 12 minutes, then drain.',['quinoa']],['Fry the halloumi','Slice the halloumi and fry for 2 minutes a side.',['halloumi']],['Dress','Toss the quinoa and chickpeas with lemon juice, oil and chopped mint.',['chickpeas','lemon','mint']],['Serve','Top with cucumber and the halloumi.',['cucumber']]],
  ['560','26 g','52 g','26 g','9 g','2.1 g']),
 lemtray:F2('Lemony veg traybake',['20 min','Beginner','400 kcal','Vegetarian'],'Crispy new potatoes, broccoli and roasted lemon with crumbled feta. Bright and very easy.','psst – squeeze the roasted lemon over at the end, it’s sweeter',
  [['potatoes','new potatoes','New potatoes',150,'g',PR],['broccoli','broccoli','Broccoli',100,'g',PR],['onion','red onion','Red onions',.5,'',PR],['lemon','lemon','Lemon',.25,'',PR],['feta','feta','Feta',40,'g',DC]],'olive oil, salt',
  [['Heat the oven','Heat the oven to 220 °C. Halve the potatoes and cut the broccoli into florets.',['potatoes','broccoli']],['Roast','Roast the potatoes and onion with oil and lemon slices for 12 minutes.',['onion','lemon']],['Add the broccoli','Add the broccoli and roast for 6 minutes more.',[]],['Finish','Crumble over the feta and squeeze over the roasted lemon.',['feta']]],
  ['400','15 g','44 g','18 g','8 g','1.2 g']),
 greens:F2('Spring greens & lemon',['16 min','Beginner','360 kcal','Vegan'],'Tenderstem, peas and spinach tossed with butter beans, garlic and lemon. Green, quick and filling.','psst – toast the almonds in a dry pan first',
  [['broccoli','tenderstem broccoli','Tenderstem broccoli',80,'g',PR],['peas','frozen peas','Frozen peas',60,'g',DC],['spinach','baby spinach','Baby spinach',50,'g',PR],['beans','butter beans (drained)','Butter beans',100,'g',PA],['garlic','garlic cloves','Garlic cloves',.5,'',PR],['lemon','lemon (zest + juice)','Lemon',.25,'',PR],['almonds','flaked almonds','Flaked almonds',15,'g',PA]],'olive oil, salt',
  [['Blanch','Blanch the broccoli and peas for 3 minutes, then drain.',['broccoli','peas']],['Garlic','Warm the sliced garlic in oil for 1 minute.',['garlic']],['Toss','Add the beans, greens and spinach and toss until hot and wilted.',['beans','spinach']],['Finish','Squeeze over the lemon and scatter with almonds.',['lemon','almonds']]],
  ['360','17 g','32 g','17 g','13 g','0.4 g']),
 soup:F2('Lemon orzo soup',['20 min','Beginner','330 kcal','Vegetarian'],'A light broth with little orzo pasta, vegetables and lemon. Simple, soothing, ready in 20.','psst – a spoon of pesto on top is never a bad idea',
  [['orzo','orzo','Orzo pasta',40,'g',PA],['stock','vegetable stock','Vegetable stock',350,'ml',PA],['carrot','carrot','Carrots',.5,'',PR],['celery','celery stick','Celery sticks',.5,'',PR],['lemon','lemon (juice)','Lemon',.25,'',PR],['spinach','baby spinach','Baby spinach',25,'g',PR],['parmesan','parmesan','Parmesan',10,'g',DC]],'olive oil, salt, pepper',
  [['Soften the veg','Dice the carrot and celery and soften in a little oil for 5 minutes.',['carrot','celery']],['Simmer','Add the stock and orzo and simmer for 9 minutes.',['stock','orzo']],['Wilt','Stir in the spinach for 1 minute.',['spinach']],['Finish','Add the lemon juice and serve with parmesan.',['lemon','parmesan']]],
  ['330','13 g','48 g','9 g','5 g','1.9 g'])});

/* ---------- 24 more recipes (amounts per serving). Photos: img/recipes/<id>.jpg ---------- */
const MF='Meat & fish',FZ='Frozen',BK='Bakery',SP='Spices & sauces';
const AISLES=['Fresh produce','Meat & fish','Dairy & chilled','Frozen','Bakery','Pantry','Spices & sauces'];
function add(id,title,min,serves,diet,skill,meal,cuisine,tags,flags,kcal,desc,hint,ing,pantry,steps,nut){
 R.push(mk(id,title,'recipes/'+id,min,serves,diet,skill,meal,cuisine,tags,flags));
 FULL[id]=F2(title,[min+' min',skill,kcal+' kcal',diet],desc,hint,ing,pantry,steps,[String(kcal),...nut])}

// breakfast
add('shakshuka','Shakshuka with feta',25,2,'Vegetarian','Beginner','Breakfast','Middle Eastern',['egg','tomato','feta'],{veg:1,gf:1},390,
 'Eggs gently cooked in a spiced pepper and tomato sauce, finished with crumbled feta. Breakfast that feels like the weekend.','psst – bring bread for dipping, it’s the best part',
 [['onion','onion','Onions',.5,'',PR],['pepper','red pepper','Red peppers',.5,'',PR],['garlic','garlic cloves','Garlic cloves',.5,'',PR],['tomatoes','chopped tomatoes','Chopped tomatoes',200,'g',PA],['cumin','ground cumin','Ground cumin',.5,'tsp',SP],['paprika','smoked paprika','Smoked paprika',.5,'tsp',SP],['eggs','eggs','Eggs',2,'',DC],['feta','feta','Feta',30,'g',DC]],'olive oil, salt, pepper',
 [['Soften the veg','Slice the onion and pepper and cook in a little oil for 8 minutes.',['onion','pepper']],['Spice it','Stir in the garlic, cumin and paprika for 1 minute, then add the tomatoes and simmer for 5 minutes.',['garlic','cumin','paprika','tomatoes']],['Add the eggs','Make little wells, crack in the eggs, cover and cook for 6 minutes until the whites are set.',['eggs']],['Finish','Crumble over the feta and serve straight from the pan.',['feta']]],
 ['22 g','20 g','24 g','6 g','1.6 g']);
add('oats','Overnight oats with berries',5,1,'Vegetarian','Beginner','Breakfast','',[],{veg:1},380,
 'Creamy oats soaked overnight with yoghurt and topped with berries. Two minutes tonight, breakfast is ready tomorrow.','psst – make three jars on Sunday and the week is sorted',
 [['oats','rolled oats','Rolled oats',50,'g',PA],['seeds','chia seeds','Chia seeds',1,'tbsp',PA],['yoghurt','Greek yoghurt','Greek yoghurt',100,'g',DC],['milk','milk','Milk',80,'ml',DC],['berries','frozen berries','Frozen berries',80,'g',FZ],['honey','honey','Honey',1,'tsp',PA]],'a pinch of cinnamon',
 [['Mix','Stir the oats, chia seeds, yoghurt and milk together in a jar.',['oats','seeds','yoghurt','milk']],['Chill','Cover and leave in the fridge overnight, or at least 4 hours.',[]],['Top','In the morning, spoon the berries over the top.',['berries']],['Sweeten','Drizzle with honey and add a pinch of cinnamon.',['honey']]],
 ['18 g','52 g','10 g','8 g','0.2 g']);
add('pancakes','Banana oat pancakes',20,4,'Vegetarian','Beginner','Breakfast','',['egg'],{veg:1,family:1},340,
 'Fluffy pancakes made from banana, oats and eggs. No added sugar, and kids love flipping them.','psst – the riper the banana, the sweeter the pancake',
 [['bananas','ripe banana','Bananas',.5,'',PR],['oats','rolled oats','Rolled oats',40,'g',PA],['eggs','egg','Eggs',1,'',DC],['milk','milk','Milk',50,'ml',DC],['baking','baking powder','Baking powder',.25,'tsp',PA],['yoghurt','Greek yoghurt','Greek yoghurt',50,'g',DC],['berries','frozen berries','Frozen berries',40,'g',FZ]],'butter',
 [['Blend the batter','Blend the banana, oats, egg, milk and baking powder until smooth, then rest for 5 minutes.',['bananas','oats','eggs','milk','baking']],['Fry','Fry small pancakes in a little butter for 2 minutes a side.',[]],['Keep warm','Stack them under a clean tea towel while you cook the rest.',[]],['Serve','Top with yoghurt and berries.',['yoghurt','berries']]],
 ['14 g','46 g','11 g','5 g','0.5 g']);
add('tofuscramble','Turmeric tofu scramble',15,2,'Vegan','Beginner','Breakfast','',['spinach','tomato'],{veg:1,vegan:1,gf:1,df:1},260,
 'Golden, savoury and full of protein. A plant-based take on scrambled eggs, ready in 15.','psst – a pinch of black salt makes it taste just like egg',
 [['tofu','firm tofu','Firm tofu',150,'g',DC],['turmeric','ground turmeric','Ground turmeric',.5,'tsp',SP],['tomatoes','cherry tomatoes','Cherry tomatoes',60,'g',PR],['spinach','baby spinach','Baby spinach',40,'g',PR],['onions','spring onions','Spring onions',.5,'',PR]],'olive oil, salt, pepper',
 [['Crumble the tofu','Crumble the tofu into a hot pan with a little oil and fry for 4 minutes.',['tofu']],['Season','Stir in the turmeric, salt, pepper and the halved tomatoes.',['turmeric','tomatoes']],['Wilt the spinach','Add the spinach and sliced spring onions and stir for 1 minute.',['spinach','onions']],['Serve','Serve straight away, with toast if you like.',[]]],
 ['20 g','9 g','15 g','4 g','0.6 g']);
add('huevos','Huevos rancheros',25,2,'Vegetarian','Confident','Breakfast','Mexican',['egg','tomato'],{veg:1,gf:1},520,
 'Crispy corn tortillas, smoky beans, fried eggs and fresh salsa. A big, bright Mexican breakfast.','psst – keep the yolks runny, they’re the sauce',
 [['tortillas','corn tortillas','Corn tortillas',2,'',PA],['beans','black beans (drained)','Black beans',100,'g',PA],['eggs','eggs','Eggs',2,'',DC],['tomatoes','tomatoes','Tomatoes',80,'g',PR],['onion','red onion','Red onions',.25,'',PR],['avocado','avocado','Avocados',.5,'',PR],['lime','lime','Limes',.25,'',PR],['cumin','ground cumin','Ground cumin',.25,'tsp',SP]],'olive oil, salt',
 [['Make the salsa','Dice the tomatoes and onion and mix with the lime juice and a pinch of salt.',['tomatoes','onion','lime']],['Warm the beans','Heat the beans with the cumin and a splash of water for 5 minutes, then mash lightly.',['beans','cumin']],['Crisp the tortillas','Fry the tortillas in a little oil for 1 minute a side.',['tortillas']],['Fry the eggs and build','Fry the eggs, then layer tortillas, beans, eggs, salsa and sliced avocado.',['eggs','avocado']]],
 ['24 g','44 g','27 g','14 g','1.3 g']);
// snacks
add('hummus','Lemon hummus & crunchy veg',10,4,'Vegan','Beginner','Snack','Middle Eastern',['chickpeas','lemon'],{veg:1,vegan:1,gf:1,df:1},210,
 'Silky homemade hummus with plenty of lemon, served with crunchy veg for dipping.','psst – ice-cold water makes it extra smooth',
 [['chickpeas','chickpeas (drained)','Chickpeas',60,'g',PA],['tahini','tahini','Tahini',1,'tbsp',PA],['lemon','lemon (juice)','Lemon',.25,'',PR],['garlic','garlic clove','Garlic cloves',.25,'',PR],['carrots','carrot','Carrots',.5,'',PR],['cucumber','cucumber','Cucumber',.25,'',PR],['pepper','red pepper','Red peppers',.25,'',PR]],'olive oil, salt',
 [['Blend','Blend the chickpeas, tahini, lemon juice, garlic and a pinch of salt for 1 minute.',['chickpeas','tahini','lemon','garlic']],['Loosen','Add ice-cold water a spoon at a time until it’s silky.',[]],['Cut the veg','Cut the carrot, cucumber and pepper into sticks.',['carrots','cucumber','pepper']],['Serve','Swirl into a bowl, drizzle with oil and dip.',[]]],
 ['8 g','20 g','11 g','7 g','0.4 g']);
add('quesadilla','Spinach & cheese quesadillas',15,2,'Vegetarian','Beginner','Snack','Mexican',['spinach'],{veg:1,family:1},430,
 'Crispy tortillas filled with melty cheese and spinach. Cut into wedges and share.','psst – press them down with a spatula for extra crunch',
 [['tortillas','flour tortillas','Flour tortillas',2,'',BK],['cheese','grated cheddar','Grated cheddar',50,'g',DC],['spinach','baby spinach','Baby spinach',30,'g',PR],['onions','spring onions','Spring onions',.5,'',PR],['cream','sour cream','Sour cream',1,'tbsp',DC]],'pepper',
 [['Fill','Scatter the cheese, spinach and sliced spring onions over one tortilla and top with the second.',['tortillas','cheese','spinach','onions']],['Fry','Cook in a dry pan for 3 minutes a side, until golden and melted.',[]],['Cut','Rest for 1 minute, then cut into wedges.',[]],['Serve','Serve with sour cream for dipping.',['cream']]],
 ['19 g','38 g','22 g','3 g','1.5 g']);
add('bruschetta','Tomato bruschetta',10,4,'Vegan','Beginner','Snack','Italian',['tomato'],{veg:1,vegan:1,df:1},160,
 'Toasted sourdough rubbed with garlic and piled with juicy tomatoes and basil.','psst – salt the tomatoes first and let them sit for 5 minutes',
 [['bread','sourdough bread','Sourdough bread',1,'slice',BK],['tomatoes','ripe tomatoes','Tomatoes',80,'g',PR],['garlic','garlic clove','Garlic cloves',.25,'',PR],['basil','basil','Basil','a few leaves','',PR]],'olive oil, salt',
 [['Prep the tomatoes','Dice the tomatoes, toss with salt and oil and leave for 5 minutes.',['tomatoes']],['Toast','Toast the bread until golden.',['bread']],['Rub','Rub each slice with the cut side of a garlic clove.',['garlic']],['Top','Pile on the tomatoes and tear over the basil.',['basil']]],
 ['5 g','24 g','5 g','2 g','0.6 g']);
// lunch
add('salmonbowl','Teriyaki salmon rice bowl',25,2,'Fish','Beginner','Lunch','Asian',['salmon'],{df:1},590,
 'Sticky glazed salmon on rice with crunchy cucumber and edamame. A takeaway favourite, made at home.','psst – rest the salmon for a minute and it flakes perfectly',
 [['salmon','salmon fillet','Salmon fillets',1,'',MF],['rice','sushi rice','Sushi rice',70,'g',PA],['soy','soy sauce','Soy sauce',1,'tbsp',SP],['honey','honey','Honey',1,'tsp',PA],['ginger','fresh ginger','Ginger','a little','',PR],['edamame','frozen edamame','Frozen edamame',50,'g',FZ],['cucumber','cucumber','Cucumber',.25,'',PR],['sesame','sesame seeds','Sesame seeds',1,'tsp',PA]],'oil',
 [['Cook the rice','Rinse the rice and simmer for 12 minutes, then leave it covered.',['rice']],['Make the glaze','Mix the soy sauce, honey and grated ginger.',['soy','honey','ginger']],['Cook the salmon','Fry the salmon skin-side down for 4 minutes, flip, add the glaze and cook for 2 minutes more.',['salmon']],['Build the bowls','Top the rice with the salmon, edamame and sliced cucumber, then scatter with sesame.',['edamame','cucumber','sesame']]],
 ['36 g','62 g','20 g','4 g','2.2 g']);
add('caesar','Chicken Caesar salad',20,2,'Chicken','Beginner','Lunch','',['chicken'],{},470,
 'Crisp lettuce, juicy chicken, crunchy croutons and a creamy, lemony dressing.','psst – yesterday’s bread makes the best croutons',
 [['chicken','chicken breast','Chicken breasts',1,'',MF],['lettuce','romaine lettuce','Romaine lettuce',.5,'',PR],['bread','sourdough bread','Sourdough bread',1,'slice',BK],['parmesan','parmesan','Parmesan',15,'g',DC],['yoghurt','Greek yoghurt','Greek yoghurt',2,'tbsp',DC],['lemon','lemon (juice)','Lemon',.25,'',PR],['mustard','Dijon mustard','Dijon mustard',.5,'tsp',SP]],'olive oil, salt, pepper',
 [['Cook the chicken','Season the chicken and fry for 6 minutes a side until cooked through. Rest, then slice.',['chicken']],['Make croutons','Tear the bread into chunks and fry in a little oil until crisp.',['bread']],['Mix the dressing','Whisk the yoghurt, lemon juice, mustard and half the parmesan.',['yoghurt','lemon','mustard','parmesan']],['Toss','Toss the lettuce with the dressing and top with chicken, croutons and the rest of the parmesan.',['lettuce']]],
 ['42 g','20 g','24 g','4 g','1.4 g']);
add('falafel','Baked falafel wraps',30,4,'Vegan','Confident','Lunch','Middle Eastern',['chickpeas','lemon'],{veg:1,vegan:1,df:1},480,
 'Herby baked falafel tucked into warm wraps with crunchy lettuce and lemony tahini.','psst – chill the mix for 10 minutes if it’s too soft to shape',
 [['chickpeas','chickpeas (drained)','Chickpeas',100,'g',PA],['parsley','parsley','Parsley','a handful','',PR],['garlic','garlic clove','Garlic cloves',.25,'',PR],['cumin','ground cumin','Ground cumin',.5,'tsp',SP],['flour','plain flour','Plain flour',1,'tbsp',PA],['wraps','flatbread','Flatbreads',1,'',BK],['tahini','tahini','Tahini',1,'tbsp',PA],['lemon','lemon (juice)','Lemon',.25,'',PR],['lettuce','romaine lettuce','Romaine lettuce',.25,'',PR]],'olive oil, salt',
 [['Blitz','Blitz the chickpeas, parsley, garlic, cumin and flour into a rough paste.',['chickpeas','parsley','garlic','cumin','flour']],['Shape and bake','Roll into small balls, flatten slightly and bake at 200 °C for 20 minutes, turning once.',[]],['Make the sauce','Whisk the tahini with the lemon juice and a splash of water.',['tahini','lemon']],['Wrap','Fill the warm flatbreads with lettuce, falafel and sauce.',['wraps','lettuce']]],
 ['17 g','62 g','17 g','12 g','1.0 g']);
add('minestrone','Winter minestrone',40,4,'Vegan','Beginner','Lunch','Italian',['tomato'],{veg:1,vegan:1,df:1,season:1},300,
 'A big pot of vegetables, beans and little pasta in a tomato broth. Even better the next day.','psst – it freezes beautifully, so make double',
 [['onion','onion','Onions',.5,'',PR],['carrot','carrot','Carrots',.5,'',PR],['celery','celery stick','Celery sticks',.5,'',PR],['tomatoes','chopped tomatoes','Chopped tomatoes',100,'g',PA],['stock','vegetable stock','Vegetable stock',300,'ml',PA],['pasta','small pasta','Small pasta',30,'g',PA],['beans','cannellini beans (drained)','Cannellini beans',80,'g',PA],['kale','kale','Kale',30,'g',PR]],'olive oil, salt, pepper',
 [['Soften the veg','Dice the onion, carrot and celery and cook gently in oil for 10 minutes.',['onion','carrot','celery']],['Simmer','Add the tomatoes and stock and simmer for 15 minutes.',['tomatoes','stock']],['Add pasta and beans','Stir in the pasta and beans and cook for 10 minutes more.',['pasta','beans']],['Finish','Stir through the kale for the last 2 minutes and season well.',['kale']]],
 ['12 g','48 g','6 g','11 g','1.3 g']);
// dinner
add('curry','Weeknight chicken curry',35,4,'Chicken','Beginner','Dinner','Indian',['chicken','tomato','spinach'],{family:1},560,
 'A mild, creamy tomato curry with tender chicken and spinach. Gentle enough for kids, easy to spice up.','psst – put fresh chilli on the table for the grown-ups',
 [['chicken','chicken thighs','Chicken thighs',150,'g',MF],['onion','onion','Onions',.5,'',PR],['garlic','garlic cloves','Garlic cloves',.5,'',PR],['ginger','fresh ginger','Ginger','a little','',PR],['paste','mild curry paste','Curry paste',1,'tbsp',SP],['tomatoes','chopped tomatoes','Chopped tomatoes',100,'g',PA],['yoghurt','Greek yoghurt','Greek yoghurt',2,'tbsp',DC],['spinach','baby spinach','Baby spinach',30,'g',PR],['rice','basmati rice','Basmati rice',70,'g',PA]],'oil, salt',
 [['Soften','Cook the chopped onion in oil for 6 minutes, then add the garlic, ginger and curry paste for 1 minute.',['onion','garlic','ginger','paste']],['Brown the chicken','Add the diced chicken and cook for 5 minutes until sealed.',['chicken']],['Simmer','Add the tomatoes and simmer for 15 minutes. Cook the rice alongside.',['tomatoes','rice']],['Finish','Stir in the yoghurt and spinach until the spinach wilts.',['yoghurt','spinach']]],
 ['37 g','62 g','16 g','4 g','1.5 g']);
add('dal','Red lentil dal with spinach',30,4,'Vegan','Beginner','Dinner','Indian',['spinach','lemon'],{veg:1,vegan:1,gf:1,df:1},480,
 'Comforting golden lentils with garlic, warm spices and a squeeze of lemon. Cheap, cosy and filling.','psst – fry extra garlic in oil and pour it over at the end',
 [['lentils','red lentils','Red lentils',70,'g',PA],['turmeric','ground turmeric','Ground turmeric',.5,'tsp',SP],['onion','onion','Onions',.5,'',PR],['garlic','garlic cloves','Garlic cloves',1,'',PR],['cumin','cumin seeds','Cumin seeds',.5,'tsp',SP],['coconut','coconut milk','Coconut milk',100,'ml',PA],['spinach','baby spinach','Baby spinach',40,'g',PR],['lemon','lemon (juice)','Lemon',.25,'',PR],['rice','basmati rice','Basmati rice',60,'g',PA]],'oil, salt',
 [['Simmer the lentils','Rinse the lentils and simmer with the turmeric and plenty of water for 20 minutes. Cook the rice alongside.',['lentils','turmeric','rice']],['Make the tarka','Fry the onion, garlic and cumin in oil for 6 minutes until golden.',['onion','garlic','cumin']],['Combine','Stir the onions and coconut milk into the lentils, then wilt in the spinach.',['coconut','spinach']],['Serve','Squeeze over the lemon and serve with the rice.',['lemon']]],
 ['18 g','70 g','14 g','12 g','0.8 g']);
add('paneer','Paneer tikka traybake',40,4,'Vegetarian','Confident','Dinner','Indian',['lemon'],{veg:1,gf:1},590,
 'Spiced yoghurt-marinated paneer roasted with peppers and onions until charred at the edges.','psst – marinate it in the morning for even more flavour',
 [['paneer','paneer','Paneer',80,'g',DC],['yoghurt','Greek yoghurt','Greek yoghurt',2,'tbsp',DC],['garam','garam masala','Garam masala',1,'tsp',SP],['lemon','lemon (juice)','Lemon',.25,'',PR],['pepper','red pepper','Red peppers',.5,'',PR],['onion','red onion','Red onions',.5,'',PR],['rice','basmati rice','Basmati rice',70,'g',PA],['coriander','coriander','Coriander','a handful','',PR]],'oil, salt',
 [['Marinate','Mix the yoghurt, garam masala, lemon juice and salt, then coat the cubed paneer.',['yoghurt','garam','lemon','paneer']],['Roast','Spread out with the pepper and onion on a tray and roast at 220 °C for 25 minutes.',['pepper','onion']],['Cook the rice','Meanwhile cook the rice for 12 minutes.',['rice']],['Serve','Scatter with coriander and serve with the rice.',['coriander']]],
 ['24 g','60 g','27 g','5 g','1.2 g']);
add('chana','Chana masala',25,4,'Vegan','Beginner','Dinner','Indian',['chickpeas','tomato'],{veg:1,vegan:1,gf:1,df:1},470,
 'Chickpeas in a rich, tangy tomato and onion sauce. A store-cupboard hero.','psst – mash a few chickpeas to thicken the sauce',
 [['onion','onion','Onions',.5,'',PR],['garlic','garlic cloves','Garlic cloves',.5,'',PR],['ginger','fresh ginger','Ginger','a little','',PR],['garam','garam masala','Garam masala',.5,'tsp',SP],['cumin','ground cumin','Ground cumin',.5,'tsp',SP],['tomatoes','chopped tomatoes','Chopped tomatoes',100,'g',PA],['chickpeas','chickpeas (drained)','Chickpeas',120,'g',PA],['rice','basmati rice','Basmati rice',60,'g',PA],['coriander','coriander','Coriander','a handful','',PR]],'oil, salt',
 [['Fry the base','Cook the onion in oil for 6 minutes, then add the garlic, ginger and spices for 1 minute.',['onion','garlic','ginger','garam','cumin']],['Simmer','Add the tomatoes and chickpeas and simmer for 12 minutes.',['tomatoes','chickpeas']],['Cook the rice','Meanwhile cook the rice for 12 minutes.',['rice']],['Serve','Top with coriander and serve.',['coriander']]],
 ['16 g','80 g','9 g','14 g','0.9 g']);
add('stirfry','Ginger beef stir-fry',20,2,'Beef','Confident','Dinner','Asian',[],{df:1},560,
 'Tender strips of beef with crisp veg in a glossy ginger and soy sauce, tossed with noodles.','psst – get the pan really hot before the beef goes in',
 [['beef','beef steak','Beef steak',120,'g',MF],['noodles','egg noodles','Egg noodles',80,'g',PA],['broccoli','broccoli','Broccoli',80,'g',PR],['pepper','red pepper','Red peppers',.5,'',PR],['ginger','fresh ginger','Ginger','a thumb','',PR],['garlic','garlic cloves','Garlic cloves',.5,'',PR],['soy','soy sauce','Soy sauce',1.5,'tbsp',SP],['honey','honey','Honey',1,'tsp',PA]],'oil',
 [['Prep','Slice the beef thinly and cut the broccoli and pepper into bite-size pieces.',['beef','broccoli','pepper']],['Cook the noodles','Cook the noodles for 4 minutes, then drain.',['noodles']],['Sear the beef','Stir-fry the beef in a very hot pan for 2 minutes, then lift it out.',[]],['Toss it all','Stir-fry the veg with the garlic and ginger for 3 minutes, then add the soy sauce, honey, beef and noodles and toss.',['ginger','garlic','soy','honey']]],
 ['36 g','64 g','16 g','5 g','2.3 g']);
add('padthai','Prawn pad thai',25,2,'Fish','Confident','Dinner','Asian',['egg'],{gf:1,df:1},520,
 'Rice noodles with prawns, egg and crunchy peanuts in a sweet, sour and salty sauce.','psst – chop everything before you start, it cooks fast',
 [['noodles','rice noodles','Rice noodles',75,'g',PA],['prawns','king prawns','King prawns',100,'g',MF],['eggs','egg','Eggs',1,'',DC],['sauce','fish sauce','Fish sauce',1,'tbsp',SP],['sugar','brown sugar','Brown sugar',1,'tsp',PA],['lime','lime','Limes',.5,'',PR],['sprouts','bean sprouts','Bean sprouts',40,'g',PR],['onions','spring onions','Spring onions',.5,'',PR],['peanuts','peanuts','Peanuts',15,'g',PA]],'oil',
 [['Soak the noodles','Soak the noodles in hot water for 8 minutes, then drain.',['noodles']],['Prawns and egg','Stir-fry the prawns for 2 minutes until pink, push them aside and scramble in the egg.',['prawns','eggs']],['Add the sauce','Add the noodles, fish sauce, sugar and lime juice and toss for 2 minutes.',['sauce','sugar','lime']],['Top','Stir through the sprouts and spring onions and scatter with chopped peanuts.',['sprouts','onions','peanuts']]],
 ['30 g','66 g','14 g','3 g','2.6 g']);
add('katsu','Chicken katsu curry',50,4,'Chicken',"Chef's challenge",'Dinner','Asian',['chicken','egg'],{df:1,family:1},690,
 'Crispy panko chicken with a silky, gently sweet Japanese curry sauce and sticky rice.','psst – blend the sauce for the smoothest finish',
 [['onion','onion','Onions',.5,'',PR],['carrot','carrot','Carrots',.5,'',PR],['curry','curry powder','Curry powder',1,'tsp',SP],['stock','chicken stock','Chicken stock',150,'ml',PA],['chicken','chicken breast','Chicken breasts',1,'',MF],['flour','plain flour','Plain flour',1,'tbsp',PA],['eggs','egg','Eggs',.5,'',DC],['panko','panko breadcrumbs','Panko breadcrumbs',30,'g',PA],['rice','sushi rice','Sushi rice',70,'g',PA]],'oil, salt',
 [['Start the sauce','Soften the onion and carrot in oil for 10 minutes, stir in the curry powder and a spoon of flour, add the stock and simmer gently.',['onion','carrot','curry','stock']],['Crumb the chicken','Flatten the chicken, dust in flour, dip in beaten egg, then press into the panko.',['chicken','flour','eggs','panko']],['Fry','Shallow-fry for 4 minutes a side until golden and cooked through. Cook the rice meanwhile.',['rice']],['Serve','Blend the sauce until smooth, slice the chicken and serve with the rice.',[]]],
 ['42 g','84 g','19 g','5 g','1.6 g']);
add('lasagne','Spinach & ricotta lasagne',60,4,'Vegetarian',"Chef's challenge",'Dinner','Italian',['spinach','tomato'],{veg:1,family:1,season:1},610,
 'Layers of pasta, creamy ricotta, spinach and a rich tomato sauce, baked until bubbling.','psst – rest it for 10 minutes before cutting and it holds together',
 [['passata','passata','Passata',150,'g',PA],['garlic','garlic cloves','Garlic cloves',.5,'',PR],['spinach','spinach','Spinach',60,'g',PR],['ricotta','ricotta','Ricotta',80,'g',DC],['nutmeg','nutmeg','Nutmeg','a pinch','',SP],['parmesan','parmesan','Parmesan',15,'g',DC],['sheets','lasagne sheets','Lasagne sheets',3,'',PA],['mozzarella','mozzarella','Mozzarella',40,'g',DC]],'olive oil, salt',
 [['Make the sauce','Simmer the passata with the garlic, a pinch of salt and a splash of oil for 10 minutes.',['passata','garlic']],['Make the filling','Wilt the spinach, squeeze it dry and mix with the ricotta, nutmeg and half the parmesan.',['spinach','ricotta','nutmeg']],['Layer','Layer sauce, pasta and filling twice, then finish with sauce, torn mozzarella and the rest of the parmesan.',['sheets','mozzarella','parmesan']],['Bake','Bake at 190 °C for 35 minutes until golden and bubbling.',[]]],
 ['30 g','58 g','28 g','6 g','1.8 g']);
add('carbonara','Spaghetti carbonara',20,2,'Pork','Confident','Dinner','Italian',['egg'],{},650,
 'Silky egg and pecorino sauce clinging to spaghetti with crispy pancetta. Five ingredients, no cream.','psst – take the pan off the heat before the eggs go in',
 [['spaghetti','spaghetti','Spaghetti',90,'g',PA],['pancetta','pancetta','Pancetta',50,'g',MF],['eggs','egg','Eggs',1,'',DC],['pecorino','pecorino','Pecorino',25,'g',DC],['pepper','black pepper','Black pepper','lots','',SP]],'salt',
 [['Cook the pasta','Cook the spaghetti in well-salted water for 9 minutes.',['spaghetti']],['Crisp the pancetta','Fry the pancetta until crisp, about 5 minutes.',['pancetta']],['Mix the sauce','Whisk the eggs with most of the pecorino and lots of black pepper.',['eggs','pecorino','pepper']],['Bring it together','Off the heat, toss the pasta with the pancetta, then the egg mix and a splash of pasta water until silky.',[]]],
 ['32 g','68 g','27 g','3 g','2.4 g']);
add('enchiladas','Black bean enchiladas',45,4,'Vegetarian','Confident','Dinner','Mexican',['tomato'],{veg:1,family:1,season:1},580,
 'Soft tortillas rolled around spiced beans and sweet potato, baked in tomato sauce under melted cheese.','psst – a spoon of sour cream on top cools it down',
 [['potato','sweet potato','Sweet potatoes',100,'g',PR],['onion','red onion','Red onions',.5,'',PR],['cumin','ground cumin','Ground cumin',.5,'tsp',SP],['paprika','smoked paprika','Smoked paprika',.5,'tsp',SP],['beans','black beans (drained)','Black beans',100,'g',PA],['tortillas','flour tortillas','Flour tortillas',2,'',BK],['passata','passata','Passata',100,'g',PA],['cheese','grated cheddar','Grated cheddar',40,'g',DC]],'olive oil, salt',
 [['Cook the filling','Dice the sweet potato and onion and fry with the spices for 12 minutes until soft, then stir in the beans.',['potato','onion','cumin','paprika','beans']],['Roll','Fill and roll the tortillas and lay them in a baking dish.',['tortillas']],['Sauce and cheese','Pour over the passata and scatter with the cheese.',['passata','cheese']],['Bake','Bake at 200 °C for 20 minutes until bubbling.',[]]],
 ['22 g','78 g','18 g','15 g','1.7 g']);
add('tagine','Slow-cooked lamb tagine',90,4,'Lamb',"Chef's challenge",'Dinner','Middle Eastern',['chickpeas','lemon'],{gf:1,df:1,season:1},620,
 'Tender lamb slowly cooked with apricots, chickpeas and warm spices. Worth every minute.','psst – make it a day ahead and the flavours get deeper',
 [['lamb','lamb shoulder (diced)','Lamb shoulder',150,'g',MF],['onion','onion','Onions',.5,'',PR],['garlic','garlic cloves','Garlic cloves',.5,'',PR],['ras','ras el hanout','Ras el hanout',1,'tsp',SP],['tomatoes','chopped tomatoes','Chopped tomatoes',80,'g',PA],['apricots','dried apricots','Dried apricots',25,'g',PA],['stock','chicken stock','Chicken stock',150,'ml',PA],['chickpeas','chickpeas (drained)','Chickpeas',60,'g',PA],['lemon','lemon (zest)','Lemon',.25,'',PR]],'olive oil, salt',
 [['Brown the lamb','Brown the lamb in batches in a heavy pot, then lift it out.',['lamb']],['Build the base','Soften the onion for 8 minutes, then add the garlic and ras el hanout for 1 minute.',['onion','garlic','ras']],['Slow cook','Return the lamb with the tomatoes, apricots and stock, cover and cook gently for 60 minutes.',['tomatoes','apricots','stock']],['Finish','Add the chickpeas for the last 15 minutes, then finish with lemon zest.',['chickpeas','lemon']]],
 ['38 g','40 g','32 g','8 g','1.4 g']);
add('salmontray','One-tray lemon salmon',25,2,'Fish','Beginner','Dinner','',['salmon','lemon'],{gf:1,df:1},520,
 'Salmon, new potatoes and green beans roasted on one tray with lemon and dill.','psst – the potatoes go in first, they need a head start',
 [['potatoes','new potatoes','New potatoes',150,'g',PR],['beans','green beans','Green beans',80,'g',PR],['salmon','salmon fillet','Salmon fillets',1,'',MF],['lemon','lemon','Lemon',.25,'',PR],['dill','dill','Dill','a few sprigs','',PR]],'olive oil, salt',
 [['Roast the potatoes','Halve the potatoes, toss with oil and salt and roast at 220 °C for 15 minutes.',['potatoes']],['Add the rest','Add the beans and salmon, top with lemon slices and roast for 12 minutes.',['beans','salmon','lemon']],['Rest','Leave for 2 minutes so the salmon finishes cooking.',[]],['Serve','Scatter with dill and squeeze over the roasted lemon.',['dill']]],
 ['34 g','32 g','28 g','6 g','0.9 g']);

// ingredient tags for the filter chips, taken from each recipe's own ingredient list
const TAG={tomato:/tomato|passata/,egg:/^eggs?$/,chicken:/^chicken$/,salmon:/^salmon$/,lemon:/^lemon$/,peas:/^peas$/,spinach:/spinach/,feta:/^feta$/,chickpeas:/^chickpeas$/};
for(const r of R)for(const i of FULL[r.id]?.ing||[])for(const t in TAG)if(TAG[t].test(i[0])&&!r.ings.includes(t))r.ings.push(t);
