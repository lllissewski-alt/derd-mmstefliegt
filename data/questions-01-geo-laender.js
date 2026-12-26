// Länder-Tabelle: erzeugt Fragen zu Hauptstadt, Kontinent, Währung und Landessprache.
// Zeile: Land|Hauptstadt|Region|Währung|Sprache|Stufe(1 leicht, 2 mittel, 3 schwer)
// Regionen: eu Europa, as Asien, af Afrika, na Nord-/Mittelamerika, sa Südamerika, oc Ozeanien
const LAENDER = `
Deutschland|Berlin|eu|Euro|Deutsch|1
Frankreich|Paris|eu|Euro|Französisch|1
Italien|Rom|eu|Euro|Italienisch|1
Spanien|Madrid|eu|Euro|Spanisch|1
Portugal|Lissabon|eu|Euro|Portugiesisch|1
Österreich|Wien|eu|Euro|Deutsch|1
Schweiz|Bern|eu|Schweizer Franken|Deutsch, Französisch, Italienisch und Rätoromanisch|1
Niederlande|Amsterdam|eu|Euro|Niederländisch|1
Belgien|Brüssel|eu|Euro|Niederländisch, Französisch und Deutsch|1
Luxemburg|Luxemburg|eu|Euro|Luxemburgisch|2
Irland|Dublin|eu|Euro|Irisch und Englisch|1
Vereinigtes Königreich|London|eu|Pfund Sterling|Englisch|1
Dänemark|Kopenhagen|eu|Dänische Krone|Dänisch|1
Schweden|Stockholm|eu|Schwedische Krone|Schwedisch|1
Norwegen|Oslo|eu|Norwegische Krone|Norwegisch|1
Finnland|Helsinki|eu|Euro|Finnisch und Schwedisch|1
Island|Reykjavik|eu|Isländische Krone|Isländisch|1
Polen|Warschau|eu|Złoty|Polnisch|1
Tschechien|Prag|eu|Tschechische Krone|Tschechisch|1
Slowakei|Bratislava|eu|Euro|Slowakisch|2
Ungarn|Budapest|eu|Forint|Ungarisch|1
Slowenien|Ljubljana|eu|Euro|Slowenisch|2
Kroatien|Zagreb|eu|Euro|Kroatisch|2
Serbien|Belgrad|eu|Serbischer Dinar|Serbisch|2
Bosnien und Herzegowina|Sarajevo|eu|Konvertible Mark|Bosnisch, Kroatisch und Serbisch|3
Montenegro|Podgorica|eu|Euro|Montenegrinisch|3
Nordmazedonien|Skopje|eu|Mazedonischer Denar|Mazedonisch|3
Albanien|Tirana|eu|Lek|Albanisch|2
Kosovo|Pristina|eu|Euro|Albanisch und Serbisch|3
Griechenland|Athen|eu|Euro|Griechisch|1
Bulgarien|Sofia|eu|Euro|Bulgarisch|2
Rumänien|Bukarest|eu|Leu|Rumänisch|2
Moldawien|Chișinău|eu|Moldau-Leu|Rumänisch|3
Ukraine|Kiew|eu|Hrywnja|Ukrainisch|1
Belarus|Minsk|eu|Belarussischer Rubel|Belarussisch und Russisch|2
Litauen|Vilnius|eu|Euro|Litauisch|2
Lettland|Riga|eu|Euro|Lettisch|2
Estland|Tallinn|eu|Euro|Estnisch|2
Malta|Valletta|eu|Euro|Maltesisch und Englisch|2
Zypern|Nikosia|eu|Euro|Griechisch und Türkisch|2
Liechtenstein|Vaduz|eu|Schweizer Franken|Deutsch|3
Monaco|Monaco|eu|Euro|Französisch|3
Andorra|Andorra la Vella|eu|Euro|Katalanisch|3
San Marino|San Marino|eu|Euro|Italienisch|3
Russland|Moskau|eu|Rubel|Russisch|1
Türkei|Ankara|as|Türkische Lira|Türkisch|1
Georgien|Tiflis|as|Lari|Georgisch|3
Armenien|Eriwan|as|Dram|Armenisch|3
Aserbaidschan|Baku|as|Manat|Aserbaidschanisch|3
Kasachstan|Astana|as|Tenge|Kasachisch und Russisch|3
Usbekistan|Taschkent|as|Som|Usbekisch|3
Turkmenistan|Aschgabat|as|Turkmenistan-Manat|Turkmenisch|3
Kirgisistan|Bischkek|as|Som|Kirgisisch und Russisch|3
Tadschikistan|Duschanbe|as|Somoni|Tadschikisch|3
Afghanistan|Kabul|as|Afghani|Paschtu und Dari|2
Pakistan|Islamabad|as|Pakistanische Rupie|Urdu und Englisch|2
Indien|Neu-Delhi|as|Indische Rupie|Hindi und Englisch|1
Nepal|Kathmandu|as|Nepalesische Rupie|Nepalesisch|2
Bhutan|Thimphu|as|Ngultrum|Dzongkha|3
Bangladesch|Dhaka|as|Taka|Bengalisch|2
Sri Lanka|Colombo|as|Sri-Lanka-Rupie|Singhalesisch und Tamilisch|2
Malediven|Malé|as|Rufiyaa|Dhivehi|3
China|Peking|as|Renminbi (Yuan)|Chinesisch|1
Japan|Tokio|as|Yen|Japanisch|1
Südkorea|Seoul|as|Won|Koreanisch|1
Nordkorea|Pjöngjang|as|Nordkoreanischer Won|Koreanisch|2
Mongolei|Ulaanbaatar|as|Tögrög|Mongolisch|2
Taiwan|Taipeh|as|Neuer Taiwan-Dollar|Chinesisch|2
Vietnam|Hanoi|as|Đồng|Vietnamesisch|1
Thailand|Bangkok|as|Baht|Thailändisch|1
Laos|Vientiane|as|Kip|Laotisch|3
Kambodscha|Phnom Penh|as|Riel|Khmer|2
Myanmar|Naypyidaw|as|Kyat|Birmanisch|3
Malaysia|Kuala Lumpur|as|Ringgit|Malaiisch|2
Singapur|Singapur|as|Singapur-Dollar|Englisch, Malaiisch, Chinesisch und Tamilisch|2
Indonesien|Jakarta|as|Rupiah|Indonesisch|2
Philippinen|Manila|as|Philippinischer Peso|Filipino und Englisch|2
Brunei|Bandar Seri Begawan|as|Brunei-Dollar|Malaiisch|3
Osttimor|Dili|as|US-Dollar|Tetum und Portugiesisch|3
Iran|Teheran|as|Rial|Persisch|1
Irak|Bagdad|as|Irakischer Dinar|Arabisch und Kurdisch|2
Syrien|Damaskus|as|Syrisches Pfund|Arabisch|2
Libanon|Beirut|as|Libanesisches Pfund|Arabisch|2
Israel|Jerusalem|as|Schekel|Hebräisch|1
Jordanien|Amman|as|Jordanischer Dinar|Arabisch|2
Saudi-Arabien|Riad|as|Saudi-Riyal|Arabisch|1
Jemen|Sanaa|as|Jemen-Rial|Arabisch|3
Oman|Maskat|as|Omanischer Rial|Arabisch|3
Vereinigte Arabische Emirate|Abu Dhabi|as|Dirham|Arabisch|2
Katar|Doha|as|Katar-Riyal|Arabisch|2
Bahrain|Manama|as|Bahrain-Dinar|Arabisch|3
Kuwait|Kuwait-Stadt|as|Kuwait-Dinar|Arabisch|3
Ägypten|Kairo|af|Ägyptisches Pfund|Arabisch|1
Libyen|Tripolis|af|Libyscher Dinar|Arabisch|3
Tunesien|Tunis|af|Tunesischer Dinar|Arabisch|2
Algerien|Algier|af|Algerischer Dinar|Arabisch|2
Marokko|Rabat|af|Marokkanischer Dirham|Arabisch|1
Mauretanien|Nouakchott|af|Ouguiya|Arabisch|3
Mali|Bamako|af|CFA-Franc|Französisch|3
Niger|Niamey|af|CFA-Franc|Französisch|3
Tschad|N’Djamena|af|CFA-Franc|Französisch und Arabisch|3
Sudan|Khartum|af|Sudanesisches Pfund|Arabisch und Englisch|3
Südsudan|Juba|af|Südsudanesisches Pfund|Englisch|3
Äthiopien|Addis Abeba|af|Birr|Amharisch|2
Eritrea|Asmara|af|Nakfa|Tigrinya|3
Dschibuti|Dschibuti|af|Dschibuti-Franc|Französisch und Arabisch|3
Somalia|Mogadischu|af|Somalia-Schilling|Somali und Arabisch|3
Kenia|Nairobi|af|Kenia-Schilling|Swahili und Englisch|2
Uganda|Kampala|af|Uganda-Schilling|Englisch und Swahili|3
Tansania|Dodoma|af|Tansania-Schilling|Swahili und Englisch|2
Ruanda|Kigali|af|Ruanda-Franc|Kinyarwanda|3
Burundi|Gitega|af|Burundi-Franc|Kirundi|3
Demokratische Republik Kongo|Kinshasa|af|Kongo-Franc|Französisch|3
Republik Kongo|Brazzaville|af|CFA-Franc|Französisch|3
Gabun|Libreville|af|CFA-Franc|Französisch|3
Kamerun|Jaunde|af|CFA-Franc|Französisch und Englisch|3
Nigeria|Abuja|af|Naira|Englisch|2
Ghana|Accra|af|Cedi|Englisch|2
Elfenbeinküste|Yamoussoukro|af|CFA-Franc|Französisch|3
Senegal|Dakar|af|CFA-Franc|Französisch|2
Gambia|Banjul|af|Dalasi|Englisch|3
Guinea|Conakry|af|Guinea-Franc|Französisch|3
Sierra Leone|Freetown|af|Leone|Englisch|3
Liberia|Monrovia|af|Liberianischer Dollar|Englisch|3
Kap Verde|Praia|af|Kap-Verde-Escudo|Portugiesisch|3
Angola|Luanda|af|Kwanza|Portugiesisch|3
Sambia|Lusaka|af|Kwacha|Englisch|3
Simbabwe|Harare|af|Simbabwe-Dollar|Englisch|3
Mosambik|Maputo|af|Metical|Portugiesisch|3
Malawi|Lilongwe|af|Kwacha|Englisch|3
Namibia|Windhoek|af|Namibia-Dollar|Englisch|2
Botswana|Gaborone|af|Pula|Englisch und Setswana|3
Südafrika|Pretoria|af|Rand|Englisch, Afrikaans und neun weitere Sprachen|1
Lesotho|Maseru|af|Loti|Sesotho und Englisch|3
Madagaskar|Antananarivo|af|Ariary|Malagasy und Französisch|2
Mauritius|Port Louis|af|Mauritius-Rupie|Englisch und Französisch|3
USA|Washington, D.C.|na|US-Dollar|Englisch|1
Kanada|Ottawa|na|Kanadischer Dollar|Englisch und Französisch|1
Mexiko|Mexiko-Stadt|na|Mexikanischer Peso|Spanisch|1
Kuba|Havanna|na|Kubanischer Peso|Spanisch|1
Jamaika|Kingston|na|Jamaika-Dollar|Englisch|2
Haiti|Port-au-Prince|na|Gourde|Französisch und Haitianisch|3
Dominikanische Republik|Santo Domingo|na|Dominikanischer Peso|Spanisch|2
Bahamas|Nassau|na|Bahama-Dollar|Englisch|3
Guatemala|Guatemala-Stadt|na|Quetzal|Spanisch|3
Belize|Belmopan|na|Belize-Dollar|Englisch|3
Honduras|Tegucigalpa|na|Lempira|Spanisch|3
El Salvador|San Salvador|na|US-Dollar|Spanisch|3
Nicaragua|Managua|na|Córdoba|Spanisch|3
Costa Rica|San José|na|Costa-Rica-Colón|Spanisch|2
Panama|Panama-Stadt|na|Balboa|Spanisch|2
Barbados|Bridgetown|na|Barbados-Dollar|Englisch|3
Trinidad und Tobago|Port of Spain|na|Trinidad-und-Tobago-Dollar|Englisch|3
Brasilien|Brasília|sa|Real|Portugiesisch|1
Argentinien|Buenos Aires|sa|Argentinischer Peso|Spanisch|1
Chile|Santiago de Chile|sa|Chilenischer Peso|Spanisch|1
Peru|Lima|sa|Sol|Spanisch und Quechua|1
Kolumbien|Bogotá|sa|Kolumbianischer Peso|Spanisch|1
Venezuela|Caracas|sa|Bolívar|Spanisch|2
Ecuador|Quito|sa|US-Dollar|Spanisch|2
Bolivien|Sucre|sa|Boliviano|Spanisch, Quechua und Aymara|2
Paraguay|Asunción|sa|Guaraní|Spanisch und Guaraní|3
Uruguay|Montevideo|sa|Uruguayischer Peso|Spanisch|2
Guyana|Georgetown|sa|Guyana-Dollar|Englisch|3
Suriname|Paramaribo|sa|Suriname-Dollar|Niederländisch|3
Australien|Canberra|oc|Australischer Dollar|Englisch|1
Neuseeland|Wellington|oc|Neuseeland-Dollar|Englisch und Māori|1
Papua-Neuguinea|Port Moresby|oc|Kina|Englisch, Tok Pisin und Hiri Motu|3
Fidschi|Suva|oc|Fidschi-Dollar|Englisch und Fidschi|3
Samoa|Apia|oc|Tala|Samoanisch und Englisch|3
Tonga|Nukuʻalofa|oc|Paʻanga|Tongaisch und Englisch|3
Vanuatu|Port Vila|oc|Vatu|Bislama, Englisch und Französisch|3
Salomonen|Honiara|oc|Salomonen-Dollar|Englisch|3
`;

