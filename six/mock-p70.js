/* ===========================================================================
   TCAS70 LAUNCHPAD — PREDICTED TCAS70  (p70)
   The single most likely shape and content of the March 2027 paper: the TCAS69
   blueprint, one notch harder. Stand-alone: assigned to window.P70, not pushed
   into MOCKS, so it does not join the gated mock chain.
   All names, brands, institutions, experts and quotations are fictional or
   illustrative. Flood figures come only from the skill fact sheet (DDPM 4 Oct
   2026; press reports 2 Oct 2026); chart data are illustrative.
   =========================================================================== */

/* ------------------------------------------------ SECTION I dialogues */
var P70_C1 = [
  {who:'Situation', text:'At a university library help desk'},
  {who:'Kanya', text:'Hi. I booked Group Study Room 4 from two to four this afternoon, but there’s already a group in there, and they say the room is theirs.'},
  {who:'Librarian', text:'Let me check the system. … Oh dear. ___(1)___ It looks as if the room was booked twice.'},
  {who:'Kanya', text:'Twice? We have a presentation tomorrow morning, and all five of us have come in specially.'},
  {who:'Librarian', text:'___(2)___ The other group booked first, though, so I’m afraid I can’t ask them to leave.'},
  {who:'Kanya', text:'So what are we supposed to do? Sit on the floor?'},
  {who:'Librarian', text:'Not at all. ___(3)___ Room 9 on the third floor is free until six, and it has a bigger screen.'},
  {who:'Kanya', text:'Oh, that’s even better. ___(4)___'},
  {who:'Librarian', text:'My pleasure. And I’ll report the double booking so that it doesn’t happen to anyone else.'}
];

var P70_C2 = [
  {who:'Situation', text:'Two classmates after a group presentation'},
  {who:'Bow', text:'Well, that was a disaster. Did you see Ajarn Somchai’s face when our slide said the capital of Thailand was Chiang Mai?'},
  {who:'Pim', text:'How could I miss it? ___(5)___ Who made that slide, anyway?'},
  {who:'Bow', text:'Tee did. He asked an AI tool to write the whole history section and didn’t check a single fact.'},
  {who:'Pim', text:'Typical. He always ___(6)___, and then the rest of us pay for it.'},
  {who:'Bow', text:'To be fair, he did apologise to the class.'},
  {who:'Pim', text:'Sure, but an apology won’t change our marks. ___(7)___ we got the lowest score in the room.'},
  {who:'Bow', text:'Look, Ajarn said we can redo the history section and present it again on Friday.'},
  {who:'Pim', text:'Really? Well, ___(8)___ This time, we check every fact ourselves.'},
  {who:'Bow', text:'Deal. And Tee is buying the bubble tea.'}
];

var P70_C3 = [
  {who:'Situation', text:'A Thai student and her German homestay guest before a family dinner'},
  {who:'Lena', text:'Fon, before we go downstairs, is there anything I should know? I don’t want to offend your grandparents.'},
  {who:'Fon', text:'Don’t worry, they’re very relaxed. ___(9)___ when you greet them, a small wai with a slight bow is perfect.'},
  {who:'Lena', text:'Like this? Hands together, fingertips near my chin?'},
  {who:'Fon', text:'Exactly. And try not to point your feet at anyone when you sit on the floor. ___(10)___ the feet are seen as the lowest part of the body.'},
  {who:'Lena', text:'Oh, I had no idea. Anything else?'},
  {who:'Fon', text:'Just don’t be surprised if Grandma keeps putting food on your plate. ___(11)___ She won’t stop until you tell her you’re full.'},
  {who:'Lena', text:'Then I’ll pace myself. And what if I really can’t eat any more?'},
  {who:'Fon', text:'Leave a little on your plate. ___(12)___ an empty plate tells her you’re still hungry.'},
  {who:'Lena', text:'Good to know. That’s the exact opposite of what my mother taught me!'}
];

var P70_LONG = [
  {who:'Situation', text:'The first lesson of an AI-literacy class. Ms Duangjai is the teacher; Praew, Nam and Ploy are students.'},
  {who:'Ms Duangjai', text:'Good morning, everyone. Phones away, please. ___(13)___ let me introduce the newest member of our school: VeriText, an AI detector. It can tell whether an essay was written by a human or by a machine. Last term, several essays in this school turned out to be the work of chatbots, and this term I intend to catch every single one.'},
  {who:'Praew', text:'Can it really do that, Ajarn? I read that these tools make quite a lot of mistakes.'},
  {who:'Ms Duangjai', text:'(smiling) Not this one. The company says it’s 99 percent accurate. ___(14)___ let’s test it on your homework essays. Nam, yours first.'},
  {who:'Nam', text:'(nervously) Mine? ___(15)___'},
  {who:'Ms Duangjai', text:'(typing) “Human-written, 96 percent confidence.” Well done, Nam.'},
  {who:'Nam', text:'Phew. I spent the whole weekend on that essay.'},
  {who:'Ms Duangjai', text:'Ploy, you’re next. … Oh. “AI-generated, 91 percent confidence.” Ploy, ___(16)___?'},
  {who:'Ploy', text:'(shocked) I wrote every word myself! My mum watched me do it at the kitchen table, and I still have my handwritten draft, with all the crossings-out.'},
  {who:'Ms Duangjai', text:'I’d like to believe you, Ploy, but the numbers ___(17)___. A machine has no favourites.'},
  {who:'Praew', text:'Ajarn, before you decide, may I test one more text? Just to be sure the tool is fair. It will only take a minute.'},
  {who:'Ms Duangjai', text:'(sighing) Fine. ___(18)___ we don’t have all day.'},
  {who:'Praew', text:'(typing) “AI-generated, 98 percent confidence.”'},
  {who:'Ms Duangjai', text:'There you are. Whose essay is that?'},
  {who:'Praew', text:'It’s the model answer on page 3 of your handout, Ajarn. The one you wrote in 2009, years before anyone had heard of ChatGPT.'},
  {who:'Ms Duangjai', text:'(after a long pause) ___(19)___'},
  {who:'Ploy', text:'So … do I still get a zero?'},
  {who:'Ms Duangjai', text:'___(20)___ And I think I need to have a little talk with the company that sold us VeriText.'}
];

/* ------------------------------------------------ SECTION II ads */
var P70_AD1 = { brand:'SpeakUp Academy',
  headline:'Stop rehearsing in your head. Start speaking on stage.',
  body:['A two-weekend public-speaking bootcamp for students aged 15–18, taught in English by experienced debate coaches.'],
  bullets:['Saturday and Sunday, 9–10 and 16–17 January 2027, 09:00–15:00', 'Small groups: no more than 12 students per coach', 'Every session filmed — take home your own video feedback', 'Final showcase: a three-minute speech in front of parents and a guest panel', 'Sukhumvit campus, five minutes’ walk from BTS Asok'],
  price:'7,900 baht · Early-bird price 6,500 baht if you register by 30 November 2026',
  cta:'Register at speakup.example/bootcamp',
  fine:'Lunch and course book included. Full refund if you cancel at least 14 days before the first session; after that, a 50% refund. Students who miss more than one session cannot take part in the showcase.',
  source:'Illustrative advertisement written for TCAS70 practice, October 2026 (SpeakUp Academy is fictional)' };

var P70_AD2 = { brand:'REFILL & CO. · Zero-Waste Refill Store',
  headline:'Your bottle. Our shampoo. No plastic in between.',
  body:['Bring any clean container and fill it with shampoo, washing-up liquid, rice, nuts and more. You pay only for what you take, by the gram.'],
  bullets:['More than 120 products, all made by local producers', 'No container? Borrow a glass jar for a 50-baht deposit, paid back when you return the jar', 'Loyalty card: your 10th refill of any liquid product is free', 'Open daily 10:00–20:00 · Ari, next to the Saturday market'],
  price:'GRAND OPENING WEEK · 7–14 December 2026 · 20% off every refill',
  cta:'Follow @refillandco for our weekly “bring a friend” deals',
  fine:'Containers must be clean and dry. Opening discount not valid on gift sets. Loyalty stamps expire after six months.',
  source:'Illustrative advertisement written for TCAS70 practice, October 2026 (REFILL & CO. is fictional)' };

/* ------------------------------------------------ SECTION II review */
var P70_REVIEW = 'Review: ScribeMate — the AI note-taker that listens so you don’t have to?\n\n' +
'(1) As a first-year engineering student, I spend about twenty hours a week in lectures, and my handwritten notes have never kept up. So when a friend recommended ScribeMate, an app that records a lecture, turns it into text and produces a one-page summary, I paid for the 149-baht monthly plan and used it for a whole semester.\n\n' +
'(2) The transcription is impressive. In a quiet room it caught almost every word, even when my calculus professor spoke at top speed, and I could search the text for a term like “eigenvalue” and jump straight to that moment in the recording.\n\n' +
'(3) The summaries are another matter. They are tidy and well organised, but now and then they state things the lecturer never said. Once, the app confidently “summarised” a formula that had been written on the board but never spoken aloud, and it got the formula wrong.\n\n' +
'(4) Background noise is another weakness. In a large hall full of humming air-conditioners and whispering students, accuracy dropped noticeably, and twice the app labelled my professor “Speaker 3”.\n\n' +
'(5) Privacy deserves a mention, too. Two of my lecturers ban recording altogether, yet ScribeMate never reminds users to ask permission, so it is easy to break a rule without realising it.\n\n' +
'(6) Would I pay for it again? Yes, but I would use it differently. ScribeMate is an excellent searchable record of what was said; it is not a substitute for listening, and its summaries should be checked against the slides before anyone revises from them.';
var P70_REVIEW_SRC = 'Source: adapted for TCAS70 practice from a student’s tech blog, September 2026 (ScribeMate is a fictional app)';

