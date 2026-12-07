/* Data Model: Ender Goodman, SLC 105: African Sci-Fi (Prof. Isaac Joslin, Fall 2026)
   Guided, plain-English structure across Modules 1–4 and all 21 Works Cited. */

window.SLC105_DATA = {
  themes: [
    {
      id: "p1",
      stepNum: "Theme 1 of 3",
      shortTitle: "1. Foreign Invasions & Borders",
      title: "Outsiders, Borders, and Resource Extraction",
      modules: "Modules 1–3 · 5 Works",
      colorVar: "var(--p1-color)",
      tintVar: "var(--p1-tint)",
      textVar: "var(--p1-text)",
      image: "theme-1-outsiders.webp",
      imageAlt:
        "Editorial illustration of an offshore oil rig above Lagos waves and a glowing swordfish swimming below toward the pipeline.",
      imageCaption:
        "Visual motif: Foreign offshore oil rigs above Lagos waters contrasted with Nnedi Okorafor’s swordfish healing the ocean below.",
      bigTakeaway:
        "Even when outsiders arrive from the sky or across the ocean, the real harm usually comes from oil companies poisoning the land, colonial borders splitting communities apart, or governments willing to trade their own citizens away.",
      theoryConnection:
        "Guided by John Rieder (p. 374) on how alien-invasion plots mirror colonial conquest, and Jenna Hanchey on how colonial borders trap people in space and time.",
      nextLabel: "Next: Theme 2 (Control From the Inside) →",
      nextId: "p2"
    },
    {
      id: "p2",
      stepNum: "Theme 2 of 3",
      shortTitle: "2. Control From the Inside",
      title: "Surveillance, Assimilation, and Internal Power",
      modules: "Modules 1–4 · 7 Works",
      colorVar: "var(--p2-color)",
      tintVar: "var(--p2-tint)",
      textVar: "var(--p2-text)",
      image: "theme-2-surveillance.webp",
      imageAlt:
        "Editorial illustration of a walled palace tower topped with radar dishes on the left and a glowing handheld mirror framed by forest leaves on the right.",
      imageCaption:
        "Visual motif: King Ato IV’s palace radar dishes and neural networks contrasted with Ebah Ya’s mirror and forest refuge.",
      bigTakeaway:
        "This was the biggest surprise in my research: across all four modules, the harshest cruelty often comes from local rulers and domestic institutions. Futuristic brain implants and engineered languages update older colonial tools like ID cards and classroom punishments.",
      theoryConnection:
        "Guided by Felwine Sarr’s Afrotopia (p. 81) on rejecting forced assimilation and outside models of “progress.”",
      nextLabel: "Next: Theme 3 (How Communities Survive) →",
      nextId: "p3"
    },
    {
      id: "p3",
      stepNum: "Theme 3 of 3",
      shortTitle: "3. How Communities Survive",
      title: "Cultural Solidarity, Memory, and Refusal",
      modules: "Modules 2–4 · 6 Works",
      colorVar: "var(--p3-color)",
      tintVar: "var(--p3-tint)",
      textVar: "var(--p3-text)",
      image: "theme-3-survival.webp",
      imageAlt:
        "Editorial illustration of an organic teal dome house among sprouting golden seeds, a praying mantis on a leaf, and a brass saxophone sending golden soundwaves into a starry sky.",
      imageCaption:
        "Visual motif: Dilman Dila’s living Blue House, praying-mantis DNA archives, and cosmic jazz diplomacy.",
      bigTakeaway:
        "Nobody in these stories wins by building a bigger bomb than their oppressor. Instead, communities outlast empires by sharing music and hospitality, holding onto ancestral memory, protecting local seeds, and walking away from corrupt power.",
      theoryConnection:
        "Guided by J. Griffith Rollefson’s “Myth-Science” (p. 98) and Jenna Hanchey’s view of past, present, and future as one connected loop.",
      nextLabel: "Continue to Step 3: Compare Two Stories Side by Side ↓",
      nextId: "go-compare"
    }
  ],

  works: [
    {
      id: "day-they-came",
      title: "The Day They Came",
      author: "Dir. Genesis Williams",
      year: 2013,
      medium: "Short Film",
      module: 2,
      pathways: ["p1"],
      pageCite: "Ficson Films (2013)",
      whatHappens:
        "Giant alien warships appear suddenly in the clouds above Lagos, Nigeria, turning a normal city day into panic as emergency broadcasts play and residents look up at weapons they cannot match.",
      whyItMatters:
        "Shows the classic image of an outside invasion from above, setting up a sharp contrast with “Moom!” right off the same Lagos coast.",
      threat: "Heavily armed alien warships hovering over Lagos like colonial gunboats.",
      techOrMagic: "Massive skyborne ships use sheer technological force to intimidate an entire city.",
      howTheySurvive: "Follows ordinary Lagosians on the ground trying to stay together under sudden shock."
    },
    {
      id: "moom",
      title: "“Moom!”",
      author: "Nnedi Okorafor",
      year: 2012,
      medium: "Short Story",
      module: 2,
      pathways: ["p1"],
      pageCite: "Okorafor 8–11",
      whatHappens:
        "Told through the eyes of a swordfish off the coast of Lagos, offshore oil rigs drill into the sea floor and poison the Atlantic. When shape-shifting aliens splash into the water, they do not conquer anyone: they ask the swordfish what she wants and help her break the oil pipelines.",
      whyItMatters:
        "Flips my starting assumption upside down: foreign oil companies are the real invaders, while the aliens act as partners who respect consent (8–11).",
      threat: "Foreign oil rigs polluting Nigerian waters and killing marine life.",
      techOrMagic: "Destructive oil drills vs. consensual alien transformation tied to Mami Wata water spirit traditions.",
      howTheySurvive: "Partnership and consent across species to shut down the pipelines and heal the ocean."
    },
    {
      id: "space-traders",
      title: "“The Space Traders”",
      author: "Derrick Bell",
      year: 1992,
      medium: "Short Story",
      module: 1,
      pathways: ["p1"],
      pageCite: "Bell 6, 13 (pp. 158–94)",
      whatHappens:
        "Aliens land in the United States offering gold, clean nuclear energy, and anti-pollution chemicals in exchange for every Black American citizen. White leaders sideline Black adviser Gleeson Golightly and pass the Twenty-Seventh Amendment to hand twenty million Black citizens over in chains.",
      whyItMatters:
        "The aliens never fire a single shot. Extraction happens because people in power decide one group of citizens is worth trading for wealth (6, 13).",
      threat: "Betrayal by your own government and voters when racism becomes profitable.",
      techOrMagic: "Clean-energy and environmental tech work as a bribe that exposes who society treats as disposable.",
      howTheySurvive: "Acts as a warning that polite insider politics cannot protect people when the system treats lives like currency."
    },
    {
      id: "air-to-shape-lungs",
      title: "“Air to Shape Lungs”",
      author: "Shingai Njeri Kagunda",
      year: 2022,
      medium: "Short Story",
      module: 3,
      pathways: ["p1"],
      pageCite: "Kagunda 404 (pp. 403–06)",
      whatHappens:
        "Colonial borders and strict social policing press down on queer Kenyan and diasporic characters until daily life feels like running out of air, pushing them to find safe space to grieve and breathe together.",
      whyItMatters:
        "Shows that colonial borders do not just sit on a map: people feel them physically inside their own lungs and bodies (404).",
      threat: "Border laws and social exclusion that make everyday survival feel suffocating.",
      techOrMagic: "Passports and state border checkpoints contrasted with the basic human need to breathe freely.",
      howTheySurvive: "Sharing grief, closeness, and breathing room across divided places."
    },
    {
      id: "life-and-a-half",
      title: "Life and a Half",
      author: "Sony Labou Tansi",
      year: 1979,
      medium: "Novel Excerpt",
      module: 3,
      pathways: ["p1"],
      pageCite: "Tansi 66 ( & pp. 37, 68)",
      whatHappens:
        "In a fictional country carved up by foreign powers and ruled by a brutal dictator, rebel leader Martial refuses to stay dead as a ghost, and his daughter Chaïdana escapes into the rainforest where the state loses its grip.",
      whyItMatters:
        "Connects foreign mapmaking directly to local dictatorship after European powers ran borders “right in between people’s legs” (66).",
      threat: "Arbitrary colonial borders propping up a violent military ruler.",
      techOrMagic: "Imported weapons fail to stop Martial’s ghost (37) or conquer the rainforest, where “Time is the forest” (68).",
      howTheySurvive: "Leaving the dictator’s city behind and reconnecting with community and nature in the forest."
    },
    {
      id: "amnesty",
      title: "“Amnesty”",
      author: "Octavia E. Butler",
      year: 2005,
      medium: "Short Story",
      module: 1,
      pathways: ["p2"],
      pageCite: "Butler 170 (pp. 147–85)",
      whatHappens:
        "Plant-like alien “Communities” settle in Earth’s deserts and crash the economy. Noah Cannon, abducted by them as a child, works as a human-alien translator and warns new human recruits about how her own government treated her after she escaped.",
      whyItMatters:
        "Noah reveals that while the aliens hurt captives out of ignorance, U.S. military interrogators locked her up and tortured her on purpose (170).",
      threat: "Alien economic control outside, paired with deliberate torture by human military authorities.",
      techOrMagic: "Alien desert compounds create total economic dependency without fighting a conventional war.",
      howTheySurvive: "Clear-eyed translation, refusing military loyalty, and telling recruits the honest truth."
    },
    {
      id: "blind-kingdom",
      title: "The Blind Kingdom",
      author: "Véronique Tadjo",
      year: 1990,
      medium: "Novel Excerpt",
      module: 3,
      pathways: ["p2", "p3"],
      pageCite: "Tadjo 5, 15, 21",
      whatHappens:
        "King Ato IV and the wealthy BlindPeople rule from a palace topped with radar dishes, while the poor sighted OtherPeople live in polluted slums without electricity. Some sighted people even blind themselves on purpose for status, until Princess Akissi refuses her father’s rule and leaves.",
      whyItMatters:
        "Bridges Themes 2 and 3: radar tech serves only palace elites while social climbers choose blindness (5, 15), until Akissi walks away from royal privilege (21).",
      threat: "An unfair class system kept in place by palace surveillance and people choosing blindness to move up.",
      techOrMagic: "Surveillance radar protects royal banquets while poor neighborhoods have no power at all.",
      howTheySurvive: "Akissi refuses to inherit a corrupt throne and leaves the palace to seek a different future."
    },
    {
      id: "complete-gentleman",
      title: "“The Complete Gentleman”",
      author: "Amos Tutuola",
      year: 1952,
      medium: "Folktale / Novel Excerpt",
      module: 3,
      pathways: ["p2"],
      pageCite: "Tutuola 887–88 (pp. 884–90)",
      whatHappens:
        "A stranger at a Nigerian market looks handsome and rich, but he has rented all his body parts. Once a woman follows him deep into an endless forest, he returns every body part until he is just a skull and ties a magic cowrie on her neck so she cannot speak or escape.",
      whyItMatters:
        "Shows how flashy outside appearances hide captivity, with the screeching cowrie acting just like a surveillance collar (888).",
      threat: "Deceptive surface wealth that lures people into captivity and steals their voice.",
      techOrMagic: "The skull’s alarm cowrie traps and silences her, until the “juju-man” narrator (887) uses forest leaves and shapeshifting to free her.",
      howTheySurvive: "Seeing past surface glamour and using Yoruba forest knowledge to break the trap."
    },
    {
      id: "identity-card",
      title: "The Identity Card",
      author: "Jean-Marie Adiaffi",
      year: 1980,
      medium: "Novel Excerpt",
      module: 3,
      pathways: ["p2"],
      pageCite: "Adiaffi 77 ( & lecture p. 141)",
      whatHappens:
        "French colonial police arrest and blind elderly Agni Prince Mélédouman because he cannot show a French paper ID card. Given seven days to find it, he walks a sacred week with his young granddaughter Ebah Ya to reclaim his real name.",
      whyItMatters:
        "Exposes how colonial IDs and the classroom “symbol” hung on kids who spoke their native language tried to make Africans strangers to themselves (77).",
      threat: "Colonial police brutality and schools designed to shame children out of speaking their own language.",
      techOrMagic: "Colonial paperwork and school punishment tokens vs. Ebah Ya’s mirror and sacred seven-day calendar.",
      howTheySurvive: "Elders and grandchildren passing down names, language, and cultural memory together."
    },
    {
      id: "proposition-23",
      title: "“Proposition 23”",
      author: "Efe Okogu",
      year: 2012,
      medium: "Novella / Short Story",
      module: 2,
      pathways: ["p2"],
      pageCite: "Okogu 388 (pp. 352–405)",
      whatHappens:
        "In a snow-covered future Lagos after climate collapse, every citizen has a brain implant wired to state networks. Under Proposition 23, anyone who questions the government is labeled “undocumented,” stripped of legal personhood, and hunted down.",
      whyItMatters:
        "Takes the silencing collar from older colonial stories and puts it directly inside the brain through state neuro-culling (388).",
      threat: "A dictatorship using brain implants and staged terror attacks to police citizens’ thoughts.",
      techOrMagic: "Mandatory neural ports and controlled augmented-reality feeds.",
      howTheySurvive: "Underground rebels teaming up to unplug from the state’s fabricated reality."
    },
    {
      id: "when-we-were-patched",
      title: "“When We Were Patched”",
      author: "Deji Bryce Olukotun",
      year: 2019,
      medium: "Short Story",
      module: 3,
      pathways: ["p2"],
      pageCite: "Olukotun 79 (pp. 67–80)",
      whatHappens:
        "An AI brain update is sold as a helpful medical treatment to reduce stress and boost focus, until people realize getting “patched” quietly dulls their grief, cultural memory, and willingness to push back against injustice.",
      whyItMatters:
        "Proves that control does not always look like an army: sometimes assimilation is sold as a convenient wellness upgrade (79).",
      threat: "Corporate brain software that erases cultural identity and healthy anger in the name of calm efficiency.",
      techOrMagic: "AI neural “patching” that edits human emotion to keep people compliant.",
      howTheySurvive: "Recognizing that real grief and unpatched memory are worth protecting."
    },
    {
      id: "2084",
      title: "2084: The End of the World",
      author: "Boualem Sansal",
      year: 2015,
      medium: "Novel Excerpt",
      module: 4,
      pathways: ["p2"],
      pageCite: "Sansal 228 ( & pp. 89, 145)",
      whatHappens:
        "After nuclear war wipes out history, the religious empire of Abistan rules through an engineered language called abilang that removes the words needed to question authority or imagine an outside world.",
      whyItMatters:
        "Shows mind control at its extreme: if a government rewrites everyday language through abilang, people struggle to even think of freedom (228).",
      threat: "Totalitarian rule built directly into religion and the words people are allowed to speak.",
      techOrMagic: "Engineered language (abilang) and historical erasure used as total mental surveillance.",
      howTheySurvive: "Protagonist Ati holds onto curiosity and walks toward the forbidden border to prove an outside world exists."
    },
    {
      id: "jazz-palm-wine",
      title: "“Jazz and Palm Wine”",
      author: "Emmanuel Dongala",
      year: 1982,
      medium: "Short Story",
      module: 2,
      pathways: ["p3"],
      pageCite: "Dongala 91–94 (pp. 87–94)",
      whatHappens:
        "Blue-skinned aliens land in the Congo basin and easily defeat U.S. and Soviet armies. After superpower weapons fail, Congolese elders welcome the aliens with palm wine, play John Coltrane records, and bring in Sun Ra for a concert that ends both the occupation and Apartheid.",
      whyItMatters:
        "Anchored my midterm slides: hospitality and Black music succeed where the world’s strongest militaries completely fail (91–94).",
      threat: "Global alien occupation that exposes the limits of Cold War military force.",
      techOrMagic: "Palm wine diplomacy, Coltrane’s saxophone, and Sun Ra’s cosmic jazz.",
      howTheySurvive: "Solving conflict through shared culture and music instead of missiles."
    },
    {
      id: "three-deaths",
      title: "“Three Deaths and the Ocean of Time”",
      author: "Yvette Lisa Ndlovu",
      year: 2023,
      medium: "Short Story",
      module: 2,
      pathways: ["p3"],
      pageCite: "Ndlovu 112 (pp. 99–114)",
      whatHappens:
        "At Zimbabwe’s sacred Njelele Shrine, a descendant travels across the “Ocean of Time” to witness British colonial conquest and rescue Ndebele Queen Lozikeyi from being erased from history.",
      whyItMatters:
        "Time travel here does not need a metal machine: sacred shrine memory connects past and present to protect anti-colonial history (112).",
      threat: "British colonial violence and the erasure of African women leaders from official history.",
      techOrMagic: "Ritual time-travel powered by ancestral memory at the Njelele Shrine.",
      howTheySurvive: "Keeping the memory of past resistance alive so descendants know who they come from."
    },
    {
      id: "soul-no-rainbow",
      title: "“The Soul Would Have No Rainbow”",
      author: "Yvette Lisa Ndlovu",
      year: 2022,
      medium: "Short Story",
      module: 3,
      pathways: ["p3"],
      pageCite: "Ndlovu 116 (pp. 107–16)",
      whatHappens:
        "Under a regime that collects and profits off citizens’ literal tears, women hide forbidden family recipes and history inside the DNA of praying mantises so the state cannot seize their heritage.",
      whyItMatters:
        "Turns science from a top-down weapon into a creative family tool for saving recipes and memory inside living insects (116).",
      threat: "A government that harvests people’s grief and tears like a natural resource.",
      techOrMagic: "Grassroots genetic storage inside praying-mantis DNA.",
      howTheySurvive: "Hiding family recipes and cultural memory in nature where the state cannot erase them."
    },
    {
      id: "blue-house",
      title: "“The Blue House”",
      author: "Dilman Dila",
      year: 2022,
      medium: "Short Story",
      module: 2,
      pathways: ["p3"],
      pageCite: "Dila 15 (pp. 5–16)",
      whatHappens:
        "When powerful outsiders try to take over local land and patent all crops, an organic living “Blue House” shelters the community and guardians swallow local seeds to carry them safely inside their own stomachs.",
      whyItMatters:
        "Shows everyday survival rooted in land and food: protecting unpatented seeds with their own bodies keeps the community independent (15).",
      threat: "Corporate seizure of farmland, housing, and traditional seeds.",
      techOrMagic: "A living biological house grown in partnership with nature.",
      howTheySurvive: "Swallowing and guarding local seeds so the community can always feed itself."
    },
    {
      id: "taloned-beast",
      title: "“The Taloned Beast”",
      author: "Chinelo Onwualu",
      year: 2022,
      medium: "Short Story",
      module: 3,
      pathways: ["p3"],
      pageCite: "Onwualu 465 (pp. 441–66)",
      whatHappens:
        "Across ruined borderlands left behind by old empires, outcast survivors turn their backs on violent warlords and build chosen family alongside a mythic winged creature.",
      whyItMatters:
        "Proves that real strength comes from mutual protection and queer solidarity rather than copying ruthless warlords (465).",
      threat: "Violent warlords fighting for territory across broken borderlands.",
      techOrMagic: "Mythic bond with a winged guardian creature instead of fortress walls.",
      howTheySurvive: "Chosen family, trust, and refusing to repeat cycles of conquest."
    }
  ],

  presetPairings: [
    {
      label: "Alien ships vs. oil rigs in Lagos",
      left: "day-they-came",
      right: "moom",
      synthesis:
        "Both stories take place at Lagos, Nigeria, yet putting them next to each other completely flips who the real invader is. Genesis Williams’s film shows alien warships threatening the city from the clouds, while Nnedi Okorafor’s swordfish shows that foreign oil rigs are already poisoning Lagos waters, and the arriving aliens actually ask permission to help clean the sea."
    },
    {
      label: "Midterm pair: “Amnesty” vs. “Space Traders”",
      left: "amnesty",
      right: "space-traders",
      synthesis:
        "Comparing these two Module 1 stories on my midterm slides (6–9) changed my whole project. Neither story is won or lost in a laser battle with aliens. Instead, Butler shows U.S. soldiers torturing Noah worse than her alien captors (170), and Bell shows American voters legally trading Black citizens away for gold and clean energy (13)."
    },
    {
      label: "1952 magic cowrie vs. future brain implant",
      left: "complete-gentleman",
      right: "proposition-23",
      synthesis:
        "Even though they were written sixty years apart, Tutuola’s screeching cowrie necklace (888) and Okogu’s Lagos brain implants (388) work the exact same way. Both trap people inside an unfair system and punish anyone the moment they try to speak out or leave."
    },
    {
      label: "School punishment token vs. engineered language",
      left: "identity-card",
      right: "2084",
      synthesis:
        "Adiaffi’s colonial school “symbol” shaming children who speak their native language (77) and Sansal’s engineered language abilang (228) show why rulers go after language first. If a regime controls the words people are allowed to use, it can control what they remember and imagine."
    },
    {
      label: "Jazz diplomacy vs. shrine time-travel",
      left: "jazz-palm-wine",
      right: "three-deaths",
      synthesis:
        "Dongala and Ndlovu both show communities winning without weapons. In the Congo, palm wine, John Coltrane, and Sun Ra end an alien occupation that superpower armies could not stop (Dongala 91–94). In Zimbabwe, sacred memory at the Njelele Shrine rescues Queen Lozikeyi from colonial erasure (Ndlovu 112)."
    },
    {
      label: "Swallowed seeds vs. praying-mantis DNA",
      left: "blue-house",
      right: "soul-no-rainbow",
      synthesis:
        "Dila (15) and Ndlovu (116) show ordinary families using biology from the ground up instead of top-down corporate control: swallowing local seeds and storing family recipes inside praying-mantis DNA so nothing essential gets stolen."
    }
  ],

  theorists: [
    {
      id: "rieder",
      name: "John Rieder",
      citation: "Extrapolation (2005, p. 374)",
      oneLineIdea: "Alien-invasion stories mirror real colonial conquest.",
      howIUsedIt:
        "Rieder explains how early invasion sci-fi grew out of European colonialism by imagining what it feels like to face a group with stronger weapons (374). Starting with Rieder on my midterm helped me separate an outside arrival from the unfair local systems that let exploitation happen.",
      examples: ["“The Space Traders”", "“Amnesty”", "The Day They Came", "“Moom!”"]
    },
    {
      id: "sarr",
      name: "Felwine Sarr",
      citation: "Afrotopia (2019, p. 81)",
      oneLineIdea: "African futures should grow from African values, not copy the West.",
      howIUsedIt:
        "Sarr argues that African societies must reject outside pressure to simply “catch up” to Western industry and instead define the future on their own cultural terms (81). That idea shaped both Theme 2’s critique of forced “patching” and my choice to build three themes instead of one straight timeline.",
      examples: ["The Blind Kingdom", "The Identity Card", "“When We Were Patched”", "2084"]
    },
    {
      id: "hanchey",
      name: "Jenna Hanchey",
      citation: "Strange Horizons (2024)",
      oneLineIdea: "Past, present, and future stay connected in one living loop.",
      howIUsedIt:
        "Hanchey shows that Africanfuturism rejects the Western habit of treating the past as dead and gone. That explains why sacred shrines, forest time, and family DNA actively protect people’s future in our Module 2 and Module 3 stories.",
      examples: ["“Three Deaths and the Ocean of Time”", "“The Soul Would Have No Rainbow”", "Life and a Half", "“Air to Shape Lungs”"]
    },
    {
      id: "rollefson",
      name: "J. Griffith Rollefson",
      citation: "Interpretation (2013, p. 98)",
      oneLineIdea: "Music, folklore, and spirituality work alongside science, not beneath it.",
      howIUsedIt:
        "Using Sun Ra’s “Myth-Science” and Kool Keith’s “Robot Voodoo Power,” Rollefson breaks down the false colonial line between “rational science” and “Black magic” (98). That explains why Coltrane’s jazz, Yoruba juju, and living houses work as real survival tools.",
      examples: ["“Jazz and Palm Wine”", "“The Complete Gentleman”", "“The Blue House”", "“Moom!”"]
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
