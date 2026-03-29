import { Topic } from '@/types';

// Pre-loaded American History demo — world IDs to be filled in after manual generation
// For hackathon demo: these worlds are pre-generated so judges see the full experience instantly
export const DEMO_TOPICS: Topic[] = [
  {
    id: 'demo-1',
    topic: 'Colonial Jamestown Settlement',
    era: '1607 AD',
    description:
      'Jamestown was the first permanent English settlement in North America, founded in 1607. Settlers faced disease, starvation, and conflict with the Powhatan Confederacy in this swampy Virginia tidewater environment.',
    world_prompt:
      'Jamestown Settlement in 1607 — a rough wooden palisade fort on a marshy Virginia peninsula, simple log and wattle-and-daub structures inside, English settlers in Elizabethan-era clothes working to build shelters, a wooden church under construction, the James River visible beyond the walls, dense oak forest surrounding the clearing, summer heat haze, smoke from cooking fires, a few small sailing ships anchored offshore',
    image_search_queries: [
      'Jamestown settlement 1607 reconstruction Virginia',
      'Colonial Jamestown fort archaeological site',
      'English settlers Virginia 1607 illustration',
    ],
    learning_points: [
      'Only 38 of the original 105 settlers survived the first winter',
      'John Smith enforced "He who shall not work shall not eat" to save the colony',
      'The discovery of tobacco as a cash crop by John Rolfe saved Jamestown economically',
    ],
    discovery_guide: [
      'Look for the wooden palisade walls — how thick and tall are they, and what does this tell you about the settlers\' fears?',
      'Find where food would be stored or prepared — what does the scarcity suggest about daily survival?',
      'Notice the building materials — how do they compare to English architecture back home?',
      'Observe where a church or communal space might be — what role did religion play in colonial life?',
      'Look at the water — why was this peninsula location both an advantage and a deadly disadvantage?',
    ],
    quiz: [
      { question: 'What material were most buildings in Jamestown constructed from?', answer: 'wood logs timber' },
      { question: 'Describe one challenge a settler would face just from the physical environment you observed.', answer: 'open-ended' },
      { question: 'What single detail in the world surprised you about early colonial life?', answer: 'open-ended' },
    ],
    reference_images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Jamestown_-_1614.jpg/800px-Jamestown_-_1614.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/JamestownSettlement.jpg/800px-JamestownSettlement.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Jamestown_Fort.jpg/800px-Jamestown_Fort.jpg',
    ],
    selected_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Jamestown_-_1614.jpg/800px-Jamestown_-_1614.jpg',
    status: 'ready',
    world_id: 'f2d3d07e-be72-4dd0-9337-4ca3a821e788',
    marble_url: 'https://marble.worldlabs.ai/world/f2d3d07e-be72-4dd0-9337-4ca3a821e788',
    thumbnail_url: '',
    visited: false,
    completed_objectives: [],
  },
  {
    id: 'demo-2',
    topic: 'Boston Tea Party Harbor',
    era: '1773 AD',
    description:
      'On December 16, 1773, Sons of Liberty members disguised as Mohawk Indians dumped 342 chests of British East India Company tea into Boston Harbor. This act of defiance against taxation without representation was a pivotal moment leading to the American Revolution.',
    world_prompt:
      'Boston Harbor at night on December 16, 1773 — three British merchant ships (Dartmouth, Eleanor, Beaver) moored at Griffin\'s Wharf, moonlit dark water, colonists disguised as Mohawk Indians with painted faces and feathered headdresses climbing aboard and hurling wooden chests of tea overboard, crowds of Bostonians watching from the wharf in colonial dress, lanterns and torchlight, the smell of tea in the cold December air, brick warehouses and ship masts in the background',
    image_search_queries: [
      'Boston Tea Party 1773 ships harbor illustration',
      'Sons of Liberty tea party engraving historical',
      'Griffin Wharf Boston 1773 colonial',
    ],
    learning_points: [
      'The 342 chests of tea dumped were worth approximately £10,000 — over $1.7 million today',
      'Participants disguised themselves as Mohawk Indians and were never prosecuted',
      'Britain\'s harsh response with the Coercive Acts united the colonies against British rule',
    ],
    discovery_guide: [
      'Find the three ships — how large are they and what does their size tell you about colonial trade?',
      'Look at the colonists\' disguises — why would they dress as Native Americans for this protest?',
      'Notice the crowd on the wharf — who is watching, and what range of reactions can you see?',
      'Observe the harbor at night — why did the Sons of Liberty choose darkness for this action?',
      'Look at the tea chests — how are they stored and what does the quantity tell you about the scale of British trade?',
    ],
    quiz: [
      { question: 'What time of day did the Boston Tea Party take place?', answer: 'night' },
      { question: 'Describe the mood of the crowd you observed on the wharf. What does it suggest about colonial sentiment?', answer: 'open-ended' },
      { question: 'What surprised you most about the scale or organization of the event?', answer: 'open-ended' },
    ],
    reference_images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Boston_Tea_Party_Currier_colored.jpg/800px-Boston_Tea_Party_Currier_colored.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Boston_Tea_Party_1773.jpg/800px-Boston_Tea_Party_1773.jpg',
    ],
    selected_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Boston_Tea_Party_Currier_colored.jpg/800px-Boston_Tea_Party_Currier_colored.jpg',
    status: 'ready',
    world_id: '7a51aec2-f9cb-469c-9bf1-118fbb7873b5',
    marble_url: 'https://marble.worldlabs.ai/world/7a51aec2-f9cb-469c-9bf1-118fbb7873b5',
    thumbnail_url: '',
    visited: false,
    completed_objectives: [],
  },
  {
    id: 'demo-3',
    topic: 'Gettysburg Battlefield 1863',
    era: '1863 AD',
    description:
      'The Battle of Gettysburg (July 1-3, 1863) was the bloodiest battle of the American Civil War, with over 50,000 casualties. Confederate General Lee\'s invasion of the North ended here, marking a turning point that shifted the war\'s momentum decisively to the Union.',
    world_prompt:
      'Gettysburg Pennsylvania on July 3, 1863, the afternoon of Pickett\'s Charge — an open grassy field with a slight ridge, Union soldiers in blue behind a low stone wall on Cemetery Ridge, Confederate soldiers in grey advancing across open ground under cannon fire, smoke hanging heavy over the battlefield, summer heat, dead horses and fallen soldiers across the field, distant treeline, the rumble of artillery, regimental flags through the haze, the scale of the charge visible across a mile of open farmland',
    image_search_queries: [
      'Gettysburg battlefield 1863 photograph civil war',
      "Pickett's Charge July 3 1863 illustration",
      'Cemetery Ridge Gettysburg Union soldiers photographs',
    ],
    learning_points: [
      'Over 50,000 soldiers were killed, wounded, or went missing in just three days of fighting',
      "Pickett's Charge saw 12,500 Confederate soldiers advance across open ground — over half became casualties",
      "Lincoln's Gettysburg Address was delivered four months later at the battlefield's dedication",
    ],
    discovery_guide: [
      'Look at the open ground between the two sides — what tactical disadvantage did the Confederates face charging across it?',
      "Find the stone wall — why did this seemingly minor feature become so decisive in the battle?",
      'Notice the scale of the battlefield — how does the physical distance between armies shape your understanding of 19th century warfare?',
      'Observe the equipment and uniforms — how do the Union and Confederate armies visually differ?',
      'Look at the landscape — what features (hills, ridges, trees) made Gettysburg a strategically important location?',
    ],
    quiz: [
      { question: 'What color uniforms did Union soldiers wear at Gettysburg?', answer: 'blue' },
      { question: 'Looking at the terrain, explain why an attacking force would be at a disadvantage crossing this ground.', answer: 'open-ended' },
      { question: 'What single image from the battlefield stayed with you most? Why?', answer: 'open-ended' },
    ],
    reference_images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Gettysburg_battlefield_1863.jpg/800px-Gettysburg_battlefield_1863.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Picketts_charge_neu.jpg/800px-Picketts_charge_neu.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Gettysburg_Address_by_David_Bachrach.jpg/800px-Gettysburg_Address_by_David_Bachrach.jpg',
    ],
    selected_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Picketts_charge_neu.jpg/800px-Picketts_charge_neu.jpg',
    status: 'ready',
    world_id: '',
    marble_url: '',
    thumbnail_url: '',
    visited: false,
    completed_objectives: [],
  },
  {
    id: 'demo-4',
    topic: 'Ellis Island Immigration 1900',
    era: '1900 AD',
    description:
      'From 1892 to 1954, over 12 million immigrants entered the United States through Ellis Island in New York Harbor. The great hall processing center became the gateway to the American Dream for millions fleeing poverty, persecution, and famine across Europe.',
    world_prompt:
      'Ellis Island Great Hall in 1900 — a vast red-brick Beaux Arts building with arched windows, massive main registry room crowded with thousands of immigrants in European folk clothing carrying bundles and trunks, families clutching identification tags, children wide-eyed, medical inspectors in white coats, immigration officials at long wooden desks, American flags, the sound of dozens of languages, wooden benches packed with waiting families, signs in multiple languages, the smell of thousands of people after a long ocean voyage, daylight streaming through tall windows',
    image_search_queries: [
      'Ellis Island immigration 1900 great hall historical photographs',
      'Ellis Island immigrants registry room 1902 1907',
      'European immigrants America 1900s Ellis Island photographs Lewis Hine',
    ],
    learning_points: [
      'At its peak in 1907, Ellis Island processed 11,747 immigrants in a single day',
      'About 2% of arrivals were rejected and sent back — Ellis Island was called the "Island of Tears"',
      'Over 40% of Americans today can trace their ancestry through Ellis Island',
    ],
    discovery_guide: [
      'Look at what people are carrying — what does the size and type of luggage tell you about what immigrants valued?',
      'Find families grouped together — how do their expressions reflect the mixture of hope and fear?',
      'Notice the scale of the Great Hall — what was the architectural message the government was sending?',
      'Observe the officials and inspectors — what power dynamic is visible in how space and movement are controlled?',
      'Look at the diversity of clothing — how many different European cultures can you identify by their dress?',
    ],
    quiz: [
      { question: 'What nationality of officials controlled the immigration process at Ellis Island?', answer: 'American' },
      { question: 'Describe what a family\'s first moments in the Great Hall might have felt like, based on what you observed.', answer: 'open-ended' },
      { question: 'What detail about the space or the people moved you most?', answer: 'open-ended' },
    ],
    reference_images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Ellis_Island_immigrant_arrivals.jpg/800px-Ellis_Island_immigrant_arrivals.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Immigrants_Ellis_island.jpg/800px-Immigrants_Ellis_island.jpg',
    ],
    selected_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Ellis_Island_immigrant_arrivals.jpg/800px-Ellis_Island_immigrant_arrivals.jpg',
    status: 'ready',
    world_id: '14156a7d-7455-4fe9-b82b-d2e3847a829e',
    marble_url: 'https://marble.worldlabs.ai/create/14156a7d-7455-4fe9-b82b-d2e3847a829e',
    thumbnail_url: '',
    visited: false,
    completed_objectives: [],
  },
  {
    id: 'demo-5',
    topic: 'D-Day Normandy Beaches 1944',
    era: '1944 AD',
    description:
      'On June 6, 1944, Operation Overlord saw 156,000 Allied troops storm five beaches along the Normandy coast of France in the largest seaborne invasion in history. The success of D-Day opened the Western Front and began the liberation of Western Europe from Nazi Germany.',
    world_prompt:
      'Omaha Beach Normandy on June 6 1944 at dawn — grey stormy Atlantic sky, Landing Craft Assault vehicles in the surf disgorging American soldiers wading through chest-deep cold water under fire, German concrete bunkers and gun emplacements on the cliffs above, barbed wire obstacles and tank traps in the shallows, artillery smoke, hundreds of ships stretching to the horizon, the roar of aircraft overhead, the chaos of a beach assault, soldiers carrying M1 rifles and heavy packs, medics treating the wounded',
    image_search_queries: [
      'D-Day Normandy Omaha Beach June 6 1944 photographs',
      'D-Day landing craft troops Normandy 1944 Robert Capa',
      'Normandy invasion Allied soldiers beach 1944 WWII',
    ],
    learning_points: [
      'Omaha Beach alone saw approximately 2,000 American casualties on D-Day',
      'The invasion fleet of nearly 7,000 vessels was the largest armada ever assembled',
      'D-Day\'s success led to the liberation of Paris just 11 weeks later',
    ],
    discovery_guide: [
      'Look at the defensive fortifications on the cliffs — what made this beach so deadly for attackers?',
      'Find the obstacles in the water — what engineering went into both the German defenses and Allied solutions?',
      'Notice the scale of the invasion fleet — what logistical achievement does it represent?',
      'Observe individual soldiers — what equipment are they carrying and what does it weigh on them (literally and figuratively)?',
      'Look at the beach terrain — how does the geography make this assault one of the most difficult military operations ever attempted?',
    ],
    quiz: [
      { question: 'What country\'s soldiers stormed Omaha Beach on D-Day?', answer: 'American United States' },
      { question: 'Based on the terrain and defenses you observed, what made this landing so costly in human lives?', answer: 'open-ended' },
      { question: 'What moment or image from the world affected you most emotionally?', answer: 'open-ended' },
    ],
    reference_images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Into_the_Jaws_of_Death_23-0455M_edit.jpg/800px-Into_the_Jaws_of_Death_23-0455M_edit.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Normandy_Invasion%2C_June_1944.jpg/800px-Normandy_Invasion%2C_June_1944.jpg',
    ],
    selected_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Into_the_Jaws_of_Death_23-0455M_edit.jpg/800px-Into_the_Jaws_of_Death_23-0455M_edit.jpg',
    status: 'ready',
    world_id: '',
    marble_url: '',
    thumbnail_url: '',
    visited: false,
    completed_objectives: [],
  },
  {
    id: 'demo-6',
    topic: 'Moon Landing Apollo 11',
    era: '1969 AD',
    description:
      'On July 20, 1969, Neil Armstrong and Buzz Aldrin became the first humans to walk on the Moon as part of NASA\'s Apollo 11 mission. Over 600 million people watched on television as Armstrong took "one small step for man, one giant leap for mankind."',
    world_prompt:
      'The lunar surface at Tranquility Base on July 20, 1969 — the stark grey lunar regolith stretching to the curved horizon, the spindly four-legged Lunar Module Eagle in the background with gold foil insulation, an American flag planted with its wire to keep it extended in the vacuum, astronauts in white NASA spacesuits with glass helmets, bootprints in the dust, scientific equipment deployed on the surface, Earth rising in the black vacuum sky above the barren landscape, complete silence, no atmosphere, harsh shadows from the sun',
    image_search_queries: [
      'Apollo 11 moon landing 1969 NASA photographs Buzz Aldrin',
      'Lunar Module Eagle Tranquility Base July 1969',
      'Neil Armstrong moon surface Apollo 11 NASA',
    ],
    learning_points: [
      'The Apollo Guidance Computer had less processing power than a modern pocket calculator',
      'Armstrong and Aldrin spent only 2 hours and 31 minutes walking on the lunar surface',
      'The mission fulfilled President Kennedy\'s 1961 challenge to land on the Moon before the decade\'s end',
    ],
    discovery_guide: [
      'Look at the lunar surface texture — how does the regolith (moon dust) differ from anything on Earth?',
      'Find the American flag — why was a wire needed to make it appear to "wave" in a vacuum?',
      'Notice what is absent — no atmosphere, no color variation, no life — how does this emptiness feel?',
      'Observe the astronaut suits — what does their design tell you about the hostile environment they must survive?',
      'Look at Earth in the sky — what perspective does this give on human civilization and our planet?',
    ],
    quiz: [
      { question: 'Why does the American flag appear to wave on the Moon even though there is no wind?', answer: 'wire' },
      { question: 'Describe what the complete silence and vacuum of the Moon would mean for the astronauts\' experience.', answer: 'open-ended' },
      { question: 'What emotion did exploring this environment evoke, and why?', answer: 'open-ended' },
    ],
    reference_images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Aldrin_Apollo_11_original.jpg/800px-Aldrin_Apollo_11_original.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Apollo11_cropped.jpg/800px-Apollo11_cropped.jpg',
    ],
    selected_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Aldrin_Apollo_11_original.jpg/800px-Aldrin_Apollo_11_original.jpg',
    status: 'ready',
    world_id: '',
    marble_url: '',
    thumbnail_url: '',
    visited: false,
    completed_objectives: [],
  },
  {
    id: 'demo-7',
    topic: 'Civil Rights March on Washington',
    era: '1963 AD',
    description:
      'On August 28, 1963, over 250,000 people gathered at the Lincoln Memorial in Washington D.C. for the March on Washington for Jobs and Freedom. It was here that Dr. Martin Luther King Jr. delivered his iconic "I Have a Dream" speech.',
    world_prompt:
      'The National Mall in Washington D.C. on August 28, 1963 — an enormous crowd of 250,000 people stretching from the Lincoln Memorial steps down the reflecting pool to the Washington Monument, civil rights marchers in their Sunday best clothes carrying signs reading "Jobs and Freedom," "We March for Effective Civil Rights Laws Now," a sea of faces Black and white united, the steps of the Lincoln Memorial as the central stage, the marble reflecting pool mirroring the sky, summer heat, the sound of freedom songs, the gravitas of the Lincoln statue watching over it all',
    image_search_queries: [
      'March on Washington 1963 crowd Lincoln Memorial photographs',
      'Martin Luther King I Have a Dream speech August 1963',
      'Civil Rights March Washington 1963 aerial photograph',
    ],
    learning_points: [
      'The march was organized in just two months and became the largest political rally in American history up to that point',
      "King's speech was partially improvised — the famous 'I Have a Dream' refrain was not in his prepared notes",
      'The march directly contributed to the passage of the Civil Rights Act of 1964',
    ],
    discovery_guide: [
      'Look at the sheer scale of the crowd — what does 250,000 people gathered peacefully tell you about the power of nonviolent protest?',
      'Find the diversity in the crowd — who is marching side by side, and what is the significance of that unity?',
      'Notice the signs people are carrying — what specific demands are they making, not just abstract principles?',
      'Observe the Lincoln Memorial as backdrop — why was this location chosen, and what statement does it make?',
      'Look at how people are dressed — what does coming in "Sunday best" communicate about the dignity of the movement?',
    ],
    quiz: [
      { question: 'What two things did the March on Washington specifically demand?', answer: 'jobs freedom' },
      { question: 'Why was the Lincoln Memorial a powerful and deliberate choice for the march location?', answer: 'open-ended' },
      { question: 'What aspect of the crowd or the event moved you most as you explored the world?', answer: 'open-ended' },
    ],
    reference_images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/March_on_Washington_edit.jpg/800px-March_on_Washington_edit.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/King_in_front_of_crowds_-_March_on_Washington.jpg/800px-King_in_front_of_crowds_-_March_on_Washington.jpg',
    ],
    selected_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/March_on_Washington_edit.jpg/800px-March_on_Washington_edit.jpg',
    status: 'ready',
    world_id: '',
    marble_url: '',
    thumbnail_url: '',
    visited: false,
    completed_objectives: [],
  },
  {
    id: 'demo-8',
    topic: 'Wall Street 1929 Crash',
    era: '1929 AD',
    description:
      'The Wall Street Crash of October 1929 triggered the Great Depression, the worst economic crisis of the 20th century. On Black Tuesday, October 29, over 16 million shares were traded as the market collapsed, wiping out billions in wealth and leading to mass unemployment.',
    world_prompt:
      'New York Stock Exchange floor on Black Tuesday October 29 1929 — a chaotic scene of hundreds of frantic traders in dark suits shouting and gesturing wildly on the exchange floor, a massive board with falling numbers, ticker tape paper streaming through the air, pale faces of men who have just lost fortunes, outside on Broad Street a crowd of anxious investors in overcoats straining to read the boards, Art Deco neoclassical architecture of the NYSE building with its imposing columns, grey October sky, newspaper boys with headlines "STOCK MARKET CRASHES"',
    image_search_queries: [
      'Wall Street 1929 stock market crash crowds photographs',
      'New York Stock Exchange 1929 Black Tuesday traders',
      'Great Depression 1929 Wall Street crowd Broad Street',
    ],
    learning_points: [
      'By 1932, U.S. stock prices had fallen 89% from their 1929 peak',
      'Over 9,000 American banks failed in the years following the crash',
      'Unemployment reached 25% nationally — one in four American workers had no job',
    ],
    discovery_guide: [
      'Look at the faces of the traders — what emotions can you read in the body language of people losing fortunes?',
      'Find the ticker boards — how does watching numbers fall in real-time create a different experience than reading about it?',
      'Notice the architecture of the Stock Exchange — what did its grand neoclassical design symbolize before the crash?',
      'Observe the crowd outside — who is here, and what social classes does the crisis affect?',
      'Look at how people are dressed — what does their formal attire reveal about the culture of finance in 1929?',
    ],
    quiz: [
      { question: 'What was the name given to the day of the worst crash, October 29, 1929?', answer: 'Black Tuesday' },
      { question: 'Based on what you observed, how did the physical environment of the trading floor contribute to the panic?', answer: 'open-ended' },
      { question: 'What scene from the world helped you understand the human cost of the crash?', answer: 'open-ended' },
    ],
    reference_images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Crowd_outside_nyse.jpg/800px-Crowd_outside_nyse.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Unemployed_men_queued_outside_a_depression_soup_kitchen_opened_in_Chicago_by_Al_Capone%2C_02-1931_-_NARA_-_541927.jpg/800px-Unemployed_men_queued_outside_a_depression_soup_kitchen_opened_in_Chicago_by_Al_Capone%2C_02-1931_-_NARA_-_541927.jpg',
    ],
    selected_image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Crowd_outside_nyse.jpg/800px-Crowd_outside_nyse.jpg',
    status: 'ready',
    world_id: '',
    marble_url: '',
    thumbnail_url: '',
    visited: false,
    completed_objectives: [],
  },
];