/* ------------------------------------------------ SECTION II news */
var P70_NEWS = 'Factories restart, families wait: what we know about the flood recovery\nBy Lantern reporter Siriporn Chaiyasit\n\n' +
'(1) As the water slowly falls in Bangkok, attention is turning from rescue to recovery. Here is what we know so far.\n\n' +
'(2) How big are the floods? According to the Department of Disaster Prevention and Mitigation (DDPM), 3,262,676 people in 1,171,165 households had been affected as of 4 October.\n\n' +
'(3) At least 31 people have died. On the same date, 27 provinces, as well as Bangkok, were still under water.\n\n' +
'(4) Why did it happen? Officials point to two causes arriving together: heavy rain that had fallen almost without a break since 16 September, and water released from the Chao Phraya Dam at between 1,500 and 2,500 cubic metres per second.\n\n' +
'(5) Is the water going down? In Bangkok, yes. In the Central region, however, levels were still rising in early October, so the worst may not yet be over for many communities there.\n\n' +
'(6) What help is available? A government disaster-insurance scheme was launched on 1 October. It offers an initial flood payout of 10,000 baht.\n\n' +
'(7) By 3 October, 702,217 people had registered for flood aid.\n\n' +
'(8) Some families say the money is welcome but small. “Ten thousand baht will replace our fridge,” said a mother of three in the Central region. “It won’t replace the rice we lost.”\n\n' +
'(9) What about businesses? The Federation of Thai Industries estimated that its members lost 1.02 billion baht between 24 and 30 September alone.\n\n' +
'(10) Honda paused production at two of its plants from 2 to 6 October.\n\n' +
'(11) Economists warn that the true cost is higher. “The factory figures are only the visible part,” said Dr Anchalee Ruangsri, an economist at Chao Phraya University. “Street vendors, small shops and farm workers lose income too, and most of them do not belong to any federation.”\n\n' +
'(12) Were people warned in time? Warnings were reportedly sent to phones by cell broadcast, and temporary flood barriers were reinforced, but residents’ experiences have varied widely.\n\n' +
'(13) What happens next? Dr Anchalee expects recovery for small businesses to take “months, not weeks”.\n\n' +
'(14) She also urged officials to keep the aid process simple. “A payout only helps if people can claim it,” she said. “Many older residents still do not know how to register online.”\n\n' +
'(15) In the meantime, she advised families to photograph any damage before they start cleaning up, because pictures can support a claim later.';
var P70_NEWS_SRC = 'Source: The Bangkok Lantern (a fictional newspaper), 6 October 2026, adapted for TCAS70 practice. Figures: DDPM report of 4 October 2026 and press reports of 2 October 2026. Dr Anchalee, Chao Phraya University and the quotations are illustrative.';

/* ------------------------------------------------ SECTION II visuals */
var P70_VIS1 = { kind:'bar',
  title:'Average mobile data used per smartphone user each month, five Southeast Asian countries, 2023 and 2026',
  unit:'GB per month',
  labels:['Thailand', 'Vietnam', 'Malaysia', 'Indonesia', 'Philippines'],
  series:[{ name:'2023',
  values:[24, 14, 26, 12, 9] }, { name:'2026',
  values:[41, 27, 33, 22, 18] }],
  note:'Figures are rounded to the nearest gigabyte (GB). Illustrative data for practice; not official statistics.',
  source:'Illustrative data written for TCAS70 practice, 2026' };

var P70_VIS2 = { kind:'pie',
  title:'How students aged 15–18 say they FIRST check whether a viral news story is true (survey of 1,500 students in Thailand)',
  unit:'%',
  slices:[{ label:'Ask an AI chatbot',
  value:27 }, { label:'Read the comments under the post',
  value:24 }, { label:'Search for the story on a news website',
  value:19 }, { label:'Ask friends or family',
  value:14 }, { label:'Use a fact-checking website',
  value:9 }, { label:'Do not check at all',
  value:7 }],
  note:'Of the 27% who ask an AI chatbot, 17% were students in Bangkok and 10% were students in other provinces. Illustrative data for practice.',
  source:'Illustrative data written for TCAS70 practice, 2026' };

/* ------------------------------------------------ SECTION II articles */
var P70_ART1 = 'The Silent Language of the Thai Classroom\n\n' +
'(1) When Daniel, a young teacher from Canada, began working at a secondary school in Nakhon Ratchasima, his first lessons puzzled him. He would ask a question, wait, and receive nothing but polite smiles. “I assumed they hadn’t understood,” he recalls, “so I explained everything again, more slowly. The smiles got wider, and the silence got longer.” It took him most of a term to realise that his students had understood perfectly well. What he had misread was not their English but their silence.\n\n' +
'(2) Researchers who study intercultural communication argue that much of what we “say” in a classroom is never spoken at all. Eye contact, posture, gestures, facial expressions and even the length of a pause all carry meaning, and that meaning is shaped by culture. Problems arise not because one set of signals is right and another wrong, but because people tend to interpret unfamiliar signals through the lens of their own.\n\n' +
'(3) Silence is a good example. In many Western classrooms, a quick answer is taken as a sign of intelligence and engagement, and a long pause can feel uncomfortable. In Thailand, by contrast, answering instantly may look boastful, and correcting a teacher in public can cause both sides to lose face. A pause may therefore signal respect or careful thought rather than confusion. Students may also wait to see whether a classmate with higher status, such as the class president, wishes to speak first.\n\n' +
'(4) The famous Thai smile is another source of confusion. Visitors often treat it as a simple expression of happiness, yet Thai speakers smile in a far wider range of situations: to apologise, to soften a refusal, to hide embarrassment or to calm a tense moment. A student who smiles while admitting that she has not finished her homework is not being cheeky; she is more likely trying to keep the atmosphere pleasant while delivering unwelcome news.\n\n' +
'(5) Eye contact follows similar rules. Teachers from cultures that value directness may expect students to look them in the eye as a sign of honesty. Many Thai students, however, have been brought up to lower their gaze slightly when speaking to someone older or more senior. To an unprepared foreigner, this deference can look like guilt or a lack of confidence.\n\n' +
'(6) None of this means that every Thai student behaves in the same way. Cultural patterns are tendencies, not rules, and they vary with region, generation and personality. A student who has grown up watching English-language videos online may be far more comfortable answering out loud than her parents ever were. Stereotypes, even well-meaning ones, can be as misleading as ignorance.\n\n' +
'(7) What, then, can teachers do? Daniel eventually changed his approach. Instead of firing questions at the whole class, he gave students a minute to discuss their answers in pairs before asking anyone to speak. He also began collecting short written questions at the end of each lesson. “The difference was remarkable,” he says. “The same students who had seemed silent were full of ideas. They just needed a way of speaking that didn’t put anyone on the spot.”\n\n' +
'(8) The lesson applies far beyond Thailand. In an increasingly connected world, the ability to read silent signals with curiosity rather than judgement may be as valuable as any grammar rule. As Daniel puts it, “I came to teach English, but my students taught me how to listen.”';
var P70_ART1_SRC = 'Source: adapted for TCAS70 practice from a feature on intercultural communication in an education magazine, July 2026 (Daniel is a fictional teacher)';

var P70_ART2 = 'When the Homework Writes Itself\n\n' +
'(1) For more than a century, the take-home essay has been one of education’s most trusted tools. A student reads, thinks, drafts and revises, and the finished product offers the teacher a window into that process. Generative AI has cracked the window. A chatbot can now produce a fluent, well-structured essay on almost any topic in seconds, and the product no longer proves that the process ever took place.\n\n' +
'(2) The first reaction of many schools was to fight technology with technology. AI detectors, which claim to estimate the probability that a text was machine-written, were adopted quickly and enthusiastically. Their record has been disappointing. Independent tests have found that they can be fooled by simple rewording and, more worryingly, that they sometimes flag genuine student writing as artificial, particularly when the writer is a non-native speaker whose style is careful and predictable. An accusation of cheating based on a number that nobody can explain is, as one head teacher put it, “a verdict without a judge.”\n\n' +
'(3) A second reaction has been to retreat to the exam hall. Some schools have replaced coursework with handwritten essays completed under supervision. This certainly removes the chatbot, but it removes much else besides: the time to research, the chance to revise, and the kind of extended thinking that a forty-minute test cannot capture. Critics argue that it rewards speed rather than depth.\n\n' +
'(4) A growing number of teachers are therefore experimenting with a third path: assessing the process as well as the product. In a “process portfolio”, students submit their notes, outlines and successive drafts along with the final essay, so that the teacher can see how an argument developed. Others have revived an ancient method, the oral defence. After handing in an essay, each student spends five minutes explaining and defending one of its claims. “A student who has really written the essay can talk about it for hours,” says one secondary-school teacher in Chiang Mai. “A student who hasn’t usually runs out of things to say in about thirty seconds.”\n\n' +
'(5) Some educators go further and argue that banning AI is neither possible nor desirable. Since the tools are becoming ubiquitous in universities and workplaces, they say, schools have a duty to teach students to use them well: to question their answers, to check their sources and to recognise their confident mistakes. In such classrooms, students might be asked to critique an AI-generated essay rather than write one from scratch.\n\n' +
'(6) These approaches are not without costs. Oral defences take time that large classes rarely have, and portfolios multiply the amount of marking. There are also questions of fairness. Students with fast internet and paid AI subscriptions enjoy advantages that their classmates lack, and confident speakers may shine in an oral defence regardless of the quality of their written work.\n\n' +
'(7) Still, the upheaval has forced a useful question into the open: what is homework actually for? If its purpose is to produce a document, AI has made it obsolete. If its purpose is to develop a mind, the challenge is to design tasks in which the thinking cannot be outsourced. The essay, in other words, may well survive, but only if teachers stop treating the finished page as proof of the journey.';
var P70_ART2_SRC = 'Source: adapted for TCAS70 practice from an opinion piece in an education magazine, August 2026 (the teachers quoted are illustrative)';