const REGION = { eu: "Europa", as: "Asien", af: "Afrika", na: "Nordamerika", sa: "Südamerika", oc: "Ozeanien" };
const REGION_ALT = { eu: ["Europa", "Asien"], as: ["Asien", "Europa"], af: ["Afrika", "Asien"], na: ["Nordamerika", "Südamerika"], sa: ["Südamerika", "Nordamerika"], oc: ["Ozeanien", "Asien"] };
// Bekannte, aber falsche Städte je Region (Antworten, die verwirren, aber passen)
const CITY_EXTRA = {
  eu: ["Barcelona", "Mailand", "Istanbul", "Hamburg", "Zürich", "Porto", "Krakau", "Genf", "Marseille", "Rotterdam", "Salzburg", "Thessaloniki", "Split", "Danzig", "Lyon", "Sankt Petersburg", "Odessa", "Göteborg", "Bergen", "Florenz", "Venedig", "Sevilla"],
  as: ["Shanghai", "Mumbai", "Osaka", "Karatschi", "Istanbul", "Dubai", "Hongkong", "Busan", "Kyoto", "Chittagong", "Samarkand", "Mandalay", "Cebu", "Dschidda", "Basra", "Kalkutta", "Bangalore", "Lahore", "Aleppo", "Ho-Chi-Minh-Stadt", "Phuket", "Yokohama"],
  af: ["Casablanca", "Lagos", "Marrakesch", "Alexandria", "Kapstadt", "Durban", "Mombasa", "Johannesburg", "Timbuktu", "Sansibar", "Douala", "Fès", "Oran", "Kano", "Daressalam", "Port Elizabeth", "Luxor", "Benghazi", "Abidjan", "Bulawayo"],
  na: ["New York", "Los Angeles", "Toronto", "Vancouver", "Chicago", "Guadalajara", "Montreal", "Miami", "Cancún", "San Francisco", "Acapulco", "Santiago de Cuba", "Houston", "Las Vegas", "Monterrey", "Calgary"],
  sa: ["Rio de Janeiro", "São Paulo", "Cusco", "Guayaquil", "Medellín", "Valparaíso", "Córdoba", "Salvador", "Cartagena", "Rosario", "Cali", "Manaus", "Arequipa", "Mendoza"],
  oc: ["Sydney", "Melbourne", "Auckland", "Perth", "Brisbane", "Christchurch", "Adelaide", "Queenstown", "Darwin", "Hobart"],
};

