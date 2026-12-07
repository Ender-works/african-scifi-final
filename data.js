/* Data Model — Ender Goodman, SLC 105: African Sci-Fi (Prof. Isaac Joslin, Fall 2026)
   Scoped strictly to Modules 1–4 and the 21 Works Cited from the Nov 17 Final Project Outline.
   All copy written in Ender Goodman's voice + typographic quotes/en-dashes per Practical Typography. */

window.SLC105_DATA = {
  researchArc: [
    {
      step: "Step 1 · Starting Assumption",
      title: "Expecting foreign conquerors with bigger weapons",
      body: "After starting Module 1 with European invasion stories like H.G. Wells, I expected most threats in this class to look like heavily armed outsiders arriving to conquer Africa by force.",
      stat: "Module 1 starting point"
    },
    {
      step: "Step 2 · Midterm Turning Point (Slides 6–9)",
      title: "Seeing how unequal power works from the inside",
      body: "On slides 6–9 of my midterm presentation, I compared “Amnesty,” “The Space Traders,” and “Jazz and Palm Wine” using John Rieder’s article (374). In Bell’s story, the aliens never fire a shot because the U.S. government votes to trade its Black citizens away. In Butler’s story, human soldiers torture Noah worse than the aliens did (170).",
      stat: "3 core stories + Rieder (2005)"
    },
    {
      step: "Step 3 · Final Argument Across Modules 1–4",
      title: "Survival comes from memory, culture, and refusal",
      body: "Reading across all four modules showed me that outside extraction almost always depends on internal hierarchy, surveillance, and erasing people’s language or history. Instead of winning through bigger weapons, communities survive through music, ancestral memory, caring for nature, and refusing unjust systems together.",
      stat: "17 primary works + 4 theorists"
    }
  ],

  pathways: [
    {
      id: "p1",
      number: "Pathway 1",
      shortLabel: "Borders & Extraction",
      title: "Outsiders, borders, and extraction",
      modules: "Modules 1–3",
      colorVar: "var(--p1-color)",
      summary: "Compares alien warship arrivals and political betrayal with stories where oil rigs and colonial borders are the real invaders, and where healing starts with consent."
    },
    {
      id: "p2",
      number: "Pathway 2",
      shortLabel: "Surveillance & Internal Control",
      title: "Surveillance, assimilation, and internal power",
      modules: "Modules 1–4",
      colorVar: "var(--p2-color)",
      summary: "Tracks how governments and local elites control people from the inside using palace radar, magic cowries, colonial school punishments, brain implants, and engineered language."
    },
    {
      id: "p3",
      number: "Pathway 3",
      shortLabel: "Solidarity, Memory & Refusal",
      title: "Cultural solidarity, memory, and refusal",
      modules: "Modules 2–4",
      colorVar: "var(--p3-color)",
      summary: "Shows how people survive without copying violent rulers: sharing palm wine and jazz, traveling through shrine memory, hiding recipes in mantis DNA, and walking away from corrupt power."
    }
  ],

  theorists: [
    {
      id: "rieder",
      name: "John Rieder",
      citation: "Extrapolation (2005, p. 374)",
      concept: "Colonialism and the invasion plot",
      shortDesc: "Explains how alien invasion stories reflect real histories of colonial conquest and unequal power.",
      fullAnalysis: "Rieder shows that early alien invasion stories grew right alongside nineteenth-century European colonialism, flipping the script on what happens when a group with stronger technology arrives to take over (374). Using Rieder’s article on my midterm helped me notice the difference between an outside invasion and the unfair domestic systems that let extraction happen in the first place.",
      linkedWorks: ["day-they-came", "space-traders", "moom", "amnesty", "life-and-a-half"]
    },
    {
      id: "sarr",
      name: "Felwine Sarr",
      citation: "Afrotopia (2019, p. 81)",
      concept: "Cultural self-apprehension",
      shortDesc: "Argues that African futures should grow from African values instead of copying Western models.",
      fullAnalysis: "In Afrotopia, Sarr argues that African societies should stop measuring themselves by outside Western ideas of “catching up” and instead build futures rooted in their own culture, community ties, and plural ways of thinking (81). That idea shaped both my argument against forced assimilation in Pathway 2 and my choice to organize this site into three connected pathways instead of one straight timeline.",
      linkedWorks: ["blind-kingdom", "identity-card", "when-we-were-patched", "blue-house", "2084"]
    },
    {
      id: "hanchey",
      name: "Jenna Hanchey",
      citation: "Strange Horizons (2024)",
      concept: "Decolonial nonlinear time",
      shortDesc: "Shows how Africanfuturism connects ancestors, the present, and the future in one living loop.",
      fullAnalysis: "Hanchey explains that Western science fiction often treats time as a straight line where the past is dead and the future is another frontier to conquer. Africanfuturist stories treat past, present, and future as connected. That explains why sacred shrines, forest time, and family memory actively protect people in the present across Modules 2 through 4.",
      linkedWorks: ["three-deaths", "soul-no-rainbow", "air-to-shape-lungs", "life-and-a-half", "taloned-beast"]
    },
    {
      id: "rollefson",
      name: "J. Griffith Rollefson",
      citation: "Interpretation (2013, p. 98)",
      concept: "Myth-Science and Robot Voodoo Power",
      shortDesc: "Breaks down the false divide between Western science and Black music, spirituality, or folklore.",
      fullAnalysis: "Drawing on Sun Ra’s “Myth-Science” and Kool Keith’s “Robot Voodoo Power,” Rollefson shows how Afrofuturism erases the fake colonial line separating “rational science” from “magic” or music (98). Across our readings, music, Yoruba juju, and living houses work right alongside science as practical tools for survival.",
      linkedWorks: ["jazz-palm-wine", "complete-gentleman", "proposition-23", "moom", "blue-house"]
    }
  ],

  works: [
    {
      id: "space-traders",
      title: "“The Space Traders”",
      author: "Derrick Bell",
      year: 1992,
      medium: "Short Story",
      module: 1,
      pathways: ["p1"],
      theories: ["rieder"],
      pageCite: "Bell 6, 13 (pp. 158–94)",
      summary: "Aliens offer the United States gold, clean nuclear energy, and anti-pollution chemicals in exchange for every Black citizen. Instead of fighting back, white officials and voters pass a constitutional amendment to make the trade.",
      evidence: "Black presidential adviser Gleeson Golightly thinks wealthy business leaders will block the deal out of economic self-interest (6), yet voters ratify the Twenty-Seventh Amendment and march twenty million Black Americans onto alien ships in chains (13).",
      threatType: "Betrayal by your own government when an outside offer makes trading vulnerable citizens profitable.",
      techRole: "Alien clean-energy and anti-pollution tech work as a bribe that exposes who the country considers disposable.",
      vulnerableImpact: "Twenty million Black citizens lose their rights and freedom through a legal public vote.",
      survivalMode: "Shows why relying on elite political deals fails when the system itself treats certain lives as currency."
    },
    {
      id: "amnesty",
      title: "“Amnesty”",
      author: "Octavia E. Butler",
      year: 2005,
      medium: "Short Story",
      module: 1,
      pathways: ["p2"],
      theories: ["rieder"],
      pageCite: "Butler 170 (pp. 147–85)",
      summary: "Alien “Communities” settle in Earth’s deserts and crash the global economy. Noah Cannon, who was abducted by them as a child, works as a human-alien translator after discovering her own human government was even crueler to her.",
      evidence: "Noah tells a group of desperate job-seekers that while the aliens hurt captives out of ignorance before learning how fragile humans were, U.S. military interrogators locked her up and tortured her on purpose after she escaped (170).",
      threatType: "Unequal alien occupation outside, paired with deliberate torture by human military authorities.",
      techRole: "Alien desert compounds create total economic dependency without needing a traditional war.",
      vulnerableImpact: "Broke human workers have to choose between working inside alien compounds or starving outside.",
      survivalMode: "Honest translation, refusing military nationalism, and telling new recruits the plain truth so they can survive."
    },
    {
      id: "day-they-came",
      title: "The Day They Came",
      author: "Dir. Genesis Williams",
      year: 2013,
      medium: "Short Film",
      module: 2,
      pathways: ["p1"],
      theories: ["rieder"],
      pageCite: "Ficson Films (2013)",
      summary: "Giant alien warships appear suddenly in the clouds over Lagos, Nigeria, turning an ordinary day into panic and siege. Visually, the ships mirror the shock of foreign gunboats arriving with overwhelming weapons.",
      evidence: "Filmed from street level in Lagos, the short captures emergency broadcasts, confusion, and how exposed everyday residents feel beneath huge occupied skies.",
      threatType: "Sudden military intimidation from above, modeled on classic foreign invasion.",
      techRole: "Massive alien warships use sheer size and skyborne firepower to freeze a city in place.",
      vulnerableImpact: "Ordinary people in Lagos are caught off guard with no military way to match the ships above them.",
      survivalMode: "Ground-level human perspective that sets up a sharp contrast with Nnedi Okorafor’s “Moom!”"
    },
    {
      id: "moom",
      title: "“Moom!”",
      author: "Nnedi Okorafor",
      year: 2012,
      medium: "Short Story",
      module: 2,
      pathways: ["p1"],
      theories: ["rieder", "rollefson"],
      pageCite: "Okorafor 8–11",
      summary: "Told by a swordfish off the coast of Lagos, this story flips the alien invasion plot completely. Foreign oil rigs are the real monsters poisoning the ocean, while the arriving aliens ask the swordfish for consent and help her stop the drills.",
      evidence: "Seeing offshore oil pipelines through the swordfish’s eyes exposes petroleum extraction as an ongoing invasion, until water-healing aliens echo Mami Wata traditions and transform her by choice to clean the sea (8–11).",
      threatType: "Corporate oil rigs polluting Nigerian waters and killing marine life.",
      techRole: "Destructive oil drilling contrasted with consensual alien transformation tied to Mami Wata water spirits.",
      vulnerableImpact: "Ocean life and coastal communities take the hit from foreign resource extraction.",
      survivalMode: "Consent and partnership across species to shut down the pipelines and heal the water."
    },
    {
      id: "jazz-palm-wine",
      title: "“Jazz and Palm Wine”",
      author: "Emmanuel Dongala",
      year: 1982,
      medium: "Short Story",
      module: 2,
      pathways: ["p3"],
      theories: ["rollefson"],
      pageCite: "Dongala 91–94 (pp. 87–94)",
      summary: "Blue-skinned aliens land in the Congo basin and easily defeat U.S. and Soviet armies. When weapons fail, Congolese elders solve the crisis with palm wine hospitality, John Coltrane records, and a cosmic concert led by Sun Ra.",
      evidence: "Sharing gourds of palm wine and playing Coltrane builds real connection where superpower missiles failed, and Sun Ra’s Kinshasa concert evaporates both the alien occupation and South African Apartheid (91–94).",
      threatType: "Worldwide alien occupation that proves superpower armies do not have all the answers.",
      techRole: "Shared palm wine, jazz rhythms, and Sun Ra’s cosmic music succeed where tanks and rockets fail.",
      vulnerableImpact: "Puts Central African villagers at the center of global diplomacy instead of on the sidelines.",
      survivalMode: "Hospitality, Black musical solidarity, and solving conflict through culture instead of force."
    },
    {
      id: "proposition-23",
      title: "“Proposition 23”",
      author: "Efe Okogu",
      year: 2012,
      medium: "Novella / Short Story",
      module: 2,
      pathways: ["p2"],
      theories: ["rollefson"],
      pageCite: "Okogu 388 (pp. 352–405)",
      summary: "In a snow-covered future Lagos after climate collapse, every citizen is wired into state brain implants. Under Proposition 23, anyone who questions the government is labeled “undocumented,” stripped of human rights, and hunted down.",
      evidence: "The ruling council uses brain ports to monitor citizens’ thoughts and reclassify dissidents and poor residents as non-persons for state neuro-culling (388).",
      threatType: "A local dictatorship using brain surveillance and staged fear to stay in total control.",
      techRole: "Mandatory neural implants and controlled reality feeds police what citizens see and think.",
      vulnerableImpact: "Unhoused people and political critics lose their legal humanity overnight.",
      survivalMode: "Underground teamwork and breaking free from state-controlled brain feeds."
    },
    {
      id: "blue-house",
      title: "“The Blue House”",
      author: "Dilman Dila",
      year: 2022,
      medium: "Short Story",
      module: 2,
      pathways: ["p3"],
      theories: ["sarr", "rollefson"],
      pageCite: "Dila 15 (pp. 5–16)",
      summary: "When powerful outsiders try to seize local land and monopolize farming, a living biological “Blue House” shelters the community, and guardians swallow unpatented seeds to carry them safely inside their own bodies.",
      evidence: "Instead of fighting with corporate weapons, guardians swallow living local seeds so their community’s food supply and connection to the land cannot be stolen (15).",
      threatType: "Corporate seizure of land, housing, and traditional seeds.",
      techRole: "A living biological house that works with nature rather than stripping it for profit.",
      vulnerableImpact: "Farming families risk losing the ability to feed themselves on their own terms.",
      survivalMode: "Protecting local seeds with their own bodies and keeping ecological knowledge in community hands."
    },
    {
      id: "three-deaths",
      title: "“Three Deaths and the Ocean of Time”",
      author: "Yvette Lisa Ndlovu",
      year: 2023,
      medium: "Short Story",
      module: 2,
      pathways: ["p3"],
      theories: ["hanchey"],
      pageCite: "Ndlovu 112 (pp. 99–114)",
      summary: "Through Zimbabwe’s sacred Njelele Shrine, a descendant travels across the “Ocean of Time” to witness British colonial conquest and rescue Ndebele Queen Lozikeyi from being wiped out of history.",
      evidence: "Time travel here does not use a metal machine. Instead, ritual memory at the Njelele Shrine connects past and present to keep Queen Lozikeyi’s resistance alive (112).",
      threatType: "British colonial violence paired with erasing African women leaders from history.",
      techRole: "Sacred shrine ritual and ancestral memory act as a real bridge across time.",
      vulnerableImpact: "Descendants risk losing their history when colonial archives rewrite who fought back.",
      survivalMode: "Holding onto ancestral memory so past resistance guides survival in the present."
    },
    {
      id: "complete-gentleman",
      title: "“The Complete Gentleman”",
      author: "Amos Tutuola",
      year: 1952,
      medium: "Folktale / Novel Excerpt",
      module: 3,
      pathways: ["p2"],
      theories: ["rollefson"],
      pageCite: "Tutuola 887–88 (pp. 884–90)",
      summary: "A man at a market looks handsome and rich, but he is actually a bare skull renting other people’s body parts. After luring a woman into an endless forest, he traps her underground with a magic cowrie on her neck that steals her voice.",
      evidence: "The cowrie around her neck screams like an alarm whenever she moves and leaves her mute (888), until the “juju-man” narrator (887) rescues her by turning into animals and using forest leaves.",
      threatType: "Flashy outside appearances hiding captivity and stolen speech.",
      techRole: "Magic works on both sides: the skull’s cowrie acts like an ankle monitor, while forest juju frees her.",
      vulnerableImpact: "The trapped woman loses both her freedom and her voice once she sees the skull’s real form.",
      survivalMode: "Looking past surface wealth and using local Yoruba knowledge and adaptability to break free."
    },
    {
      id: "blind-kingdom",
      title: "The Blind Kingdom",
      author: "Véronique Tadjo",
      year: 1990,
      medium: "Novel Excerpt",
      module: 3,
      pathways: ["p2", "p3"],
      theories: ["sarr"],
      pageCite: "Tadjo 5, 15, 21",
      summary: "King Ato IV and the wealthy BlindPeople rule from a palace topped with radar dishes, while the poor sighted OtherPeople live in polluted neighborhoods without electricity. Even worse, some sighted people blind themselves on purpose for status, until Princess Akissi walks out.",
      evidence: "Surveillance tech protects palace feasts while poor areas stay in the dark (5); social climbers blind themselves to join the elite (15), while Akissi refuses her father’s rule and leaves for a different future (21).",
      threatType: "An unfair class divide kept in place by palace surveillance and people choosing blindness for privilege.",
      techRole: "Radar equipment benefits only the rulers at the top without helping ordinary citizens.",
      vulnerableImpact: "The OtherPeople are pushed into unlit slums while their older art and traditions are destroyed.",
      survivalMode: "Akissi’s choice to walk away from royal privilege rather than go along with an unjust kingdom."
    },
    {
      id: "identity-card",
      title: "The Identity Card",
      author: "Jean-Marie Adiaffi",
      year: 1980,
      medium: "Novel Excerpt",
      module: 3,
      pathways: ["p2"],
      theories: ["sarr"],
      pageCite: "Adiaffi 77 ( & lecture p. 141)",
      summary: "French colonial police arrest and blind Agni Prince Mélédouman over a missing paper ID card. Given seven days to find it, he walks a sacred week alongside his young granddaughter Ebah Ya to reclaim his real name and culture.",
      evidence: "Adiaffi calls out the colonial school “symbol” hung around children’s necks to shame them for speaking their native language instead of French (77), while treating indigenous and scientific truth alike as “a magic of proofs” (141).",
      threatType: "Colonial paperwork, police brutality, and schools designed to make kids ashamed of their own language.",
      techRole: "French ID cards and classroom punishment tokens contrasted with Ebah Ya’s mirror and sacred seven-day calendar.",
      vulnerableImpact: "Elders are beaten and blinded while children are pressured to forget who they are.",
      survivalMode: "Passing language, memory, and self-respect between elders and the next generation."
    },
    {
      id: "life-and-a-half",
      title: "Life and a Half",
      author: "Sony Labou Tansi",
      year: 1979,
      medium: "Novel Excerpt",
      module: 3,
      pathways: ["p1"],
      theories: ["rieder", "hanchey"],
      pageCite: "Tansi 66 ( & pp. 37, 67–68)",
      summary: "In a fictional country carved up by foreign powers and ruled by a brutal dictator, opposition leader Martial refuses to stay dead as a ghost, and his daughter Chaïdana finds refuge and a different sense of time deep in the rainforest.",
      evidence: "Characters point out how colonial mapmakers “run borders right in between people’s legs” (66), while Kapahacheu helps Chaïdana survive in the forest where “Time is the forest” (68).",
      threatType: "Foreign-drawn borders propping up a violent dictatorship that twists everyday language.",
      techRole: "Imported military force fails to erase Martial’s ghost or conquer the living rainforest.",
      vulnerableImpact: "Families and communities are cut in half by arbitrary borders and state violence.",
      survivalMode: "Stepping outside the dictator’s city and reconnecting with community and nature in the forest."
    },
    {
      id: "air-to-shape-lungs",
      title: "“Air to Shape Lungs”",
      author: "Shingai Njeri Kagunda",
      year: 2022,
      medium: "Short Story",
      module: 3,
      pathways: ["p1"],
      theories: ["hanchey"],
      pageCite: "Kagunda 404 (pp. 403–06)",
      summary: "Colonial borders and strict social rules feel like having the air squeezed right out of your lungs. Survival means finding room to grieve, love, and breathe together across divided places.",
      evidence: "Kagunda describes border policing and queer exclusion as a physical weight on the chest, turning shared breath into a direct act of survival (404).",
      threatType: "Colonial borders and social policing that make daily life feel suffocating for queer Africans.",
      techRole: "State border controls contrasted with the basic bodily need to share air and space safely.",
      vulnerableImpact: "People pushed to the margins feel state borders inside their own bodies and breathing.",
      survivalMode: "Sharing grief, closeness, and breathing room with people who protect one another."
    },
    {
      id: "soul-no-rainbow",
      title: "“The Soul Would Have No Rainbow”",
      author: "Yvette Lisa Ndlovu",
      year: 2022,
      medium: "Short Story",
      module: 3,
      pathways: ["p3"],
      theories: ["hanchey"],
      pageCite: "Ndlovu 116 (pp. 107–16)",
      summary: "Under a government that collects and profits off citizens’ literal tears, women hide forbidden family recipes and history inside the DNA of praying mantises so their culture cannot be confiscated.",
      evidence: "Even when emotional pain itself gets harvested by the state, storing family recipes inside praying-mantis DNA keeps ancestral memory out of the government’s reach (116).",
      threatType: "A regime that turns people’s grief and tears into a resource to extract.",
      techRole: "Genetic storage inside praying mantises used by ordinary families to protect their heritage.",
      vulnerableImpact: "Grieving families have even their private sorrow policed and taken from them.",
      survivalMode: "Creative grassroots science that hides family recipes and memory inside living insects."
    },
    {
      id: "taloned-beast",
      title: "“The Taloned Beast”",
      author: "Chinelo Onwualu",
      year: 2022,
      medium: "Short Story",
      module: 3,
      pathways: ["p3"],
      theories: ["hanchey"],
      pageCite: "Onwualu 465 (pp. 441–66)",
      summary: "In war-scarred borderlands left behind by old empires, survivors turn away from violent warlords and build trust and chosen family alongside a mythic winged creature.",
      evidence: "Instead of repeating the warlords’ cycle of revenge, the characters survive through queer solidarity and mutual protection with the taloned beast (465).",
      threatType: "Violent, hyper-masculine warlords fighting over broken borderlands.",
      techRole: "Mythic partnership with a living guardian creature replaces walls and weapons.",
      vulnerableImpact: "Anyone who does not fit strict gender or military rules gets targeted as an outsider.",
      survivalMode: "Chosen family, mutual care, and refusing to become as ruthless as the warlords."
    },
    {
      id: "when-we-were-patched",
      title: "“When We Were Patched”",
      author: "Deji Bryce Olukotun",
      year: 2019,
      medium: "Short Story",
      module: 3,
      pathways: ["p2"],
      theories: ["sarr"],
      pageCite: "Olukotun 79 (pp. 67–80)",
      summary: "A neural AI update is marketed as a helpful medical treatment to smooth out stress, yet people slowly realize “patching” also wipes away grief, cultural memory, and the urge to push back against injustice.",
      evidence: "Receiving the brain patch makes life feel calmer on the surface while quietly erasing unassimilated memories and real emotional pushback (79).",
      threatType: "Control disguised as a convenient wellness upgrade rather than open police force.",
      techRole: "AI neural “patching” edits out uncomfortable emotions so people stay compliant.",
      vulnerableImpact: "People lose their cultural memory and healthy anger without realizing what they gave up.",
      survivalMode: "Refusing to let an algorithm edit away real human grief and identity."
    },
    {
      id: "2084",
      title: "2084: The End of the World",
      author: "Boualem Sansal",
      year: 2015,
      medium: "Novel Excerpt",
      module: 4,
      pathways: ["p2"],
      theories: ["sarr"],
      pageCite: "Sansal 228 ( & lecture pp. 89, 145)",
      summary: "After nuclear war erases history, the religious empire of Abistan controls everyone through an engineered language called abilang that strips out words for doubt, memory, or life beyond the state.",
      evidence: "Abilang rewires how citizens speak and think so questioning the rulers becomes almost impossible (89, 228), pushing protagonist Ati to search for a real border and an outside world.",
      threatType: "Totalitarian mind control built directly into religion and everyday speech.",
      techRole: "An engineered language (abilang) works like mental software that blocks independent thought.",
      vulnerableImpact: "Whole populations lose the words needed to remember their own past.",
      survivalMode: "Holding onto curiosity, digging up real history, and walking past the state’s mental borders."
    }
  ],

  presetPairings: [
    {
      label: "Lagos skies vs. Lagos waters",
      left: "day-they-came",
      right: "moom",
      synthesis: "Both works happen at Lagos, Nigeria, yet putting them side by side flips who the real invader is. Williams’s short film shows alien warships threatening the city from the clouds, while Okorafor’s swordfish shows that foreign oil rigs are already destroying Nigerian waters and the arriving aliens actually ask permission to help heal the ocean."
    },
    {
      label: "Midterm core: Occupation vs. betrayal",
      left: "amnesty",
      right: "space-traders",
      synthesis: "Comparing these two Module 1 stories on my midterm slides (6–9) changed my whole thesis. Neither story turns on a laser battle against aliens. Instead, Butler shows human soldiers torturing Noah worse than her alien captors (170), and Bell shows American voters willingly trading Black citizens away for gold and clean energy (13)."
    },
    {
      label: "Magic cowrie vs. brain implant",
      left: "complete-gentleman",
      right: "proposition-23",
      synthesis: "Written sixty years apart, Tutuola’s screeching cowrie necklace (888) and Okogu’s Lagos brain implants (388) expose the exact same trap. Both lure or lock people into an unfair system and immediately punish anyone who tries to speak up or leave."
    },
    {
      label: "School punishment token vs. abilang",
      left: "identity-card",
      right: "2084",
      synthesis: "Adiaffi’s colonial classroom “symbol” shaming kids for speaking their native language (77) and Sansal’s engineered tongue abilang (228) show why rulers target language first. If a regime controls the words people are allowed to use, it can police how they see themselves without needing guards in every room."
    },
    {
      label: "Palm wine & jazz vs. shrine time-travel",
      left: "jazz-palm-wine",
      right: "three-deaths",
      synthesis: "Dongala and Ndlovu both reject the idea that survival requires building bigger weapons than your enemy. In the Congo, palm wine, Coltrane, and Sun Ra end an occupation that superpower armies could not touch (Dongala 91–94); in Zimbabwe, ritual memory at the Njelele Shrine rescues Queen Lozikeyi from colonial erasure (Ndlovu 112)."
    },
    {
      label: "Swallowed seeds vs. mantis DNA",
      left: "blue-house",
      right: "soul-no-rainbow",
      synthesis: "Dila (15) and Ndlovu (116) show ordinary people turning biology into a quiet survival tool. Instead of top-down corporate brain patches, families swallow unpatented seeds and store ancestral recipes inside praying-mantis DNA so nothing essential gets wiped out."
    }
  ],

  worksCited: [
    { type: "primary", cite: "Adiaffi, Jean-Marie. The Identity Card. Translated by Brigitte Katiyo, Zimbabwe Publishing House, 1983." },
    { type: "primary", cite: "Bell, Derrick. “The Space Traders.” Faces at the Bottom of the Well: The Permanence of Racism, Basic Books, 1992, pp. 158–94." },
    { type: "primary", cite: "Butler, Octavia E. “Amnesty.” Bloodchild and Other Stories, 2nd ed., Seven Stories Press, 2005, pp. 147–85." },
    { type: "primary", cite: "Dila, Dilman. “The Blue House.” Africa Risen: A New Era of Speculative Fiction, edited by Sheree Renée Thomas et al., Tordotcom, 2022, pp. 5–16." },
    { type: "primary", cite: "Dongala, Emmanuel. “Jazz and Palm Wine.” Jazz and Palm Wine, translated by Dominic Thomas, Indiana University Press, 2017, pp. 87–94." },
    { type: "theory", cite: "Hanchey, Jenna. “Africanfuturism Beyond the Future.” Strange Horizons, 26 Aug. 2024, strangehorizons.com/non-fiction/africanfuturism-beyond-the-future/." },
    { type: "primary", cite: "Kagunda, Shingai Njeri. “Air to Shape Lungs.” Africa Risen: A New Era of Speculative Fiction, edited by Sheree Renée Thomas et al., Tordotcom, 2022, pp. 403–06." },
    { type: "primary", cite: "Ndlovu, Yvette Lisa. “The Soul Would Have No Rainbow.” Africa Risen: A New Era of Speculative Fiction, edited by Sheree Renée Thomas et al., Tordotcom, 2022, pp. 107–16." },
    { type: "primary", cite: "---. “Three Deaths and the Ocean of Time.” Drinking from Graveyard Wells: Stories, University Press of Kentucky, 2023, pp. 99–114." },
    { type: "primary", cite: "Okogu, Efe. “Proposition 23.” AfroSF: Science Fiction by African Writers, edited by Ivor W. Hartmann, StoryTime, 2012, pp. 352–405." },
    { type: "primary", cite: "Okorafor, Nnedi. “Moom!” AfroSF: Science Fiction by African Writers, edited by Ivor W. Hartmann, StoryTime, 2012, pp. 8–11." },
    { type: "primary", cite: "Olukotun, Deji Bryce. “When We Were Patched.” Future Tense Fiction: Stories of Tomorrow, edited by Kirsten Berg et al., The Unnamed Press, 2019, pp. 67–80." },
    { type: "primary", cite: "Onwualu, Chinelo. “The Taloned Beast.” Africa Risen: A New Era of Speculative Fiction, edited by Sheree Renée Thomas et al., Tordotcom, 2022, pp. 441–66." },
    { type: "theory", cite: "Rieder, John. “Science Fiction, Colonialism, and the Plot of Invasion.” Extrapolation, vol. 46, no. 3, 2005, pp. 373–94, https://doi.org/10.3828/extr.2005.46.3.9." },
    { type: "theory", cite: "Rollefson, J. Griffith. “From ‘Myth-Science’ to ‘Robot Voodoo Power’: Sun Ra’s Afrofuturist and Anti-Anti-Essentialist Legacy.” Lili Reynaud Dewar: Interpretation, edited by Benjamin Thorel and Adam Szymczyk, Paraguay Press / Kunsthalle Basel, 2013, pp. 96–105." },
    { type: "primary", cite: "Sansal, Boualem. 2084: The End of the World. Translated by Alison Anderson, Europa Editions, 2017." },
    { type: "theory", cite: "Sarr, Felwine. Afrotopia. Translated by Drew S. Burk and Sarah Jones-Boardman, University of Minnesota Press, 2019." },
    { type: "primary", cite: "Tadjo, Véronique. The Blind Kingdom. Translated by Janis A. Mayes, Ayebia Clarke Publishing, 2008." },
    { type: "primary", cite: "Tansi, Sony Labou. Life and a Half. Translated by Alison Dundy, Indiana University Press, 2011." },
    { type: "primary", cite: "The Day They Came. Directed by Genesis Williams, Ficson Films, 2013." },
    { type: "primary", cite: "Tutuola, Amos. “The Complete Gentleman.” The Palm-Wine Drinkard, 1952, course anthology excerpt, pp. 884–90." }
  ]
};