/* ------------------------------------------------ SECTION III passages */
var P70_TC1 = 'Passage 1\n\nFew Thai words are as difficult to translate as <em>kreng jai</em>. Dictionaries often define it as “consideration for others,” but the idea goes deeper: it describes a reluctance to impose on someone, whether by putting them to trouble ___(61)___ by causing them embarrassment. A student who feels kreng jai may avoid asking a busy teacher for help, even when she is completely lost. The first reaction of many foreigners who are new to the country ___(62)___ one of confusion, because they mistake this restraint for a lack of interest. ___(63)___, it usually reflects a deep concern for the feelings of others. Psychologists note that the habit has clear benefits, such as smoother relationships and fewer open conflicts, ___(64)___ it can also become a burden. Employees who feel too kreng jai to report a problem may allow small mistakes to grow into serious ones. The challenge for Thai workplaces is to keep ___(65)___ makes the value so admirable while encouraging people to speak up when it matters.';

var P70_TC2 = 'Passage 2\n\nAfter the floods of September and October 2026, many Bangkok residents began asking whether their city could learn from the “sponge city” movement. The idea, first ___(66)___ on a large scale in China in the 2010s, is simple: instead of pushing rainwater away as fast as possible through concrete drains, a city should absorb it, store it and release it slowly. Parks that can flood safely, pavements made of ___(67)___ materials and rooftop gardens all help the ground soak up water like a sponge. Supporters say such designs are not only better at ___(68)___ floods but also cool the city and create green space for residents. Critics, however, point out that a sponge city requires large areas of open land, ___(69)___ is scarce and expensive in central Bangkok. They also warn that the approach works best when it is ___(70)___ planned across a whole river basin, not just within the borders of a single city.';

var P70_TC3 = 'Passage 3\n\nAnyone who has explained a difficult idea to a younger sibling knows that teaching can be a powerful way of learning. Psychologists call this the <em>protégé effect</em>. In a typical experiment, students who ___(71)___ that they would later have to teach a topic learned it more deeply than students who expected only to take a test, even though ___(72)___ student in the first group actually taught anyone. The benefit seems to ___(73)___ the way people prepare: future teachers organise information more clearly, look for links between ideas and try to predict the questions they might be asked. The effect is especially ___(74)___ for students who struggle with motivation, because being responsible for someone else’s learning makes the work feel meaningful. Today, some learning apps take ___(75)___ of this by asking students to teach a cartoon character, which “asks” them questions in return.';

