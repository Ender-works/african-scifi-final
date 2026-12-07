/* Data Model — Ender Goodman, SLC 105: African Sci-Fi (Prof. Isaac Joslin, Fall 2026)
   Scoped strictly to Modules 1–4 and the 21 Works Cited from the Nov 17 Final Project Outline. */

window.SLC105_DATA = {
  hypothesisStages: [
    {
      id: "initial",
      tabLabel: "1. Initial Hypothesis",
      title: "Expecting External Conquerors Modeled on European Invasion",
      body: "Coming into the semester from classic European invasion narratives in Module 1, I initially expected African science fiction to frame survival mainly around defeating heavily armed foreign invaders modeled directly on nineteenth-century European colonization.",
      metrics: [
        { num: "Slides 6–9", lbl: "Midterm Origin" },
        { num: "3 Texts", lbl: "Initial Sample" },
        { num: "Rieder (374)", lbl: "Starting Lens" }
      ]
    },
    {
      id: "midterm",
      tabLabel: "2. Midterm Pivot",
      title: "Comparing Coexistence, Domestic Betrayal, and Sonic Resistance",
      body: "On my midterm slides (6–9), comparing Octavia Butler's 'Amnesty,' Derrick Bell's 'The Space Traders,' and Emmanuel Dongala's 'Jazz and Palm Wine' through John Rieder's invasion essay (374) broke that single pattern apart. In Bell's story, the aliens never fire a weapon because U.S. voters willingly trade Black citizens away; in Butler's story, human military interrogators torture Noah worse than her alien captors (170).",
      metrics: [
        { num: "4 Modules", lbl: "Expanded Scope" },
        { num: "17 Works", lbl: "Primary Texts & Film" },
        { num: "4 Theorists", lbl: "Critical Anchors" }
      ]
    },
    {
      id: "manifesto",
      tabLabel: "3. Final Thesis",
      title: "Refusing Internal Hierarchy Through Memory, Kinship, and Solidarity",
      body: "Tracing works across Modules 1–4 revealed that external extraction almost always relies on internal collaborators, colonial borders, and neural or linguistic surveillance. Survival across Africanfuturist texts rarely comes from building superior weapons. Instead, communities endure through music, living ancestral memory, ecological consent, and collective refusal.",
      metrics: [
        { num: "3 Pathways", lbl: "Nonlinear Design" },
        { num: "21 Sources", lbl: "MLA Works Cited" },
        { num: "Option B", lbl: "Website + Manifesto" }
      ]
    }
  ],

  pathways: [
    {
      id: "p1",
      number: "Pathway 01",
      title: "Outsiders, Borders, and Extraction",
      modules: "Modules 1–3",
      color: "#d96b43",
      summary: "Contrasts alien fleets and racialized political bargains with stories where oil pipelines and colonial borders are the real invaders, and where ecological consent redefines contact."
    },
    {
      id: "p2",
      number: "Pathway 02",
      title: "Surveillance, Assimilation, and Internal Power",
      modules: "Modules 1–4",
      color: "#e0a94f",
      summary: "Exposes how domestic regimes, comprador elites, silencing cowries, colonial school tokens, neural implants, and engineered languages police minds from the inside."
    },
    {
      id: "p3",
      number: "Pathway 03",
      title: "Cultural Solidarity, Memory, and Refusal",
      modules: "Modules 2–4",
      color: "#3ca3a0",
      summary: "Follows non-militaristic survival: palm wine diplomacy, Sun Ra's jazz, shrine time-travel, mantis-DNA recipes, swallowed seeds, queer kinship, and walking away from palace rule."
    }
  ],

  theorists: [
    {
      id: "rieder",
      name: "John Rieder",
      citation: "Extrapolation (2005, p. 374)",
      concept: "Colonialism & the Invasion Gaze",
      shortDesc: "Shows how alien-invasion plots grow out of colonial conquest and technological asymmetry.",
      fullAnalysis: "Rieder demonstrates that science fiction's classic invasion plot emerged directly alongside nineteenth-century European imperialism, turning colonial conquest into a speculative reversal of power (374). Across this website, Rieder's framework helps separate surface-level foreign arrival from the domestic racial and bureaucratic hierarchies that make extraction possible.",
      linkedWorks: ["day-they-came", "space-traders", "moom", "amnesty", "life-and-a-half"]
    },
    {
      id: "sarr",
      name: "Felwine Sarr",
      citation: "Afrotopia (2019, p. 81)",
      concept: "Cultural Self-Apprehension",
      shortDesc: "Rejects externally imposed models of 'development' in favor of self-authored African futures.",
      fullAnalysis: "In Afrotopia, Sarr argues that African societies must refuse externally imposed teleologies of catch-up industrialization and ground the future in cultural self-apprehension, relational reciprocity, and plural reason (81). Sarr's critique explains both why assimilationist 'patching' fails in Pathway 2 and why this website uses non-hierarchical pathways rather than a single linear timeline of progress.",
      linkedWorks: ["blind-kingdom", "identity-card", "when-we-were-patched", "blue-house", "2084"]
    },
    {
      id: "hanchey",
      name: "Jenna Hanchey",
      citation: "Strange Horizons (2024)",
      concept: "Decolonial Nonlinear Time",
      shortDesc: "Challenges Western linear futurity by connecting ancestors, present struggle, and the unborn.",
      fullAnalysis: "Hanchey shows that Africanfuturism refuses Western science fiction's habit of treating the past as dead and the future as a territory to conquer. Instead, ancestral memory, colonial history, and future liberation operate in the same living temporal loop. That nonlinear view of time explains why shrine time-travel, forest time, and biological archives work as survival tools across Modules 2–4.",
      linkedWorks: ["three-deaths", "soul-no-rainbow", "air-to-shape-lungs", "life-and-a-half", "taloned-beast"]
    },
    {
      id: "rollefson",
      name: "J. Griffith Rollefson",
      citation: "Interpretation (2013, p. 98)",
      concept: "Myth-Science & Robot Voodoo Power",
      shortDesc: "Collapses the false colonial binary between 'white rational science' and 'Black magic.'",
      fullAnalysis: "Drawing on Sun Ra's 'Myth-Science' and Kool Keith's 'Robot Voodoo Power,' Rollefson argues that Afrofuturism erases the rationalized distance between Western technoscience and African spiritual or musical practice (98). That collapsed binary runs directly through Dongala's Coltrane-and-Sun-Ra diplomacy, Tutuola's cowrie alarm, and Dila's living bio-architecture.",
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
      summary: "Extraterrestrials offer the United States gold, clean nuclear energy, and environmental chemicals in exchange for every Black citizen, and white voters ratify the trade without the aliens firing a shot.",
      evidence: "Conservative Black adviser Gleeson Golightly assumes business elites will block the trade out of economic self-interest (6), yet voters pass the Twenty-Seventh Amendment and march twenty million Black citizens into chains at Fort McHenry (13).",
      threatType: "Transactional domestic betrayal triggered by an external alien bargain.",
      techRole: "Alien clean-energy and anti-pollution tech serve as a bribe exposing U.S. racial disposability.",
      vulnerableImpact: "Twenty million Black citizens are stripped of citizenship through legal constitutional procedure.",
      survivalMode: "Exposes why assimilationist elite bargaining fails when the state treats vulnerable citizens as currency."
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
      summary: "Abducted as a child by plant-like alien 'Communities' occupying Earth's deserts, translator Noah Cannon navigates a broken economy where her own human government tortured her worse than the aliens.",
      evidence: "Noah tells new human job recruits that while the alien Communities hurt captives out of ignorance before learning human fragility, U.S. military interrogators imprisoned and tortured her deliberately after she escaped (170).",
      threatType: "Dual coercion: overwhelming alien economic occupation paired with sadistic human military interrogation.",
      techRole: "Alien desert bubbles and biological enfolding replace conventional weapons with total economic dependency.",
      vulnerableImpact: "Displaced human workers must either enter alien compounds as touch-translators or starve outside.",
      survivalMode: "Clear-eyed translation, refusing military nationalism, and telling recruits the honest truth."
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
      summary: "Massive extraterrestrial warships materialize in the sky above Lagos, turning everyday urban life into a sudden siege that echoes colonial gunboat intimidation.",
      evidence: "Shot from street level in Lagos, the film frames towering alien craft through civilian panic, emergency broadcasts, and abrupt powerlessness under superior skyborne weaponry.",
      threatType: "Overt skyborne military siege modeled on classic colonial gunboat arrival.",
      techRole: "Towering extraterrestrial warships project overwhelming asymmetrical firepower over Lagos.",
      vulnerableImpact: "Ordinary Lagosians face sudden disruption and vulnerability beneath occupied skies.",
      survivalMode: "Ground-level urban witnessing that sets up a stark visual foil to Okorafor's 'Moom!'"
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
      summary: "Off the coast of Lagos, a swordfish experiences multinational oil rigs as the real monstrous invaders until ocean-splashdown aliens ask her consent and empower her to rupture the pipelines.",
      evidence: "Narrated from the swordfish's sensory world, offshore oil drills poison Atlantic waters until shape-shifting newcomers evoke Mami Wata cosmology, ask what she wants, and transform her to cleanse the sea (8–11).",
      threatType: "Extractive petrochemical infrastructure poisoning Nigerian waters rather than the arriving aliens.",
      techRole: "Corporate oil rigs contrasted with consensual alien bio-transformation and Mami Wata water traditions.",
      vulnerableImpact: "Marine ecosystems and coastal communities bear the toxic cost of oil extraction.",
      survivalMode: "Multispecies consent, ecological retaliation against pipelines, and ocean healing."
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
      summary: "When blue-skinned aliens rout U.S. and Soviet armies over the Congo basin, Congolese elders disarm the crisis through palm wine hospitality, John Coltrane records, and Sun Ra's cosmic jazz.",
      evidence: "Where superpower missiles fail, palm wine opens diplomatic kinship and Coltrane's saxophone bridges species until Sun Ra's Kinshasa concert dissolves both alien occupation and South African Apartheid (91–94).",
      threatType: "Global extraterrestrial occupation that exposes the futility of Cold War superpower militarism.",
      techRole: "Sonic vibration, fermented palm wine, and Sun Ra's Myth-Science outperform ballistic weaponry.",
      vulnerableImpact: "Moves colonized Central Africans from superpower sidelines into humanity's diplomatic center.",
      survivalMode: "Hospitality, Pan-African jazz improvisation, and cosmic cultural solidarity."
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
      summary: "In a frozen post-collapse Lagos wired with mandatory brain implants, citizens who question state reality are stripped of legal humanity as 'undocumented' and hunted for neuro-culling.",
      evidence: "Under Proposition 23, state networks monitor neural ports directly and reclassify dissidents and unhoused residents as non-persons eligible for state culling (388).",
      threatType: "Authoritarian neuro-policing and manufactured state terror inside post-climate Lagos.",
      techRole: "Mandatory neural ports and augmented-reality feeds enforce ideological obedience.",
      vulnerableImpact: "Dissidents and 'undocumented' citizens lose legal personhood and bodily safety.",
      survivalMode: "Underground insurgent solidarity and unplugging from state-controlled perception."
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
      summary: "Against corporate land and seed monopolies, an organic living Blue House and community guardians preserve unpatented seeds inside their own bodies.",
      evidence: "Rather than relying on corporate tech or firearms, guardians swallow and shelter living seeds internally so local food sovereignty and ecological memory endure (15).",
      threatType: "Biotech enclosure and corporate-colonial seizure of land and indigenous seed stock.",
      techRole: "Symbiotic bio-architecture (the living Blue House) contrasted with extractive agricultural monopolies.",
      vulnerableImpact: "Rural communities face displacement and dependency when indigenous seeds are criminalized.",
      survivalMode: "Embodied seed guardianship, ecological symbiosis, and communal stewardship."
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
      summary: "Moving through Zimbabwe's sacred Njelele Shrine across the 'Ocean of Time,' a descendant confronts British colonial violence to rescue Ndebele Queen Lozikeyi from historical erasure.",
      evidence: "At the Njelele Shrine, ancestral memory acts as a living vessel across time to reclaim Queen Lozikeyi's anti-colonial leadership from imperial erasure (112).",
      threatType: "British colonial conquest and the archival erasure of African women's resistance.",
      techRole: "Ritual shrine temporality replaces mechanical time machines with ancestral lineage.",
      vulnerableImpact: "Colonized lineages risk losing both land and the memory of matriarchal resistance.",
      survivalMode: "Decolonial time-travel, shrine guardianship, and active historical recovery."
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
      summary: "A dazzling stranger built from rented body parts lures a woman from a Nigerian market into an endless forest, turns back into a bare skull, and silences her with a screeching neck cowrie.",
      evidence: "Once stripped to a skull in his underground hole, he ties a magic cowrie around his captive's neck that raises a shrill alarm and steals her voice (888) until the 'juju-man' narrator (887) frees her using forest leaves and shapeshifting.",
      threatType: "Seductive surface illusion masking predatory captivity and enforced muteness.",
      techRole: "Rented modular body parts and a surveillance-like alarm cowrie countered by indigenous herbal juju.",
      vulnerableImpact: "The captive woman loses mobility and speech the moment she sees behind the rented facade.",
      survivalMode: "Indigenous ecological knowledge, shapeshifting adaptability, and seeing past colonial glamour."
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
      summary: "In King Ato IV's radar-policed palace of BlindPeople, ambitious elites blind themselves for status while the sighted OtherPeople starve in unlit slums until Princess Akissi walks out.",
      evidence: "Radar dishes and bats crown King Ato IV's palace while poor districts lack electricity (5); opportunists willfully blind themselves to join the elite (15), while Akissi rejects palace complicity and departs toward an uncertain future (21).",
      threatType: "Internal caste oligarchy sustained by unequal surveillance tech and willful ideological blindness.",
      techRole: "Palace radar and armed police protect elite banquets while basic power is denied to the slums.",
      vulnerableImpact: "Sighted OtherPeople are segregated into polluted slums and stripped of ancestral art.",
      survivalMode: "Akissi's conscious defection from dynastic privilege and refusal to go blind for power."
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
      summary: "Tortured into blindness by French colonial police over a missing ID card, Agni Prince Mélédouman walks a seven-day sacred quest with his granddaughter Ebah Ya against linguistic erasure.",
      evidence: "Adiaffi exposes the colonial classroom 'symbol,' a shaming token hung on pupils caught speaking their mother tongue instead of French (77), while framing Bossonist knowledge alongside science as 'a magic of proofs' (141).",
      threatType: "Colonial bureaucratic erasure and classroom shaming designed to sever indigenous language.",
      techRole: "Colonial ID cards and punitive school tokens contrasted with Ebah Ya's mirror and sacred seven-day Bossonist calendar.",
      vulnerableImpact: "Indigenous elders are blinded and renamed while schoolchildren are taught to despise their own speech.",
      survivalMode: "Intergenerational guidance (elder and grandchild) and reclaiming ancestral names and languages."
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
      summary: "In foreign-backed Katamalanasia, arbitrary colonial borders feed the Providential Guide's butchery until Chaïdana and Kapahacheu retreat into the living time of the rainforest.",
      evidence: "Characters indict European partition because foreign powers have 'run borders right in between people's legs' (66), while Martial's ghost haunts the dictator (37) and Kapahacheu teaches Chaïdana that 'Time is the forest' (68).",
      threatType: "Foreign-carved borders sustaining a postcolonial military dictatorship.",
      techRole: "State torture and imported weaponry contrasted with ghost haunting, blood-writing, and living forest ecology.",
      vulnerableImpact: "Citizens' bodies and families are split by arbitrary borders and state terror.",
      survivalMode: "Refusing state language and grounding collective endurance in the equatorial forest."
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
      summary: "Colonial borders and state policing constrict the chest like rationed oxygen, pushing queer Kenyan and diasporic survivors to build shared breathing room across severed geographies.",
      evidence: "Kagunda renders colonial border enforcement and social policing inside the lungs themselves, turning shared breath and grief into an act of bodily survival (404).",
      threatType: "Suffocating colonial borders and queer erasure that police who gets room to breathe.",
      techRole: "Border checkpoints and legal exclusion countered by intimate, embodied co-respiration.",
      vulnerableImpact: "Queer and displaced Africans experience border regimes as physical asphyxiation.",
      survivalMode: "Collective breathing, grief-sharing, and cross-border intimacy."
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
      summary: "Under a regime that harvests and commodifies human tears, women smuggle forbidden family recipes and ancestral memory inside praying-mantis DNA.",
      evidence: "When grief itself is taxed and extracted by the state, encoding ancestral recipes inside praying-mantis DNA keeps cultural memory alive beyond state seizure (116).",
      threatType: "Biopolitical extraction that turns citizens' grief and tears into state commodities.",
      techRole: "Living genetic storage (praying-mantis DNA) repurposed for grassroots cultural preservation.",
      vulnerableImpact: "Mourning families have their emotional pain harvested by an extractive hierarchy.",
      survivalMode: "Encoding recipes, grief, and lineage inside living non-human kin."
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
      summary: "Across scarred post-imperial borderlands, survivors reject patriarchal warlords and forge queer-mythic kinship with a winged, taloned guardian creature.",
      evidence: "At the story's climax, characters refuse militarized vengeance and choose queer-mythic solidarity alongside the taloned beast (465).",
      threatType: "Patriarchal militarism and borderland violence inherited from collapsed empires.",
      techRole: "Mythic interspecies kinship replaces territorial fortification.",
      vulnerableImpact: "Outcasts and gender-nonconforming survivors are targeted by rigid warrior hierarchies.",
      survivalMode: "Queer solidarity, chosen kinship, and refusing cycles of conquest."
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
      summary: "Sold as a seamless therapeutic neural update, AI 'patching' quietly smooths away cultural friction, grief, and political dissent.",
      evidence: "Characters discover that receiving the neural patch dulls unassimilated memory and domesticates resistance under the banner of wellness and efficiency (79).",
      threatType: "Soft corporate-medical assimilation disguised as therapeutic optimization.",
      techRole: "AI neural 'patching' edits human emotion to enforce frictionless compliance.",
      vulnerableImpact: "Patients trade away cultural specificity and righteous anger for engineered calm.",
      survivalMode: "Recognizing unpatched grief and friction as essential to human agency."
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
      summary: "In the post-nuclear theocracy of Abistan, the apparatus of Abigov uses the engineered sacred tongue 'abilang' to erase pre-regime history and make heresy literally unspeakable.",
      evidence: "Sansal shows how abilang empties language of independent curiosity and rewires citizens' thoughts toward total submission (89, 228), prompting Ati's trek toward the forbidden frontier.",
      threatType: "Totalitarian religious-bureaucratic mind control erasing history across borders.",
      techRole: "Linguistic engineering (abilang) and post-nuclear historical amnesia function as total surveillance.",
      vulnerableImpact: "Entire populations lose the vocabulary needed to remember an outside world.",
      survivalMode: "Archaeological curiosity, questioning sacred dogma, and walking toward the frontier."
    }
  ],

  presetPairings: [
    {
      label: "Lagos Skies vs. Lagos Waters",
      left: "day-they-came",
      right: "moom",
      synthesis: "Both works stage alien arrival at Lagos, Nigeria, yet Okorafor turns Williams's warship siege inside out: in 'Moom!,' corporate oil rigs are the destructive invaders while the aliens ask a swordfish for consent to heal the Atlantic."
    },
    {
      label: "Midterm Core: Occupation vs. Betrayal",
      left: "amnesty",
      right: "space-traders",
      synthesis: "Reading these Module 1 stories together through Rieder (374) sparked my shift in thesis: neither story requires alien laser battles because human governments eagerly torture Noah (Butler 170) and trade Black citizens away by constitutional vote (Bell 13)."
    },
    {
      label: "Folklore Cowrie vs. Neural Port",
      left: "complete-gentleman",
      right: "proposition-23",
      synthesis: "Separated by sixty years, Tutuola's screeching neck cowrie (888) and Okogu's Lagos neural implants (388) expose the exact same mechanism of power: trapping people behind a seductive promise and silencing anyone who tries to leave."
    },
    {
      label: "Colonial ID Card vs. Abilang",
      left: "identity-card",
      right: "2084",
      synthesis: "Adiaffi's French classroom 'symbol' shaming indigenous speech (77) and Sansal's engineered 'abilang' (228) prove that controlling a population's vocabulary is one of empire's most durable technologies."
    },
    {
      label: "Sonic Diplomacy vs. Shrine Time-Travel",
      left: "jazz-palm-wine",
      right: "three-deaths",
      synthesis: "Dongala and Ndlovu replace military escalation with living cultural archives: Coltrane and Sun Ra dissolve occupation in the Congo (Dongala 91–94), while the Njelele Shrine rescues Queen Lozikeyi through ancestral time (Ndlovu 112)."
    },
    {
      label: "Swallowed Seeds vs. Mantis DNA",
      left: "blue-house",
      right: "soul-no-rainbow",
      synthesis: "Dila (15) and Ndlovu (116) reimagine biotechnology from the ground up: instead of corporate neural patching, communities hide unpatented seeds in their stomachs and ancestral recipes in praying-mantis DNA."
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
