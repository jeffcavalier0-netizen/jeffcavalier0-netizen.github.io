// number, name, color. t = transparent (shown over copper). Families follow the hundreds digit.
const OPQ=`1010 Undercoat FFFFFE;1020 Titanium FDFDFD;1030 Foundation FDFDFD;1040 Quill FEFCF4;1050 Matt F2E9EA
1110 Pastel FDF8EA;1124 Cork F4F0D3;1125 Nut F9E59E;1140 Chamois E6B494;1150 Woodrow 9C6347;1170 Elk 634D3F;1175 Moca 6F4D44;1180 Briarwood 54493F;1190 Peat 43473F
1202 Off_White FCFDF5;1208 Cream FEFCED;1211 Candy FEFAE4;1224 Melon F3EC70;1225 Lemon FDF7B5;1237 Butter FAEC68;1238 Ivory FEF27F;1239 Mellow FAEE88;1240 Pine FDEF7A
1305 Pastel F7F9E7;1308 Lichen EDF1C4;1315 Willow AAD097;1319 Bitter BDCB69;1335 Pea ABC469;1345 Hunters 84AF60;1360 Jungle 658E5A;1380 Mistletoe 587851;1390 Alpine 4C5943
1405 Pastel F4FAF3;1410 Robin’s_Egg DEF2ED;1415 Sea_Foam A9DBD0;1420 Mint 87C5B9;1422 Aqua_Marine B4E0ED;1425 Sapphire 82C5D6;1430 Spruce 73B3A8;1440 Delft 7FB9C8;1465 Peacock 5A7091
1505 Pastel F7F9F8;1510 Ozone E0F2F5;1515 Horizon C4E8F4;1520 Calamine 97CAE6;1522 French 7FBFE0;1525 Aqua 73B2D8;1530 Twilight 72A7D0;1540 Wedgwood 6084AD;1560 Bluejay 53557A
1605 Isle F1F7FC;1608 Storm EEF3FA;1610 Sky C9E4F6;1615 Atlantic 97C6E8;1620 Daphne 6E8ABC;1645 Harvest 5279B8;1650 Yacht 4F609F;1660 Ultramarine 353F7C;1685 Cobalt 2E2F54
1705 Petal FDF7F6;1708 Pastel FBF0F1;1710 Tallow F9E9D0;1715 Clover EFCBDD;1720 Mauve B4ACCC;1745 Fox_Glove A79BBD;1750 Orchid CA7B9A;1760 Iris 8778A0;1780 Grape 524B73
1810 Buttercup FCF069;1820 Goldenrod FBE866;1830 Marigold F9CC66;1840 Sunset F39A5B;1850 Pumpkin FB6A2F;1860 Flame_Orange D75548;1870 Orient F74B3B;1880 Flame_Red E64348;1890 Victoria 773C41
1905 Pastel F8F9F6;1910 Pussywillow D6E8EA;1912 Nude FCFDF7;1915 Dove D6DFDA;1920 Stump 83AEC3;1940 Steel 72838A;1960 Blue 464C5C;1980 Bluish_Black 3B3E48;1995 Black 383B3A`;
const TRN=`2110 Wax FAF5C6;2115 Mars E9D267;2120 Otter E8E9C9;2130 Hazel B08655;2140 Russet D4B65F;2170 VanDyke 927B53;2190 Chestnut 4F433B
2210 Soft FEF7B6;2215 Egg FCEE70;2220 Chartreuse F9F486;2222 Flax ECE76C;2230 Lime E8E770
2305 Nile B0DEE0;2310 Peppermint 6DB16A;2320 Spring 63B292;2325 Gem 61A179;2335 Peacock 529534;2340 Glass 538A59;2350 Grass 62A162
2410 Copper 82C8CE;2420 Sea 65A9B6;2430 Beryl 61A7B2;2435 Turquoise 5A8F90
2510 Cascade 7DC6EC;2520 Aqua 5FA1D0;2530 Water 6193C9
2610 Sky BEDCF3;2615 Periwinkle A0B9DF;2620 Bonnet 899ED0;2625 Winter 8199CB;2650 Heron 7B9DC5;2660 Nitric 6174B0;2680 Prussian 6073AF
2715 Rose B4848A;2720 Harold 7F84B9;2740 Savor B987A3;2745 Passion 9B9ECF;2755 Concord 565081;2760 Mauve 3C394B;2780 Manganese 3D3B3B
2810 Geranium F2C2D1;2820 Pink F7DDE1;2825 China_Pink EBA1A3;2830 Orange_Red_Ruby F2B3C6;2835 Rose_Pink E56B74;2840 Manderin_Orange F39258;2850 Sunset_Orange E6614F;2880 Woodrow_Red D65B49
2910 Elan_Gray 8A9B8B;2915 Oil_Gray 37393A`;
const FAM=['white and clear','brown','yellow','green','blue green','greenish blue','blue','purple','pink, orange and red','gray and black'];
const parse=(s,t)=>s.trim().split(/[;\n]/).map(x=>{const [n,a,h]=x.trim().split(' ');return{n:+n,name:a.replace(/_/g,' '),hex:'#'+h.toLowerCase(),t,fam:n[1]=='9'?9:+n[1]}});
window.ENAMEL={opaque:parse(OPQ,0),transparent:parse(TRN,1),FAM};
window.ENAMEL.all=[...ENAMEL.opaque,...ENAMEL.transparent];
window.ENAMEL.by=n=>ENAMEL.all.find(c=>c.n==n);
window.inkOn=h=>{const f=i=>{let v=parseInt(h.slice(i,i+2),16)/255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};const L=.2126*f(1)+.7152*f(3)+.0722*f(5);return L>.24?'#101418':'#ffffff'};
// panel color: the enamel, a touch deeper when white text needs it
window.panelOf=h=>{if(inkOn(h)!='#ffffff')return h;let v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const L=()=>{const f=x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4};return .2126*f(v[0])+.7152*f(v[1])+.0722*f(v[2])};while(1.05/(L()+.05)<4.7)v=v.map(x=>x*.97);return'#'+v.map(x=>Math.round(x).toString(16).padStart(2,'0')).join('')};
// transparents as printed on our chart, over white, flux, silver and copper
window.OVER={2110:'faf5c6 e3c673 f9f2af b28e57',2115:'e9d267 c9a45e e9d46f b78454',2120:'e8e9c9 c9a95f b2965b 946d4c',2130:'b08655 927151 977a4f 735a4b',2140:'d4b65f ad7c55 d1b162 6a4b42',2170:'927b53 7a604a bc9a5b 54413c',2190:'4f433b 48413d 71463b 463e3b',2210:'fef7b6 f4d76c ebcd61 675947',2215:'fcee70 f5d36c f5d365 695e4c',2220:'f9f486 edc969 f5ee76 c7a85d',2222:'ece76c eac768 eeec7f bab563',2230:'e8e770 d3cf6e dbe370 aeb369',2910:'8a9b8b 68634a 96a794 576049',2915:'37393a 3b3d3b 393f3d 363938',2305:'b0dee0 8cbb91 b9e0e0 6ca27c',2310:'6db16a 679c63 7ebc79 71a665',2320:'63b292 578d5b 60aa76 5a8556',2325:'61a179 476148 5e9b6e 424f44',2335:'529534 527e3a 529534 495726',2340:'538a59 445f44 567f54 435241',2350:'62a162 496946 4e794e 3e473c',2410:'82c8ce 84b88d 82cbe2 5c9375',2420:'65a9b6 5e948b 65b2c8 405448',2430:'61a7b2 445650 455d5d 465843',2435:'5a8f90 383d3c 415b4d 383a3a',2510:'7dc6ec 6caec2 7cc6e9 5e90a4',2520:'5fa1d0 56869a 5e99c9 48725c',2530:'6193c9 51627f 689acb 393d48',2610:'bedcf3 83b2b2 cbe8f5 89aa97',2615:'a0b9df 8aa1ad bedae7 879ca6',2620:'899ed0 6879b5 8fb7e2 8cacbc',2625:'8199cb 8f9197 899cce 546175',2650:'7b9dc5 6779b4 576fa2 404052',2660:'6174b0 546da3 6173af 373a44',2680:'6073af 474566 6172ae 3e3e50',2715:'b4848a 895d4e 966471 ae8b61',2720:'7f84b9 9d9ba4 8a78a4 aa8788',2740:'b987a3 83544e 7b4e45 674a45',2745:'9b9ecf 898298 a386bc 4d4a5b',2755:'565081 3f404b 524c77 46445a',2760:'3c394b 53454c 543b52 4f4442',2780:'3d3b3b 393c37 493f3d 3c3a37',2810:'f2c2d1 e49179 f3c3bb 9d5449',2820:'f7dde1 eeab7e f9e3cf c55b49',2825:'eba1a3 ec8164 e9a8a1 b75648',2830:'f2b3c6 e77c59 f5c9a4 924e40',2835:'e56b74 c55a4c e97957 915549',2840:'f39258 ed8e58 d57451 e58054',2850:'e6614f dc5e4f ba5647 9e5147',2880:'d65b49 994e43 ac5040 bf5343'};