/* =========================================================================== */
var P70_PARTS = [

  { code:'I-1', part:'SECTION I: LISTENING AND SPEAKING SKILLS', title:'Part I: Short Conversations (Items 1–12)',
    instructions:'Choose the best answers to complete the following conversations.', points:1.25, items:[

    { id:'p70-1', type:'gap', tag:'cv-complain', level:'B1+', lines:P70_C1, blank:'(1)',
      stem:'Choose the best option for blank (1).',
      options:['I do apologise.','You’re in the wrong building.','That room has been empty all day.','The system shows no booking in your name.'],
      answer:0,
      why:'The librarian then explains the mistake (“the room was booked twice”), so the blank must react to the problem with an apology: “I do apologise.” “The system shows no booking in your name” clashes with the next line, which confirms that Kanya’s booking exists, and the empty-room and wrong-building options contradict what Kanya has just seen.' },

    { id:'p70-2', type:'gap', tag:'cv-register', level:'B2', lines:P70_C1, blank:'(2)',
      stem:'Choose the best option for blank (2).',
      options:['That’s not really my problem.','Then you should have arrived earlier.','Great, so you won’t need the room after all.','I completely understand how frustrating that is.'],
      answer:3,
      why:'Kanya is upset, and the librarian goes on to give bad news politely (“though, so I’m afraid…”), so she first shows sympathy: “I completely understand how frustrating that is.” “That’s not really my problem” is far too rude for a service desk, arriving earlier would not have helped because the room was double-booked, and “you won’t need the room” clashes with her presentation tomorrow.' },

    { id:'p70-3', type:'gap', tag:'cv-next', level:'B1+', lines:P70_C1, blank:'(3)',
      stem:'Choose the best option for blank (3).',
      options:['Here’s what I can do.','That’s entirely up to you.','I’ll see you again tomorrow.','You could try the public library in town.'],
      answer:0,
      why:'The next sentence offers a solution (“Room 9 … is free until six”), so the blank must introduce an offer: “Here’s what I can do.” “That’s entirely up to you” leaves Kanya without help, which the following offer contradicts, and sending her to another library clashes with the free room on the third floor.' },

    { id:'p70-4', type:'gap', tag:'cv-thanks', level:'B2', lines:P70_C1, blank:'(4)',
      stem:'Choose the best option for blank (4).',
      options:['Is that the best you can do?','Never mind, we’ll manage somehow.','Don’t worry, it happens to everyone.','Thanks for sorting it out so quickly.'],
      answer:3,
      why:'The librarian answers “My pleasure,” the standard reply to thanks, so Kanya must be thanking her. “Never mind, we’ll manage somehow” sounds disappointed, which clashes with “that’s even better,” and “Don’t worry, it happens to everyone” is what the person who made the mistake would hear, not say.' },

    { id:'p70-5', type:'gap', tag:'id-reaction', level:'B2+', lines:P70_C2, blank:'(5)',
      stem:'Choose the best option for blank (5).',
      options:['It was a piece of cake.','I was over the moon about it.','I couldn’t see a thing from my seat.','I wanted the ground to swallow me up.'],
      answer:3,
      why:'“How could I miss it?” shows Pim saw the mistake, and the situation was “a disaster,” so she needs an idiom of embarrassment: wanting the ground to swallow you up. “Over the moon” means delighted and “a piece of cake” means easy, which do not fit a disaster; “I couldn’t see a thing” contradicts “How could I miss it?”' },

    { id:'p70-6', type:'gap', tag:'id-situation', level:'B2+', lines:P70_C2, blank:'(6)',
      stem:'Choose the best option for blank (6).',
      options:['cuts corners','pulls his weight','goes the extra mile','keeps us in the loop'],
      answer:0,
      why:'Tee let an AI write the section “and didn’t check a single fact,” which means doing a job badly to save effort: he cuts corners. “Pulls his weight” and “goes the extra mile” mean doing your share or more, the opposite of what happened, and keeping people in the loop means keeping them informed, which does not explain why the others “pay for it.”' },

    { id:'p70-7', type:'gap', tag:'dm-add', level:'B2+', lines:P70_C2, blank:'(7)',
      stem:'Choose the best option for blank (7).',
      options:['Even so,','By the way,','On top of that,','In other words,'],
      answer:2,
      why:'Pim has one complaint (an apology won’t change the marks) and adds a second, worse fact (the lowest score in the room), so she needs an adding marker: “On top of that.” “Even so” introduces a contrast, “In other words” restates the same idea, and “By the way” changes the topic.' },

    { id:'p70-8', type:'gap', tag:'id-proverb', level:'B2+', lines:P70_C2, blank:'(8)',
      stem:'Choose the best option for blank (8).',
      options:['too many cooks spoil the broth.','every cloud has a silver lining.','the early bird catches the worm.','don’t count your chickens before they hatch.'],
      answer:1,
      why:'Bow has just found something good in the bad situation, a chance to present again, so Pim uses the proverb about good things hidden in bad ones: “every cloud has a silver lining.” “Too many cooks” blames having too many people working together, but the problem was one person working alone; the other two sayings are about acting early and celebrating too soon.' },

    { id:'p70-9', type:'gap', tag:'dm-contrast', level:'B2', lines:P70_C3, blank:'(9)',
      stem:'Choose the best option for blank (9).',
      options:['As a result,','In other words,','On the contrary,','Having said that,'],
      answer:3,
      why:'Fon first says the grandparents are “very relaxed” and then gives a custom Lena should still follow, so she needs a marker that limits what she has just said: “Having said that.” “As a result” would make the wai a consequence of being relaxed, “In other words” would mean the two ideas are the same, and “On the contrary” must answer a negative statement.' },

    { id:'p70-10', type:'gap', tag:'dm-stance', level:'B2+', lines:P70_C3, blank:'(10)',
      stem:'Choose the best option for blank (10).',
      options:['You see,','Even so,','Mind you,','All in all,'],
      answer:0,
      why:'The sentence after the blank gives the reason for the advice (“the feet are seen as the lowest part of the body”), and “You see” introduces an explanation. “Mind you” adds a small warning that limits a statement, “Even so” introduces a contrast, and “All in all” sums up; none of them introduces a reason.' },

    { id:'p70-11', type:'gap', tag:'cv-register', level:'B2', lines:P70_C3, blank:'(11)',
      stem:'Choose the best option for blank (11).',
      options:['It’s her way of saying welcome.','She’s worried you eat too much.','She only does it when she’s angry.','It means she wants you to leave early.'],
      answer:0,
      why:'Fon is preparing Lena not to be surprised by Grandma’s generosity, and the next sentence says she “won’t stop until you tell her you’re full,” so the custom is a sign of hospitality: “her way of saying welcome.” Worrying that Lena eats too much contradicts filling her plate, and anger or wanting a guest to leave early clashes with Fon’s relaxed, friendly tone.' },

    { id:'p70-12', type:'gap', tag:'cv-advice', level:'B2+', lines:P70_C3, blank:'(12)',
      stem:'Choose the best option for blank (12).',
      options:['Instead,','Otherwise,','Similarly,','Nevertheless,'],
      answer:1,
      why:'Fon gives advice and then says what will happen if Lena ignores it: “Otherwise” means “if you don’t.” “Instead” would replace leaving food with an empty plate, “Similarly” adds a matching point, and “Nevertheless” introduces a contrast; none links the advice to its consequence.' }
  ]},

  { code:'I-2', part:'SECTION I: LISTENING AND SPEAKING SKILLS', title:'Part II: Long Conversation (Items 13–20)',
    instructions:'Choose the best answers to complete the following conversation.', points:1.25, items:[

    { id:'p70-13', type:'gap', tag:'dm-frame', level:'B2+', lines:P70_LONG, blank:'(13)',
      stem:'Choose the best option for blank (13).',
      options:['Having said that,','First things first,','Last but not least,','To cut a long story short,'],
      answer:1,
      why:'The teacher is opening the lesson with its first item of business, so “First things first” fits. “Last but not least” introduces the final item in a list, “To cut a long story short” sums up a story that has not been told, and “Having said that” needs an earlier statement to contrast with.' },

    { id:'p70-14', type:'gap', tag:'dm-meta', level:'C1', lines:P70_LONG, blank:'(14)',
      stem:'Choose the best option for blank (14).',
      options:['Instead,','Otherwise,','To prove my point,','On the other hand,'],
      answer:2,
      why:'Praew doubts the tool, and the teacher answers by testing it on real essays, so the test is offered as evidence: “To prove my point.” “On the other hand” would introduce a contrasting view the teacher does not hold, “Otherwise” needs a condition, and “Instead” suggests replacing one plan with another.' },

    { id:'p70-15', type:'gap', tag:'cv-next', level:'B2', lines:P70_LONG, blank:'(15)',
      stem:'Choose the best option for blank (15).',
      options:['Sorry, I didn’t write one.','Um … OK, if I really have to.','Yes! I asked an AI to write it.','Sorry, mine’s still at the printer.'],
      answer:1,
      why:'Nam speaks “nervously,” the teacher immediately runs his essay, and he later says he spent the whole weekend on it, so he reluctantly agrees. “I didn’t write one” and “I asked an AI to write it” clash with the human-written result and his weekend of work, and the printer excuse clashes with the teacher typing the essay in straight away.' },

    { id:'p70-16', type:'gap', tag:'cv-register', level:'B2+', lines:P70_LONG, blank:'(16)',
      stem:'Choose the best option for blank (16).',
      options:['did you enjoy writing it','would you like to go first','could you read it aloud for us','is there something you’d like to tell me'],
      answer:3,
      why:'The detector has just labelled Ploy’s essay “AI-generated,” and she answers by denying it (“I wrote every word myself!”), so the teacher is inviting a confession. Ploy cannot “go first” because her essay is already being tested, and a request to read aloud or a question about enjoyment would not produce a shocked denial.' },

    { id:'p70-17', type:'gap', tag:'id-situation', level:'C1', lines:P70_LONG, blank:'(17)',
      stem:'Choose the best option for blank (17).',
      options:['fall on deaf ears','speak for themselves','beat around the bush','go against the grain'],
      answer:1,
      why:'The teacher believes the score is clear evidence that needs no explanation (“A machine has no favourites”), so the numbers “speak for themselves.” “Fall on deaf ears” means being ignored, “beat around the bush” means avoiding the point, and “go against the grain” means acting differently from what is normal.' },

    { id:'p70-18', type:'gap', tag:'cv-next', level:'B2', lines:P70_LONG, blank:'(18)',
      stem:'Choose the best option for blank (18).',
      options:['Just be quick about it —','There’s no hurry at all —','Take as long as you like —','Let’s leave it until tomorrow —'],
      answer:0,
      why:'The teacher agrees but sighs and adds “we don’t have all day,” so she wants Praew to hurry: “Just be quick about it.” “There’s no hurry” and “Take as long as you like” contradict “we don’t have all day,” and leaving it until tomorrow clashes with Praew testing the text immediately.' },

    { id:'p70-19', type:'gap', tag:'cv-twist', level:'C1', lines:P70_LONG, blank:'(19)',
      stem:'Choose the best option for blank (19).',
      options:['I knew it was AI all along.','Praew, you will get a zero, then.','Well, this is a little embarrassing.','That proves VeriText is never wrong.'],
      answer:2,
      why:'Praew has shown that the detector called the teacher’s own 2009 essay, written before ChatGPT existed, “AI-generated,” so the teacher must admit an awkward mistake. Claiming VeriText is “never wrong” is exactly what the test has disproved, the essay is the teacher’s, not Praew’s, and the teacher wrote it herself, so she cannot have “known it was AI.”' },

    { id:'p70-20', type:'gap', tag:'cv-thanks', level:'B2+', lines:P70_LONG, blank:'(20)',
      stem:'Choose the best option for blank (20).',
      options:['Yes, rules are rules.','Yes, I’m afraid you do.','Only if VeriText says so again.','Of course not, and I owe you an apology.'],
      answer:3,
      why:'The test has shown that the detector cannot be trusted, and the teacher now wants to “have a little talk with the company,” so she withdraws the zero and apologises. “Yes, rules are rules” and “Yes, I’m afraid you do” keep a punishment based on a tool she now doubts, and trusting VeriText again contradicts her complaint about it.' }
  ]},

  { code:'II-1', part:'SECTION II: READING SKILL', title:'Part I: Advertisements (Items 21–26)',
    instructions:'Read the following advertisements and choose the best answer for each question.', points:1.25, items:[

    { id:'p70-21', type:'read', tag:'ad-purpose', level:'B1+', passage:'', ad:P70_AD1,
      stem:'Advertisement 1: Who is the main target audience of this advertisement?',
      options:['Teenagers who want to speak confidently','Teachers who want to train as debate coaches','Parents who want to improve their own English','University students preparing for job interviews'],
      answer:0,
      why:'The bootcamp is “for students aged 15–18,” and the headline speaks to people who rehearse “in your head” but do not yet speak on stage. Parents only watch the final showcase, the coaches are the teachers rather than the audience, and university students are older than the stated age range.' },

    { id:'p70-22', type:'read', tag:'ad-fineprint', level:'C1', passage:'', ad:P70_AD1,
      stem:'Advertisement 1: A student registers on 5 December 2026 and cancels on 1 January 2027. How much of her fee does she lose?',
      options:['0 baht','3,250 baht','3,950 baht','7,900 baht'],
      answer:2,
      why:'She registered after 30 November, so she paid the full 7,900 baht, not the early-bird price. 1 January is only eight days before the first session on 9 January, less than the 14 days needed for a full refund, so she gets 50% back and loses 7,900 ÷ 2 = 3,950 baht. “3,250 baht” is half of the early-bird price she was too late for, and “0 baht” wrongly assumes a full refund.' },

    { id:'p70-23', type:'read', tag:'ad-technique', level:'B2+', passage:'', ad:P70_AD1,
      stem:'Advertisement 1: The headline “Stop rehearsing in your head. Start speaking on stage.” attracts readers mainly by ________.',
      options:['creating urgency with a limited-time discount','naming a common problem and offering a solution','suggesting that everyone else has already joined','quoting the opinions of satisfied former students'],
      answer:1,
      why:'The headline describes a common problem (rehearsing silently because you are nervous) and then offers the bootcamp as the answer (speaking on stage). The urgency technique belongs to the early-bird line, not the headline, and the advertisement quotes no former students and makes no bandwagon claim.' },

    { id:'p70-24', type:'read', tag:'rd-notexcept', level:'B2', passage:'', ad:P70_AD2,
      stem:'Advertisement 2: Which of the following is NOT mentioned in the advertisement?',
      options:['products made by local producers','a reward for customers who refill often','a way to shop without bringing a container','a home-delivery service for regular customers'],
      answer:3,
      why:'Nothing in the advertisement mentions delivery; customers must come to the store in Ari. Local producers (“all made by local producers”), a reward (“your 10th refill … is free”) and shopping without a container (“Borrow a glass jar”) are all mentioned.' },

    { id:'p70-25', type:'read', tag:'ad-fineprint', level:'B2+', passage:'', ad:P70_AD2,
      stem:'Advertisement 2: Which customer will receive the 20% opening discount?',
      options:['A man refilling dish soap on 10 December','A student buying a soap gift set on 8 December','A man refilling his shampoo bottle on 20 December','A woman refilling rice in her own box on 6 December'],
      answer:0,
      why:'The discount applies to “every refill” from 7 to 14 December, and 10 December falls inside that week. 6 and 20 December are outside the opening week, and the fine print says the discount is “not valid on gift sets.”' },

    { id:'p70-26', type:'read', tag:'ad-vocab', level:'B2+', passage:'', ad:P70_AD2,
      stem:'Advertisement 2: Which statement about the store is NOT true?',
      options:['Loyalty stamps can be used for six months.','Only clean, dry containers can be refilled.','Customers without a container must buy a jar.','Prices depend on the weight of what you take.'],
      answer:2,
      why:'A customer without a container can “borrow a glass jar for a 50-baht deposit, paid back when you return the jar,” so a deposit is money returned later, not the price of buying the jar. Paying “by the gram,” stamps that “expire after six months” and the rule that containers “must be clean and dry” are all true.' }
  ]},

  { code:'II-2', part:'SECTION II: READING SKILL', title:'Part II: Product/Service Review (Items 27–32)',
    instructions:'Read the following review and choose the best answer for each question.', points:1.25, items:[

    { id:'p70-27', type:'read', tag:'rv-attitude', level:'B2+', passage:P70_REVIEW, source:P70_REVIEW_SRC,
      stem:'Which best describes the reviewer’s overall attitude toward ScribeMate?',
      options:['She regrets paying for it and plans to go back to handwritten notes.','She finds it a useful record but does not trust its summaries unchecked.','She thinks it is reliable enough to replace going to lectures in person.','She cannot judge it fairly because she has used it for only a few weeks.'],
      answer:1,
      why:'The verdict says she would pay again because it is “an excellent searchable record,” but its summaries “should be checked against the slides,” so her attitude is positive with a clear reservation. She says “Yes” to paying again, so she has no regrets; “not a substitute for listening” rules out replacing lectures; and she used it “for a whole semester,” not a few weeks.' },

    { id:'p70-28', type:'read', tag:'rv-evidence', level:'B2', passage:P70_REVIEW, source:P70_REVIEW_SRC,
      stem:'According to paragraph 2, what is one benefit of ScribeMate’s transcription?',
      options:['Users can jump to the moment a term was said.','It stays accurate in large, noisy lecture halls.','It records formulas that are written on the board.','It translates English lectures into Thai while they happen.'],
      answer:0,
      why:'Paragraph 2 says she “could search the text for a term like ‘eigenvalue’ and jump straight to that moment in the recording.” Accuracy in noisy halls is the weakness described in paragraph 4, the board formula was the summary’s error in paragraph 3, and translation is never mentioned.' },

    { id:'p70-29', type:'read', tag:'rd-expression', level:'B2+', passage:P70_REVIEW, source:P70_REVIEW_SRC,
      stem:'In paragraph 3, the phrase “another matter” suggests that the summaries ________.',
      options:['are made by a different company','are too long to be really useful','are even better than the transcription','are less satisfactory than the transcription'],
      answer:3,
      why:'“Another matter” signals a change from the praise in paragraph 2 to a problem: the summaries “state things the lecturer never said.” So they are less satisfactory than the “impressive” transcription. “Even better” reverses the contrast, and the review never mentions their length or a different company.' },

    { id:'p70-30', type:'read', tag:'rd-support', level:'C1', passage:P70_REVIEW, source:P70_REVIEW_SRC,
      stem:'Which detail best supports the reviewer’s claim that the summaries “state things the lecturer never said”?',
      options:['The app caught almost every word spoken in a quiet room.','The app labelled her professor “Speaker 3” in a noisy hall.','A formula only written on the board was summarised incorrectly.','The app never reminds users to ask permission before recording.'],
      answer:2,
      why:'The board formula was “never spoken aloud,” yet it appeared in the summary, which is direct proof of the app reporting something the lecturer never said. The “Speaker 3” error is a true weakness, but it concerns background noise, not invented content; the other two details are about transcription quality and privacy.' },

    { id:'p70-31', type:'read', tag:'rd-mention', level:'B2+', passage:P70_REVIEW, source:P70_REVIEW_SRC,
      stem:'Why does the reviewer mention the lecturers who ban recording?',
      options:['to warn users they may break a rule','to explain why she stopped using the app','to show that most lecturers welcome the app','to complain that her university bans all recording'],
      answer:0,
      why:'She says ScribeMate “never reminds users to ask permission, so it is easy to break a rule without realising it” — a warning to other users. Only two lecturers ban recording, not the whole university, the example shows the opposite of lecturers welcoming the app, and she did not stop using it.' },

    { id:'p70-32', type:'read', tag:'rv-infer', level:'C1', passage:P70_REVIEW, source:P70_REVIEW_SRC,
      stem:'It can be inferred that the reviewer would most likely advise a classmate to ________.',
      options:['switch to a cheaper app','keep listening and check the summaries','sit near the back of large lecture halls','revise from the summaries instead of the slides'],
      answer:1,
      why:'The verdict calls the app “not a substitute for listening” and says its summaries “should be checked against the slides before anyone revises from them.” Revising from the summaries alone is exactly what she warns against, sitting at the back would make noise problems worse, and she never suggests a different app.' }
  ]},

  { code:'II-3', part:'SECTION II: READING SKILL', title:'Part III: News Report (Items 33–38)',
    instructions:'Read the following news report and choose the best answer for each question.', points:1.25, items:[

    { id:'p70-33', type:'read', tag:'rd-main', level:'B2', passage:P70_NEWS, source:P70_NEWS_SRC,
      stem:'What is the main purpose of the news report?',
      options:['to persuade readers to donate money to flood victims','to argue that the Chao Phraya Dam released too much water','to compare the 2026 floods with earlier floods in Thailand','to explain the scale of the floods and the progress of recovery'],
      answer:3,
      why:'The report answers a series of questions — how big, why, what help, what about businesses, what next — so it explains the floods and the move “from rescue to recovery.” It never asks for donations, mentions no earlier floods, and reports the dam releases as a cause without arguing that they were wrong.' },

    { id:'p70-34', type:'read', tag:'rd-cause', level:'B2', passage:P70_NEWS, source:P70_NEWS_SRC,
      stem:'According to the report, what caused the floods?',
      options:['weeks of rain plus water released from a dam','a single storm combined with blocked city drains','high tides from the sea combined with a broken flood wall','water released from a dam combined with poor town planning'],
      answer:0,
      why:'Paragraph 4 names “two causes arriving together”: rain “almost without a break since 16 September” and Chao Phraya Dam releases. The option with the dam is a near miss, but it replaces the rain with poor town planning, which the report never mentions; storms, drains, tides and flood walls are not mentioned either.' },

    { id:'p70-35', type:'read', tag:'rd-infer', level:'B2+', passage:P70_NEWS, source:P70_NEWS_SRC,
      stem:'What can be inferred from paragraph 5?',
      options:['Bangkok expects a second wave of flooding next week.','The Central region is recovering faster than Bangkok.','Areas outside Bangkok may see more flooding very soon.','Flood barriers in Bangkok pushed water into other regions.'],
      answer:2,
      why:'Levels in the Central region “were still rising,” so “the worst may not yet be over” there: more flooding is likely outside the capital. Bangkok’s water is going down, so the Central region is not recovering faster, no second wave for Bangkok is predicted, and the report never links the barriers to other regions.' },

    { id:'p70-36', type:'read', tag:'rd-views', level:'B2', passage:P70_NEWS, source:P70_NEWS_SRC,
      stem:'What does the mother quoted in paragraph 8 think about the payout?',
      options:['She would prefer a new fridge to cash.','It should be paid only to rice farmers.','It is too difficult for her family to claim.','It helps, but it cannot cover everything her family has lost.'],
      answer:3,
      why:'She says the money “will replace our fridge” but “won’t replace the rice we lost,” so it helps but only partly. The difficulty of claiming is Dr Anchalee’s concern in paragraph 14, not the mother’s, and she does not ask for a fridge instead of cash or limit the payout to farmers.' },

    { id:'p70-37', type:'read', tag:'rd-expression', level:'C1', passage:P70_NEWS, source:P70_NEWS_SRC,
      stem:'When Dr Anchalee says the factory figures are “only the visible part,” she means that ________.',
      options:['the figures have been exaggerated','other losses have not been counted','factories suffered the most damage','the losses can be seen in photographs'],
      answer:1,
      why:'She goes on to name people who “lose income too” but “do not belong to any federation,” so their losses are missing from the 1.02-billion-baht figure. She does not say the figure is exaggerated or that factories suffered most, and “visible” is used figuratively, not to mean photographs.' },

    { id:'p70-38', type:'read', tag:'rd-support', level:'C1', passage:P70_NEWS, source:P70_NEWS_SRC,
      stem:'Which detail best supports the idea that the payout may not reach everyone who needs it?',
      options:['Many older residents cannot register online.','Honda paused production at two of its plants.','The scheme offers an initial payout of 10,000 baht.','702,217 people had registered for flood aid by 3 October.'],
      answer:0,
      why:'If older residents cannot register, they cannot claim the payout, which directly supports the idea that some people in need will miss it. The registration figure shows many people did reach the scheme, the payout amount describes the money rather than who receives it, and Honda concerns factories, not households.' }
  ]},

  { code:'II-4', part:'SECTION II: READING SKILL', title:'Part IV: Visuals (Items 39–44)',
    instructions:'Study the following visuals and choose the best answer for each question.', points:1.25, items:[

    { id:'p70-39', type:'read', tag:'vs-compare', level:'B2', passage:'', visual:P70_VIS1,
      stem:'Visual 1: Which country showed the largest increase in monthly data use between 2023 and 2026?',
      options:['Vietnam','Thailand','Malaysia','Indonesia'],
      answer:1,
      why:'Work out each increase: Thailand 41 − 24 = 17 GB, Vietnam 27 − 14 = 13, Indonesia 22 − 12 = 10, Malaysia 33 − 26 = 7. Malaysia is the trap: it had the highest figure in 2023 but the smallest increase.' },

    { id:'p70-40', type:'read', tag:'vs-math', level:'B2+', passage:'', visual:P70_VIS1,
      stem:'Visual 1: In 2026, approximately how many times as much data did the average user in Thailand use as the average user in the Philippines?',
      options:['1.9','2.3','2.7','4.6'],
      answer:1,
      why:'41 ÷ 18 = 2.28, which is about 2.3. “2.7” is the 2023 ratio (24 ÷ 9), “1.9” compares Thailand with Indonesia (41 ÷ 22), and “4.6” mixes the years (41 ÷ 9).' },

    { id:'p70-41', type:'read', tag:'vs-math', level:'C1', passage:'', visual:P70_VIS1,
      stem:'Visual 1: By approximately what percentage did average monthly data use in Vietnam increase from 2023 to 2026?',
      options:['13%','48%','93%','193%'],
      answer:2,
      why:'The rise is 27 − 14 = 13 GB, and 13 ÷ 14 ≈ 0.93, so about 93%. “13%” treats the gigabytes as a percentage, “48%” divides by the new figure (13 ÷ 27), and “193%” is the 2026 figure as a percentage of 2023 (27 ÷ 14), not the increase.' },

    { id:'p70-42', type:'read', tag:'vs-pie', level:'B2', passage:'', visual:P70_VIS2,
      stem:'Visual 2: Which of the following is NOT true according to the chart?',
      options:['Asking an AI chatbot is the most common first step.','Fewer than one student in ten does not check at all.','About a quarter of students first read the comments.','More students use a fact-checking website than ask friends or family.'],
      answer:3,
      why:'Only 9% use a fact-checking website, while 14% ask friends or family, so this statement is false. “Do not check at all” is 7% (fewer than one in ten), the AI chatbot is the largest slice at 27%, and 24% read the comments, which is about a quarter.' },

    { id:'p70-43', type:'read', tag:'vs-math', level:'B2+', passage:'', visual:P70_VIS2,
      stem:'Visual 2: What is the combined percentage of students who first check a story on a website — either a news website or a fact-checking website?',
      options:['16%','28%','33%','46%'],
      answer:1,
      why:'News website (19%) + fact-checking website (9%) = 28%. “16%” adds the fact-checking site to “Do not check at all” (9 + 7), “33%” adds friends or family instead (19 + 14), and “46%” adds the AI chatbot slice (19 + 27).' },

    { id:'p70-44', type:'read', tag:'vs-math', level:'C1', passage:'', visual:P70_VIS2,
      stem:'Visual 2: Approximately how many of the students surveyed were Bangkok students who first ask an AI chatbot?',
      options:['150','170','255','405'],
      answer:2,
      why:'The note says 17% of all respondents were Bangkok students using a chatbot, and 17% of 1,500 = 255. “150” is the 10% from other provinces, “405” is the whole chatbot slice (27% of 1,500), and “170” misreads 17% as 170 students.' }
  ]},

  { code:'II-5', part:'SECTION II: READING SKILL', title:'Part V: General Articles (Items 45–60)',
    instructions:'Read the following articles and choose the best answer for each question.', points:1.25, items:[

    { id:'p70-45', type:'read', tag:'rd-main', level:'B2+', passage:P70_ART1, source:P70_ART1_SRC,
      stem:'Article 1: What is the article mainly about?',
      options:['how culture affects silent signals in class','the history of the Thai smile in Thai society','how a Canadian teacher improved his students’ grammar','why Thai students are less confident than Western students'],
      answer:0,
      why:'Every paragraph deals with nonverbal signals — silence, smiles, eye contact — and how they are “shaped by culture” and misread. Daniel’s story frames the article but is not about grammar, the smile is only one example, and paragraph 6 rejects the kind of stereotype in the “less confident” option.' },

    { id:'p70-46', type:'read', tag:'rd-detail', level:'B2', passage:P70_ART1, source:P70_ART1_SRC,
      stem:'Article 1: According to paragraph 3, why might a Thai student pause before answering?',
      options:['because pauses earn higher marks','to show respect or to think carefully','because the teacher has asked her to wait','because she has not understood the question'],
      answer:1,
      why:'Paragraph 3 says a pause “may therefore signal respect or careful thought rather than confusion.” Not understanding is exactly the misreading the article warns against, and nothing is said about marks or a teacher asking students to wait.' },

    { id:'p70-47', type:'read', tag:'vc-nouns', level:'C1', passage:P70_ART1, source:P70_ART1_SRC,
      stem:'Article 1: The word “deference” in paragraph 5 is closest in meaning to ________.',
      options:['respect','shyness','dishonesty','indifference'],
      answer:0,
      why:'Students lower their gaze “when speaking to someone older or more senior,” which shows respect for that person’s position. Dishonesty and shyness are what the behaviour “can look like” to an unprepared foreigner (“guilt or a lack of confidence”), not what the word means, and indifference does not fit the polite behaviour described.' },

    { id:'p70-48', type:'read', tag:'rd-infer', level:'B2+', passage:P70_ART1, source:P70_ART1_SRC,
      stem:'Article 1: What can be inferred about the student in paragraph 4 who smiles while admitting that she has not finished her homework?',
      options:['She is amused by the teacher’s reaction.','She does not care whether she is punished.','She is softening bad news, not being impolite.','She has finished it but left it at home by mistake.'],
      answer:2,
      why:'The writer says she “is not being cheeky” but is “trying to keep the atmosphere pleasant while delivering unwelcome news.” The other options read the smile as amusement or not caring — exactly the Western misreading the paragraph corrects — or invent a forgotten piece of homework.' },

    { id:'p70-49', type:'read', tag:'rd-purpose', level:'B2+', passage:P70_ART1, source:P70_ART1_SRC,
      stem:'Article 1: What is the main purpose of paragraph 6?',
      options:['to argue that Thai culture is changing too fast','to explain why young Thais prefer online videos','to show that stereotypes about Thai students are accurate','to warn against applying cultural patterns to every individual'],
      answer:3,
      why:'The paragraph says “Cultural patterns are tendencies, not rules” and that stereotypes “can be as misleading as ignorance.” The online-video student is an example supporting that warning, not the topic, and the writer neither complains about change nor defends stereotypes.' },

    { id:'p70-50', type:'read', tag:'rd-expression', level:'B2+', passage:P70_ART1, source:P70_ART1_SRC,
      stem:'Article 1: The phrase “put anyone on the spot” in paragraph 7 means ________.',
      options:['surprise someone with a public question','choose someone to lead a group discussion','give someone a low mark for a careless mistake','move someone to a seat at the front of the room'],
      answer:0,
      why:'Daniel replaced questions fired “at the whole class” with pair discussion and written questions, so the problem was making students answer suddenly in front of everyone. The literal reading (moving a seat) and the marking option ignore the context, and no group leaders are mentioned.' },

    { id:'p70-51', type:'read', tag:'rd-detail', level:'B2', passage:P70_ART1, source:P70_ART1_SRC,
      stem:'Article 1: What did Daniel do to change his approach?',
      options:['He spoke more slowly and repeated questions.','He asked the class president to answer first.','He let students talk in pairs before answering.','He banned English-language videos from his lessons.'],
      answer:2,
      why:'Paragraph 7 says he “gave students a minute to discuss their answers in pairs before asking anyone to speak.” Speaking slowly and repeating was his first, unsuccessful reaction in paragraph 1, the class president is mentioned only as someone students may wait for, and no ban on videos is mentioned.' },

    { id:'p70-52', type:'read', tag:'rd-attitude', level:'B2+', passage:P70_ART1, source:P70_ART1_SRC,
      stem:'Article 1: Which best describes the writer’s attitude toward cultural differences in the classroom?',
      options:['amused and dismissive','curious and respectful','critical and impatient','fearful and pessimistic'],
      answer:1,
      why:'The writer recommends reading signals “with curiosity rather than judgement” and ends on Daniel learning “how to listen.” “Critical and impatient” and “amused and dismissive” describe exactly the judging attitude the article argues against, and the hopeful ending is not pessimistic.' },

    { id:'p70-53', type:'read', tag:'rd-main', level:'B2+', passage:P70_ART2, source:P70_ART2_SRC,
      stem:'Article 2: Which title best summarises the article?',
      options:['The history of the essay in education','How to write a better take-home essay','Why AI detectors are the best answer to cheating','Rethinking how we assess students when AI can write the essay'],
      answer:3,
      why:'The article reviews several responses to AI-written homework — detectors, exams, portfolios, oral defences, teaching AI use — and ends by asking what homework is for, so it is about rethinking assessment. It criticises detectors rather than praising them, gives no writing tips, and mentions the essay’s history only in the first sentence.' },

    { id:'p70-54', type:'read', tag:'rd-expression', level:'C1', passage:P70_ART2, source:P70_ART2_SRC,
      stem:'Article 2: What does the writer mean by “Generative AI has cracked the window” in paragraph 1?',
      options:['AI has made essays a poor guide to how students think.','AI has damaged the computers and other equipment in schools.','AI has given teachers a much clearer view of how students work.','AI has made essays much quicker and easier for teachers to mark.'],
      answer:0,
      why:'The “window” is the essay as a view of the student’s process, and the next sentence explains that “the product no longer proves that the process ever took place.” The literal reading (damaged equipment) ignores the metaphor, and a “clearer view” reverses its meaning; nothing suggests marking has become easier.' },

    { id:'p70-55', type:'read', tag:'rd-cause', level:'B2+', passage:P70_ART2, source:P70_ART2_SRC,
      stem:'Article 2: According to paragraph 2, what is the most worrying problem with AI detectors?',
      options:['They take too long to produce a result.','They are too expensive for most schools.','They may wrongly flag students’ own work as AI.','They work only on essays that are written in English.'],
      answer:2,
      why:'The writer introduces the problem with “more worryingly”: detectors “sometimes flag genuine student writing as artificial.” Being fooled by rewording is a problem too, but it is presented first, as the lesser one; cost, speed and language are never mentioned.' },

    { id:'p70-56', type:'read', tag:'rd-infer', level:'C1', passage:P70_ART2, source:P70_ART2_SRC,
      stem:'Article 2: What can be inferred from the head teacher’s description of detector results as “a verdict without a judge”?',
      options:['Teachers are too busy to read every essay.','AI detectors are fairer than human teachers.','Cheating cases should be decided by students.','A score that nobody can explain should not decide whether a student cheated.'],
      answer:3,
      why:'A verdict normally comes from a judge who can give reasons; the detector produces “a number that nobody can explain,” so the head teacher means such a number cannot fairly settle an accusation. The remark criticises detectors rather than calling them fairer, and it says nothing about students judging cases or teachers being busy.' },

    { id:'p70-57', type:'read', tag:'rd-mention', level:'B2+', passage:P70_ART2, source:P70_ART2_SRC,
      stem:'Article 2: Why does the writer mention the teacher in Chiang Mai in paragraph 4?',
      options:['to prove that Thai students cheat less often','to show how an oral defence reveals the author','to suggest that oral defences take too much time','to compare process portfolios with handwritten exams'],
      answer:1,
      why:'The teacher explains that a real author “can talk about it for hours” while a student who did not write it “runs out of things to say,” which illustrates how the oral defence works. The time cost of oral defences is raised later, in paragraph 6, and the quotation compares neither countries nor portfolios with exams.' },

    { id:'p70-58', type:'read', tag:'vc-adjs', level:'C1', passage:P70_ART2, source:P70_ART2_SRC,
      stem:'Article 2: The word “ubiquitous” in paragraph 5 is closest in meaning to ________.',
      options:['very expensive','easy to misuse','found everywhere','strictly controlled'],
      answer:2,
      why:'The educators argue that schools must teach AI because the tools are spreading through “universities and workplaces,” so “ubiquitous” means found everywhere. “Easy to misuse” is a near miss — the paragraph does mention confident mistakes — but it does not explain why schools have a “duty” to teach the tools; cost and control are not discussed.' },

    { id:'p70-59', type:'read', tag:'rd-detail', level:'B2+', passage:P70_ART2, source:P70_ART2_SRC,
      stem:'Article 2: Which of the following is a drawback of the new approaches, according to paragraph 6?',
      options:['Confident speakers may shine despite weak writing.','Portfolios hide how a student’s argument developed.','Handwritten exams give students more time to revise.','Oral defences give no advantage to any group of students.'],
      answer:0,
      why:'Paragraph 6 says confident speakers “may shine in an oral defence regardless of the quality of their written work.” Portfolios exist to show how an argument developed, handwritten exams remove the chance to revise (paragraph 3), and the paragraph raises fairness problems rather than denying them.' },

    { id:'p70-60', type:'read', tag:'rd-conclude', level:'C1', passage:P70_ART2, source:P70_ART2_SRC,
      stem:'Article 2: Which conclusion is best supported by the final paragraph?',
      options:['Students should use AI to plan every essay.','Homework should be abolished because AI has made it obsolete.','Teachers should judge essays mainly by the quality of the finished page.','Homework is worth keeping if tasks require thinking that students cannot hand over to AI.'],
      answer:3,
      why:'The writer says the essay “may well survive” if teachers “design tasks in which the thinking cannot be outsourced.” The abolition option echoes “obsolete” but ignores the “If” that limits it, and judging the finished page is exactly what teachers must “stop” doing.' }
  ]},

  { code:'III-1', part:'SECTION III: WRITING SKILL', title:'Part I: Text Completion (Items 61–75)',
    instructions:'Choose the best answers to complete the following passages.', points:1.25, items:[

    { id:'p70-61', type:'cloze', tag:'pl-correl', level:'B2', passage:P70_TC1, blank:'(61)',
      stem:'Choose the best option for blank (61).',
      options:['as','or','nor','and'],
      answer:1,
      why:'“Whether” pairs with “or”: whether by putting them to trouble or by causing them embarrassment. “Nor” pairs with “neither,” “and” pairs with “both,” and “as” pairs with “as … as” in comparisons, so each is correct only in a different structure.' },

    { id:'p70-62', type:'cloze', tag:'vt-sva', level:'B2+', passage:P70_TC1, blank:'(62)',
      stem:'Choose the best option for blank (62).',
      options:['is','are','has','have'],
      answer:0,
      why:'The subject is “The first reaction,” which is singular; “of many foreigners who are new to the country” only describes it. So the verb is “is … one of confusion.” “Are” agrees with the nearby plural “foreigners,” the classic trap, and “has/have” cannot link the subject to “one of confusion.”' },

    { id:'p70-63', type:'cloze', tag:'lk-contrast', level:'B2+', passage:P70_TC1, blank:'(63)',
      stem:'Choose the best option for blank (63).',
      options:['Moreover','Similarly','In reality','As a result'],
      answer:2,
      why:'Foreigners “mistake” restraint for a lack of interest, and the next sentence corrects that mistaken view, so “In reality” fits. “Moreover” and “Similarly” would add a point in the same direction as the foreigners’ view, and “As a result” would make concern for others a consequence of the misunderstanding.' },

    { id:'p70-64', type:'cloze', tag:'pl-coord', level:'B2', passage:P70_TC1, blank:'(64)',
      stem:'Choose the best option for blank (64).',
      options:['or','so','for','but'],
      answer:3,
      why:'The sentence moves from benefits to a cost (“it can also become a burden”), so a contrast is needed: “but.” “So” would make the burden a result of the benefits, “for” means “because,” and “or” offers an alternative; all three can join clauses, but none gives the contrast.' },

    { id:'p70-65', type:'cloze', tag:'nc-embedded', level:'C1', passage:P70_TC1, blank:'(65)',
      stem:'Choose the best option for blank (65).',
      options:['that','what','which','whose'],
      answer:1,
      why:'“Keep” needs an object, and the blank must also be the subject of “makes,” so only “what” (= the thing that) can do both jobs. “That” and “which” need a noun before them to refer to, and “whose” needs a noun after it.' },

    { id:'p70-66', type:'cloze', tag:'rc-reduced', level:'B2+', passage:P70_TC2, blank:'(66)',
      stem:'Choose the best option for blank (66).',
      options:['try','tries','tried','was tried'],
      answer:2,
      why:'The main verb of the sentence is “is” (“The idea … is simple”), so the blank cannot be another finite verb such as “try,” “tries” or “was tried.” The idea was tried by someone, so the passive participle “tried” forms a reduced relative clause: the idea, (which was) first tried in China.' },

    { id:'p70-67', type:'cloze', tag:'wf-family', level:'C1', passage:P70_TC2, blank:'(67)',
      stem:'Choose the best option for blank (67).',
      options:['permeate','permeable','permeably','permeability'],
      answer:1,
      why:'The blank comes before the noun “materials,” so it needs an adjective: “permeable” materials let water pass through, which matches soaking up water like a sponge. “Permeate” is a verb, “permeably” an adverb and “permeability” a noun; each is correct only in another slot.' },

    { id:'p70-68', type:'cloze', tag:'vm-pattern', level:'B2', passage:P70_TC2, blank:'(68)',
      stem:'Choose the best option for blank (68).',
      options:['prevent','prevented','to prevent','preventing'],
      answer:3,
      why:'“Better at” ends in a preposition, and a verb after a preposition takes the -ing form: “better at preventing floods.” “To prevent” is the tempting infinitive, but “at” cannot be followed by “to”; the base form and past participle do not fit after a preposition either.' },

    { id:'p70-69', type:'cloze', tag:'rc-nondef', level:'B2+', passage:P70_TC2, blank:'(69)',
      stem:'Choose the best option for blank (69).',
      options:['it','that','whom','which'],
      answer:3,
      why:'After the comma, the blank must start a clause about “open land” and be the subject of “is,” so the non-defining relative “which” fits. “That” cannot follow a comma in a non-defining clause, “it” would create a comma splice, and “whom” refers only to people and cannot be the subject of “is.”' },

    { id:'p70-70', type:'cloze', tag:'wf-pos', level:'B2', passage:P70_TC2, blank:'(70)',
      stem:'Choose the best option for blank (70).',
      options:['care','careful','carefully','carefulness'],
      answer:2,
      why:'The blank sits between “is” and the participle “planned,” so it must describe how the planning is done: the adverb “carefully.” “Careful” is an adjective, and “care” and “carefulness” are nouns, so none can modify “planned.”' },

    { id:'p70-71', type:'cloze', tag:'vp-passive', level:'B2', passage:P70_TC3, blank:'(71)',
      stem:'Choose the best option for blank (71).',
      options:['tell','had told','were told','were telling'],
      answer:2,
      why:'The students did not tell anyone; someone told them, so the passive “were told” is needed. “Tell” and “had told” are active and would need an object before “that” (told <em>someone</em> that), and “were telling” is active continuous.' },

    { id:'p70-72', type:'cloze', tag:'dt-quant', level:'B2+', passage:P70_TC3, blank:'(72)',
      stem:'Choose the best option for blank (72).',
      options:['no','each','every','neither'],
      answer:0,
      why:'“Even though” introduces a surprising contrast, and “anyone” needs a negative, so “no student … actually taught anyone” is correct. “Each” and “every” would need “someone,” and “neither” refers to only two people, but the group contained many students.' },

    { id:'p70-73', type:'cloze', tag:'vc-phrasal', level:'C1', passage:P70_TC3, blank:'(73)',
      stem:'Choose the best option for blank (73).',
      options:['lead to','stem from','result in','give rise to'],
      answer:1,
      why:'The benefit comes from the way people prepare, as the colon explains, so the verb must point back to a cause: “stem from.” “Lead to,” “result in” and “give rise to” all point forward to a result, which reverses the cause and effect.' },

    { id:'p70-74', type:'cloze', tag:'wf-family', level:'B2+', passage:P70_TC3, blank:'(74)',
      stem:'Choose the best option for blank (74).',
      options:['benefited','beneficial','beneficiary','beneficially'],
      answer:1,
      why:'After “is especially,” the blank needs an adjective meaning “helpful”: “beneficial for students.” “Beneficiary” is a noun for a person who benefits, “beneficially” is an adverb, and “benefited” would create a passive with the wrong meaning.' },

    { id:'p70-75', type:'cloze', tag:'vc-colloc', level:'B2', passage:P70_TC3, blank:'(75)',
      stem:'Choose the best option for blank (75).',
      options:['use','profit','benefit','advantage'],
      answer:3,
      why:'The fixed phrase is “take advantage of” something. “Benefit,” “profit” and “use” have similar meanings, but they do not combine with “take … of” (we say “make use of,” “benefit from” and “profit from”).' }
  ]},

  { code:'III-2', part:'SECTION III: WRITING SKILL', title:'Part II: Paragraph Organization (Items 76–80)',
    instructions:'Choose the best answer to rearrange the following statements into a logical paragraph.', points:1.25, items:[

    { id:'p70-76', type:'choose', tag:'po-process', level:'B2',
      stem:'<div class="orderblock"><p>A. If the same picture appears in an article published several years earlier, the “breaking news” claim is almost certainly false.</p><p>B. Fact-checkers who want to test a suspicious viral photo usually begin with a reverse image search.</p><p>C. This tool scans the internet for earlier copies of the picture and lists the websites where it has appeared.</p><p>D. They then open the oldest of these results to find out when and where the photo was first published.</p></div>',
      options:['B-C-D-A','B-D-C-A','C-B-D-A','C-D-B-A'],
      answer:0,
      why:'B introduces the process (“usually begin with a reverse image search”), so it opens. C explains “This tool,” D continues with “then” and “these results,” which needs C’s list of websites, and A gives the final judgement. B-D-C-A breaks the chain because “these results” in D would come before any results are mentioned.' },

    { id:'p70-77', type:'choose', tag:'po-compare', level:'B2+',
      stem:'<div class="orderblock"><p>A. On a screen, by contrast, readers tend to skim, jumping between lines and scrolling quickly past details.</p><p>B. Researchers who compare reading on paper with reading on screens have found a small but consistent difference in understanding.</p><p>C. With printed text, readers usually move steadily down the page and can easily remember where a piece of information appeared.</p><p>D. For this reason, teachers may wish to print long or difficult texts, even for students who prefer their tablets.</p></div>',
      options:['B-A-C-D','B-C-D-A','B-D-C-A','B-C-A-D'],
      answer:3,
      why:'B introduces the comparison and opens every option, so the item tests the chain. C describes reading on paper, A contrasts it with screens (“by contrast” needs C before it), and D draws the conclusion with “For this reason.” B-A-C-D puts “by contrast” before the side it contrasts with.' },

    { id:'p70-78', type:'choose', tag:'po-given', level:'C1',
      stem:'<div class="orderblock"><p>A. This happens because, on each of those later days, the student has to recall words that are starting to fade, and that effort makes the memory stronger.</p><p>B. The spacing effect is the finding that we remember information better when we study it in several short sessions spread out over time.</p><p>C. Ultimately, this means that two weeks of short daily reviews will usually beat a single all-night session before an exam.</p><p>D. For example, a student who reviews new vocabulary after one day, three days and a week will recall more words than one who spends the same total time on them in one sitting.</p></div>',
      options:['B-A-D-C','D-A-B-C','B-D-A-C','D-B-A-C'],
      answer:2,
      why:'B defines the spacing effect and must open. D gives an example of a student reviewing on several days, A explains why (“those later days” refers back to D’s one day, three days and a week), and C concludes with “Ultimately.” B-A-D-C fails because A’s “those later days” would come before any days are mentioned.' },

    { id:'p70-79', type:'choose', tag:'po-argue', level:'B2+',
      stem:'<div class="orderblock"><p>A. Some Thai schools have responded by planting shade trees along classroom walls and painting their roofs white.</p><p>B. In the long run, such low-cost changes may protect students’ learning as hot seasons grow longer.</p><p>C. As temperatures rise, many classrooms without air-conditioning become too hot for students to concentrate in the afternoon.</p><p>D. These measures can lower indoor temperatures noticeably without adding a single baht to the electricity bill.</p></div>',
      options:['C-A-D-B','A-C-D-B','C-D-A-B','A-D-C-B'],
      answer:0,
      why:'C states the problem (classrooms too hot to concentrate) and opens. A gives the schools’ response (“have responded by”), D evaluates it with “These measures,” and B closes with “In the long run.” C-D-A-B fails because “These measures” would come before any measures are described.' },

    { id:'p70-80', type:'choose', tag:'po-ref', level:'B2+',
      stem:'<div class="orderblock"><p>A. As beaches grow warmer, some nesting sites are now producing almost no males at all.</p><p>B. In sea turtles, the sex of a baby is decided not by its genes but by the temperature of the sand in which the egg develops.</p><p>C. Warmer sand produces mostly females, while cooler sand produces mostly males.</p><p>D. If this imbalance continues for many generations, some populations may struggle to find enough partners to breed.</p></div>',
      options:['B-A-C-D','B-C-A-D','C-A-B-D','C-B-A-D'],
      answer:1,
      why:'B introduces the topic (sand temperature decides a turtle’s sex), so it opens. C gives the rule (warmer sand, more females), A applies it to warming beaches (“almost no males”), and D’s “this imbalance” refers back to A. B-A-C-D puts the result before the rule that explains it.' }
  ]}
];

window.P70 = {
  id: 'p70', title: 'Predicted TCAS70', name: 'Predicted TCAS70',
  blurb: 'The single most likely shape and content of the March 2027 paper: the TCAS69 blueprint, one notch harder, with the Sept–Oct 2026 floods as the news story.',
  minutes: 90, total: 100,
  parts: P70_PARTS,
  sections: P70_PARTS   /* same array under the key mock-4 uses, so engine code written for MOCKS can read it */
};
