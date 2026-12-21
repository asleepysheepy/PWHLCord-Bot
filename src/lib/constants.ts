export type Team = {
  id: string;
  name: string;
  code: string;
};

export const teams: Team[] = [
  { id: "1", name: "Boston Fleet", code: "BOS" },
  { id: "10", name: "Detroit Clutch", code: "DET" },
  { id: "11", name: "Hamilton Havoc", code: "HAM" },
  { id: "2", name: "Minnesota Frost", code: "MIN" },
  { id: "3", name: "Montréal Victoire", code: "MTL" },
  { id: "4", name: "New York Sirens", code: "NY" },
  { id: "5", name: "Ottawa Charge", code: "OTT" },
  { id: "13", name: "San Jose Sea Lions", code: "SJ" },
  { id: "8", name: "Seattle Torrent", code: "SEA" },
  { id: "6", name: "Toronto Sceptres", code: "TOR" },
  { id: "9", name: "Vancouver Goldeneyes", code: "VAN" },
  { id: "12", name: "Vegas Vanguards", code: "VGS" },
];

export const birthdayFeeds: Record<string, string> = {
  ALL: "All Teams",
  BOS: "Boston Fleet",
  DET: "Detroit Clutch",
  HAM: "Hamilton Havoc",
  MIN: "Minnesota Frost",
  MTL: "Montréal Victoire",
  NY: "New York Sirens",
  OTT: "Ottawa Charge",
  SJ: "San Jose Sea Lions",
  SEA: "Seattle Torrent",
  TOR: "Toronto Sceptres",
  VAN: "Vancouver Goldeneyes",
  VGS: "Vegas Vanguards",
};
