// Niveau der Fragen: Das Spiel soll Allgemeinwissen fragen. Was fast niemand weiß (Spezialwissen), bekommt x.nische = true.
// Solche Fragen kommen im Quiz-Board, in der Täglichen Challenge und auf „Leicht“/„Mittel“ nie, auf „Schwer“ nur ab und zu.
const D = require("./data/themen");
const ST5 = new Set(), ST4 = new Set(); for (const l of [D.de, D.en]) for (const [k, t] of Object.entries(l)) if (k[1] === "5" || k[1] === "4") for (const h of t.split(" ")) (k[1] === "5" ? ST5 : ST4).add(h);
// Tabellen-Wissen: nur die bekannten Fälle (Stufe 1 und 2) sind Allgemeinwissen
const TAB = /^(hauptstadt|sprache|flagge|umriss|bild-pixel-flagge|song-interpret|wer-kunst|buch-autor|firma-sitz|kaese-land|spiel-studio|berg-land|stadt-bundesland|mond|show-land-kfz|band-herkunft|rolle-was|rolle-wer|alterego-rev|insel-land|fluss-muendung|komponist-\w+|endung)$/;
const ZAHL = /^(waehrung|us-hauptstadt|uebersetzung-Latein|element-\w+|formel.*|olympia.*|em-sieger|cl-sieger|fwm-sieger|meister|film-jahr|tech-jahr|jahr|jahr-gesucht|roem-gott)$/;
// Von Hand aussortiert
const HAND = new Set(`
158fr8 yer3nv 1c7ntri 2k205g d4jixb 1ry1uik d3p6nv p69swa mmt8me g4imef 66r916 1qegmqe 1cnfyv6 1hnfwlp exmttc 1ivoagf 1s48sjh 15m808h
1chnffb 1aort7a 15uyvrj xuhfh9 11fnbeo nmbayx u7mhlt 1u0ikxa km2ab9 1q5gn79 9cmxlt mh4psg 17wul3s 1h2l5s1 1sj7bo1 18b2byc 2tsmj8 17gm92n
1p5ip17 rbjk5v 1ikvg7x etdcs3 1ktqh5h 1szzvtv 1avrlye 1p76c5b aod3ch 1yu7bvy 1rvtzts ico9me 5mm97o 1lb22jj 1outilv hd2bcr 1xkm12i 1uyo4j5
5qxrtz 1j8b1im 17hrrs8 uykzro 1cx4sqt 1424602 1qfxv2d 12rnef3 1krhgn3 1li5jw7 wzy7zi 18gbu37 1s4sqf7 2ovoi4 8jeio7 1we6bo5 1v0syxh 1oyqjul
m9aqfx 10ezeuq 43vj9 1wxjbjq 9a0tij 12qub1i fyggpq jdj348 fq9zq9 5uk4tc 17zm1zh fw59ca 6itda7 1soleit 1n5c8rf 1cibqgd 1xodqsd r982e7
s6lqn8 18qih9i 1ex8alh oizapp 189yqrq zca3h8 17843di 18n6emt pms00k 1fkrgh9 di1mdc 1rgik96 40v240 14g5xuq qxa73l 1d25far uvdjjx 1j75d87
iw4d9e 7irfad u57qug 5xe4bp 7mfj9u 1cm968u gyhqju 8td2is mkfqqb d7zk3q 1afbig5 1gqjepf 1w74tid 137ofz6 10q3cx5 jgws5v iu4xor 1bnhxnt
4t25l9 ga7887 131ql3w ej0vqc 1ssykuo 10eubdl 9ec0k4 1vf8yj5 2p780e bq1f6g ffelng n4z59h 1ryeoaw 1n78kn8 1f3qnwt 173fxz7 1fz32x9 1yl543n
1kfz0xd sidfj7 j7oznc 1ewc182 12kpb85 105y4mi 1kk2s2a z0qlwj i1inq3 l6ui21 1jqs8zf 168rilv 1ic28hn llasp3 vfno10 5u61bt 1jgazp7 1kzuodr
18yeb00 kich0i 11e450p 11jdeey 1lfn1fg 19qd6kd lwl805 1teyq82 1778ipn 1079mr7 i3p0aq 1bbseyz yc9r9 183m2o3 16sjs5 178dygs li2xoq owh33c
u319k0 x14pwi 1bkhjoz 1v8vccx u7h96g 1xlbmm5 1txrcdj n80hgw 134xeas v2xtpv 11psuiv 14ssnzr 1bcks95 cmozjp 1jp3bow zlqapu 1ymq5fm siz852
1ebbn9o 1ntw959 17kiqi8 1vf2qh dlzgyn 1fbhwjm 4n4f30 1596x7h 59pqdk 3zoxxu 1kkep51 ehc9jp 1dfcqq3 1wrfslh bw89d6 14f7ie3 1h1bh90 mj6ogv
b1blnn 1fw6pq0 1ha4r7o yeqth3 17u5jcy 19okxc0 si06bn s71wya 12043xq aiqify yzn2u2 16h8m9l 12gd58q 1soi41i 1wbwkgp 1p2fmqy 12ac2we czsjwj
us6rnx 1mp9aw gmnqi2 h8vfph 1lpygjg 9yedks 15ttuk4 1p6e3oj 1s3orjm dqw6yl 15xy2t1 1j0vfya 1yv9qhq 13xviqw 1kjrdtg 1oa2nk8 1adtqhx p9uw2h
7drjw7 fetup p7uikp 1vk9moi u8q903 4jl6xh 8qaxsl 10bs5v3 a8sb3r 170tmmp 1dvg862 1ay6f2m w5d5ks oxnby2 6dx581 1r9wt7c 1sxd6ic je28iq
1h6e9zb 1mlc1ns fdgdq6 54nqlc 17o0lhp 105auyv 151xd59 1iijufq 1etddph 1wfaf8n 1ncrozj p18pl vrqtdx 1f9dtgx 8fu186 cov2bt 1gwp5nk kv9a4n
3yjval 1cnqli8 nr4fgz 2iy3pn tdqcsu 1x2pueq dd7w9k 1lkz43c qx6w8y qcw92h uvrsae 7xcmzf xcyjdh f9aue4 59oljb tr5cxy vx2tj0 1z0p35m
9kcpxh sjn0gp jckf2w d4n8rq 5d2vgn 1lj8evz 15nwg7q 1ypzvan 1gq2hlj 10ev94v 1i2y0dm l4oam3 1k5t10i 12favsu luqwfz awgk8c gtfp9p 7kpm76
1lfhanf 1a4s6da 1k80arm 6rng3r 8azkfv 785om0 1lrsznv 1i7u66j vqw6km da5or5 521kpo g2ymfs 1esjvtr tpo5y7 zfbmwt td1rly td5fbq l7c8dx
ebjxfe 1227aqc 11iifjv 7dowpg a6ig0t 1pth59d 1oyer2q 1pugfmg 183eylo 6c80gr 1rva48v zvun3m nzo53o 1fev88p ts3t6 10cati5 3m6n9d 9ljgiv
urc797 zfp90d 1e0yjrp 117pe0j 11cbx4p 6dtf6y 17c3sux 6yspqc 6cja9r 1n6hhem 1vfagee 16i8mjd h80fqn 1i7mqoq
euhazv 1gzr94w 1pvnovz d2r4vj z35qnz gaehtr c6fstx 18xbx0j 121dtz9 8bdn92 1cma09h d1o16a e0zj5x wqttgo 1svhf4a 1fe8t76 195ffyd 169llay
mmwnoj lc99xd 1ic0077 d1hq6c 1l023rj 1vmz09l 1hml21d 12lsflz d46uko 1wlay7q ebi7qv xnrapc qqx08p aq74jh 19b0kt0 utv1p5 291ze4 1f6irnm
nj9mm9 16fx2rt u6whe9 6oogyc o4bhj8 1lzhlll 78pcyx 1jn26jo ujs7we x91mgy bjxrpi 97z28m 13mxj55 1fqrweg 858apv age29m re04ql 1v9g00s
1jawt47 1a1fe8u 1b0brqd 1f5k4e7 1bvdth1 1h3rk0i 1q8pgze un1ulv 1jodm7n kyf4n4 1pqg0tf 1lz6kwi 1i5olh0 mbcqgm e1e93t j1a913 5jbjqb ojhbfl
1tlzror 1l6zgc6 uzs9l 1l9ftks 1lh5foy nn7gvz wu6vkj 19e26nb q8ntbi 1a2wyhp 1570fqx 1gklc4l l2h85s nc9h3b 13jx19h 17t2mlk 8pbpxe 11zzzkw
`.trim().split(/\s+/));
const nische = (x) => { const f = x.f || x.g || ""; return HAND.has(x.h) || ST5.has(x.h) || TAB.test(f) && x.lvl >= 3 || ZAHL.test(f) && (x.lvl >= 3 || ST4.has(x.h)); };
// Die Antwort steht schon fast in der Frage oder die Frage ist reine Füllware: kommen gar nicht mehr
const verraten = new Set("1liv9a3 1vlacqr 9cmxlt 1q5gn79 bjqbq8 5dv4ld 9c48uo 5wo6sq jc50kp rpgmf7 nvnzw5 1gdydim a01bb2 40z6we sxzka3 qywe14 hxf8z4 1u91iiv 7p3gc9 1n9dnkf z12g3z tlxkxp cv54js 13875sk ww38vj asfqfe 1oot4z3 qbta50 1xlnd40".split(" "));
// Füllware ist ganz raus: „Auf welchem Kontinent liegt …?“, Tierklassen, Tierlaute, Englisch-Vokabeln und „In welchem Land steht …?“ (die Stadt-Variante bleibt)
const fuell = (x) => /^(i:)?(kontinent|tierklasse|tierlaut|uebersetzung-Englisch|wahrzeichen-land)$/.test(x.f || x.g || "") || /^Zu welcher Tierklasse|^Wie viele (Buchstaben|Silben) hat|^Auf welchem Kontinent liegt/.test(x.q);
module.exports = { nische, verraten, fuell };
