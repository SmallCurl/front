/**
 * Extra fields for the public team directory (not provided by the ForcAD API).
 * Key entries by ForcAD team `id` (same as scoreboard / vulnbox team_id).
 *
 * Example:
 *   1: {
 *     name: 'Example Squad',
 *     university: 'University of Example',
 *     members: ['Ada Lovelace', 'Alan Turing'],
 *   },
 */
export interface ITeamDirectoryMeta {
  name: string;
  university: string;
  members: string[];
  /** Optional override when gameserver IP is not set yet */
  ip?: string;
}

export const TEAM_DIRECTORY_META: Partial<Record<number, ITeamDirectoryMeta>> = {
  1: {
    name: 'C0UGH1NGB4BY',
    university: 'Asia Pacific University',
    members: [
      'Hong Rui Yi',
      'Chai Cheng Xun',
      'Lee Kuang Weng',
      'Ruhan Aidan Amaradasa'
    ],
  },
  
  2: {
    name: 'Bob',
    university: 'Asia Pacific University',
    members: [
      'Eric Hendryani',
      'Wong Wan Yin',
      'Teh Yu Xuan',
      'Koh Tom Han'
    ],
  },
  
  3: {
    name: 'please hire us',
    university: 'Unikl MIIT',
    members: [
      'Akmal Aliff bin Aris Affendi',
      'Haziq ‘Izzuddin bin Mohd Shukri',
      'Muhammad Lukman Al-Hakim bin Azri',
      'Muhammad Afiq bin Md Fahmi'
    ],
  },
  
  4: {
    name: 'wmss_2.0',
    university: 'Asia Pacific University',
    members: [
      'Ong Zi Xuan',
      'Tan Sin Hong',
      'Dang Ming Yao',
      'Jerrell Su Ming Jie'
    ],
  },
  
  5: {
    name: 'EpicFortniteNeighbours',
    university: 'Universiti Tenaga Nasional',
    members: [
      'Danish Furqon Bin Fauzan',
      'Ahmad Marzuki Bin Azman',
      'Muhammad Azeem Bin Abdullah @ Abdul Basir',
      'Muhammad Syahmi Bin Zulkarnain'
    ],
  },
  
  6: {
    name: 'Humblebee',
    university: 'German-Malaysian Institute',
    members: [
      'Raja Muhammad Haiqal Shah Bin Raja Muzairil Shah',
      'Muhammad Adam Riezqie Bin Ali Hiraham',
      'MUHAMMAD EZEKIEL MUKHRIZ BIN AHMAD FITRY',
      'Muhammad Aabas Bin Md Suji'
    ],
  },
  
  7: {
    name: '6ix7even',
    university: 'German-Malaysian Institute',
    members: [
      'MUHAMMAD IRFAN BIN MOHD SHAHRIZAN',
      'WAN MUHAMAD HAZIQ BIN WAN MUHAMAT MAHADIR',
      'MUHAMMAD IDRIS HARIS BIN AHMAD RITAUDIN',
      'ALISA JASMINE AINUL AZREEN'
    ],
  },
  
  8: {
    name: 'pwnyH4wkTu4h',
    university: 'University Kuala Lumpur Malaysian Institute of Information Technology',
    members: [
      'MUHAMMAD NUZHMI ASYRAF BIN ROZALI',
      'NUR HUSNA BINTI MOHAMED DIN',
      'MOHAMAD IKMAL HAFIZI BIN MOHD AMIR',
      'MOHAMAD HAZIQ BIN OSMAN'
    ],
  },
  
  9: {
    name: 'BabyVX',
    university: 'Asia Pacific University',
    members: [
      'Ku Min Tzi',
      'Tan Jie Sheng',
      'Wong Yong Sin',
      'Elvin Chin Yen Koon'
    ],
  },
  
  10: {
    name: 'hajimi',
    university: 'Asia Pacific University',
    members: [
      'Tong Yi Xin',
      'Chew Wei Han',
      'Ding Chong Sheng',
      'Foo Guo Kai'
    ],
  },
  
  11: {
    name: 'hehe i play ctf',
    university: 'UNIVERSITI TENAGA NASIONAL',
    members: [
      'MUHAMMAD AIMAN BIN SAM ZULKERNIAN',
      'SYIHAB DHIAULHAQ BIN MOHD KHAIRIL SHAHRIZAL',
      'MUHAMMAD ZAIM BIN ROMZEE',
      'MUHAMMAD ZAKHWAN BIN SHAMSUL ANUAR'
    ],
  },
  
  12: {
    name: 'Sigma',
    university: 'Asia Pacific University of Technology & Innovation (APU)',
    members: [
      'Ong Ping Xiang',
      'Kishanlal Panicker',
      'MANDEV SINGH PHANDAL A/L BALVINDAR SINGH',
      'DINEESH MAHENDRAN'
    ],
  },
  
  13: {
    name: 'Ais Cendol',
    university: 'Asia Pacific University',
    members: [
      'Aldo Lim Saputra',
      'Hansen Nicholas Can',
      'Darren Elsington'
    ],
  },
  
  14: {
    name: 'TH3B4BY1NT3RN',
    university: 'UNIVERSITI TENAGA NASIONAL',
    members: [
      'MUHAMAD AMIRUL BIN MOHD HAMIDI',
      'Megat Muhammad Fawwaz Bin Megat Ezzat Fahmy',
      'NIK MUHAMMAD DANISH HAKIM BIN NIK KOB',
      'MUHAMMAD AMIR RAFIQ BIN RAHMAT'
    ],
  },
  
  15: {
    name: '4BR@1NCE||$',
    university: 'Universiti Teknologi MARA (UiTM)',
    members: [
      'Zabir Asnawi Zailani',
      'Nurul Najihah binti Sharudin',
      'Nur Batrisyia Binti Noor Akashah',
      'RAZLAN BIN RAMLI'
    ],
  },
};