const SUB = {
  "af-nord": "Marokko Algerien Tunesien Libyen Ägypten Mauretanien",
  "af-west": "Mali Niger Nigeria Ghana Elfenbeinküste Senegal Gambia Guinea Sierra_Leone Liberia Kap_Verde Kamerun",
  "af-ost": "Äthiopien Eritrea Dschibuti Somalia Kenia Uganda Tansania Ruanda Burundi Sudan Südsudan Madagaskar Mauritius",
  "as-west": "Türkei Georgien Armenien Aserbaidschan Iran Irak Syrien Libanon Israel Jordanien Saudi-Arabien Jemen Oman Vereinigte_Arabische_Emirate Katar Bahrain Kuwait",
  "as-zentral": "Kasachstan Usbekistan Turkmenistan Kirgisistan Tadschikistan Afghanistan Pakistan Mongolei",
  "as-sued": "Indien Nepal Bhutan Bangladesch Sri_Lanka Malediven",
  "as-ost": "China Japan Südkorea Nordkorea Taiwan Vietnam Thailand Laos Kambodscha Myanmar Malaysia Singapur Indonesien Philippinen Brunei Osttimor",
  "eu-west": "Deutschland Frankreich Niederlande Belgien Luxemburg Irland Vereinigtes_Königreich Schweiz Österreich Liechtenstein Monaco",
  "eu-sued": "Italien Spanien Portugal Malta Griechenland Zypern Albanien Andorra San_Marino Kroatien Slowenien Bosnien_und_Herzegowina Montenegro Nordmazedonien Kosovo Serbien Bulgarien Rumänien",
  "eu-nord": "Dänemark Schweden Norwegen Finnland Island Litauen Lettland Estland",
  "eu-ost": "Polen Tschechien Slowakei Ungarn Ukraine Belarus Moldawien Russland",
  "na-nord": "USA Kanada Mexiko",
};
const SUBOF = {};
for (const [k, v] of Object.entries(SUB)) for (const n of v.split(" ")) SUBOF[n.replace(/_/g, " ")] = k;
const SUB_EXTRA = {
  "af-nord": ["Marrakesch", "Casablanca", "Fès", "Alexandria", "Oran", "Bengasi", "Luxor"],
  "af-west": ["Lagos", "Kano", "Timbuktu", "Abidjan", "Douala", "Kumasi", "Saint-Louis"],
  "af-ost": ["Mombasa", "Sansibar", "Daressalam", "Kisumu", "Gonder", "Hargeysa", "Arusha"],
  "af-sued": ["Kapstadt", "Durban", "Johannesburg", "Bulawayo", "Lubumbashi", "Beira", "Swakopmund"],
  "as-west": ["Istanbul", "Dubai", "Dschidda", "Basra", "Aleppo", "Izmir", "Mekka", "Petra"],
  "as-zentral": ["Samarkand", "Buchara", "Almaty", "Karatschi", "Lahore", "Herat", "Chiwa"],
  "as-sued": ["Mumbai", "Kalkutta", "Bangalore", "Chittagong", "Kandy", "Pokhara", "Jaipur"],
  "as-ost": ["Shanghai", "Osaka", "Hongkong", "Busan", "Ho-Chi-Minh-Stadt", "Phuket", "Cebu", "Kyoto", "Chiang Mai", "Surabaya"],
  "eu-west": ["Hamburg", "Zürich", "Genf", "Lyon", "Rotterdam", "Salzburg", "Marseille", "Antwerpen", "Cork"],
  "eu-sued": ["Barcelona", "Mailand", "Porto", "Sevilla", "Florenz", "Venedig", "Thessaloniki", "Split", "Neapel"],
  "eu-nord": ["Göteborg", "Bergen", "Aarhus", "Tampere", "Tartu", "Malmö"],
  "eu-ost": ["Krakau", "Danzig", "Odessa", "Sankt Petersburg", "Brünn", "Košice", "Lwiw"],
  "na-nord": ["New York", "Los Angeles", "Toronto", "Chicago", "Vancouver", "Guadalajara", "Montreal"],
};
const MULTI = { "Sri Lanka": ["Sri Jayewardenepura Kotte", "Sri Jayawardenepura", "Kotte", "Colombo"], "Bolivien": ["Sucre", "La Paz"], "Südafrika": ["Pretoria", "Kapstadt", "Bloemfontein"], "Niederlande": ["Amsterdam"], "Singapur": ["Singapur"], "Monaco": ["Monaco"], "Luxemburg": ["Luxemburg"] };

