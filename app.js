(() => {
  'use strict';

  const VERSION = '1.1.0';
  const SPEC_URL = 'https://www.ocr.org.uk/Images/687702-specification-as-level-media-studies-h009.pdf';
  const QUAL_URL = 'https://www.ocr.org.uk/qualifications/as-and-a-level/media-studies-h009-h409-from-2023/';
  const ASSESS_URL = 'https://www.ocr.org.uk/qualifications/as-and-a-level/media-studies-h009-h409-from-2023/assessment/';
  const TEACH_URL = 'https://www.ocr.org.uk/qualifications/as-and-a-level/media-studies-h009-h409-from-2023/planning-and-teaching/';

  const framework = [
    {
      id:'language', icon:'◇', title:'Media Language', colour:'cyan',
      definition:'How media forms, codes, conventions and techniques communicate meanings.',
      must:[
        'How different modes and media-form languages communicate multiple meanings.',
        'How combinations of media language elements influence meaning.',
        'How developing technologies affect media language.',
        'Codes and conventions of media forms and products, including how media language develops as genre.',
        'The dynamic and historically relative nature of genre.',
        'How meanings are established through intertextuality.',
        'How audiences respond to and interpret media language.'
      ],
      theories:['Barthes — semiotics','Todorov — narratology','Neale — genre theory'],
      exam:'Theories are required for the in-depth Section B and Section C studies. OCR explicitly says media-language theories do not need to be studied for the Section A advertising, magazine and music-video products.'
    },
    {
      id:'representation', icon:'◉', title:'Media Representations', colour:'pink',
      definition:'How the media portray events, issues, individuals and social groups.',
      must:[
        'Selection and combination in representations of events, issues, individuals, self-representation and social groups.',
        'How representation constructs versions of reality.',
        'Why producers make particular representational choices.',
        'The effect of social and cultural context on representations.',
        'Positive and negative uses of stereotypes.',
        'Under-representation and misrepresentation in national and global contexts.',
        'How representations convey and reinforce values, attitudes and beliefs.',
        'How audiences respond to and interpret representations.'
      ],
      theories:['Hall — theories of representation','Gauntlett — theories of identity'],
      exam:'These theories are part of the overall subject content and must be used in the in-depth studies where relevant. OCR says they do not need to be studied for Section A advertising, magazine and music-video products.'
    },
    {
      id:'industries', icon:'▦', title:'Media Industries', colour:'gold',
      definition:'How production, distribution and circulation processes affect media forms and platforms.',
      must:[
        'Production, distribution and circulation by organisations, groups and individuals in a global context.',
        'The specialised and institutionalised nature of media production, distribution and circulation.',
        'The relationship between recent technological change and production, distribution and circulation.',
        'Ownership and control, including conglomerate ownership, vertical integration and diversification.',
        'Economic factors, including commercial and not-for-profit public funding.',
        'How media organisations maintain audiences nationally and globally, including through marketing.',
        'The regulatory framework of contemporary media in the UK.',
        'The impact of new digital technologies on media regulation, including individual producers.'
      ],
      theories:['Curran and Seaton — power and media industries'],
      exam:'Film in Section A is studied from a media-industry perspective only. OCR says media-industry theories do not need to be studied for Section A Film, Radio or Video Games; theory is required in the in-depth studies.'
    },
    {
      id:'audiences', icon:'◎', title:'Media Audiences', colour:'green',
      definition:'How media target, reach and address audiences; how audiences interpret and respond; and how audiences become producers.',
      must:[
        'How audiences are grouped and categorised, including age, gender, social class, lifestyle and taste.',
        'How producers target, attract, reach, address and potentially construct audiences.',
        'Targeting through content, appeal, marketing, distribution and circulation.',
        'The relationship between media technologies and patterns of consumption and response.',
        'How audiences may interpret the same media in different ways.',
        'How audiences interact with media and can be actively involved in production.'
      ],
      theories:['Bandura — media effects','Gerbner — cultivation theory','Hall — reception theory'],
      exam:'OCR says audience theories do not need to be studied for the Section A Radio and Video Games products. They are required where relevant in the in-depth Section B and C studies.'
    }
  ];

  const theories = [
    {id:'barthes',name:'Roland Barthes',area:'Media Language',short:'Semiotics',explain:'Media products communicate through signs. A sign can carry a literal denotation and wider connotations shaped by culture. Codes help audiences make sense of those signs.',apply:'Use to analyse how signs, symbols, visual/audio codes and connotations build meaning.',required:'Relevant to Section B and C in-depth study. Not required by OCR for Section A media-language products.'},
    {id:'todorov',name:'Tzvetan Todorov',area:'Media Language',short:'Narratology',explain:'Narratives can be understood through movement between states of equilibrium and disruption. The value is in analysing how narrative structure organises meaning, not forcing every text into a rigid formula.',apply:'Use when narrative structure, disruption, resolution or the organisation of story is relevant.',required:'Relevant to Section B and C in-depth study. Not required by OCR for Section A media-language products.'},
    {id:'neale',name:'Steve Neale',area:'Media Language',short:'Genre',explain:'Genres depend on repetition and difference. Conventions create familiarity, while variation helps products remain distinctive and responsive to changing contexts.',apply:'Use for genre conventions, hybridity, audience expectations and change over time.',required:'Especially useful in the Section B long-form television drama study; theory is also part of the Section C in-depth framework where relevant.'},
    {id:'hall-rep',name:'Stuart Hall',area:'Media Representations',short:'Representation',explain:'Representation is constructed through selection and combination rather than simply reflecting reality. Meanings are produced through representational choices and cultural frameworks.',apply:'Use when analysing constructed versions of reality, stereotypes, selection, omission and values.',required:'Relevant to Section B and C in-depth studies. Not required by OCR for Section A representation products.'},
    {id:'gauntlett',name:'David Gauntlett',area:'Media Representations',short:'Identity',explain:'Media provide resources and possibilities through which people can think about and construct identity. Contemporary media may offer more diverse identity positions than older, more restrictive models.',apply:'Use when discussing identity, self-representation, diversity and audience relationships with representations.',required:'Relevant where identity is significant in the in-depth studies.'},
    {id:'curran-seaton',name:'James Curran & Jean Seaton',area:'Media Industries',short:'Power and media industries',explain:'Concentrated ownership can concentrate power and encourage profit-driven, risk-averse production; more diverse ownership can support a wider range of voices and approaches.',apply:'Use for ownership, control, concentration, commercial priorities and media power.',required:'Relevant in Section B and C in-depth studies. OCR says industry theories are not needed for Section A Film, Radio or Video Games.'},
    {id:'bandura',name:'Albert Bandura',area:'Media Audiences',short:'Media effects',explain:'Behaviour may be learned through observing and modelling others. In Media Studies, the theory is used critically when discussing possible effects and the limitations of simple cause-and-effect claims.',apply:'Use when a question concerns potential media effects, modelling or debates about influence.',required:'Relevant where appropriate in the in-depth studies; not required for Section A Radio or Video Games.'},
    {id:'gerbner',name:'George Gerbner',area:'Media Audiences',short:'Cultivation',explain:'Long-term, repeated exposure to patterns of representation can shape audiences’ perceptions of social reality. The theory is about cumulative exposure rather than a single text instantly changing behaviour.',apply:'Use for repeated representations, long-term exposure and perceptions of reality.',required:'Relevant where appropriate in Section B and C.'},
    {id:'hall-reception',name:'Stuart Hall',area:'Media Audiences',short:'Reception',explain:'Audiences can decode media messages in different ways, commonly described as dominant, negotiated or oppositional readings. Meaning is not guaranteed by the producer.',apply:'Use when explaining different audience interpretations or how context affects reception.',required:'Highly relevant to the in-depth studies, especially comparative news and audience interpretation.'}
  ];

  const products = [
    {id:'shangchi-film',form:'Film',title:'Shang-Chi and the Legend of the Ten Rings',subtitle:'2021 • Marvel Studios / Disney • USA • 12',icon:'🎬',areas:['Media Industries'],contexts:['Economic'],theory:'OCR states that theories of media industries do not need to be studied for this Section A product.',requirements:[
      'Study the film from a media-industry perspective only.',
      'Study production, distribution and circulation; technological change; regulation; ownership/control and economic factors.',
      'Textual analysis of the film is not a requirement for Film as a media form.'
    ],facts:[
      'The set film is part of the Marvel franchise and is a major-studio production.',
      'Use the film to explore Disney/Marvel ownership, production, distribution and circulation in a global industry.',
      'Keep film answers industrial: do not turn the Film study into scene analysis unless a scene is being used only to exemplify an industry issue.'
    ]},
    {id:'shangchi-ads',form:'Advertising & Marketing',title:'Shang-Chi UK posters and official trailer',subtitle:'2021 • UK campaign materials',icon:'📣',areas:['Media Language','Media Representations'],contexts:['Social','Cultural'],theory:'OCR states that theories of media language and representation do not need to be studied for this Section A product.',requirements:[
      'Study the set Shang-Chi posters specified by OCR and the UK official trailer.',
      'Analyse how media language constructs representations and appeals to audiences.',
      'Consider form-specific elements such as location, costume, camera shot/angle, lighting, typography, layout, editing and sound as appropriate.'
    ],facts:['The current OCR specification links to specific Marvel character posters and the official trailer.','Use social and cultural contexts to explain representational and media-language choices.']},
    {id:'radio1',form:'Radio',title:'BBC Radio 1 Breakfast Show',subtitle:'One complete standard episode chosen by the centre',icon:'🎙️',areas:['Media Industries','Media Audiences'],contexts:['Economic','Political','Cultural'],theory:'OCR states that theories of media industries and audiences do not need to be studied for this Section A product.',requirements:[
      'Study one complete standard episode from September 2017 onwards, chosen by the centre.',
      'The selected episode should include a range of British music/content, promotion of British music, celebrity interviews, news and quizzes/games.',
      'Consider public service broadcasting, distinctiveness, funding, target audiences and distribution across platforms.'
    ],facts:['Your exact episode matters. Keep examples tied to the episode your centre selected.','The BBC public-service context is central to this product.']},
    {id:'bigissue',form:'Magazines',title:'The Big Issue',subtitle:'Two centre-selected front covers',icon:'📰',areas:['Media Language','Media Representations'],contexts:['Social','Cultural','Political'],theory:'OCR states that theories of media language and representation do not need to be studied for this Section A product.',requirements:[
      'Study two front covers selected by the centre from September of the first year of a one-year course onwards.',
      'The covers should demonstrate representations alternative to the mainstream and be of national significance.',
      'The Section A study of The Big Issue does not extend to online.',
      'OCR notes that magazines are assessed via an unseen cover of The Big Issue.'
    ],facts:['The Big Issue began in 1991 and operates as a social enterprise rather than a charity.','Analyse layout, typography, written address, image choices and representational construction.']},
    {id:'animalcrossing',form:'Video Games',title:'Animal Crossing: New Horizons',subtitle:'2020 • Nintendo EPD • Japan • PEGI 3',icon:'🎮',areas:['Media Industries','Media Audiences'],contexts:['Economic','Social'],theory:'OCR states that theories of media industries and audiences do not need to be studied for this Section A product.',requirements:[
      'Study production, distribution, circulation, ownership, technology and audience construction.',
      'Extracts of the game should only be considered in relation to the industry and audience issues they exemplify.',
      'Connect social context to how the product was used and understood by audiences.'
    ],facts:['Nintendo lists the UK release date as 20 March 2020 on Nintendo Switch.','Nintendo identifies itself as publisher and developer on its official product page.','The game supports local and online social play, useful when analysing audience interaction and technology.']},
    {id:'billiejean',form:'Music Video',title:'Billie Jean — Michael Jackson',subtitle:'Thriller • 1982 • US',icon:'🎵',areas:['Media Language','Media Representations'],contexts:['Historical','Social','Cultural'],theory:'OCR states that theories of media language and representation do not need to be studied for this Section A product.',requirements:[
      'Study the complete set music video in relation to media language and representation.',
      'Consider camera, angles, lighting, setting/location, costume, props, make-up, editing and sound as appropriate.',
      'OCR does not require comparison with Million Reasons.'
    ],facts:['OCR identifies Billie Jean as historically significant and links its success to breaking racial barriers in music television.','Use historical, social and cultural context rather than analysing the video in isolation.']},
    {id:'millionreasons',form:'Music Video',title:'Million Reasons — Lady Gaga',subtitle:'Joanne • 2016 • US',icon:'🎵',areas:['Media Language','Media Representations'],contexts:['Historical','Social','Cultural'],theory:'OCR states that theories of media language and representation do not need to be studied for this Section A product.',requirements:[
      'Study the complete set music video in relation to media language and representation.',
      'Consider how the product constructs representations and appeals to audiences.',
      'OCR does not require comparison with Billie Jean.'
    ],facts:['OCR describes this as a contrasting contemporary example and notes the change in direction associated with the Joanne era.','Link media-language choices to representation, audience appeal and context.']},
    {id:'lftvd',form:'Long Form Television Drama',title:'One OCR-set complete episode',subtitle:'Choose the episode your centre teaches',icon:'📺',areas:['Media Language','Media Representations','Media Industries','Media Audiences'],contexts:['All relevant contexts'],theory:'All related theories are required for this in-depth study.',requirements:[
      'Study one complete episode from one of the four OCR options.',
      'Apply all four areas of the theoretical framework, including related theories, plus all relevant contexts.',
      'Analyse technological change; production/marketing/distribution; audience consumption and interpretation; genre hybridity/intertextuality/multiple narrative strands; media language; representations and values.'
    ],options:['Mr Robot — Season 1 Episode 1 (June 2015), BBFC 15','Killing Eve — Season 1 Episode 1 (September 2018), BBFC 15','Atypical — Season 1 Episode 1 (August 2017), BBFC 12','Stranger Things — Season 1 Episode 1 (July 2016), BBFC 12']},
    {id:'news',form:'News & Online Media',title:'Daily Mirror / The Daily Telegraph + online/social',subtitle:'Two linked comparative in-depth studies',icon:'🌐',areas:['Media Language','Media Representations','Media Industries','Media Audiences'],contexts:['All relevant contexts'],theory:'All related theories are required where relevant for this in-depth study.',requirements:[
      'Industries/audiences: one complete edition of the Daily Mirror and one complete edition of The Daily Telegraph from the same date, plus Mirror Online and Telegraph website pages and linked social feeds.',
      'Language/representation: two paired front covers from each paper, each pair from the same date with a similar nationally/internationally significant lead story.',
      'Study at least two Mirror Online articles and at least two Telegraph website articles linked to the chosen themes/issues, plus associated social feeds.',
      'Selected products for a one-year course must be from September onwards of the first year of teaching.'
    ],facts:['Reach plc currently lists the Mirror among its news brands.','Axel Springer completed its acquisition of Telegraph Media Group on 30 June 2026.','Because ownership and online products can change, students should keep institutional facts dated and current.']}
  ];


  const mediaStudy = {
    'shangchi-film': {
      note:'Section A Film is an INDUSTRIES study. Use the official material below to investigate ownership, branding, production, distribution and circulation — not to turn Film into a textual-analysis unit.',
      media:[
        {type:'image',title:'Disney UK press-kit artwork',src:'https://lumiere-a.akamaihd.net/v1/images/shang-chi_logo_square_7ed703b1.jpeg?region=0%2C0%2C1000%2C1000',href:'https://press.disney.co.uk/press-kit/shang-chi-and-the-legend-of-the-ten-rings',caption:'Official Disney UK press-kit image. Use it as an industry/branding source.'},
        {type:'link',title:'Disney UK press kit',href:'https://press.disney.co.uk/press-kit/shang-chi-and-the-legend-of-the-ten-rings',caption:'Official studio press material for the set film.'}
      ],
      questions:[
        {step:'1 • Notice',q:'What evidence in the official branding identifies this as part of a large, established media franchise?',hint:'Look for studio/franchise identity rather than analysing character representation.',check:'You should be naming concrete branding or industrial evidence.'},
        {step:'2 • Explain',q:'How can major-studio ownership affect production, marketing, distribution and global circulation?',hint:'Think resources, established distribution networks, cross-promotion and risk.',check:'Link an industrial process to a consequence.'},
        {step:'3 • Context',q:'How does the economic context of a large global franchise create opportunities and constraints for a film such as Shang-Chi?',hint:'Avoid a generic “Disney is rich” answer. Explain what scale changes.',check:'Use at least one specific industrial example.'},
        {step:'4 • Exam transfer',q:'Build a short AO1 explanation: explain one way ownership can influence how a film is produced or distributed, using Shang-Chi as your example.',hint:'Knowledge → product evidence → why it matters.',check:'This is explanation, not scene analysis.'}
      ],
      framework:['industries']
    },
    'shangchi-ads': {
      note:'OCR requires the UK official trailer and the three OCR-specified UK posters (Shang-Chi, Ying Nan and Katy). Use your centre’s OCR poster files in the visual workspace below; the trailer is embedded from Marvel’s official channel.',
      media:[
        {type:'youtube',title:'Shang-Chi — official trailer',youtube:'8YjFbMbfXaQ',href:'https://www.youtube.com/watch?v=8YjFbMbfXaQ',caption:'Official Marvel Entertainment trailer — one of the required advertising/marketing products.'},
        {type:'image',title:'Official Disney UK artwork',src:'https://lumiere-a.akamaihd.net/v1/images/shang-chi_logo_square_7ed703b1.jpeg?region=0%2C0%2C1000%2C1000',href:'https://press.disney.co.uk/press-kit/shang-chi-and-the-legend-of-the-ten-rings',caption:'Supporting official artwork; this does NOT replace the three OCR-set posters.'}
      ],
      uploads:{count:3,label:'OCR poster',names:['Shang-Chi poster','Ying Nan poster','Katy poster']},
      questions:[
        {step:'1 • Notice',q:'Choose one trailer moment or poster feature. What media-language choice is most immediately noticeable?',hint:'Camera, setting, costume, colour, lighting, typography, layout, editing or sound as appropriate.',check:'Name the technique precisely before interpreting it.'},
        {step:'2 • Meaning',q:'What meanings or values are created by that combination of media-language choices?',hint:'Move from denotation to connotation without naming theory — OCR does not require Section A theory here.',check:'Your meaning should be supported by visible/audible evidence.'},
        {step:'3 • Representation',q:'How is the selected character or social/cultural identity constructed rather than simply “shown”?',hint:'Consider selection, costume, pose, framing, setting and what is emphasised or omitted.',check:'Use the language of construction and representation.'},
        {step:'4 • Context',q:'How do social or cultural contexts help explain the campaign’s representational choices and intended appeal?',hint:'Context must explain the product, not become a detached history paragraph.',check:'Make a direct product → context connection.'},
        {step:'5 • AO2 transfer',q:'Write one analytical paragraph answering: how does media language construct representation in one Shang-Chi advertising product?',hint:'Evidence → meaning → representation → context where relevant.',check:'No theorist is required for this Section A product.'}
      ],
      framework:['language','representation']
    },
    'radio1': {
      note:'Your centre must teach one COMPLETE standard episode. These links support industry/audience understanding, but students must keep their detailed examples tied to the exact episode chosen by the centre.',
      media:[
        {type:'link',title:'BBC Radio 1 on BBC Sounds',href:'https://www.bbc.co.uk/sounds/play/live:bbc_radio_one',caption:'Official BBC listening platform. Availability and programme pages can change.'},
        {type:'link',title:'BBC Programme Index example',href:'https://genome.ch.bbc.co.uk/schedules/service_bbc_radio_one/2022-09-22',caption:'An official BBC schedule example showing the Breakfast Show within Radio 1’s wider output.'}
      ],
      questions:[
        {step:'1 • Log it',q:'From your centre’s complete episode, record one example each of music/content, promotion of British music, celebrity content, news, and a quiz/game if present.',hint:'OCR says the selected standard episode should contain this range.',check:'Use exact episode evidence, not things you remember from Radio 1 generally.'},
        {step:'2 • PSB',q:'How does the episode demonstrate public-service purposes and “distinctive” output compared with commercial radio?',hint:'Consider inform, educate, entertain, British content and programme features.',check:'Explain how a feature supports the remit.'},
        {step:'3 • Audience',q:'How does the show target, reach and address its audience through content, presenters, music and platform distribution?',hint:'Separate targeting from simply describing who listens.',check:'Give at least two different audience strategies.'},
        {step:'4 • Industry',q:'How do BBC funding and digital distribution affect the programme’s content, production, marketing or circulation?',hint:'Think beyond traditional broadcast radio.',check:'Connect funding/technology to an industrial consequence.'}
      ],
      framework:['industries','audiences']
    },
    'bigissue': {
      note:'The exact two covers are centre-selected and must meet OCR’s criteria. Load your class copies below for a guided visual analysis. Files stay in your browser and are not uploaded anywhere.',
      media:[
        {type:'link',title:'The Big Issue — official site',href:'https://www.bigissue.com/',caption:'Use for publisher/background context only. OCR states the Section A magazine study does NOT extend to online.'}
      ],
      uploads:{count:2,label:'Big Issue cover',names:['Cover A','Cover B']},
      questions:[
        {step:'1 • Notice',q:'Identify three precise media-language choices on one selected cover.',hint:'Typography, layout, written address, image, camera angle, lighting, costume, props or visual hierarchy.',check:'Describe what is actually on the cover before interpreting it.'},
        {step:'2 • Meaning',q:'How do those choices combine to create a viewpoint, tone or message?',hint:'Do not analyse isolated features as if they have fixed meanings.',check:'Explain the effect of combination.'},
        {step:'3 • Representation',q:'What version of an event, issue, individual or social group is being constructed?',hint:'Ask what has been selected, foregrounded, omitted or framed as important.',check:'Use evidence from the exact cover.'},
        {step:'4 • Alternative',q:'In what sense does the cover offer an alternative representation to mainstream media?',hint:'OCR specifically asks centres to select covers that demonstrate alternative representations of national significance.',check:'Make the comparison conceptually clear even if you are not using another magazine.'},
        {step:'5 • Context',q:'Which social, cultural or political context best explains the cover’s choices?',hint:'Choose the most useful context rather than listing all three.',check:'Show how the context shaped media language or representation.'}
      ],
      framework:['language','representation']
    },
    'animalcrossing': {
      note:'OCR uses extracts only to exemplify INDUSTRY and AUDIENCE issues. The official Nintendo clip below is therefore used to investigate audience construction, technology, ownership and distribution — not textual analysis for its own sake.',
      media:[
        {type:'youtube',title:'Animal Crossing: New Horizons — Your island, your life',youtube:'5LAKjL3p6Gw',href:'https://www.youtube.com/watch?v=5LAKjL3p6Gw',caption:'Official Nintendo UK promotional video.'},
        {type:'link',title:'Nintendo UK product page',href:'https://www.nintendo.com/en-gb/Games/Nintendo-Switch-games/Animal-Crossing-New-Horizons-1438623.html',caption:'Official product information and platform/community features.'}
      ],
      questions:[
        {step:'1 • Audience appeal',q:'What different pleasures, activities or social possibilities are foregrounded for players?',hint:'Think creativity, routine, collection, customisation, social play and self-directed goals.',check:'Tie each audience appeal to evidence from the official material.'},
        {step:'2 • Constructed audience',q:'How does Nintendo’s marketing construct an idea of the “ideal” Animal Crossing player?',hint:'Look at the range of activities and ways of playing being promoted.',check:'Explain how the product invites particular uses.'},
        {step:'3 • Technology',q:'How do Switch hardware, online/local play and digital distribution affect consumption and audience interaction?',hint:'OCR specifically requires the influence of technology on production/distribution and audiences.',check:'Name the technology and its consequence.'},
        {step:'4 • Ownership',q:'Why does Nintendo’s ownership of the platform and an established franchise matter industrially?',hint:'Consider control, brand recognition, distribution ecosystem and global reach.',check:'Keep this as an industry answer, not a gameplay review.'},
        {step:'5 • Social context',q:'How might the social context surrounding the game’s 2020 release help explain patterns of audience use and discussion?',hint:'Context should support, not replace, evidence about the product and its audiences.',check:'Use cautious causal language rather than claiming one single reason for success.'}
      ],
      framework:['industries','audiences']
    },
    'billiejean': {
      note:'Study the COMPLETE video. The official upload is embedded so students can repeatedly return to exact visual and audio evidence. OCR does not require theory for this Section A product and does not require comparison with Million Reasons.',
      media:[
        {type:'youtube',title:'Michael Jackson — Billie Jean',youtube:'Zi_XLOBDo_Y',href:'https://www.youtube.com/watch?v=Zi_XLOBDo_Y',caption:'Official Michael Jackson music video.'}
      ],
      questions:[
        {step:'1 • Opening',q:'How do setting, lighting, colour and camerawork establish the video’s world and Jackson’s star image?',hint:'Collect evidence first; then explain connotations and meaning.',check:'Use at least two media-language elements in combination.'},
        {step:'2 • Visual motif',q:'Choose one repeated visual motif or transformation. How does it make Jackson appear distinctive or extraordinary?',hint:'Focus on what the viewer sees and how the sequence is edited/framed.',check:'Move from description to representation.'},
        {step:'3 • Representation',q:'How are Jackson and the pursuing photographer/detective figure constructed differently?',hint:'Consider agency, visibility, movement, costume, framing and control of space.',check:'Explain the values attached to each representation.'},
        {step:'4 • Context',q:'Why is the video’s historical significance important when analysing representation and audience reach?',hint:'OCR highlights its place in MTV history and its role in breaking racial barriers.',check:'Connect context directly to the product’s significance.'},
        {step:'5 • AO2 transfer',q:'Write one paragraph analysing how media language constructs the representation of Michael Jackson in the video.',hint:'Technique/evidence → meaning → representation → historical/social/cultural context if useful.',check:'No comparison with Million Reasons is required.'}
      ],
      framework:['language','representation']
    },
    'millionreasons': {
      note:'Study the COMPLETE video. OCR uses it as a contrasting contemporary music-video example. Theory is not required for this Section A product and comparison with Billie Jean is not compulsory.',
      media:[
        {type:'youtube',title:'Lady Gaga — Million Reasons',youtube:'en2D_5TzXCA',href:'https://www.youtube.com/watch?v=en2D_5TzXCA',caption:'Official Lady Gaga music video.'}
      ],
      questions:[
        {step:'1 • Form',q:'How do camerawork, editing, setting, costume and sound combine to construct intimacy or authenticity?',hint:'Use more than one media-language element.',check:'Avoid saying “it is realistic” without evidence.'},
        {step:'2 • Star image',q:'How is Lady Gaga represented in ways that support or reshape her star identity in the Joanne era?',hint:'Focus on constructed identity, vulnerability, performance and visual style.',check:'Use exact moments from the video.'},
        {step:'3 • Audience',q:'How might the video’s media language encourage identification, empathy or emotional engagement?',hint:'Audience response can vary; explain how the text positions rather than guarantees response.',check:'Use evidence from image, editing or sound.'},
        {step:'4 • Context',q:'How do contemporary social and cultural contexts help explain the video’s representational choices?',hint:'Use context to illuminate the product rather than listing background facts.',check:'Make one strong context link.'},
        {step:'5 • AO2 transfer',q:'Write one paragraph analysing how representation is constructed through media language in Million Reasons.',hint:'Evidence → meaning → representation → context.',check:'Theory is not required for this Section A product.'}
      ],
      framework:['language','representation']
    },
    'lftvd': {
      note:'Section B is an IN-DEPTH, synoptic study. Students must know the complete chosen episode and use all four framework areas, related theory and relevant contexts. Trailers below are supporting references only — they never replace the complete episode.',
      media:[
        {type:'youtube',title:'Mr Robot — Season 1 official trailer',youtube:'U94litUpZuc',href:'https://www.youtube.com/watch?v=U94litUpZuc',caption:'Official USA Network trailer. Supporting context only.'},
        {type:'youtube',title:'Atypical — official trailer',youtube:'ieHh4U-QYwU',href:'https://www.youtube.com/watch?v=ieHh4U-QYwU',caption:'Official Netflix trailer. Supporting context only.'},
        {type:'youtube',title:'Killing Eve — BBC Three trailer',youtube:'-MBjBavIC9U',href:'https://www.youtube.com/watch?v=-MBjBavIC9U',caption:'Official BBC Three trailer. Supporting context only — it does not replace the complete set episode.'},
        {type:'youtube',title:'Stranger Things — official final trailer',youtube:'b9EkMc79ZSU',href:'https://www.youtube.com/watch?v=b9EkMc79ZSU',caption:'Official Netflix trailer. Supporting context only — it does not replace the complete set episode.'}
      ],
      theoryIds:['barthes','todorov','neale','hall-rep','gauntlett','curran-seaton','bandura','gerbner','hall-reception'],
      questions:[
        {step:'1 • Episode evidence',q:'Choose one sequence from the COMPLETE set episode. Record precise evidence from camerawork, editing, sound and mise-en-scène.',hint:'OCR examiners warn against generic discussion of the programme or genre.',check:'Someone reading your notes should be able to identify the exact sequence.'},
        {step:'2 • Media language',q:'How does the sequence create meaning through genre, narrative, intertextuality or multiple narrative strands?',hint:'Use Barthes, Todorov or Neale only if the idea genuinely sharpens the analysis.',check:'Theory must be applied to evidence, not name-dropped.'},
        {step:'3 • Representation',q:'What values, attitudes or beliefs are conveyed through the representation of a character, group or issue?',hint:'Hall (representation) or Gauntlett may help where relevant.',check:'Connect representation to social/cultural context.'},
        {step:'4 • Industry + audience',q:'How do production/distribution technologies, ownership or platform context affect how the drama is made, circulated and consumed?',hint:'Curran & Seaton may help with power/ownership; audience theories may help with interpretation/effects where relevant.',check:'Separate industrial facts from audience consequences, then connect them.'},
        {step:'5 • Synoptic judgement',q:'Build a 20-mark argument: how far does your chosen episode support a statement about genre, representation, industry or audience?',hint:'Thesis → precise episode evidence → theory/context → counterpoint → judgement.',check:'Keep answering “how far”, not merely describing the episode.'}
      ],
      framework:['language','representation','industries','audiences']
    },
    'news': {
      note:'Section C is an IN-DEPTH comparative study. Use the exact centre-selected same-date editions/front covers, linked online articles and social feeds. The live sites below help with platform awareness but cannot replace your dated set products.',
      media:[
        {type:'link',title:'Mirror Online',href:'https://www.mirror.co.uk/',caption:'Live publisher site — useful for platform structure and current industry/audience context.'},
        {type:'link',title:'The Telegraph',href:'https://www.telegraph.co.uk/',caption:'Live publisher site — useful for platform structure and current industry/audience context.'}
      ],
      uploads:{count:2,label:'paired front cover',names:['Daily Mirror front cover','Daily Telegraph front cover']},
      theoryIds:['barthes','todorov','neale','hall-rep','gauntlett','curran-seaton','bandura','gerbner','hall-reception'],
      questions:[
        {step:'1 • Compare evidence',q:'On a same-date pair, identify one similarity and one difference in selection, layout, image or written address.',hint:'Keep comparison integrated: Mirror ↔ Telegraph on the same point.',check:'Use precise details from both sources.'},
        {step:'2 • Representation',q:'How do the two products construct different versions of the same event, issue or social group?',hint:'Hall’s representation ideas may help if they develop the comparison.',check:'Explain selection/combination and the values implied.'},
        {step:'3 • Language + audience',q:'How do media-language choices position or address each publication’s audience differently?',hint:'Hall reception can help when discussing possible readings, but do not assume all readers respond identically.',check:'Connect textual choices to audience positioning.'},
        {step:'4 • Industry',q:'How do ownership, funding, regulation and digital technology affect the production, circulation and commercial strategies of the two news brands?',hint:'Curran & Seaton may help with ownership/power where relevant.',check:'Keep institutional facts dated because ownership and digital products can change.'},
        {step:'5 • Cross-platform',q:'Track one chosen story from front cover → online article → linked social feed. What changes in language, representation and audience participation?',hint:'OCR requires the linked online/social study to connect to the themes/issues of selected covers.',check:'Show both continuity and change across platforms.'},
        {step:'6 • 15-mark transfer',q:'Plan a comparative judgement using an unseen-style pair: claim → paired evidence → framework/theory/context → comparison → conclusion.',hint:'The examiner report rewards answers that stay specific to the question and sources.',check:'Avoid two separate mini-essays.'}
      ],
      framework:['language','representation','industries','audiences']
    }
  };

  const tvOptions = ['Mr Robot — S1E1','Killing Eve — S1E1','Atypical — S1E1','Stranger Things — S1E1'];

  const lessons = [
    {id:'l1',group:'Foundation',title:'Know the H009 course',desc:'Components, sections, marks, set products and assessment objectives.'},
    {id:'l2',group:'Framework',title:'Contexts of media',desc:'Social, cultural, political, economic and historical contexts.'},
    {id:'l3',group:'Framework',title:'Media Language',desc:'Codes, conventions, genre, intertextuality, technology and meaning.'},
    {id:'l4',group:'Framework',title:'Media Representations',desc:'Selection, versions of reality, stereotypes, identity and values.'},
    {id:'l5',group:'Framework',title:'Media Industries',desc:'Production, distribution, ownership, funding, regulation and technology.'},
    {id:'l6',group:'Framework',title:'Media Audiences',desc:'Targeting, categorisation, consumption, interpretation and participation.'},
    {id:'l7',group:'Section A',title:'Film + Advertising',desc:'Shang-Chi industry study and the separate advertising/marketing study.'},
    {id:'l8',group:'Section A',title:'Radio + Magazines',desc:'BBC Radio 1 Breakfast Show and The Big Issue.'},
    {id:'l9',group:'Section A',title:'Video Games + Music Video',desc:'Animal Crossing, Billie Jean and Million Reasons.'},
    {id:'l10',group:'Section B',title:'Long Form Television Drama',desc:'One complete OCR-set episode, all four framework areas and theory.'},
    {id:'l11',group:'Section C',title:'News + Online Media',desc:'Mirror/Telegraph comparative in-depth studies.'},
    {id:'l12',group:'Assessment',title:'Exam command words and AOs',desc:'Explain vs analyse; how the 5, 10, 15 and 20-mark questions differ.'},
    {id:'l13',group:'NEA',title:'Research and planning',desc:'Required preparatory work, professional products and authentication.'},
    {id:'l14',group:'NEA',title:'Statement of Intent',desc:'Approximately 350 words using all four framework areas.'},
    {id:'l15',group:'NEA',title:'Production and moderation',desc:'Individual work, original content, brief requirements and Level 5 access.'}
  ];

  const glossary = [
    ['AO1','Demonstrate knowledge and understanding of the theoretical framework and contexts of media and their influence on products and processes.'],
    ['AO2','Apply knowledge and understanding of the theoretical framework and contexts to analyse media products, including judgements and conclusions.'],
    ['AO3','Create media products for an intended audience by applying knowledge and understanding of the theoretical framework to communicate meaning.'],
    ['Codes','Systems of signs or conventions used to communicate meaning.'],
    ['Connotation','Associated or culturally shaped meaning connected to a sign.'],
    ['Denotation','The literal or most direct meaning of a sign.'],
    ['Conglomerate','A large company made up of different businesses or subsidiaries, potentially across media sectors.'],
    ['Context','The social, cultural, political, economic or historical circumstances surrounding a media product.'],
    ['Diversification','A media organisation expanding into different products, services or markets.'],
    ['Genre','A category of media product shaped by shared conventions and audience expectations.'],
    ['Hybridity','A product combining conventions from more than one genre or form.'],
    ['Intertextuality','The way aspects of one media product relate to another and gain additional significance.'],
    ['Media language','The forms, codes, conventions and techniques through which media communicate meanings.'],
    ['Mode','OCR identifies images, sound, speech and writing as modes.'],
    ['Production','The processes involved in creating a media product.'],
    ['Distribution','The processes by which a media product is made available to audiences.'],
    ['Circulation','How a media product or its content moves through media channels and audiences.'],
    ['Public service broadcasting','Broadcasting shaped by public-service purposes and obligations rather than only commercial profit.'],
    ['Representation','The constructed portrayal of events, issues, individuals and social groups.'],
    ['Stereotype','A simplified and repeated representation of a group or category; it can operate positively or negatively.'],
    ['Target audience','The audience a producer intends to reach and address.'],
    ['Vertical integration','Ownership/control across different stages of production, distribution or circulation.'],
    ['Synoptic','Drawing together knowledge and understanding from across the course. Section B of H009/01 is synoptic.'],
    ['Set product','A media product specified by OCR for study.'],
    ['Unseen source','Material provided in the exam that students analyse without having studied that exact source beforehand.']
  ];

  const quizBank = [
    ['How many marks is H009/01 Media today worth?', ['70','60','80','100'],0,'Media today is 70 marks and 70% of the AS.'],
    ['How long is the H009/01 exam?', ['90 minutes','2 hours','2 hours 30 minutes','3 hours'],1,'Media today is a 2-hour written exam.'],
    ['What percentage of the AS is Creating media?', ['20%','30%','35%','40%'],1,'Creating media is 30 marks and 30% of the qualification.'],
    ['Which section is synoptic?', ['Section A','Section B','Section C','NEA only'],1,'The 20-mark Long Form Television Drama section is synoptic.'],
    ['How many marks are in Section A?', ['20','25','30','35'],1,'Section A is 25 marks: one 5-mark and two 10-mark questions.'],
    ['How many marks are in Section B?', ['10','15','20','25'],2,'Section B contains one 20-mark question.'],
    ['How many marks are in Section C?', ['20','25','30','35'],1,'Section C is 25 marks: one 15-mark and one 10-mark question.'],
    ['Which four areas form the theoretical framework?', ['Language, representation, industries, audiences','Language, genre, film, news','Representation, history, politics, audiences','Industries, technology, context, genre'],0,'OCR defines the four areas as media language, representations, industries and audiences.'],
    ['Film in Section A is studied primarily through…', ['Media language','Representation','Media industries','Audiences'],2,'OCR states Film can only be studied from a media-industry perspective in Section A.'],
    ['Does OCR require textual analysis of Shang-Chi as the Film set product?', ['Yes, throughout','Only for sound','No, not for the Film study','Only the ending'],2,'Textual analysis is not a requirement of the Film study; use extracts only to exemplify industry issues.'],
    ['Which game is the current H009 Section A set product?', ['Fortnite','Animal Crossing: New Horizons','Minecraft','The Last of Us'],1,'The current set video game is Animal Crossing: New Horizons (2020).'],
    ['Which magazine is the current H009 Section A product?', ['Vogue','Empire','The Big Issue','GQ'],2,'The Big Issue is the specified magazine.'],
    ['How many Big Issue covers does the centre select for Section A study?', ['One','Two','Three','Four'],1,'OCR requires two selected front covers for the Section A study.'],
    ['Which pair are the set music videos?', ['Billie Jean + Million Reasons','Thriller + Poker Face','Bad + Telephone','Beat It + Shallow'],0,'Billie Jean and Million Reasons are the set music videos.'],
    ['Must Billie Jean and Million Reasons be compared in Section A?', ['Yes','No'],1,'OCR explicitly says there is no requirement for comparison of the two music videos.'],
    ['Which radio product is specified?', ['Capital Breakfast','BBC Radio 1 Breakfast Show','BBC Radio 4 Today','KISS Breakfast'],1,'The BBC Radio 1 Breakfast Show is the specified radio product.'],
    ['For the Radio 1 Breakfast Show, OCR requires…', ['Any clip','One complete standard episode chosen by the centre','Only its social media','A whole month'],1,'The centre chooses one complete standard episode from September 2017 onwards.'],
    ['How many complete long-form television episodes are studied?', ['One','Two','Three','Four'],0,'Students study one complete episode from one of OCR’s four options.'],
    ['Which is NOT an H009 long-form TV option?', ['Mr Robot','Killing Eve','Atypical','Lupin'],3,'Lupin is not one of the current H009 options.'],
    ['Section B requires theory?', ['Yes — all related theories','No theory at AS','Only audience theory','Only Hall'],0,'Television is an in-depth study across all four framework areas, including all related theories.'],
    ['Section C compares which newspapers?', ['Daily Mirror and The Daily Telegraph','The Guardian and Daily Mail','The Times and Sun','Independent and Express'],0,'The current H009 specification names the Daily Mirror and The Daily Telegraph.'],
    ['For Section C industry/audience study, paired complete editions should be…', ['From different years','Published on the same date','Sunday editions only','Digital only'],1,'OCR requires the selected pair of complete editions to be from the same date.'],
    ['Which theory is associated with semiotics?', ['Barthes','Bandura','Gerbner','Curran & Seaton'],0,'Barthes is named by OCR under semiotics.'],
    ['Which theory is associated with narratology?', ['Neale','Todorov','Gauntlett','Hall'],1,'OCR names Todorov under narratology.'],
    ['Which theory is associated with genre?', ['Neale','Bandura','Curran','Gauntlett'],0,'OCR names Neale under genre theory.'],
    ['Who is named for theories of identity?', ['Gauntlett','Gerbner','Bandura','Todorov'],0,'OCR names Gauntlett under theories of identity.'],
    ['Who are named for power and media industries?', ['Curran and Seaton','Hall and Gauntlett','Barthes and Neale','Bandura and Gerbner'],0,'OCR names Curran and Seaton under media-industry theory.'],
    ['Which is an OCR audience theory?', ['Cultivation — Gerbner','Narratology — Todorov','Semiotics — Barthes','Genre — Neale'],0,'Gerbner is named by OCR for cultivation theory.'],
    ['Approximately how long is the Statement of Intent?', ['150 words','250 words','350 words','600 words'],2,'OCR says approximately 350 words.'],
    ['The Statement of Intent should outline use of…', ['Only media language','All four framework areas','Only representations','Only equipment'],1,'OCR requires the Statement of Intent to outline how the four framework areas will be used to communicate meaning and meet the brief.'],
    ['If no Statement of Intent is supplied, the maximum NEA mark is…', ['15','20','24','30'],2,'The current specification limits the maximum to the top of Level 4: 24 marks.'],
    ['NEA responses must be completed…', ['In groups','As individuals','In pairs','By a production company'],1,'OCR requires individual assessed work, although unassessed people may perform or operate equipment under the candidate’s direction.'],
    ['Research and planning carry separate marks?', ['Yes, 10 marks','Yes, 5 marks','No, but they are required preparatory activities','Only research is marked'],2,'Research and planning are non-assessed preparatory activities but are required for authentication and support successful production.'],
    ['Which NEA brief types are specified in the current specification?', ['Moving-image, print or radio advertising','Film, game or website','Magazine, podcast or animation','TV drama only'],0,'The specification identifies moving-image, print-based and radio-based advertising briefs.'],
    ['When does OCR say the annual AS NEA brief is published?', ['1 January','1 June','1 September','1 December'],2,'OCR says the set production briefs are published on 1 September each year before the course begins.'],
    ['AO1 mainly tests…', ['Creation','Knowledge and understanding','Only editing','Practical production'],1,'AO1 is knowledge and understanding of the theoretical framework and contexts.'],
    ['AO2 mainly tests…', ['Application to analysis, including judgements/conclusions','Only memory','Production skills','Camera operation'],0,'AO2 is the application of knowledge and understanding to analyse media products.'],
    ['AO3 is assessed in…', ['Media today only','Creating media','Section A only','Section C only'],1,'The NEA carries the qualification’s 30% AO3 weighting.']
  ].map((q,i)=>({id:'q'+(i+1),question:q[0],answers:q[1],correct:q[2],explanation:q[3]}));

  const papers = [
    {year:'2025',links:[
      ['Question paper','https://www.ocr.org.uk/Images/752687-question-paper-media-today.pdf'],
      ['Resource booklet','https://www.ocr.org.uk/Images/752832-question-paper-media-today-resource-booklet-.pdf'],
      ['Mark scheme','https://www.ocr.org.uk/Images/752751-mark-scheme-media-today.pdf'],
      ['Examiner report','https://www.ocr.org.uk/Images/752564-examiners-report-media-today.pdf'],
      ['Moderator report','https://www.ocr.org.uk/Images/752563-moderators-report-creating-media.pdf']
    ],insight:'OCR’s 2025 report stresses matching the response to the assessment objective, using precise product examples, analysing the chosen TV episode rather than discussing genre generally, and applying theory where the question requires it.'},
    {year:'2024',links:[
      ['Question paper','https://www.ocr.org.uk/Images/727000-question-paper-media-today.pdf'],
      ['Resource booklet','https://www.ocr.org.uk/Images/735376-question-paper-media-today-resource-booklet-.pdf'],
      ['Mark scheme','https://www.ocr.org.uk/Images/727064-mark-scheme-media-today.pdf'],
      ['Examiner report','https://www.ocr.org.uk/Images/726884-examiners-report-media-today.pdf'],
      ['Moderator report','https://www.ocr.org.uk/Images/726883-moderators-report-creating-media.pdf']
    ],insight:'Use this first paper on the current set-product cycle to practise the exact 5/10/20/15/10 mark structure and the extended-response requirements in Sections B and C.'},
    {year:'2023',links:[
      ['OCR assessment page',ASSESS_URL],
      ['Mark scheme','https://www.ocr.org.uk/Images/704278-mark-scheme-media-today.pdf'],
      ['Examiner report','https://www.ocr.org.uk/Images/704090-examiners-report-media-today.pdf'],
      ['Moderator report','https://www.ocr.org.uk/Images/704089-moderators-report-creating-media.pdf']
    ],insight:'Useful for additional exam technique and moderation patterns, but remember some 2023 paper content belongs to the previous set-product cycle. Use the current specification for what must be taught now.'}
  ];

  const sources = [
    ['Current specification','OCR AS Level Media Studies H009 — Version 2.4, March 2026',SPEC_URL],
    ['Qualification page','OCR H009 qualification page and withdrawal dates',QUAL_URL],
    ['Assessment','Official past papers, mark schemes, examiner and moderator reports',ASSESS_URL],
    ['Planning & teaching','OCR planning and teaching support / Teach Cambridge signposting',TEACH_URL],
    ['Nintendo','Official Animal Crossing: New Horizons product information','https://www.nintendo.com/en-gb/Games/Nintendo-Switch-games/Animal-Crossing-New-Horizons-1438623.html'],
    ['Reach plc','Current corporate ownership/brand reference for the Mirror','https://www.reachplc.com/about-us/our-brands'],
    ['Axel Springer','Completion of Telegraph Media Group acquisition, 30 June 2026','https://www.axelspringer.com/en/ax-press-release/axel-springer-is-closing-acquisition-of-telegraph-media-group'],
    ['Big Issue','Big Issue background and social-enterprise history','https://www.bigissue.com/news/the-big-issue-in-30-moments-the-90s/'],
    ['Disney UK','Official Shang-Chi press kit and artwork','https://press.disney.co.uk/press-kit/shang-chi-and-the-legend-of-the-ten-rings'],
    ['Marvel Entertainment','Official Shang-Chi trailer used for the advertising/marketing study','https://www.youtube.com/watch?v=8YjFbMbfXaQ'],
    ['Michael Jackson','Official Billie Jean music video','https://www.youtube.com/watch?v=Zi_XLOBDo_Y'],
    ['Lady Gaga','Official Million Reasons music video','https://www.youtube.com/watch?v=en2D_5TzXCA'],
    ['Nintendo UK','Official Animal Crossing: New Horizons promotional video','https://www.youtube.com/watch?v=5LAKjL3p6Gw']
  ];

  const storage = {
    get(){ try { return JSON.parse(localStorage.getItem('ocrH009Hub')||'{}'); } catch { return {}; } },
    set(v){ localStorage.setItem('ocrH009Hub',JSON.stringify(v)); }
  };
  const state = Object.assign({completed:{},confidence:{},selectedTV:'',quiz:null},storage.get());
  const save = () => { storage.set(state); updateProgress(); };

  const app = document.getElementById('app');
  const nav = document.getElementById('mainNav');
  const searchInput = document.getElementById('globalSearch');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('drawerBackdrop');
  const toast = document.getElementById('toast');

  const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tags = arr => (arr||[]).map((t,i)=>`<span class="tag ${['cyan','pink','gold','green'][i%4]}">${esc(t)}</span>`).join('');
  const list = arr => `<ul>${(arr||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
  const toastMsg = msg => { toast.textContent=msg; toast.classList.add('show'); clearTimeout(toast._t); toast._t=setTimeout(()=>toast.classList.remove('show'),1700); };

  function updateProgress(){
    const complete = lessons.filter(l=>state.completed[l.id]).length;
    const pct = Math.round((complete/lessons.length)*100);
    document.getElementById('sideProgressText').textContent=pct+'%';
    document.getElementById('sideProgressBar').style.width=pct+'%';
  }

  function setActive(route){
    nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.dataset.route===route));
  }

  function pageHead(eyebrow,title,desc){ return `<div class="page-head"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${desc}</p></div>`; }

  function home(){
    const done=lessons.filter(l=>state.completed[l.id]).length;
    const confident=Object.values(state.confidence).filter(v=>v===3).length;
    return `
      <section class="hero">
        <span class="status-chip">✓ SPECIFICATION LOCKED • H009 v2.4</span>
        <h1>OCR AS Media Studies, without the guesswork.</h1>
        <p>A complete student-facing hub for <strong>OCR AS Level Media Studies H009</strong>: current set products, the four-part theoretical framework, the nine OCR theories, exam structure, NEA rules, revision and official assessment links.</p>
        <div class="hero-actions"><a class="primary-btn" href="#/course">Start the course map</a><a class="secondary-btn" href="#/revision">10-question revision</a><a class="secondary-btn" href="#/sources">Check the spec lock</a></div>
      </section>
      <section class="section"><div class="grid four">
        <div class="card"><div class="stat">70%</div><div class="stat-label">Media today H009/01</div></div>
        <div class="card"><div class="stat">30%</div><div class="stat-label">Creating media H009/02/03</div></div>
        <div class="card"><div class="stat">${done}/${lessons.length}</div><div class="stat-label">Learning checkpoints complete</div></div>
        <div class="card"><div class="stat">${confident}</div><div class="stat-label">Topics marked confident</div></div>
      </div></section>
      <section class="section"><div class="alert"><strong>2027 NEA brief status:</strong> OCR states the annual briefs are published on <strong>1 September</strong>. As of this build (27 August 2026), the June 2027 brief is not yet published, so this site deliberately does not invent it. The NEA area teaches the fixed rules and is ready for the live brief to be added when OCR releases it.</div></section>
      <section class="section"><div class="section-head"><div><h2>Choose your route</h2><p>The course is organised around the actual H009 assessment, not generic Media Studies topics.</p></div></div><div class="grid three">
        <a class="card link-card" href="#/framework"><div class="card-icon">◇</div><div class="eyebrow">Learn</div><h3>Theoretical Framework</h3><p>Language, representations, industries, audiences and the contexts that connect them.</p></a>
        <a class="card link-card" href="#/products"><div class="card-icon">◫</div><div class="eyebrow">Know</div><h3>Set Products</h3><p>Exactly what OCR requires for Section A, the LFTVD in-depth study and News/Online.</p></a>
        <a class="card link-card" href="#/media"><div class="card-icon">▶</div><div class="eyebrow">Watch + analyse</div><h3>Media Lab</h3><p>Official clips, centre-image workspaces and question ladders tied directly to the set products.</p></a>
        <a class="card link-card" href="#/exam"><div class="card-icon">✎</div><div class="eyebrow">Apply</div><h3>Exam Skills</h3><p>Understand the 5, 10, 15 and 20-mark structures and what AO1/AO2 are asking you to do.</p></a>
        <a class="card link-card" href="#/theory"><div class="card-icon">◎</div><div class="eyebrow">Theory</div><h3>9 OCR theories</h3><p>Only the academic ideas and arguments named in the H009 specification.</p></a>
        <a class="card link-card" href="#/nea"><div class="card-icon">◆</div><div class="eyebrow">Create</div><h3>Creating Media</h3><p>Research, planning, Statement of Intent, production rules, original content and moderator advice.</p></a>
        <a class="card link-card" href="#/papers"><div class="card-icon">▤</div><div class="eyebrow">Practise</div><h3>Past Papers</h3><p>Official OCR papers, mark schemes, examiner reports and moderator reports.</p></a>
      </div></section>
      <section class="section"><div class="section-head"><div><h2>2025 examiner message</h2><p>Built into the way this site teaches exam practice.</p></div></div><div class="card content-card"><p>Successful candidates tended to use precise product examples, match the response to the assessment objective, and apply theory where appropriate rather than simply naming a theorist. The 2025 report also warned against general TV discussion instead of analysing the chosen episode, and against generic newspaper discussion that does not answer the specific question.</p><a class="secondary-btn" target="_blank" rel="noopener" href="https://www.ocr.org.uk/Images/752564-examiners-report-media-today.pdf">Open OCR examiner report ↗</a></div></section>`;
  }

  function course(){
    return `${pageHead('COURSE MAP','The complete H009 route','Fifteen checkpoints cover the specification, set products and assessment rules. Mark them as complete and rate your confidence as you go.')}
      <div class="alert info"><strong>Course structure:</strong> Media today is 70 marks / 70% and Creating media is 30 marks / 30%. H009/01 contains Section A (25), Section B (20) and Section C (25).</div>
      <section class="section lesson-list">${lessons.map(l=>{
        const c=state.confidence[l.id]||0;
        return `<div class="lesson-row"><input type="checkbox" class="lesson-check" data-id="${l.id}" ${state.completed[l.id]?'checked':''} aria-label="Mark ${esc(l.title)} complete"><div><span class="tag">${esc(l.group)}</span><strong>${esc(l.title)}</strong><small>${esc(l.desc)}</small></div><div class="confidence" aria-label="Confidence"><button data-conf="${l.id}" data-level="1" class="${c===1?'active':''}">Not yet</button><button data-conf="${l.id}" data-level="2" class="${c===2?'active':''}">Getting there</button><button data-conf="${l.id}" data-level="3" class="${c===3?'active':''}">Confident</button></div></div>`
      }).join('')}</section>`;
  }

  function frameworkPage(id){
    if(id){
      const f=framework.find(x=>x.id===id); if(!f) return notFound();
      return `${pageHead('THEORETICAL FRAMEWORK',f.title,f.definition)}<div class="breadcrumbs"><a href="#/framework">Framework</a> / ${esc(f.title)}</div>
      <div class="grid two"><div class="card content-card"><h2>What OCR says you must study</h2>${list(f.must)}</div><div class="card content-card"><h2>Related theory</h2>${list(f.theories)}<div class="alert info"><strong>Where theory matters:</strong> ${esc(f.exam)}</div></div></div>
      <section class="section"><div class="card content-card"><h2>How to turn knowledge into analysis</h2><ol><li><strong>Identify</strong> the precise media-language / representational / industrial / audience feature.</li><li><strong>Use product evidence</strong>, not a generic statement about the form.</li><li><strong>Explain the meaning or consequence</strong> and connect it to the question.</li><li><strong>Bring in context or theory only where relevant</strong>; do not bolt a theorist onto the end of a paragraph.</li></ol></div></section>`;
    }
    return `${pageHead('THEORETICAL FRAMEWORK','Four areas. One connected framework.','OCR expects students to understand each area in isolation and in combination, alongside social, cultural, political, economic and historical contexts.')}
      <div class="grid two">${framework.map(f=>`<a class="card link-card" href="#/framework/${f.id}"><div class="card-icon">${f.icon}</div><div class="meta"><span class="tag ${f.colour}">${f.theories.length} theory links</span></div><h3>${f.title}</h3><p>${f.definition}</p><span class="small">Open required content →</span></a>`).join('')}</div>
      <section class="section"><div class="card content-card"><h2>Contexts of media</h2><p>H009 requires close analysis and comparison in relation to <strong>social, cultural, political, economic and historical contexts</strong>. Context should explain why a product looks, sounds, operates or addresses audiences as it does — not sit in a detached history paragraph.</p><div class="grid three"><div class="alert info"><strong>Reflect</strong><br>Products can reflect attitudes, issues and beliefs.</div><div class="alert info"><strong>Construct</strong><br>Products can also help construct attitudes and viewpoints.</div><div class="alert info"><strong>Constrain / enable</strong><br>Economic and technological contexts create opportunities and limitations.</div></div></div></section>`;
  }


  function mediaCard(m){
    if(m.type==='youtube') return `<div class="media-card"><div class="media-frame"><iframe src="https://www.youtube-nocookie.com/embed/${esc(m.youtube)}" title="${esc(m.title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><div class="media-copy"><span class="tag pink">Official video</span><h3>${esc(m.title)}</h3><p>${esc(m.caption)}</p><a class="secondary-btn" target="_blank" rel="noopener" href="${esc(m.href)}">Open official source ↗</a></div></div>`;
    if(m.type==='image') return `<div class="media-card"><a class="media-image-wrap" target="_blank" rel="noopener" href="${esc(m.href)}"><img class="media-image" src="${esc(m.src)}" alt="${esc(m.title)}" loading="lazy"></a><div class="media-copy"><span class="tag cyan">Official image</span><h3>${esc(m.title)}</h3><p>${esc(m.caption)}</p><a class="secondary-btn" target="_blank" rel="noopener" href="${esc(m.href)}">Open official source ↗</a></div></div>`;
    return `<div class="media-card link-only"><div class="media-link-icon">↗</div><div class="media-copy"><span class="tag gold">Official / primary source</span><h3>${esc(m.title)}</h3><p>${esc(m.caption)}</p><a class="secondary-btn" target="_blank" rel="noopener" href="${esc(m.href)}">Open source ↗</a></div></div>`;
  }

  function uploadWorkspace(cfg,pid){
    if(!cfg) return '';
    return `<section class="section"><div class="section-head"><div><h2>Use your centre’s exact images</h2><p>Local browser preview only — nothing is uploaded or stored by this site.</p></div></div><div class="upload-grid">${Array.from({length:cfg.count},(_,i)=>`<div class="upload-card"><div class="upload-preview" id="uploadPreview-${pid}-${i}"><span>Drop / choose ${esc(cfg.names?.[i]||cfg.label+' '+(i+1))}</span></div><label class="secondary-btn upload-btn">Choose image<input class="media-upload-input" data-preview="uploadPreview-${pid}-${i}" type="file" accept="image/*"></label><strong>${esc(cfg.names?.[i]||cfg.label+' '+(i+1))}</strong></div>`).join('')}</div></section>`;
  }

  function questionLadder(items){
    return `<section class="section"><div class="section-head"><div><h2>Build the learning</h2><p>Work down the ladder: notice → explain → apply → exam transfer.</p></div></div><div class="question-ladder">${(items||[]).map((x,i)=>`<article class="question-card"><div class="question-step">${esc(x.step)}</div><h3>${esc(x.q)}</h3><details><summary>Need a nudge?</summary><p>${esc(x.hint)}</p></details><div class="check-line"><strong>Check:</strong> ${esc(x.check)}</div></article>`).join('')}</div></section>`;
  }

  function theoryLinks(ids){
    if(!ids?.length) return `<div class="alert info"><strong>Section A theory rule:</strong> no named theorist is required for this product. Build secure framework knowledge and product evidence instead.</div>`;
    return `<div class="theory-strip"><div><strong>Linked theory for this in-depth study</strong><p>Choose theory because it helps the point — never because you feel you must mention every theorist.</p></div><div class="theory-chips">${ids.map(id=>{const t=theories.find(x=>x.id===id);return t?`<a href="#/theory/${t.id}">${esc(t.name)} <span>${esc(t.short)}</span></a>`:''}).join('')}</div></div>`;
  }

  function mediaLearning(p){
    const m=mediaStudy[p.id]; if(!m) return '';
    return `<section class="section media-study"><div class="section-head"><div><h2>Media study</h2><p>Official/supporting media tied directly to H009 learning.</p></div><a class="secondary-btn" href="#/media">Open Media Lab</a></div><div class="alert info"><strong>Use it correctly:</strong> ${esc(m.note)}</div><div class="media-grid">${(m.media||[]).map(mediaCard).join('')}</div></section>${uploadWorkspace(m.uploads,p.id)}<section class="section">${theoryLinks(m.theoryIds)}</section>${questionLadder(m.questions)}<section class="section"><div class="card content-card"><h2>Framework links</h2><div class="framework-links">${(m.framework||[]).map(id=>{const f=framework.find(x=>x.id===id);return f?`<a class="secondary-btn" href="#/framework/${id}">${f.icon} ${esc(f.title)}</a>`:''}).join('')}</div></div></section>`;
  }

  function mediaLab(){
    const videoItems=[];
    Object.entries(mediaStudy).forEach(([pid,m])=>(m.media||[]).forEach(x=>{if(x.type==='youtube')videoItems.push([pid,x]);}));
    return `${pageHead('MEDIA LAB','Watch, inspect, question, apply.','A visual/audio study space built around the actual H009 products. Official clips support the course; centre-selected products stay centre-selected.')}
      <div class="alert"><strong>Copyright + specification rule:</strong> official videos are embedded/linked. OCR-provided posters, selected magazine covers and selected newspaper products are not redistributed here; use the local image workspace on the relevant product page.</div>
      <section class="section"><div class="section-head"><div><h2>Official clips</h2><p>Open a product afterwards for its guided question ladder.</p></div></div><div class="media-grid">${videoItems.map(([pid,m])=>`<div>${mediaCard(m)}<a class="primary-btn media-product-link" href="#/products/${pid}">Study this product →</a></div>`).join('')}</div></section>
      <section class="section"><div class="grid three"><a class="card link-card" href="#/products/shangchi-ads"><div class="card-icon">📣</div><h3>Shang-Chi poster lab</h3><p>Load the three OCR-provided character posters locally and work through language/representation questions.</p></a><a class="card link-card" href="#/products/bigissue"><div class="card-icon">📰</div><h3>Big Issue cover lab</h3><p>Load your centre’s two selected covers and analyse the exact products being taught.</p></a><a class="card link-card" href="#/products/news"><div class="card-icon">🌐</div><h3>News comparison lab</h3><p>Load a same-date Mirror/Telegraph pair and build integrated comparison.</p></a></div></section>`;
  }

  function productsPage(id){
    if(id){
      const p=products.find(x=>x.id===id); if(!p) return notFound();
      return `${pageHead(p.form,p.title,p.subtitle)}<div class="breadcrumbs"><a href="#/products">Set Products</a> / ${esc(p.form)}</div>
      <div class="grid two"><div class="card content-card"><h2>Specification focus</h2><div class="meta">${tags(p.areas)}${tags(p.contexts)}</div>${list(p.requirements)}<div class="alert info"><strong>Theory rule:</strong> ${esc(p.theory)}</div></div><div class="card content-card"><h2>Study anchors</h2>${p.options?`<p>Your centre chooses <strong>one</strong>:</p>${list(p.options)}`:list(p.facts)}${p.id==='lftvd'?tvSelector():''}</div></div>
      ${mediaLearning(p)}
      <section class="section"><div class="card content-card"><h2>Retrieval finish</h2><p>Close the media and your notes. Write three precise examples from the product. For each, state the framework area and relevant context. For Sections B/C, add one theory only if it genuinely develops the point.</p></div></section>`;
    }
    return `${pageHead('SET PRODUCTS','Every current H009 product in one place','The labels below deliberately preserve OCR’s different requirements. Section A does not use every framework area for every form, while Sections B and C are in-depth studies.')}
      <div class="alert"><strong>Do not over-teach Section A theory.</strong> The current specification repeatedly states that theories do not need to be studied for its Section A Film, Advertising, Radio, Magazines, Video Games and Music Video products. Theory is required for the in-depth Section B and C studies.</div>
      <section class="section"><div class="grid three">${products.map(p=>`<a class="card link-card" href="#/products/${p.id}"><div class="card-icon">${p.icon}</div><div class="eyebrow">${esc(p.form)}</div><h3>${esc(p.title)}</h3><p>${esc(p.subtitle)}</p><div class="meta">${tags(p.areas)}</div><span class="small">Open specification focus →</span></a>`).join('')}</div></section>`;
  }

  function tvSelector(){
    return `<div class="section"><label class="small" for="tvChoice">Your centre's chosen episode</label><select class="input" id="tvChoice"><option value="">Choose…</option>${tvOptions.map(x=>`<option ${state.selectedTV===x?'selected':''}>${esc(x)}</option>`).join('')}</select><p class="small">This is a personal study setting only; it does not change the OCR specification.</p></div>`;
  }

  function theoryPage(id){
    if(id){const t=theories.find(x=>x.id===id);if(!t)return notFound();const linked=products.filter(p=>['lftvd','news'].includes(p.id));return `${pageHead(t.area,t.name,t.short)}<div class="breadcrumbs"><a href="#/theory">Theory Library</a> / ${esc(t.name)}</div><div class="grid two"><div class="card content-card"><h2>Student-friendly explanation</h2><p>${esc(t.explain)}</p><h3>Use it when…</h3><p>${esc(t.apply)}</p></div><div class="card content-card"><h2>H009 requirement</h2><div class="alert info">${esc(t.required)}</div><h3>Good exam habit</h3><p>Apply the idea to precise evidence and the wording of the question. A theorist's name by itself earns nothing unless it develops knowledge, analysis or judgement.</p></div></div><section class="section"><div class="card content-card"><h2>Apply it, don't recite it</h2><div class="grid two">${linked.map(p=>`<a class="link-card theory-application" href="#/products/${p.id}"><span class="tag">${esc(p.form)}</span><h3>${esc(p.title)}</h3><p>Open the media/question ladder and decide where ${esc(t.short)} genuinely helps a point.</p></a>`).join('')}</div><div class="quote">Theory sentence test: if removing the theorist's name leaves the paragraph unchanged, you probably have not applied the theory.</div></div></section>`;}
    return `${pageHead('THEORY LIBRARY','The 9 academic ideas named by OCR','No random theorist dump. These are the theorists explicitly named in the current H009 subject-content table.')}
      <div class="alert info"><strong>Important:</strong> Learn these because they are part of the H009 theoretical framework and are required in the in-depth studies. OCR explicitly says theory does not need to be studied for the Section A set-product areas.</div>
      <section class="section"><div class="grid three">${theories.map(t=>`<a class="card link-card" href="#/theory/${t.id}"><span class="tag">${esc(t.area)}</span><h3>${esc(t.name)}</h3><p>${esc(t.short)}</p><span class="small">Explain + apply →</span></a>`).join('')}</div></section>`;
  }

  function exam(){
    return `${pageHead('H009/01 MEDIA TODAY','2 hours • 70 marks • 70%','The paper tests AO1 knowledge/understanding and AO2 application/analysis. OCR’s own examiner reports stress that different question structures require different approaches.')}
      <div class="exam-layout"><div class="exam-section"><span class="tag cyan">Section A</span><h3>The Media Theoretical Framework</h3><div class="marks">25 marks</div><ul><li>one 5-mark question</li><li>two 10-mark questions</li><li>AO1: 15 marks</li><li>AO2: 10 marks</li></ul></div><div class="exam-section"><span class="tag pink">Section B</span><h3>Long Form Television Drama</h3><div class="marks">20 marks</div><ul><li>one 20-mark extended response</li><li>AO1: 10 marks</li><li>AO2: 10 marks</li><li>synoptic</li><li>use chosen complete episode</li></ul></div><div class="exam-section"><span class="tag gold">Section C</span><h3>News and Online Media</h3><div class="marks">25 marks</div><ul><li>one 15-mark question</li><li>one 10-mark question</li><li>AO1: 10 marks</li><li>AO2: 15 marks</li><li>includes unseen sources</li></ul></div></div>
      <section class="section"><div class="grid two"><div class="card content-card"><h2>AO1 — Explain / know</h2><p><strong>AO1 is not a fact dump.</strong> The 2025 examiner report notes that weaker explanation answers sometimes listed knowledge without showing understanding. Build explicit cause-and-effect links and support them with precise examples from the required product.</p><div class="quote">Knowledge → specific product example → explain why it matters to the question.</div></div><div class="card content-card"><h2>AO2 — Analyse / apply</h2><p>AO2 requires you to apply the framework and contexts to media products. The 2025 report repeatedly warns against general discussion that is not anchored in precise product evidence.</p><div class="quote">Feature/evidence → analysis of meaning/effect → context/theory where relevant → judgement if the question asks for one.</div></div></div></section>
      <section class="section"><div class="card content-card"><h2>Extended response checklist</h2><div class="grid two"><div><h3>Section B — 20 marks</h3><ul><li>Answer the exact statement/question.</li><li>Analyse the chosen set episode, not television in general.</li><li>Use relevant academic ideas and arguments.</li><li>Make judgements and reach conclusions.</li><li>Draw from the full course where relevant because the section is synoptic.</li></ul></div><div><h3>Section C — 15 marks</h3><ul><li>Analyse and compare the unseen sources when instructed.</li><li>Keep comparison integrated rather than writing two unrelated mini-essays.</li><li>Use relevant contexts and academic ideas/arguments.</li><li>Reach a clear judgement/conclusion tied to the question.</li></ul></div></div></div></section>
      <section class="section"><div class="alert success"><strong>Timing principle:</strong> OCR’s 2025 report notes that successful candidates used the number of available marks as a guide to response length and balanced concise 5–10 mark answers with deeper analysis/argument for Questions 4 and 5.</div></section>`;
  }

  function nea(){
    return `${pageHead('H009/02/03 CREATING MEDIA','30 marks • 30% • AO3','A specification-locked production guide. The June 2027 brief itself is not yet live, so this page teaches only the fixed H009 rules plus recurring moderator guidance.')}
      <div class="alert"><strong>June 2027 live brief:</strong> OCR says annual briefs are published on 1 September. Do not start assessed production from an old or invented brief. When the 2027 brief is released, it must become the source of truth for product-specific production detail.</div>
      <section class="section"><div class="grid three"><div class="card"><span class="tag cyan">Option 1</span><h3>Moving-image advertising</h3><p>Research distinctive camerawork, editing, soundtrack and mise en scène.</p></div><div class="card"><span class="tag pink">Option 2</span><h3>Print advertising</h3><p>Research layout, typography, use of language and use of images.</p></div><div class="card"><span class="tag gold">Option 3</span><h3>Radio advertising</h3><p>Research use of music, voice and sound effects.</p></div></div></section>
      <section class="section"><div class="grid two"><div class="card content-card"><h2>1. Research and planning</h2><p>These preparatory activities are <strong>not separately marked</strong>, but OCR requires them for authentication and states that insufficient research/planning can restrict access to higher levels.</p><ul><li>Research professionally produced products similar in genre, style and form.</li><li>Analyse conventions, intertextuality and combinations of media language.</li><li>Plan the individual production. OCR gives indicative examples such as scripts, storyboards, location reports, casting/mise-en-scène notes, print mock-ups, brand-name design, rough cuts/drafts and audience research/feedback.</li></ul><div class="alert success"><strong>2025 moderator pattern:</strong> the strongest work was supported by detailed research and thorough planning; weak work often began with too little of either.</div></div><div class="card content-card"><h2>2. Statement of Intent</h2><p><strong>Approximately 350 words.</strong> It must outline how the learner proposes to use all four areas of the theoretical framework to communicate meaning and meet the chosen OCR brief.</p><div class="alert danger"><strong>Missing it matters:</strong> without a Statement of Intent, the maximum mark is capped at 24.</div><p>The 2025 moderators said the strongest statements explained in advance how media language, representation, audience appeal and industry context would be applied and justified the planned creative decisions.</p></div></div></section>
      <section class="section"><div class="card content-card"><h2>3. Production rules that cannot be ignored</h2><div class="grid two"><ul><li>Assessed responses are individual.</li><li>Others may appear or operate equipment under the assessed learner’s direction, but the learner must retain creative control.</li><li>The learner must create the final edit of moving-image/radio work or the final print product.</li><li>Work should meet the exact length and all production-detail requirements in the live brief.</li><li>If work exceeds the specified length, material beyond the limit cannot be credited.</li></ul><ul><li>All submitted production content must be original and created by the candidate, except music in audio/audio-visual briefs and existing brand logos as permitted by OCR.</li><li>Found material outside those exceptions cannot be credited.</li><li>OCR recommends approximately 20 hours of lesson time for the production itself, excluding preparatory research/planning.</li><li>Group work is not permitted.</li><li>Follow current JCQ/OCR AI rules and ensure the assessed work remains independently authenticatable.</li></ul></div></div></section>
      <section class="section"><div class="alert danger"><strong>2025 moderator common misconception:</strong> candidates cannot achieve Level 5 if they have not addressed all the production detail in their selected brief. Read every requirement, then turn it into a production checklist before making anything.</div></section>`;
  }

  function papersPage(){
    return `${pageHead('OFFICIAL OCR ASSESSMENT','Past papers, mark schemes and reports','Use the current specification to decide what is examinable, and use the papers/reports to learn how OCR asks for and rewards that knowledge.')}
      <div class="alert info"><strong>Set-product warning:</strong> the current cycle changed some set products. Older papers can still teach exam technique, but never use an older question to override the current H009 v2.4 specification.</div>
      <section class="section"><div class="grid">${papers.map(p=>`<div class="card paper-card"><div class="year-badge">${p.year}</div><div><h3>June ${p.year}</h3><p>${esc(p.insight)}</p><div class="paper-links">${p.links.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join('')}</div></div><span class="tag green">Official OCR</span></div>`).join('')}</div></section>
      <section class="section"><a class="primary-btn" href="${ASSESS_URL}" target="_blank" rel="noopener">Open the OCR assessment page ↗</a></section>`;
  }

  function revision(){
    if(!state.quiz) startQuiz(10,false);
    return renderQuiz();
  }

  function startQuiz(count=10,rerender=true){
    const shuffled=[...quizBank].sort(()=>Math.random()-.5).slice(0,Math.min(count,quizBank.length));
    state.quiz={questions:shuffled.map(q=>q.id),index:0,score:0,answered:false,selected:null};save();if(rerender)render();
  }
  function currentQ(){ if(!state.quiz)return null; return quizBank.find(q=>q.id===state.quiz.questions[state.quiz.index]); }
  function renderQuiz(){
    const q=currentQ(); if(!q) return `<div class="empty">No quiz loaded.</div>`;
    const total=state.quiz.questions.length, i=state.quiz.index, done=i>=total;
    if(done) return quizResults();
    return `${pageHead('REVISION MODE','10-question retrieval','Questions are specification-locked and deliberately test the distinctions students most often blur.')}
      <div class="quiz-shell card content-card"><div class="quiz-progress"><span>Question ${i+1} of ${total}</span><span>${state.quiz.score} correct</span></div><div class="meter"><span style="width:${Math.round((i/total)*100)}%"></span></div><div class="question">${esc(q.question)}</div><div class="answers">${q.answers.map((a,idx)=>{let cls='answer';if(state.quiz.answered){if(idx===q.correct)cls+=' correct';else if(idx===state.quiz.selected)cls+=' wrong';}return `<button class="${cls}" data-answer="${idx}" ${state.quiz.answered?'disabled':''}>${esc(a)}</button>`}).join('')}</div>${state.quiz.answered?`<div class="feedback"><strong>${state.quiz.selected===q.correct?'Correct.':'Not quite.'}</strong> ${esc(q.explanation)}</div><div class="quiz-actions"><button class="primary-btn" id="nextQ">${i===total-1?'See result':'Next question'}</button></div>`:''}</div>`;
  }
  function quizResults(){const total=state.quiz.questions.length;const pct=Math.round((state.quiz.score/total)*100);return `${pageHead('REVISION RESULT',`${state.quiz.score}/${total} — ${pct}%`,'Use the result to choose what to revisit; a high score is only useful if you can also explain and apply the knowledge in written answers.')}<div class="card content-card quiz-shell"><div class="stat">${pct}%</div><p>${pct>=80?'Strong retrieval. Move into past-paper practice and extended response.':pct>=60?'Reasonable base. Revisit the questions you guessed, then run another set.':'Return to the course map and set-product requirements before another quiz.'}</p><div class="quiz-actions"><button class="primary-btn" id="newQuiz">New 10-question set</button><a class="secondary-btn" href="#/exam">Exam skills</a></div></div>`;}

  function glossaryPage(){ return `${pageHead('REFERENCE','Glossary','Short definitions using H009 terminology. Search by term or concept.')}
    <div class="glossary-controls"><input class="input" id="glossarySearch" placeholder="Search glossary…"></div><div class="glossary-list" id="glossaryList">${renderGlossary('')}</div>`; }
  function renderGlossary(q){q=q.toLowerCase().trim();const rows=glossary.filter(([t,d])=>!q||t.toLowerCase().includes(q)||d.toLowerCase().includes(q));return rows.length?rows.map(([t,d])=>`<div class="glossary-item"><strong>${esc(t)}</strong><p>${esc(d)}</p></div>`).join(''):`<div class="empty">No glossary match.</div>`;}

  function sourcesPage(){
    return `${pageHead('SPECIFICATION LOCK','Why this site should not drift from OCR','The latest specification outranks teaching resources if any contradiction appears. This build uses H009 Version 2.4 (March 2026) as the qualification source of truth.')}
      <div class="grid three"><div class="card"><div class="stat">H009</div><div class="stat-label">AS Level only</div></div><div class="card"><div class="stat">2.4</div><div class="stat-label">Specification version • March 2026</div></div><div class="card"><div class="stat">2027</div><div class="stat-label">Final assessment • no resit opportunity</div></div></div>
      <section class="section"><div class="card content-card"><h2>Locked rules</h2><ul><li>This site is <strong>OCR AS Level Media Studies H009</strong>, not A Level H409.</li><li>Where OCR changes a set product, assessment rule or NEA brief, the current OCR specification/brief wins.</li><li>Section A products are taught only through the framework areas OCR specifies for each form.</li><li>Sections B and C are in-depth studies across all four framework areas, including related theories and relevant contexts.</li><li>No live June 2027 NEA production detail is invented before OCR publishes the brief.</li></ul></div></section>
      <section class="section"><div class="section-head"><div><h2>Sources used in this build</h2><p>Official OCR first; authoritative first-party sources for current product/ownership facts.</p></div></div><div class="source-list">${sources.map(([name,desc,url])=>`<div class="source-item"><div><strong>${esc(name)}</strong><br><small>${esc(desc)}</small></div><a href="${url}" target="_blank" rel="noopener">Open ↗</a></div>`).join('')}</div></section>
      <section class="section"><div class="alert success"><strong>Audit note:</strong> the site explicitly preserves several easy-to-miss H009 distinctions: Film is industries-only in Section A; The Big Issue Section A study does not extend online; the two music videos do not have to be compared; Section B is synoptic; and theory is required in the in-depth studies but explicitly not required for the named Section A product areas.</div></section>`;
  }

  function searchPage(q){
    q=(q||'').trim().toLowerCase();
    const results=[];
    framework.forEach(x=>{const txt=[x.title,x.definition,...x.must,...x.theories].join(' ').toLowerCase();if(txt.includes(q))results.push(['Framework',x.title,`#/framework/${x.id}`,x.definition]);});
    products.forEach(x=>{const txt=[x.form,x.title,x.subtitle,...x.areas,...x.contexts,...x.requirements,...(x.facts||[]),...(x.options||[])].join(' ').toLowerCase();if(txt.includes(q))results.push(['Set product',x.title,`#/products/${x.id}`,x.form+' • '+x.subtitle]);});
    theories.forEach(x=>{const txt=Object.values(x).join(' ').toLowerCase();if(txt.includes(q))results.push(['Theory',x.name,`#/theory/${x.id}`,x.short]);});
    Object.entries(mediaStudy).forEach(([pid,m])=>{const p=products.find(x=>x.id===pid);const txt=JSON.stringify(m).toLowerCase();if(p&&txt.includes(q))results.push(['Media study',p.title,`#/products/${pid}`,'Official/supporting media + guided questions']);});
    glossary.forEach(([t,d])=>{if((t+' '+d).toLowerCase().includes(q))results.push(['Glossary',t,'#/glossary',d]);});
    return `${pageHead('SEARCH',`Results for “${esc(q)}”`,`${results.length} matches across the H009 hub.`)}<div class="grid">${results.length?results.slice(0,40).map(r=>`<a class="card link-card" href="${r[2]}"><span class="tag">${r[0]}</span><h3>${esc(r[1])}</h3><p>${esc(r[3])}</p></a>`).join(''):`<div class="empty">No result. Try a product name, framework area, theorist or exam term.</div>`}</div>`;
  }

  function confidenceSummary(){
    const rows=lessons.map(l=>[l,state.confidence[l.id]||0]);
    const labels=['Not rated','Not yet','Getting there','Confident'];
    return `${pageHead('CONFIDENCE','Your topic confidence','Stored locally on this device.')}
      <div class="grid three">${[1,2,3].map(n=>`<div class="card"><div class="stat">${rows.filter(r=>r[1]===n).length}</div><div class="stat-label">${labels[n]}</div></div>`).join('')}</div>
      <section class="section"><div class="lesson-list">${rows.map(([l,c])=>`<div class="lesson-row"><span class="tag">${esc(l.group)}</span><div><strong>${esc(l.title)}</strong><small>${esc(l.desc)}</small></div><span class="tag ${c===3?'green':c===2?'gold':c===1?'danger':''}">${labels[c]}</span></div>`).join('')}</div></section>`;
  }

  function notFound(){return `${pageHead('404','Page not found','That route is not part of this build.')}<a class="primary-btn" href="#/home">Back home</a>`;}

  function render(){
    let hash=location.hash||'#/home'; const parts=hash.replace(/^#\//,'').split('/'); const route=parts[0]||'home'; const id=parts[1];
    let html='';
    if(route==='home')html=home(); else if(route==='course')html=course(); else if(route==='framework')html=frameworkPage(id); else if(route==='products')html=productsPage(id); else if(route==='media')html=mediaLab(); else if(route==='theory')html=theoryPage(id); else if(route==='exam')html=exam(); else if(route==='revision')html=revision(); else if(route==='nea')html=nea(); else if(route==='papers')html=papersPage(); else if(route==='glossary')html=glossaryPage(); else if(route==='sources')html=sourcesPage(); else if(route==='search')html=searchPage(decodeURIComponent(parts.slice(1).join('/'))); else if(route==='confidence')html=confidenceSummary(); else html=notFound();
    app.innerHTML=html; setActive(route); updateProgress(); app.focus({preventScroll:true}); window.scrollTo({top:0,behavior:'instant'}); sidebar.classList.remove('open');backdrop.classList.remove('show'); bindPage();
  }

  function bindPage(){
    document.querySelectorAll('.lesson-check').forEach(el=>el.addEventListener('change',()=>{state.completed[el.dataset.id]=el.checked;save();toastMsg(el.checked?'Checkpoint complete':'Checkpoint reopened');}));
    document.querySelectorAll('[data-conf]').forEach(btn=>btn.addEventListener('click',()=>{state.confidence[btn.dataset.conf]=Number(btn.dataset.level);save();render();}));
    const tv=document.getElementById('tvChoice'); if(tv)tv.addEventListener('change',()=>{state.selectedTV=tv.value;save();toastMsg('TV study choice saved');});
    document.querySelectorAll('[data-answer]').forEach(btn=>btn.addEventListener('click',()=>{if(state.quiz.answered)return;const q=currentQ();state.quiz.selected=Number(btn.dataset.answer);state.quiz.answered=true;if(state.quiz.selected===q.correct)state.quiz.score++;save();render();}));
    const next=document.getElementById('nextQ'); if(next)next.addEventListener('click',()=>{state.quiz.index++;state.quiz.answered=false;state.quiz.selected=null;save();render();});
    const nq=document.getElementById('newQuiz'); if(nq)nq.addEventListener('click',()=>startQuiz(10));
    const gs=document.getElementById('glossarySearch'); if(gs)gs.addEventListener('input',()=>{document.getElementById('glossaryList').innerHTML=renderGlossary(gs.value);});
    document.querySelectorAll('.media-upload-input').forEach(input=>input.addEventListener('change',()=>{const file=input.files?.[0];const target=document.getElementById(input.dataset.preview);if(!file||!target)return;const url=URL.createObjectURL(file);target.innerHTML=`<img src="${url}" alt="Locally selected study image">`;toastMsg('Image loaded locally — not uploaded');}));
  }

  searchInput.addEventListener('keydown',e=>{if(e.key==='Enter'&&searchInput.value.trim()){location.hash='#/search/'+encodeURIComponent(searchInput.value.trim());searchInput.blur();}});
  searchInput.addEventListener('search',()=>{if(searchInput.value.trim())location.hash='#/search/'+encodeURIComponent(searchInput.value.trim());});
  document.getElementById('confidenceBtn').addEventListener('click',()=>location.hash='#/confidence');
  document.getElementById('menuBtn').addEventListener('click',()=>{sidebar.classList.add('open');backdrop.classList.add('show');});
  backdrop.addEventListener('click',()=>{sidebar.classList.remove('open');backdrop.classList.remove('show');});
  window.addEventListener('hashchange',render);
  render();
})();
