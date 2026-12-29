export interface TimelineEvent {
  period: string;
  status: string;
  title: string;
  description: string;
  keyFigure?: string;
}

export const HERITAGE_BLOG_MAIN_URL = 'https://heritagelankalk.blogspot.com/';

/**
 * Exact "Read in Blogger" URLs mapped by destination id.
 * Destinations without a dedicated label link use the main Heritage Lanka blog URL.
 */
export const DESTINATION_BLOGGER_URLS: Record<string, string> = {
  "sigiriya": "https://heritagelankalk.blogspot.com/search/label/Sigiriya",
  "anuradhapura": "https://heritagelankalk.blogspot.com/search/label/Anuradhapura",
  "polonnaruwa": "https://heritagelankalk.blogspot.com/search/label/Polonnaruwa",
  "dambulla": "https://heritagelankalk.blogspot.com/search/label/Dambulla%20Cave%20Temple",
  "kandy": "https://heritagelankalk.blogspot.com/search/label/Kandy",
  "mihintale": "https://heritagelankalk.blogspot.com/search/label/Mihintale",
  "udawalawe": "https://heritagelankalk.blogspot.com/search/label/Udawalawe",
  "minneriya": "https://heritagelankalk.blogspot.com/search/label/Minneriya",
  "unawatuna": "https://heritagelankalk.blogspot.com/search/label/Unawatuna",
  "trincomalee": "https://heritagelankalk.blogspot.com/search/label/Trincomalee",
  "village-experiences": "https://heritagelankalk.blogspot.com/search/label/Traditional%20Village%20Experiences",
  "kelaniya": "https://heritagelankalk.blogspot.com/search/label/Kelaniya",
  "ella": "https://heritagelankalk.blogspot.com/search/label/Ella",
  "nuwara-eliya": "https://heritagelankalk.blogspot.com/search/label/Nuwara%20Eliya",
  "yala": "https://heritagelankalk.blogspot.com/search/label/Yala%20National%20Park",
  "bandarawela": "https://heritagelankalk.blogspot.com/search/label/Bandarawela",
  "haputale": "https://heritagelankalk.blogspot.com/search/label/Haputale",
  "wilpattu": "https://heritagelankalk.blogspot.com/search/label/Wilpattu%20National%20Park",
  "bentota": "https://heritagelankalk.blogspot.com/",
  "galle": "https://heritagelankalk.blogspot.com/",
  "mirissa": "https://heritagelankalk.blogspot.com/"
};

/**
 * Historical timelines extracted directly from
 * MCS_CEYLON_TRAVELS_RESEARCH/02_HTML_RESEARCH_DATABASE/websites/*.html
 */