module.exports = (api) => {
  const out = [];
  const rows = LAENDER.trim().split("\n").map((l) => l.split("|"));
  for (const [land, hs, reg, cur, lang, st] of rows) {
    const lvl = +st;
    out.push(api.T("Geografie", `Wie heißt die Hauptstadt von ${land}?`, MULTI[land] || hs, { lvl, g: "hauptstadt:" + reg, g2: SUBOF[land] ? "hauptstadt:" + SUBOF[land] : undefined, f: "hauptstadt" }));
    if (lvl <= 2 && !/^(Vereinigtes|USA)/.test(land)) out.push(api.T("Geografie", `Auf welchem Kontinent liegt ${land}?`, reg === "na" ? ["Nordamerika", "Mittelamerika", "Amerika"] : reg === "sa" ? ["Südamerika", "Amerika"] : REGION[reg], { lvl: Math.max(1, lvl - 1), d: ["Europa", "Asien", "Afrika", "Nordamerika", "Südamerika", "Australien"], f: "kontinent", g: "kontinent" }));
    out.push(api.T("Geografie", `Welche Währung gilt in ${land}?`, cur === "Renminbi (Yuan)" ? ["Renminbi", "Yuan", "Renminbi (Yuan)"] : cur, { lvl: cur === "Euro" ? 1 : Math.min(3, lvl + 1), g: "waehrung", f: "waehrung" }));
    if (!/^(Mali|Niger)$/.test(land)) out.push(api.T("Geografie", `Welche Sprache ist Amtssprache in ${land}?`, [lang, lang.split(/,| und /)[0]], { lvl, g: "sprache", f: "sprache" }));
  }
  for (const [k, l] of Object.entries(SUB_EXTRA)) api.extra("hauptstadt:" + k, l);
  for (const [reg, l] of Object.entries(CITY_EXTRA)) api.extra("hauptstadt:" + reg, l);
  return out;
};
