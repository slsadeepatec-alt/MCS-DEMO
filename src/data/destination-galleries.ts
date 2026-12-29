export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  credit?: string;
  license?: string;
  sourceUrl?: string;
}

/**
 * Verified open-licence destination photo galleries extracted from
 * MCS_CEYLON_TRAVELS_RESEARCH/02_HTML_RESEARCH_DATABASE/websites/*.html
 */
export const DESTINATION_GALLERIES: Record<string, GalleryPhoto[]> = {
  "sigiriya": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/The_Lion_Rock%2C_Sigiriya%2C_Sri_Lanka.jpg/1280px-The_Lion_Rock%2C_Sigiriya%2C_Sri_Lanka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "The Lion Rock, Sigiriya, Sri Lanka",
      "caption": "The Lion Rock, Sigiriya, Sri Lanka",
      "credit": "Shashi Shekhar",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_Lion_Rock,_Sigiriya,_Sri_Lanka.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Sigiriya_Frescos.jpg/1280px-Sigiriya_Frescos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Sigiriya Frescos",
      "caption": "Sigiriya Frescos",
      "credit": "Rudolph.A.furtado",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sigiriya_Frescos.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Frescoes_at_Sigiriya_SriLanka_3.jpg/1280px-Frescoes_at_Sigiriya_SriLanka_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Frescoes at Sigiriya SriLanka 3",
      "caption": "Frescoes at Sigiriya SriLanka 3",
      "credit": "Prof Ranga Sai",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Frescoes_at_Sigiriya_SriLanka_3.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Sigiriya_0206.jpg/1280px-Sigiriya_0206.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Sigiriya 0206",
      "caption": "Sigiriya 0206",
      "credit": "Michael Gunther",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sigiriya_0206.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Lion_rock_Sri_Lanka.jpg/1280px-Lion_rock_Sri_Lanka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Lion rock Sri Lanka",
      "caption": "Lion rock Sri Lanka",
      "credit": "Shamilapathirana",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lion_rock_Sri_Lanka.jpg"
    }
  ],
  "anuradhapura": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Ruwanweli_Maha_Saaya.jpg/1280px-Ruwanweli_Maha_Saaya.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Ruwanweli Maha Saaya",
      "caption": "Ruwanweli Maha Saaya",
      "credit": "Thisaru Tharuka",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ruwanweli_Maha_Saaya.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Jetavanaramaya_Stupa_profile.jpg/1280px-Jetavanaramaya_Stupa_profile.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Jetavanaramaya Stupa profile",
      "caption": "Jetavanaramaya Stupa profile",
      "credit": "Wimukthi Bandara",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jetavanaramaya_Stupa_profile.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Abhayagiri_Dagoba_in_Anuradhapura%2C_Sri_Lanka.jpg/1280px-Abhayagiri_Dagoba_in_Anuradhapura%2C_Sri_Lanka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Abhayagiri Dagoba in Anuradhapura, Sri Lanka",
      "caption": "Abhayagiri Dagoba in Anuradhapura, Sri Lanka",
      "credit": "Nicolas Chadeville",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Abhayagiri_Dagoba_in_Anuradhapura,_Sri_Lanka.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Kala_Wewa.jpg/1280px-Kala_Wewa.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Kala Wewa",
      "caption": "Kala Wewa",
      "credit": "Pjohoofanasterix",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kala_Wewa.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Trappen_leidend_naar_de_heilige_bodhiboom_in_Anuradhapura_Second_Flight_of_Steps_Leading_to_the_Sacred_Bo_Tree._%28titel_op_object%29%2C_RP-F-F01197-AQ.jpg/1280px-Trappen_leidend_naar_de_heilige_bodhiboom_in_Anuradhapura_Second_Flight_of_Steps_Leading_to_the_Sacred_Bo_Tree._%28titel_op_object%29%2C_RP-F-F01197-AQ.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Trappen leidend naar de heilige bodhiboom in Anuradhapura Second Flight of Steps Leading to the Sacred Bo Tree. (titel op object), RP-F-F01197-AQ",
      "caption": "Trappen leidend naar de heilige bodhiboom in Anuradhapura Second Flight of Steps Leading to the Sacred Bo Tree. (titel op object), RP-F-F01197-AQ",
      "credit": "Rijksmuseum",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Trappen_leidend_naar_de_heilige_bodhiboom_in_Anuradhapura_Second_Flight_of_Steps_Leading_to_the_Sacred_Bo_Tree._(titel_op_object),_RP-F-F01197-AQ.jpg"
    }
  ],
  "polonnaruwa": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/%E0%B6%8B%E0%B6%AD%E0%B7%8A%E0%B6%AD%E0%B6%BB%E0%B7%8F%E0%B6%BB%E0%B7%8F%E0%B6%B8%E0%B6%BA_%E0%B6%9A%E0%B7%85%E0%B7%94_%E0%B6%9C%E0%B6%BD_%E0%B6%B1%E0%B7%99%E0%B6%BD%E0%B7%8F.jpg/1280px-%E0%B6%8B%E0%B6%AD%E0%B7%8A%E0%B6%AD%E0%B6%BB%E0%B7%8F%E0%B6%BB%E0%B7%8F%E0%B6%B8%E0%B6%BA_%E0%B6%9A%E0%B7%85%E0%B7%94_%E0%B6%9C%E0%B6%BD_%E0%B6%B1%E0%B7%99%E0%B6%BD%E0%B7%8F.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "උත්තරාරාමය කළු ගල නෙලා",
      "caption": "උත්තරාරාමය කළු ගල නෙලා",
      "credit": "Singhalawap",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E0%B6%8B%E0%B6%AD%E0%B7%8A%E0%B6%AD%E0%B6%BB%E0%B7%8F%E0%B6%BB%E0%B7%8F%E0%B6%B8%E0%B6%BA_%E0%B6%9A%E0%B7%85%E0%B7%94_%E0%B6%9C%E0%B6%BD_%E0%B6%B1%E0%B7%99%E0%B6%BD%E0%B7%8F.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Reflection_of_the_sky_in_Parakrama_Samudraya.jpg/1280px-Reflection_of_the_sky_in_Parakrama_Samudraya.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Reflection of the sky in Parakrama Samudraya",
      "caption": "Reflection of the sky in Parakrama Samudraya",
      "credit": "Udeshika Jayapali",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Reflection_of_the_sky_in_Parakrama_Samudraya.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Polonnaruwa_01.jpg/1280px-Polonnaruwa_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Polonnaruwa 01",
      "caption": "Polonnaruwa 01",
      "credit": "Bernard Gagnon",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Polonnaruwa_01.jpg"
    },
    {
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Vatadage.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "alt": "Vatadage",
      "caption": "Vatadage",
      "credit": "Lankapic",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vatadage.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Deepa_Uyana_Royal_Park.png/1280px-Deepa_Uyana_Royal_Park.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Deepa Uyana Royal Park",
      "caption": "Deepa Uyana Royal Park",
      "credit": "Gayan Chinthaka",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Deepa_Uyana_Royal_Park.png"
    }
  ],
  "dambulla": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Buddha_Dambulla_1.jpg/1280px-Buddha_Dambulla_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Buddha Dambulla 1",
      "caption": "Buddha Dambulla 1",
      "credit": "Philip Nalangan",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Buddha_Dambulla_1.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Buddha_Dambulla_3.jpg/1280px-Buddha_Dambulla_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Buddha Dambulla 3",
      "caption": "Buddha Dambulla 3",
      "credit": "Philip Nalangan",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Buddha_Dambulla_3.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Buddha_Dambulla_4.jpg/1280px-Buddha_Dambulla_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Buddha Dambulla 4",
      "caption": "Buddha Dambulla 4",
      "credit": "Philip Nalangan",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Buddha_Dambulla_4.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Buddha_Dambulla_6.jpg/1280px-Buddha_Dambulla_6.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Buddha Dambulla 6",
      "caption": "Buddha Dambulla 6",
      "credit": "Philip Nalangan",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Buddha_Dambulla_6.jpg"
    }
  ],
  "kandy": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Kandy_Lake_%289%29.jpg/1280px-Kandy_Lake_%289%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Kandy Lake (9)",
      "caption": "Kandy Lake (9)",
      "credit": "Ji-Elle",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kandy_Lake_(9).jpg"
    },
    {
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Perahara2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "alt": "Perahara2",
      "caption": "Perahara2",
      "credit": "Ashan96",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Perahara2.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Botanical_Garden_of_Peradeniya_03.jpg/1280px-Botanical_Garden_of_Peradeniya_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Botanical Garden of Peradeniya 03",
      "caption": "Botanical Garden of Peradeniya 03",
      "credit": "Bernard Gagnon",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Botanical_Garden_of_Peradeniya_03.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Arthur%27s_Seat%2C_Kandy.jpg/1280px-Arthur%27s_Seat%2C_Kandy.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Arthur's Seat, Kandy",
      "caption": "Arthur's Seat, Kandy",
      "credit": "AntanO",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Arthur%27s_Seat,_Kandy.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Beauty_of_Kandy.jpg/1280px-Beauty_of_Kandy.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Beauty of Kandy",
      "caption": "Beauty of Kandy",
      "credit": "Lakshitha Weerakoon",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Beauty_of_Kandy.jpg"
    }
  ],
  "mihintale": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Mihintale_Rock.jpg/1280px-Mihintale_Rock.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Mihintale Rock",
      "caption": "Mihintale Rock",
      "credit": "Dennis Sylvester Hurd",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mihintale_Rock.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Avalokitesvara_Bodhisattva_in_Mihintale_2025.jpg/1280px-Avalokitesvara_Bodhisattva_in_Mihintale_2025.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Avalokitesvara Bodhisattva in Mihintale 2025",
      "caption": "Avalokitesvara Bodhisattva in Mihintale 2025",
      "credit": "Bergentroll",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Avalokitesvara_Bodhisattva_in_Mihintale_2025.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Escaleras_de_Mihintale_1.jpg/1280px-Escaleras_de_Mihintale_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Escaleras de Mihintale 1",
      "caption": "Escaleras de Mihintale 1",
      "credit": "Uviein",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Escaleras_de_Mihintale_1.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Escaleras_de_Mihintale_2.jpg/1280px-Escaleras_de_Mihintale_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Escaleras de Mihintale 2",
      "caption": "Escaleras de Mihintale 2",
      "credit": "Uviein",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Escaleras_de_Mihintale_2.jpg"
    }
  ],
  "kelaniya": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Kelaniya_003.jpg/1280px-Kelaniya_003.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Kelaniya 003",
      "caption": "Kelaniya 003",
      "credit": "Michael Gunther",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kelaniya_003.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/001_Double_Torana_%2820256134470%29.jpg/1280px-001_Double_Torana_%2820256134470%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "001 Double Torana (20256134470)",
      "caption": "001 Double Torana (20256134470)",
      "credit": "Photo Dharma from Sadao, Thailand",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:001_Double_Torana_(20256134470).jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/004_Pond_%2820435515172%29.jpg/1280px-004_Pond_%2820435515172%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "004 Pond (20435515172)",
      "caption": "004 Pond (20435515172)",
      "credit": "Photo Dharma from Sadao, Thailand",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:004_Pond_(20435515172).jpg"
    },
    {
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Kelaniya_AS1.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "alt": "Kelaniya AS1",
      "caption": "Kelaniya AS1",
      "credit": "AtulaSiriwardane at English Wikipedia",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kelaniya_AS1.JPG"
    }
  ],
  "ella": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Ella_railway_station.jpg/1280px-Ella_railway_station.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Ella railway station",
      "caption": "Ella railway station",
      "credit": "Dan arndt",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ella_railway_station.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/NineArchesBridge.JPG/1280px-NineArchesBridge.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "NineArchesBridge",
      "caption": "NineArchesBridge",
      "credit": "Deitel55",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:NineArchesBridge.JPG"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/202312_Street_scene_at_night_in_Ella%2C_Sri_Lanka.jpg/1280px-202312_Street_scene_at_night_in_Ella%2C_Sri_Lanka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "202312 Street scene at night in Ella, Sri Lanka",
      "caption": "202312 Street scene at night in Ella, Sri Lanka",
      "credit": "Jonashtand",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:202312_Street_scene_at_night_in_Ella,_Sri_Lanka.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/202312_View_of_Ella%2C_Sri_Lanka_in_the_morning_1.jpg/1280px-202312_View_of_Ella%2C_Sri_Lanka_in_the_morning_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "202312 View of Ella, Sri Lanka in the morning 1",
      "caption": "202312 View of Ella, Sri Lanka in the morning 1",
      "credit": "Jonashtand",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:202312_View_of_Ella,_Sri_Lanka_in_the_morning_1.jpg"
    }
  ],
  "nuwara-eliya": [
    {
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/37/Hakgala_Botanical_Garden.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "alt": "Hakgala Botanical Garden",
      "caption": "Hakgala Botanical Garden",
      "credit": "Own work of Buddhika Mawella",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hakgala_Botanical_Garden.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/NuwaraEliya_from_top.jpg/1280px-NuwaraEliya_from_top.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "NuwaraEliya from top",
      "caption": "NuwaraEliya from top",
      "credit": "Abdul malik77",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:NuwaraEliya_from_top.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Victoria_Park%2C_by_Sandunruki.jpg/1280px-Victoria_Park%2C_by_Sandunruki.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Victoria Park, by Sandunruki",
      "caption": "Victoria Park, by Sandunruki",
      "credit": "Sandunruki at English Wikipedia",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Victoria_Park,_by_Sandunruki.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/%22evening_of_gregory_lake_in_nuwara_eliya%2Csrilanka%22.jpg/1280px-%22evening_of_gregory_lake_in_nuwara_eliya%2Csrilanka%22.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "\"evening of gregory lake in nuwara eliya,srilanka\"",
      "caption": "\"evening of gregory lake in nuwara eliya,srilanka\"",
      "credit": "Isuru sasanga",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%22evening_of_gregory_lake_in_nuwara_eliya,srilanka%22.jpg"
    }
  ],
  "haputale": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Adisham_Bungalow.JPG/1280px-Adisham_Bungalow.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Adisham Bungalow",
      "caption": "Adisham Bungalow",
      "credit": "AntanO",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Adisham_Bungalow.JPG"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/3D_like_clouds_spotted_at_Lipton_Seat%2C_Haputale%2C_Sri_Lanka.jpg/1280px-3D_like_clouds_spotted_at_Lipton_Seat%2C_Haputale%2C_Sri_Lanka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "3D like clouds spotted at Lipton Seat, Haputale, Sri Lanka",
      "caption": "3D like clouds spotted at Lipton Seat, Haputale, Sri Lanka",
      "credit": "Imantha025",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:3D_like_clouds_spotted_at_Lipton_Seat,_Haputale,_Sri_Lanka.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/A4_Haputale_Pelmadulla_Road.jpg/1280px-A4_Haputale_Pelmadulla_Road.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "A4 Haputale Pelmadulla Road",
      "caption": "A4 Haputale Pelmadulla Road",
      "credit": "Rangawick",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:A4_Haputale_Pelmadulla_Road.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/A_view_from_a_trail_in_Thangamale_Bird_Sanctuary_2023-04-30.jpg/1280px-A_view_from_a_trail_in_Thangamale_Bird_Sanctuary_2023-04-30.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "A view from a trail in Thangamale Bird Sanctuary 2023-04-30",
      "caption": "A view from a trail in Thangamale Bird Sanctuary 2023-04-30",
      "credit": "Alexey Komarov",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_view_from_a_trail_in_Thangamale_Bird_Sanctuary_2023-04-30.jpg"
    }
  ],
  "bandarawela": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Countryside_around_Bandarawela_-_Hill_Country_-_Sri_Lanka_%2814141957703%29.jpg/1280px-Countryside_around_Bandarawela_-_Hill_Country_-_Sri_Lanka_%2814141957703%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Countryside around Bandarawela - Hill Country - Sri Lanka (14141957703)",
      "caption": "Countryside around Bandarawela - Hill Country - Sri Lanka (14141957703)",
      "credit": "Adam Jones from Kelowna, BC, Canada",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Countryside_around_Bandarawela_-_Hill_Country_-_Sri_Lanka_(14141957703).jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Garden_of_Colonial-Era_Bandarawela_Hotel_-_Bandarawela_-_Hill_Country_-_Sri_Lanka_-_01_%2814141591473%29.jpg/1280px-Garden_of_Colonial-Era_Bandarawela_Hotel_-_Bandarawela_-_Hill_Country_-_Sri_Lanka_-_01_%2814141591473%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Garden of Colonial-Era Bandarawela Hotel - Bandarawela - Hill Country - Sri Lanka - 01 (14141591473)",
      "caption": "Garden of Colonial-Era Bandarawela Hotel - Bandarawela - Hill Country - Sri Lanka - 01 (14141591473)",
      "credit": "Adam Jones from Kelowna, BC, Canada",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Garden_of_Colonial-Era_Bandarawela_Hotel_-_Bandarawela_-_Hill_Country_-_Sri_Lanka_-_01_(14141591473).jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/BANDARAWELLA_STATION_TICKET_OFFICE_SRI_LANKA_JUNE_2011_%286092883631%29.jpg/1280px-BANDARAWELLA_STATION_TICKET_OFFICE_SRI_LANKA_JUNE_2011_%286092883631%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "BANDARAWELLA STATION TICKET OFFICE SRI LANKA JUNE 2011 (6092883631)",
      "caption": "BANDARAWELLA STATION TICKET OFFICE SRI LANKA JUNE 2011 (6092883631)",
      "credit": "calflier001",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:BANDARAWELLA_STATION_TICKET_OFFICE_SRI_LANKA_JUNE_2011_(6092883631).jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/BANDARAWELLA_SRI_LANKA_JUNE_2011_%286092666814%29.jpg/1280px-BANDARAWELLA_SRI_LANKA_JUNE_2011_%286092666814%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "BANDARAWELLA SRI LANKA JUNE 2011 (6092666814)",
      "caption": "BANDARAWELLA SRI LANKA JUNE 2011 (6092666814)",
      "credit": "calflier001",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:BANDARAWELLA_SRI_LANKA_JUNE_2011_(6092666814).jpg"
    }
  ],
  "yala": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Sri_Lankan_Leopard_yala.jpg/1280px-Sri_Lankan_Leopard_yala.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Sri Lankan Leopard yala",
      "caption": "Sri Lankan Leopard yala",
      "credit": "Sathsara Panchali",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sri_Lankan_Leopard_yala.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Sri_Lankan_leopard_%28Panthera_pardus_kotiya%29_female_5.jpg/1280px-Sri_Lankan_leopard_%28Panthera_pardus_kotiya%29_female_5.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Sri Lankan leopard (Panthera pardus kotiya) female 5",
      "caption": "Sri Lankan leopard (Panthera pardus kotiya) female 5",
      "credit": "Charles J. Sharp",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sri_Lankan_leopard_(Panthera_pardus_kotiya)_female_5.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Yala_Beach.jpg/1280px-Yala_Beach.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Yala Beach",
      "caption": "Yala Beach",
      "credit": "Ranmith Welikala",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yala_Beach.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/20211030_061328_Yala_National_Park%2C_Sri_Lanka.jpg/1280px-20211030_061328_Yala_National_Park%2C_Sri_Lanka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "20211030 061328 Yala National Park, Sri Lanka",
      "caption": "20211030 061328 Yala National Park, Sri Lanka",
      "credit": "Plpm2021",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:20211030_061328_Yala_National_Park,_Sri_Lanka.jpg"
    }
  ],
  "wilpattu": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Sri_Lankan_sloth_bear_%28Melursus_ursinus_inornatus%29_male_1.jpg/1280px-Sri_Lankan_sloth_bear_%28Melursus_ursinus_inornatus%29_male_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Sri Lankan sloth bear (Melursus ursinus inornatus) male 1",
      "caption": "Sri Lankan sloth bear (Melursus ursinus inornatus) male 1",
      "credit": "Charles J. Sharp",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sri_Lankan_sloth_bear_(Melursus_ursinus_inornatus)_male_1.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/WilpattuNationalPark-April2014_%283%29.JPG/1280px-WilpattuNationalPark-April2014_%283%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "WilpattuNationalPark-April2014 (3)",
      "caption": "WilpattuNationalPark-April2014 (3)",
      "credit": "Rehman Abubakr",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:WilpattuNationalPark-April2014_(3).JPG"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/A_group_of_wildboar_in_Wilpattu_National_Park.jpg/1280px-A_group_of_wildboar_in_Wilpattu_National_Park.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "A group of wildboar in Wilpattu National Park",
      "caption": "A group of wildboar in Wilpattu National Park",
      "credit": "Wenuri",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_group_of_wildboar_in_Wilpattu_National_Park.jpg"
    }
  ],
  "udawalawe": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Udawalawe_National_Park_%28Udawalawa_Reservoir%29.jpg/1280px-Udawalawe_National_Park_%28Udawalawa_Reservoir%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Udawalawe National Park (Udawalawa Reservoir)",
      "caption": "Udawalawe National Park (Udawalawa Reservoir)",
      "credit": "AntanO",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Udawalawe_National_Park_(Udawalawa_Reservoir).jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/UdawalaweDam-Srilanka.jpg/1280px-UdawalaweDam-Srilanka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "UdawalaweDam-Srilanka",
      "caption": "UdawalaweDam-Srilanka",
      "credit": "Mohamed Ashfarq",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:UdawalaweDam-Srilanka.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Parc_national_de_Uda_Walawa_Sri-Lanka_%284%29.jpg/1280px-Parc_national_de_Uda_Walawa_Sri-Lanka_%284%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Parc national de Uda Walawa Sri-Lanka (4)",
      "caption": "Parc national de Uda Walawa Sri-Lanka (4)",
      "credit": "PIERRE ANDRE LECLERCQ",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Parc_national_de_Uda_Walawa_Sri-Lanka_(4).jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Tuskers_of_Sri_Lanka.jpg/1280px-Tuskers_of_Sri_Lanka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Tuskers of Sri Lanka",
      "caption": "Tuskers of Sri Lanka",
      "credit": "Sumudusoyza007",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tuskers_of_Sri_Lanka.jpg"
    }
  ],
  "minneriya": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Minneriya_wewa.JPG/1280px-Minneriya_wewa.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Minneriya wewa",
      "caption": "Minneriya wewa",
      "credit": "Cherubino",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Minneriya_wewa.JPG"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Birds_at_the_Minneriya-Giritale_National_Park.jpg/1280px-Birds_at_the_Minneriya-Giritale_National_Park.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Birds at the Minneriya-Giritale National Park",
      "caption": "Birds at the Minneriya-Giritale National Park",
      "credit": "Stuart Pinkney",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Birds_at_the_Minneriya-Giritale_National_Park.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/A_bee-eater_in_Minneriya_National_Park%2C_Sri_Lanka.jpg/1280px-A_bee-eater_in_Minneriya_National_Park%2C_Sri_Lanka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "A bee-eater in Minneriya National Park, Sri Lanka",
      "caption": "A bee-eater in Minneriya National Park, Sri Lanka",
      "credit": "Eli Solidum",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_bee-eater_in_Minneriya_National_Park,_Sri_Lanka.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Tuskers_of_Sri_Lanka.jpg/1280px-Tuskers_of_Sri_Lanka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Tuskers of Sri Lanka",
      "caption": "Tuskers of Sri Lanka",
      "credit": "Sumudusoyza007",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tuskers_of_Sri_Lanka.jpg"
    }
  ],
  "bentota": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Sri_Lanka%2C_Bentota%2C_beach_%282%29.JPG/1280px-Sri_Lanka%2C_Bentota%2C_beach_%282%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Sri Lanka, Bentota, beach (2)",
      "caption": "Sri Lanka, Bentota, beach (2)",
      "credit": "Vincent van Zeijst",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sri_Lanka,_Bentota,_beach_(2).JPG"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Lunuganga_-_Bungalow_Back.jpg/1280px-Lunuganga_-_Bungalow_Back.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Lunuganga - Bungalow Back",
      "caption": "Lunuganga - Bungalow Back",
      "credit": "Eco2004",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lunuganga_-_Bungalow_Back.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Bentota_Beach_-_panoramio.jpg/1280px-Bentota_Beach_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Bentota Beach - panoramio",
      "caption": "Bentota Beach - panoramio",
      "credit": "Pavan Lulla",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bentota_Beach_-_panoramio.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Bentota_Beach_-_panoramio_%281%29.jpg/1280px-Bentota_Beach_-_panoramio_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Bentota Beach - panoramio (1)",
      "caption": "Bentota Beach - panoramio (1)",
      "credit": "Pavan Lulla",
      "license": "CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bentota_Beach_-_panoramio_(1).jpg"
    }
  ],
  "galle": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Galle_Fort_Lighthouse.jpg/1280px-Galle_Fort_Lighthouse.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Galle Fort Lighthouse",
      "caption": "Galle Fort Lighthouse",
      "credit": "Rovin Shanila",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Galle_Fort_Lighthouse.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Galle_Fort.jpg/1280px-Galle_Fort.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Galle Fort",
      "caption": "Galle Fort",
      "credit": "Rovin Shanila",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Galle_Fort.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/20160130_Sri_Lanka_4290_Galle_sRGB_%2825650030142%29.jpg/1280px-20160130_Sri_Lanka_4290_Galle_sRGB_%2825650030142%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "20160130 Sri Lanka 4290 Galle sRGB (25650030142)",
      "caption": "20160130 Sri Lanka 4290 Galle sRGB (25650030142)",
      "credit": "Dan Lundberg",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:20160130_Sri_Lanka_4290_Galle_sRGB_(25650030142).jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Angling_%288465474186%29.jpg/1280px-Angling_%288465474186%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Angling (8465474186)",
      "caption": "Angling (8465474186)",
      "credit": "istolethetv",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Angling_(8465474186).jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Architectural_Detail_-_Fort_District_-_Galle_-_Sri_Lanka_-_01_%2814030469851%29.jpg/1280px-Architectural_Detail_-_Fort_District_-_Galle_-_Sri_Lanka_-_01_%2814030469851%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Architectural Detail - Fort District - Galle - Sri Lanka - 01 (14030469851)",
      "caption": "Architectural Detail - Fort District - Galle - Sri Lanka - 01 (14030469851)",
      "credit": "Adam Jones from Kelowna, BC, Canada",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Architectural_Detail_-_Fort_District_-_Galle_-_Sri_Lanka_-_01_(14030469851).jpg"
    }
  ],
  "mirissa": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg/1280px-Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Anim1754 - Flickr - NOAA Photo Library",
      "caption": "Anim1754 - Flickr - NOAA Photo Library",
      "credit": "NOAA Photo Library",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Mirissa-Plage_%283%29.jpg/1280px-Mirissa-Plage_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Mirissa-Plage (3)",
      "caption": "Mirissa-Plage (3)",
      "credit": "Ji-Elle",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mirissa-Plage_(3).jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/20160130_Sri_Lanka_4279%2B82_4_Mirissa_sRGB_%2825144418393%29.jpg/1280px-20160130_Sri_Lanka_4279%2B82_4_Mirissa_sRGB_%2825144418393%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "20160130 Sri Lanka 4279+82 4 Mirissa sRGB (25144418393)",
      "caption": "20160130 Sri Lanka 4279+82 4 Mirissa sRGB (25144418393)",
      "credit": "Dan Lundberg",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:20160130_Sri_Lanka_4279%2B82_4_Mirissa_sRGB_(25144418393).jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/A_view_from_the_Parrot_Rock_in_Mirissa_2023-03-12-1.jpg/1280px-A_view_from_the_Parrot_Rock_in_Mirissa_2023-03-12-1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "A view from the Parrot Rock in Mirissa 2023-03-12-1",
      "caption": "A view from the Parrot Rock in Mirissa 2023-03-12-1",
      "credit": "Alexey Komarov",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_view_from_the_Parrot_Rock_in_Mirissa_2023-03-12-1.jpg"
    }
  ],
  "unawatuna": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Unawatuna.jpg/1280px-Unawatuna.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Unawatuna",
      "caption": "Unawatuna",
      "credit": "Bernard Gagnon",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Unawatuna.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Dagaba-unawatuna-andres_larin.jpg/1280px-Dagaba-unawatuna-andres_larin.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Dagaba-unawatuna-andres larin",
      "caption": "Dagaba-unawatuna-andres larin",
      "credit": "Saaremees",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dagaba-unawatuna-andres_larin.jpg"
    }
  ],
  "trincomalee": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Spiritual_16.jpg/1280px-Spiritual_16.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Spiritual 16",
      "caption": "Spiritual 16",
      "credit": "Shamli071",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Spiritual_16.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Nillaveli_Beach.JPG/1280px-Nillaveli_Beach.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Nillaveli Beach",
      "caption": "Nillaveli Beach",
      "credit": "Anton 17",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nillaveli_Beach.JPG"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Pigeon_Island_National_Park%2C_Trincomalee.jpg/1280px-Pigeon_Island_National_Park%2C_Trincomalee.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Pigeon Island National Park, Trincomalee",
      "caption": "Pigeon Island National Park, Trincomalee",
      "credit": "AntanO",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pigeon_Island_National_Park,_Trincomalee.jpg"
    }
  ],
  "village-experiences": [
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Ambalangoda-.jpg/1280px-Ambalangoda-.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "Ambalangoda-",
      "caption": "Ambalangoda-",
      "credit": "Xandrium (With Some uploads made by: Dan Arndt, Torbenbrinker",
      "license": "CC BY 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ambalangoda-.jpg"
    },
    {
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Meemure_Village_Sri_Lanka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "alt": "Meemure Village Sri Lanka",
      "caption": "Meemure Village Sri Lanka",
      "credit": "Japuraalwis ( talk )japuraalwis. The original uploader was Japuraalwis at English Wikipedia .",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Meemure_Village_Sri_Lanka.jpg"
    },
    {
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Sri_Lankan_Rice_and_Curry.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "alt": "Sri Lankan Rice and Curry",
      "caption": "Sri Lankan Rice and Curry",
      "credit": "Lankan Foodie",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sri_Lankan_Rice_and_Curry.jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/20160122_Sri_Lanka_3637%2B2-5_Colombo_sRGB_%2825470224160%29.jpg/1280px-20160122_Sri_Lanka_3637%2B2-5_Colombo_sRGB_%2825470224160%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "20160122 Sri Lanka 3637+2-5 Colombo sRGB (25470224160)",
      "caption": "20160122 Sri Lanka 3637+2-5 Colombo sRGB (25470224160)",
      "credit": "Dan Lundberg",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:20160122_Sri_Lanka_3637%2B2-5_Colombo_sRGB_(25470224160).jpg"
    },
    {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/20160129_Sri_Lanka_4171_Ahangama_sRGB_%2825743481546%29.jpg/1280px-20160129_Sri_Lanka_4171_Ahangama_sRGB_%2825743481546%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "20160129 Sri Lanka 4171 Ahangama sRGB (25743481546)",
      "caption": "20160129 Sri Lanka 4171 Ahangama sRGB (25743481546)",
      "credit": "Dan Lundberg",
      "license": "CC BY-SA 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:20160129_Sri_Lanka_4171_Ahangama_sRGB_(25743481546).jpg"
    }
  ]
};

export function getDestinationGallery(destinationId: string, fallbackImage?: string, destinationName?: string): GalleryPhoto[] {
  const list = DESTINATION_GALLERIES[destinationId] ?? [];
  if (list.length > 0) return list;
  if (fallbackImage) {
    return [
      {
        src: fallbackImage,
        alt: destinationName ? `${destinationName} — Sri Lanka` : 'Destination view',
        caption: destinationName ? `${destinationName}, Sri Lanka` : 'Destination Photo',
      },
    ];
  }
  return [];
}
