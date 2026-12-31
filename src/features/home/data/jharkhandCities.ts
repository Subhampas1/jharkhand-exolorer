export interface JharkhandCity {
  id: string;
  name: string;
  aliases?: string[];
  districtId: string;
  districtName: string;
  note: string;
}

/**
 * Major cities and notable towns across Jharkhand for rich search across
 * city names, alternate names (e.g. Daltonganj/Medininagar, Tatanagar/Jamshedpur),
 * and direct jump-off towns to nearby landmarks.
 */
export const JHARKHAND_CITIES: readonly JharkhandCity[] = [
  { id: 'ranchi', name: 'Ranchi', aliases: ['capital', 'city of waterfalls'], districtId: 'ranchi', districtName: 'Ranchi', note: 'State capital · Waterfalls, hills & museums' },
  { id: 'jamshedpur', name: 'Jamshedpur', aliases: ['tatanagar', 'tata', 'steel city', 'sakchi', 'bistupur', 'telco', 'mango'], districtId: 'east-singhbhum', districtName: 'East Singhbhum', note: 'Steel City · Jubilee Park, Dimna Lake & Dalma' },
  { id: 'dhanbad', name: 'Dhanbad', aliases: ['coal capital', 'jharia'], districtId: 'dhanbad', districtName: 'Dhanbad', note: 'Coal Capital · Maithon, Panchet & Topchanchi' },
  { id: 'bokaro-steel-city', name: 'Bokaro Steel City', aliases: ['bokaro', 'chas', 'bsl'], districtId: 'bokaro', districtName: 'Bokaro', note: 'Planned steel city · Parks, zoo & Luguburu' },
  { id: 'deoghar', name: 'Deoghar', aliases: ['baidyanath dham', 'baba dham', 'jasidih'], districtId: 'deoghar', districtName: 'Deoghar', note: 'Sacred pilgrimage city · Jyotirlinga & Trikut' },
  { id: 'hazaribagh', name: 'Hazaribagh', aliases: ['city of thousand gardens'], districtId: 'hazaribagh', districtName: 'Hazaribagh', note: 'Plateau town · Lakes, Canary Hill & wildlife' },
  { id: 'giridih', name: 'Giridih', aliases: ['isri', 'parasnath'], districtId: 'giridih', districtName: 'Giridih', note: 'Gateway to Shikharji, Usri Falls & Khandoli' },
  { id: 'dumka', name: 'Dumka', aliases: ['basukinath'], districtId: 'dumka', districtName: 'Dumka', note: 'Santhal Pargana hub · Maluti & Massanjore' },
  { id: 'medininagar', name: 'Medininagar', aliases: ['daltonganj'], districtId: 'palamu', districtName: 'Palamu', note: 'Palamu headquarters · Forts & Betla corridor' },
  { id: 'chaibasa', name: 'Chaibasa', aliases: ['noamundi', 'barbil'], districtId: 'west-singhbhum', districtName: 'West Singhbhum', note: 'Gateway to Saranda Forest & Hirni Falls' },
  { id: 'ramgarh', name: 'Ramgarh', aliases: ['ramgarh cantt', 'rajrappa'], districtId: 'ramgarh', districtName: 'Ramgarh', note: 'Patratu Valley & Rajrappa Chhinnamasta' },
  { id: 'patratu', name: 'Patratu', aliases: ['ptps'], districtId: 'ramgarh', districtName: 'Ramgarh', note: 'Scenic valley ghat & expansive reservoir' },
  { id: 'phusro', name: 'Phusro', aliases: ['bermo', 'gomia'], districtId: 'bokaro', districtName: 'Bokaro', note: 'Damodar valley town near Luguburu Ghantabari' },
  { id: 'adityapur', name: 'Adityapur', aliases: ['gamharia'], districtId: 'seraikela-kharsawan', districtName: 'Seraikela Kharsawan', note: 'Twin town to Jamshedpur across Kharkai' },
  { id: 'seraikela', name: 'Seraikela', aliases: ['chandil', 'kharsawan'], districtId: 'seraikela-kharsawan', districtName: 'Seraikela Kharsawan', note: 'Royal heritage town & Chhau dance heartland' },
  { id: 'chakradharpur', name: 'Chakradharpur', aliases: ['ckp'], districtId: 'west-singhbhum', districtName: 'West Singhbhum', note: 'Rail junction near Hirni Falls & forests' },
  { id: 'madhupur', name: 'Madhupur', districtId: 'deoghar', districtName: 'Deoghar', note: 'Historic hill-air town in Deoghar district' },
  { id: 'sahibganj', name: 'Sahibganj', aliases: ['rajmahal', 'udhwa'], districtId: 'sahibganj', districtName: 'Sahibganj', note: 'Ganga riverfront, Teliagarhi Fort & wetlands' },
  { id: 'pakur', name: 'Pakur', aliases: ['pakaur'], districtId: 'pakur', districtName: 'Pakur', note: 'Eastern border town · Martello Tower heritage' },
  { id: 'godda', name: 'Godda', aliases: ['mahagama'], districtId: 'godda', districtName: 'Godda', note: 'Santhal Pargana town · Sundar Dam' },
  { id: 'jamtara', name: 'Jamtara', aliases: ['mihijam'], districtId: 'jamtara', districtName: 'Jamtara', note: 'Ajay river basin & Ladhna Dam' },
  { id: 'koderma', name: 'Koderma', aliases: ['jhumri telaiya', 'jhumri tilaiya', 'tilaiya'], districtId: 'koderma', districtName: 'Koderma', note: 'Mica belt · Tilaiya Dam & Dhwajadhari Hill' },
  { id: 'chatra', name: 'Chatra', aliases: ['itkhori', 'hunterganj'], districtId: 'chatra', districtName: 'Chatra', note: 'Bhadrakali, Kauleshwari & Lawalong forests' },
  { id: 'garhwa', name: 'Garhwa', aliases: ['nagar untari'], districtId: 'garhwa', districtName: 'Garhwa', note: 'Western Jharkhand hills & Sukhdehdari Falls' },
  { id: 'latehar', name: 'Latehar', aliases: ['barwadih', 'mahuadanr'], districtId: 'latehar', districtName: 'Latehar', note: 'Netarhat, Lodh Falls & Betla Tiger Reserve' },
  { id: 'netarhat', name: 'Netarhat', aliases: ['queen of chotanagpur'], districtId: 'latehar', districtName: 'Latehar', note: 'Hill station · Sunrise, pine forests & cascades' },
  { id: 'khunti', name: 'Khunti', aliases: ['torpa', 'ulihatu'], districtId: 'khunti', districtName: 'Khunti', note: 'Panchghagh Falls & Birsa Munda heritage' },
  { id: 'gumla', name: 'Gumla', aliases: ['ghaghra', 'palkot', 'anjan'], districtId: 'gumla', districtName: 'Gumla', note: 'Navratangarh, Sadni Falls & Anjan Dham' },
  { id: 'lohardaga', name: 'Lohardaga', aliases: ['kuru'], districtId: 'lohardaga', districtName: 'Lohardaga', note: 'Bauxite plateau ridges & Kanti Falls' },
  { id: 'simdega', name: 'Simdega', aliases: ['kolebira'], districtId: 'simdega', districtName: 'Simdega', note: 'Ramrekha Dham & Kelaghagh Dam' },
  { id: 'bundu', name: 'Bundu', aliases: ['tamar', 'taimara'], districtId: 'ranchi', districtName: 'Ranchi', note: 'Gateway to Sun Temple, Dassam & Deori' },
  { id: 'ormanjhi', name: 'Ormanjhi', aliases: ['kanke'], districtId: 'ranchi', districtName: 'Ranchi', note: 'Birsa Jaivik Udyan & highland lakes' },
  { id: 'mccluskieganj', name: 'McCluskieganj', aliases: ['khalari'], districtId: 'ranchi', districtName: 'Ranchi', note: 'Anglo-Indian bungalow hill hamlet' },
  { id: 'kiriburu', name: 'Kiriburu', aliases: ['meghahatuburu', 'gua'], districtId: 'west-singhbhum', districtName: 'West Singhbhum', note: 'Misty iron-ore ridge above Saranda Forest' },
];