export const DESTINATION_TIMELINES: Record<string, TimelineEvent[]> = {
  "sigiriya": [
    {
      "period": "Prehistoric – Protohistoric",
      "status": "VERIFIED",
      "title": "Aligala Rock Shelter Occupation",
      "description": "Archaeological deposits at Aligala on Sigiriya's eastern flank record prehistoric human habitation long before monumental architecture."
    },
    {
      "period": "c. 3rd c. BCE – 5th c. CE",
      "status": "VERIFIED",
      "title": "Early Buddhist Forest Monastery",
      "description": "Monks carve drip ledges (kataram) and leave early Brahmi donor inscriptions across the boulder overhangs including Cobra Hood Cave."
    },
    {
      "period": "477 CE",
      "status": "VERIFIED",
      "title": "Accession of Kassapa I & Relocation to Sigiriya",
      "description": "Following the overthrow and death of King Dhatusena, Kassapa I establishes his fortified capital and palace atop and around Lion Rock."
    },
    {
      "period": "477–495 CE",
      "status": "VERIFIED",
      "title": "Construction of Gardens, Murals & Lion Staircase",
      "description": "Royal architects engineer symmetrical water gardens, moats, ramparts, the Mirror Wall, painted cliff gallery, monumental lion gateway, and summit palace."
    },
    {
      "period": "495 CE",
      "status": "WELL SUPPORTED",
      "title": "End of Kassapa's Reign",
      "description": "Kassapa I is defeated by Moggallana I; the royal seat returns to Anuradhapura and Sigiriya resumes Buddhist monastic use."
    },
    {
      "period": "c. 6th–13th Centuries CE",
      "status": "VERIFIED",
      "title": "Era of the Sigiri Graffiti",
      "description": "Visiting monks, women, officials, and ordinary travellers inscribe verses onto the polished Mirror Wall responding to the painted figures."
    },
    {
      "period": "16th–19th Centuries",
      "status": "WELL SUPPORTED",
      "title": "Later Monastic & Kandyan Military References",
      "description": "Site enters forested decline with sporadic references to Kandyan-period strategic military interest prior to systematic archaeological exploration."
    },
    {
      "period": "1982",
      "status": "VERIFIED",
      "title": "UNESCO World Heritage Inscription",
      "description": "Ancient City of Sigiriya inscribed on the World Heritage List as Ref. #202 under cultural criteria (ii), (iii), and (iv)."
    },
    {
      "period": "2025",
      "status": "VERIFIED",
      "title": "1.087 Million Annual Visitors Recorded",
      "description": "Central Cultural Fund figures published in SLTDA Year in Review 2025 document 1,086,918 visitors (582,687 foreign; 504,231 local)."
    },
    {
      "period": "2025",
      "status": "VERIFIED",
      "title": "Analytical Review of Ancient Coatings Published",
      "description": "Peer-reviewed study in Nature Portfolio's Heritage Science reassesses Sigiriya's coating technology and ongoing debate over dry vs wet plaster methods."
    }
  ],
  "anuradhapura": [
    {
      "period": "Iron Age / Early Historic",
      "status": "VERIFIED",
      "title": "Early Urban Citadel Sequence",
      "description": "Stratified deposits documented in the 1969 Gedige excavation confirm substantial early Iron Age and proto-urban settlement."
    },
    {
      "period": "3rd Century BCE",
      "status": "WELL SUPPORTED",
      "title": "Arrival of Buddhism & Jaya Sri Maha Bodhi",
      "description": "Chronicle tradition records the introduction of Buddhism, establishment of Mahavihara, and planting of the sacred Bodhi sapling brought by Sanghamitta Theri."
    },
    {
      "period": "2nd Century BCE",
      "status": "WELL SUPPORTED",
      "title": "Ruwanwelisaya & Lovamahapaya Era",
      "description": "Major Mahavihara monumental building reshapes the sacred skyline."
    },
    {
      "period": "1st Century BCE – 5th Century CE",
      "status": "WELL SUPPORTED",
      "title": "Rise of Abhayagiriya & Jetavanaramaya",
      "description": "Competing monastic complexes grow into vast international brick-stupa campuses served by great city reservoirs."
    },
    {
      "period": "993 CE",
      "status": "VERIFIED",
      "title": "Chola Invasion & Abandonment as Capital",
      "description": "Following Chola conquest, Anuradhapura ceases to be the royal capital after roughly 1,300 years; political administration shifts to Polonnaruwa."
    },
    {
      "period": "19th–20th Centuries",
      "status": "VERIFIED",
      "title": "Archaeological Clearance & Living Revival",
      "description": "Colonial and Sri Lankan archaeologists clear encroaching forest while active Buddhist worship expands across core monuments."
    },
    {
      "period": "1969",
      "status": "VERIFIED",
      "title": "Gedige Citadel Stratified Excavations",
      "description": "Dr. Siran Deraniyagala introduces modern problem-oriented stratigraphic excavation to Sri Lanka inside the Anuradhapura Citadel."
    },
    {
      "period": "1982",
      "status": "VERIFIED",
      "title": "UNESCO World Heritage Inscription",
      "description": "Sacred City of Anuradhapura inscribed as Ref. #200 on the World Heritage List."
    }
  ],
  "polonnaruwa": [
    {
      "period": "993 CE",
      "status": "VERIFIED",
      "title": "Chola Shift to Polonnaruwa",
      "description": "Following Anuradhapura's fall, Polonnaruwa serves as the Chola provincial capital and receives early granite Hindu shrines such as Shiva Devale No. 2."
    },
    {
      "period": "Late 11th Century",
      "status": "VERIFIED",
      "title": "Restoration Under Vijayabahu I",
      "description": "King Vijayabahu I defeats Chola forces and establishes Polonnaruwa as the restored Sinhalese royal seat."
    },
    {
      "period": "12th Century (mid)",
      "status": "VERIFIED",
      "title": "Parakramabahu I's Garden City & Reservoir",
      "description": "Expands monumental hydraulic works into Parakrama Samudra and constructs Royal Palace, Alahana Pirivena, Lankathilaka, and Gal Vihara."
    },
    {
      "period": "12th Century (late)",
      "status": "VERIFIED",
      "title": "Nissanka Malla Building Wave",
      "description": "Constructs/expands Rankoth Vehera, Nissanka Lata Mandapaya, council hall, and prolific stone inscriptions."
    },
    {
      "period": "13th Century",
      "status": "WELL SUPPORTED",
      "title": "Shift Away From Polonnaruwa",
      "description": "Political turbulence shifts Sri Lanka's royal capital southwest; forest gradually covers the medieval precincts."
    },
    {
      "period": "20th Century",
      "status": "VERIFIED",
      "title": "Archaeological Recovery & Museum",
      "description": "Systematic clearance, conservation, and bronze/artifact curation establish the archaeological reserve and site museum."
    },
    {
      "period": "1982",
      "status": "VERIFIED",
      "title": "UNESCO World Heritage Inscription",
      "description": "Ancient City of Polonnaruwa inscribed as Ref. #201 on the World Heritage List."
    }
  ],
  "dambulla": [
    {
      "period": "c. 1st Century BCE",
      "status": "WELL SUPPORTED",
      "title": "Valagamba Refuge & Early Sanctuaries",
      "description": "King Vattagamani Abhaya (Valagamba) shelters in the monastic drip-ledge caves and later endows early royal shrines."
    },
    {
      "period": "Late 12th Century",
      "status": "WELL SUPPORTED",
      "title": "Gilding & Rangiri Heritage",
      "description": "Medieval patronage (notably associated with Nissanka Malla) gilds cave images, deepening the 'Golden Rock' legacy."
    },
    {
      "period": "18th Century CE",
      "status": "WELL SUPPORTED",
      "title": "Kandyan Mural Renaissance",
      "description": "Extensive repainting and statue patronage under Kandyan rule gives the 2,100 m² ceilings much of their surviving vivid style."
    },
    {
      "period": "1991",
      "status": "VERIFIED",
      "title": "UNESCO World Heritage Inscription",
      "description": "Inscribed on the World Heritage List as Ref. #561 recognizing 22 centuries of pilgrimage and painted cave art."
    },
    {
      "period": "2019",
      "status": "VERIFIED",
      "title": "Official Name Updated (Decision 43 COM 8B.1)",
      "description": "World Heritage Committee formally updates the site name to 'Rangiri Dambulla Cave Temple'."
    }
  ],
  "kandy": [
    {
      "period": "14th Century CE",
      "status": "WELL SUPPORTED",
      "title": "Founding of Senkadagalapura (Kandy)",
      "description": "Established as a royal highland seat during the Gampola era; Natha Devale traces its core stone shrine roots to this early period."
    },
    {
      "period": "1592–1604",
      "status": "VERIFIED",
      "title": "First Two-Story Temple of the Tooth Built",
      "description": "King Vimaladharmasuriya I brings the Sacred Tooth Relic to Kandy and builds the first two-story Dalada Maligawa on the palace grounds."
    },
    {
      "period": "1747–1782",
      "status": "VERIFIED",
      "title": "Formation of the Merged Esala Perahera",
      "description": "King Kirti Sri Rajasinha revitalizes the Sangha and merges the four devale processions with the Tooth Relic procession into the Kandy Esala Perahera."
    },
    {
      "period": "1807",
      "status": "VERIFIED",
      "title": "Construction of Kandy Lake & Octagon Facade",
      "description": "King Sri Vikrama Rajasinha creates Kandy Lake (Kiri Muhuda) and oversees completion of the Pattirippuwa octagon pavilion."
    },
    {
      "period": "2 March 1815",
      "status": "VERIFIED",
      "title": "Signing of the Kandyan Convention",
      "description": "Signed in the Magul Maduwa (Audience Hall), transferring the Kandyan Kingdom to the British Crown while pledging protection of Buddhism and customary law."
    },
    {
      "period": "1988",
      "status": "VERIFIED",
      "title": "UNESCO World Heritage Inscription (Ref. 450)",
      "description": "Sacred City of Kandy is inscribed on the UNESCO World Heritage List under cultural criteria (iv) and (vi)."
    },
    {
      "period": "1998",
      "status": "VERIFIED",
      "title": "Damage & Conservation Restoration",
      "description": "An attack damages parts of the temple's outer entrance structure; subsequent restoration faithfully repairs the historic fabric."
    }
  ],
  "mihintale": [
    {
      "period": "3rd Century BCE (Traditional Account)",
      "status": "TRADITIONAL ACCOUNT",
      "title": "Meeting of Mahinda Thera & Devanampiya Tissa",
      "description": "Mahavamsa tradition places the introduction of Buddhism to Sri Lanka on Poson full moon at Missaka Pabbata (Mihintale). Distinguished from direct literary/archaeological proof."
    },
    {
      "period": "3rd–1st Centuries BCE",
      "status": "VERIFIED",
      "title": "Early Brahmi Cave Inscriptions & Kantaka Cetiya",
      "description": "Archaeological and epigraphic evidence verifies early monastic rock-shelter donations in Brahmi script and early construction phases of Kantaka Cetiya."
    },
    {
      "period": "9th–10th Centuries CE",
      "status": "VERIFIED",
      "title": "Ancient Hospital (Vejja Sala) & Mahinda IV Slab Inscriptions",
      "description": "Mature monastic complex includes a courtyard hospital with a stone medicine trough; King Mahinda IV inscribes detailed monastic regulations on twin granite slabs."
    },
    {
      "period": "1930s",
      "status": "VERIFIED",
      "title": "Excavation & Restoration of Kantaka Cetiya",
      "description": "Department of Archaeology excavates and conserves the iconic sculpted limestone vahalkadas of Kantaka Cetiya and surveys site inscriptions."
    },
    {
      "period": "Contemporary Annual",
      "status": "VERIFIED",
      "title": "Poson Poya National Pilgrimage",
      "description": "Each June full moon, Mihintale hosts Sri Lanka's largest annual Poson commemoration honoring the introduction of Buddhism."
    }
  ],
  "kelaniya": [
    {
      "period": "8th Year After Enlightenment (Traditional Account)",
      "status": "TRADITIONAL ACCOUNT",
      "title": "Buddha's Traditional Third Visit to Kelaniya",
      "description": "Mahavamsa/Dipavamsa tradition holds the Buddha visited Kelaniya at Naga King Maniakkhika's invitation. Clearly labelled TRADITIONAL ACCOUNT."
    },
    {
      "period": "13th Century CE",
      "status": "VERIFIED",
      "title": "Kalinga Magha Destruction & Medieval Repair",
      "description": "Historic shrine suffers destruction during invasions attributed to Kalinga Magha before subsequent medieval restorations."
    },
    {
      "period": "16th Century CE",
      "status": "VERIFIED",
      "title": "Portuguese Colonial Destruction",
      "description": "Portuguese forces destroy Kelaniya temple during late 16th-century conflicts in the Kotte lowlands."
    },
    {
      "period": "18th Century (r. 1747–1782)",
      "status": "VERIFIED",
      "title": "Kandyan-Period Restoration",
      "description": "King Kirti Sri Rajasinha revitalizes Kelaniya, restoring the temple complex and adding Kandyan-era murals."
    },
    {
      "period": "c. 1927–1946",
      "status": "VERIFIED",
      "title": "20th-Century Reconstruction & Solias Mendis Murals",
      "description": "Major image-house expansion championed by Helena Wijewardena; Solias Mendis (1897–1975) paints his celebrated modernist-traditional mural cycle."
    },
    {
      "period": "Annual January (Duruthu Poya)",
      "status": "VERIFIED",
      "title": "Duruthu Maha Perahera",
      "description": "Major annual Western Province sacred procession celebrating the traditional first visit of the Buddha to Sri Lanka."
    }
  ],
  "ella": [
    {
      "period": "Prehistoric / Epic Tradition Era",
      "status": "TRADITIONAL ACCOUNT",
      "title": "Ramayana Landscape Associations",
      "description": "Local oral tradition connects Ravana Cave and Ravana Falls with stories of King Ravana and Sita from the Ramayana epic. Strictly recorded as TRADITIONAL ACCOUNT."
    },
    {
      "period": "1893–1894",
      "status": "VERIFIED",
      "title": "Main Line Railway Reaches Nearby Bandarawela",
      "description": "Sri Lanka's Up-Country Main Line railway expands to Bandarawela, setting the stage for the challenging eastward push past Ella toward Badulla."
    },
    {
      "period": "1919–1921",
      "status": "WELL SUPPORTED",
      "title": "Completion Era of Nine Arch Bridge (Ahas Namaye Palama)",
      "description": "The stone, brick, and cement viaduct between Ella and Demodara is completed without structural steel amid WWI-era supply constraints (1921 is widely cited as commissioning year)."
    },
    {
      "period": "1924",
      "status": "VERIFIED",
      "title": "Main Line Extension Opens to Badulla",
      "description": "Regular passenger and freight operations extend past Ella and the Demodara Loop to the terminus at Badulla, completing the iconic hill-country corridor."
    },
    {
      "period": "2010",
      "status": "VERIFIED",
      "title": "Central Highlands UNESCO WHS Inscribed (Separate From Ella)",
      "description": "UNESCO inscribes Peak Wilderness, Horton Plains, and Knuckles Conservation Forest as World Heritage Ref. 1203. Ella town itself remains outside the inscribed property boundary."
    },
    {
      "period": "2010s–2026",
      "status": "VERIFIED",
      "title": "Rise of Ella as International Rail & Hiking Hub",
      "description": "Global interest in the scenic Main Line train and Nine Arch Bridge transforms Ella into a premier Uva Province tourism hub, prompting focus on waste management and rail-track safety."
    }
  ],
  "nuwara-eliya": [
    {
      "period": "Early–Mid 19th Century",
      "status": "VERIFIED",
      "title": "Establishment of Colonial Hill Station",
      "description": "British officials develop Nuwara Eliya (~1,868 m) as a cool-climate administrative retreat and sanatorium, introducing Victorian and Tudor-style architecture."
    },
    {
      "period": "1861",
      "status": "VERIFIED",
      "title": "Founding of Hakgala Botanical Garden",
      "description": "Colonial administration opens Hakgala (~1,745 m) as an experimental *Cinchona* cultivation site before evolving it into an ornamental montane botanical garden."
    },
    {
      "period": "1867–1880s",
      "status": "VERIFIED",
      "title": "Coffee Leaf Rust & Pivot to High-Grown Tea",
      "description": "Following James Taylor's 1867 Loolecondera trial and the spread of coffee leaf rust (*Hemileia vastatrix*), estates across Nuwara Eliya rapidly convert from coffee to Ceylon tea."
    },
    {
      "period": "1873",
      "status": "VERIFIED",
      "title": "Creation of Gregory Lake",
      "description": "Governor Sir William Gregory directs the damming of central marshy basin land to establish Gregory Lake in the heart of Nuwara Eliya."
    },
    {
      "period": "2010",
      "status": "VERIFIED",
      "title": "Nearby Horton Plains Inscribed in UNESCO WHS",
      "description": "UNESCO inscribes Central Highlands of Sri Lanka (Ref. 1203), protecting nearby Horton Plains National Park while Nuwara Eliya town remains outside the inscribed boundary."
    }
  ],
  "haputale": [
    {
      "period": "1890",
      "status": "VERIFIED",
      "title": "Sir Thomas Lipton Establishes Dambatenne Tea Factory",
      "description": "Scottish merchant Thomas Lipton launches Dambatenne Estate & Factory near Haputale, pioneering direct-to-consumer Ceylon tea trade ('garden to teapot')."
    },
    {
      "period": "1893–1894",
      "status": "VERIFIED",
      "title": "Main Line Railway Climbs Past Haputale to Bandarawela",
      "description": "Railway expansion connects the Haputale southern ridge directly to Colombo's export port network."
    },
    {
      "period": "1927–1931",
      "status": "VERIFIED",
      "title": "Construction of Adisham Bungalow (Adisham Hall)",
      "description": "Sir Thomas Lister Villiers builds the Tudor- and Jacobean-style granite mansion near Haputale."
    },
    {
      "period": "Mid-20th Century",
      "status": "VERIFIED",
      "title": "Conversion to St. Benedict's Monastery",
      "description": "Roman Catholic Benedictine monks acquire Adisham Bungalow, preserving the historic estate as an active monastery and garden sanctuary."
    },
    {
      "period": "2010",
      "status": "VERIFIED",
      "title": "Central Highlands UNESCO WHS Inscribed (Separate From Haputale)",
      "description": "UNESCO inscribes Peak Wilderness, Horton Plains, and Knuckles (Ref. 1203). Haputale itself remains outside the inscribed property boundary."
    }
  ],
  "bandarawela": [
    {
      "period": "1st Century BCE (Traditional Account)",
      "status": "TRADITIONAL ACCOUNT",
      "title": "Folklore Refuge Link at Dowa Rock Temple",
      "description": "Local tradition associates the nearby Dowa Rock Temple cave complex with King Walagamba's exile and later patronage. Strictly classified as TRADITIONAL ACCOUNT."
    },
    {
      "period": "18th–19th Century",
      "status": "WELL SUPPORTED",
      "title": "Kandyan-Era Murals & Temple Heritage at Dowa",
      "description": "Painted sanctuary artwork and ongoing monastic stewardship shape Dowa Raja Maha Viharaya's visible historical character."
    },
    {
      "period": "1893–1894",
      "status": "VERIFIED",
      "title": "Main Line Railway Reaches Bandarawela",
      "description": "Railway construction pushes past Haputale into Bandarawela (records cite 1893 opening milestone and 1894 operational reach), serving as eastern railhead until 1924."
    },
    {
      "period": "Late 19th–Early 20th Century",
      "status": "VERIFIED",
      "title": "Colonial Sanatorium Reputation & Bandarawela Hotel Era",
      "description": "Praised for its mild, drier climate, Bandarawela develops into a colonial health resort anchored by classic planter-and-rail hospitality including Bandarawela Hotel."
    },
    {
      "period": "1924",
      "status": "VERIFIED",
      "title": "Main Line Extended Past Ella to Badulla",
      "description": "Completion of the Nine Arch Bridge and Demodara Loop extends regular rail operations beyond Bandarawela to Badulla."
    },
    {
      "period": "2010",
      "status": "VERIFIED",
      "title": "Central Highlands UNESCO WHS Inscribed (Separate From Bandarawela)",
      "description": "UNESCO inscribes Peak Wilderness, Horton Plains, and Knuckles (Ref. 1203). Bandarawela remains outside the inscribed property boundary."
    }
  ],
  "yala": [
    {
      "period": "c. 2nd Century BCE – 1st Millennium CE",
      "status": "WELL SUPPORTED",
      "title": "Ruhuna Monastic Settlements Flourish",
      "description": "Buddhist monasteries including Sithulpawwa and Magul Maha Vihara thrive amidst irrigated dry-zone tanks in southeastern Sri Lanka."
    },
    {
      "period": "1900",
      "status": "VERIFIED",
      "title": "Initial Sanctuary Proclamation",
      "description": "Approximately 389 km² between the Menik and Kumbukkan rivers is proclaimed a colonial wildlife sanctuary."
    },
    {
      "period": "1 March 1938",
      "status": "VERIFIED",
      "title": "Gazetted as Yala (Ruhuna) National Park",
      "description": "Under the Fauna and Flora Protection Ordinance, Yala and Wilpattu become Sri Lanka's first two designated national parks."
    },
    {
      "period": "26 December 2004",
      "status": "VERIFIED",
      "title": "Indian Ocean Tsunami Strikes Patanangala",
      "description": "Tsunami waves strike Yala's coastal zone, destroying coastal bungalows and claiming human lives while most mobile wildlife retreats inland."
    },
    {
      "period": "2010s–2020s",
      "status": "VERIFIED",
      "title": "SECR Leopard Ecology & Safari Zoning Reforms",
      "description": "Peer-reviewed WWCT studies quantify Block I leopard densities while DWC introduces e-permits and seasonal drought closures to curb overcrowding."
    }
  ],
  "wilpattu": [
    {
      "period": "Protohistoric Era (regional)",
      "status": "WELL SUPPORTED",
      "title": "Pomparippu Urn-Burial Culture & Northwestern Coast",
      "description": "Early iron-age burial sites exist along the broader Pomparippu–Kala Oya western perimeter."
    },
    {
      "period": "1905",
      "status": "VERIFIED",
      "title": "Wilpattu Declared a Sanctuary",
      "description": "Colonial authorities designate the villu forests as a protected wildlife sanctuary."
    },
    {
      "period": "25 February 1938",
      "status": "VERIFIED",
      "title": "Gazetted as Sri Lanka's Co-Oldest National Park",
      "description": "Wilpattu receives National Park protection under the Fauna and Flora Protection Ordinance."
    },
    {
      "period": "1988–2010",
      "status": "VERIFIED",
      "title": "Conflict Closures & Full Reopening",
      "description": "Park closes for prolonged periods during civil conflict (briefly open 2003–2006) before fully reopening to visitors in February 2010."
    },
    {
      "period": "2010s–2026",
      "status": "VERIFIED",
      "title": "Buffer-Zone Conservation & Low-Crowd Eco-Safaris",
      "description": "Growing domestic and international emphasis on forest corridor protection and low-density wildlife tourism."
    }
  ],
  "udawalawe": [
    {
      "period": "1960s",
      "status": "VERIFIED",
      "title": "Udawalawe Dam & Reservoir Construction",
      "description": "Impoundment of the Walawe Ganga creates a 34 km² irrigation reservoir while displacing basin wildlife."
    },
    {
      "period": "30 June 1972",
      "status": "VERIFIED",
      "title": "Udawalawe National Park Gazetted",
      "description": "DWC designates 308.2 km² across Ratnapura and Monaragala districts to protect the watershed and displaced elephant herds."
    },
    {
      "period": "1995",
      "status": "VERIFIED",
      "title": "Elephant Transit Home (ETH) Established",
      "description": "DWC opens the ETH rehabilitation center adjacent to Udawalawe Reservoir to raise orphaned calves for wild release."
    },
    {
      "period": "2000s–2026",
      "status": "VERIFIED",
      "title": "Year-Round Elephant Eco-Tourism & HEC Management",
      "description": "Udawalawe becomes Sri Lanka's premier reliable year-round elephant viewing park while battling invasive plants and boundary crop conflict."
    }
  ],
  "minneriya": [
    {
      "period": "c. 276–303 CE",
      "status": "VERIFIED",
      "title": "Construction of Minneriya Tank",
      "description": "King Mahasena constructs Minneriya Reservoir, transforming Polonnaruwa's dry-zone irrigation."
    },
    {
      "period": "1938",
      "status": "VERIFIED",
      "title": "Designated Wildlife Sanctuary",
      "description": "Forests surrounding Minneriya Tank receive wildlife sanctuary protection."
    },
    {
      "period": "12 August 1997",
      "status": "VERIFIED",
      "title": "Upgraded to Minneriya National Park",
      "description": "88.9 km² gazetted as a National Park under DWC management."
    },
    {
      "period": "2018–Present",
      "status": "WELL SUPPORTED",
      "title": "Moragahakanda Water-Level Shifts & Corridor Conservation",
      "description": "Unseasonal dry-season water diversions alter tank drawdown grass, highlighting joint Mahaweli–DWC water management needs."
    }
  ],
  "bentota": [
    {
      "period": "Medieval Period (12th–15th c. CE)",
      "status": "WELL SUPPORTED",
      "title": "Galapatha Monastic Heritage & Sandesa References",
      "description": "Galapatha Raja Maha Vihara flourishes inland while Bentara appears in classical Sinhala messenger poetry."
    },
    {
      "period": "1948–1998",
      "status": "VERIFIED",
      "title": "Creation of Lunuganga Country Estate",
      "description": "Architect Geoffrey Bawa transforms a former rubber/cinnamon property on Dedduwa Lake into a renowned landscape garden."
    },
    {
      "period": "Late 1960s (c. 1969)",
      "status": "VERIFIED",
      "title": "Sri Lanka's First National Holiday Resort",
      "description": "Ceylon Tourist Board establishes Bentota National Holiday Resort, inaugurating planned coastal tourism and tropical-modernist resort architecture."
    }
  ],
  "galle": [
    {
      "period": "c. 1409–1411",
      "status": "VERIFIED",
      "title": "Galle Trilingual Inscription of Zheng He",
      "description": "Stone tablet in Chinese, Tamil, and Persian records Ming maritime offerings across Sri Lanka's trade hubs."
    },
    {
      "period": "1588",
      "status": "VERIFIED",
      "title": "Portuguese Fortification ('Santa Cruz')",
      "description": "Portuguese forces build initial defensive wall and ramparts across the peninsula."
    },
    {
      "period": "March 1640",
      "status": "VERIFIED",
      "title": "Dutch VOC Capture & Reconstruction",
      "description": "Dutch forces capture Galle and rebuild the fort over the next century into a fortified VOC trading city."
    },
    {
      "period": "1796",
      "status": "VERIFIED",
      "title": "British Assumption of Control",
      "description": "British forces take Galle peacefully under capitulation terms; fort remains Ceylon's chief port until late 19th c."
    },
    {
      "period": "1988",
      "status": "VERIFIED",
      "title": "UNESCO World Heritage Inscription (Ref. 451)",
      "description": "Old Town of Galle and its Fortifications inscribed under Cultural Criterion (iv)."
    },
    {
      "period": "26 December 2004",
      "status": "VERIFIED",
      "title": "Ramparts Shield Old Town During Tsunami",
      "description": "17th-century seawalls absorb major Indian Ocean tsunami surges protecting core historic streets while lower modern town floods."
    }
  ],
  "mirissa": [
    {
      "period": "Pre-2000s",
      "status": "WELL SUPPORTED",
      "title": "Traditional Southern Fishing Harbour",
      "description": "Mirissa operates primarily as a coastal fishing community sheltered by headland reefs."
    },
    {
      "period": "Late 2000s–2010s",
      "status": "VERIFIED",
      "title": "Rise of Offshore Blue Whale Tourism & DWC Regulations",
      "description": "Discovery of accessible blue whale corridors off Dondra spurs global eco-tourism alongside DWC Sea Mammals Observation rules."
    }
  ],
  "unawatuna": [
    {
      "period": "Ancient Literary Tradition",
      "status": "TRADITIONAL ACCOUNT",
      "title": "Rumassala Ramayana Folklore",
      "description": "Popular Hindu/South Asian folklore identifies Rumassala as a dropped piece of Mount Dronagiri carrying Sanjeevani herbs."
    },
    {
      "period": "26 December 2004",
      "status": "VERIFIED",
      "title": "Indian Ocean Tsunami",
      "description": "Tsunami severely damages Unawatuna's shoreline; community rebuilds gradually."
    },
    {
      "period": "2004–2005",
      "status": "VERIFIED",
      "title": "Japanese Peace Pagoda Completed on Rumassala",
      "description": "White peace stupa opens on the western headland overlooking Galle Harbour."
    },
    {
      "period": "2010s",
      "status": "VERIFIED",
      "title": "Coastal Erosion & Beach Nourishment",
      "description": "Coast Conservation authorities carry out sand nourishment to restore Unawatuna Beach after longshore drift disruption."
    }
  ],
  "trincomalee": [
    {
      "period": "Ancient / 7th–8th c. CE",
      "status": "WELL SUPPORTED",
      "title": "Gokanna Port & Classical Koneswaram Hymns",
      "description": "Gokanna operates as an ancient eastern maritime harbour while Saivite hymns praise Koneswaram cliff shrine."
    },
    {
      "period": "1622–1624",
      "status": "VERIFIED",
      "title": "Portuguese Demolish Old Temple & Build Fort Frederick",
      "description": "Constantino de Sá de Noronha builds Fort Frederick on the peninsula overlooking the deep harbour."
    },
    {
      "period": "1639–1795",
      "status": "VERIFIED",
      "title": "Dutch, French & British Harbour Contests",
      "description": "Successive European navies capture and fortify Trincomalee as a key Indian Ocean naval base."
    },
    {
      "period": "Mid-20th Century",
      "status": "WELL SUPPORTED",
      "title": "Rediscovery of Bronzes & Koneswaram Rebuilding",
      "description": "Ancient bronze temple statues recovered near Swami Rock prompt modern reconstruction of Thirukoneswaram Kovil."
    },
    {
      "period": "2003",
      "status": "VERIFIED",
      "title": "Pigeon Island Designated Marine National Park",
      "description": "Originally a 1963 sanctuary, Pigeon Island off Nilaveli is upgraded to a DWC Marine National Park."
    }
  ],
  "village-experiences": [
    {
      "period": "c. 1st millennium BCE – 1st millennium CE",
      "status": "WELL SUPPORTED",
      "title": "Evolution of Dry Zone Tank-Village Cascades",
      "description": "Communities across Sri Lanka's Dry Zone engineer interconnected small village reservoirs (wewa) within micro-catchments, paired with rain-fed chena shifting cultivation."
    },
    {
      "period": "15th–19th Centuries",
      "status": "WELL SUPPORTED",
      "title": "Kandyan Rājakāriya Craft Villages",
      "description": "Specialized guilds — including Kinnara Dumbara mat weavers, Pilimathalawa brass smiths, and Molagoda potters — sustain hereditary craft production under royal service obligations."
    },
    {
      "period": "16th–18th Centuries",
      "status": "WELL SUPPORTED",
      "title": "Introduction of Beeralu Bobbin Lace",
      "description": "Portuguese (bilro/renda) and later Dutch maritime contact introduces bobbin lace-making along the southern coast, evolving into an iconic cottage industry among Galle, Matara, and Weligama women."
    },
    {
      "period": "1721",
      "status": "VERIFIED",
      "title": "Negombo Lagoon Kattudel Rights Documented",
      "description": "Written deeds under Dutch colonial administration formalize customary inheritance, plot boundaries, and rotating lottery rules for stake-seine (Kattudel) fishing in Negombo Lagoon."
    },
    {
      "period": "c. 1940s (World War II Era)",
      "status": "WELL SUPPORTED",
      "title": "Origins of Southern Stilt Fishing (Ritipanna)",
      "description": "Contrary to myths of ancient origin, stilt fishing develops around WWII amid food shortages and crowded fishing grounds along the Weligama–Koggala coast."
    },
    {
      "period": "1985",
      "status": "VERIFIED",
      "title": "Academic Definition of Tank Cascade Systems",
      "description": "Prof. C. M. Madduma Bandara formally introduces the 'Tank Cascade System' (Ellangāva) framework in scholarly catchment-ecosystem research."
    },
    {
      "period": "26 December 2004",
      "status": "WELL SUPPORTED",
      "title": "Indian Ocean Tsunami Impacts Stilt Fisheries",
      "description": "Tsunami waves damage coral shelves and traditional stilt poles along the southern coast, disrupting active fishing and accelerating the transition toward tourism-oriented posing."
    },
    {
      "period": "2010",
      "status": "VERIFIED",
      "title": "UNESCO Inscribes Central Highlands (incl. Knuckles)",
      "description": "Peak Wilderness, Horton Plains, and Knuckles Conservation Forest are inscribed as a serial natural World Heritage Site (Ref. 1203, criteria ix & x), strengthening forest regulations around Meemure."
    },
    {
      "period": "April 2018 (2017–2018)",
      "status": "VERIFIED",
      "title": "FAO Designates Cascaded Tank-Village System as GIAHS",
      "description": "FAO formally recognizes Sri Lanka's Ellanga Tank Cascade System (centered on 12 cascades / 78 tanks in Palugaswewa DS, Anuradhapura) at Rome ceremony on 19 April 2018 (some FAO lists cite 2017 designation year)."
    },
    {
      "period": "2018",
      "status": "VERIFIED",
      "title": "Rūkada Nātya Inscribed by UNESCO (ICH)",
      "description": "Traditional Sri Lankan string puppet drama inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity (Decision 13.COM 10.b.34; File 01370)."
    },
    {
      "period": "2021",
      "status": "VERIFIED",
      "title": "Dumbara Ratā Kalāla Inscribed by UNESCO (ICH)",
      "description": "Traditional craftsmanship of making Dumbara mats inscribed on UNESCO's Representative List (Decision 16.COM 8.b.38; File 01693)."
    },
    {
      "period": "11 December 2025",
      "status": "VERIFIED",
      "title": "Kithul Madeema / Kithul Kapeema Inscribed by UNESCO (ICH)",
      "description": "Sri Lanka's indigenous Kithul palm tapping technology becomes its third UNESCO ICH element (Decision 20.COM 7.b.40; File 02318), announced at the 20th Committee session in New Delhi."
    }
  ]
};

export function getDestinationTimeline(destinationId: string): TimelineEvent[] {
  return DESTINATION_TIMELINES[destinationId] ?? [];
}

export function getDestinationBloggerUrl(destinationId: string): string {
  return DESTINATION_BLOGGER_URLS[destinationId] ?? HERITAGE_BLOG_MAIN_URL;
}
