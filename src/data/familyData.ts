export interface FamilyMember {
  id: string;
  name: string;
  title?: string;
  relationship: string;
  generation: number;
  branchId: string;
  branchName: string;
  spouseId?: string;
  spouseName?: string;
  parentIds?: string[];
  childrenIds?: string[];
  note?: string;
  photoUrl?: string;
}

export interface FamilyBranch {
  id: string;
  title: string;
  subtitle: string;
  stamp: string;
  accent: string;
  headId: string;
  spouseId: string;
  memberCount: number;
}

export const FAMILY_TITLE = "Kalavoor Family Tree";

export const FAMILY_BRANCHES: FamilyBranch[] = [
  {
    "id": "nanikutty-amma",
    "title": "Nanikutty Amma",
    "subtitle": "Grand Ma Sister",
    "stamp": "GRAND MA SISTER",
    "accent": "#c97b63",
    "headId": "nanikutty-amma-nanikutty-amma",
    "spouseId": "nanikutty-amma-kesava-kurup",
    "memberCount": 31
  },
  {
    "id": "janaki-amma",
    "title": "Janaki Amma",
    "subtitle": "1st Daughter",
    "stamp": "1ST DAUGHTER",
    "accent": "#6d8b9c",
    "headId": "janaki-amma-janaki-amma",
    "spouseId": "janaki-amma-padmanabha-pillai",
    "memberCount": 34
  },
  {
    "id": "saraswathi-amma",
    "title": "Saraswathi Amma",
    "subtitle": "2nd Daughter",
    "stamp": "2ND DAUGHTER",
    "accent": "#8d9b72",
    "headId": "saraswathi-amma-saraswathi-amma",
    "spouseId": "saraswathi-amma-pg-bhaskara-kurup",
    "memberCount": 36
  },
  {
    "id": "leela-amma",
    "title": "Leela Amma",
    "subtitle": "3rd Daughter",
    "stamp": "3RD DAUGHTER",
    "accent": "#b08968",
    "headId": "leela-amma-leela-amma",
    "spouseId": "leela-amma-raghava-panicker",
    "memberCount": 12
  },
  {
    "id": "n-ramachandran-nair",
    "title": "N Ramachandran Nair",
    "subtitle": "4th Son",
    "stamp": "4TH SON",
    "accent": "#7b6d8d",
    "headId": "n-ramachandran-nair-n-ramachandran-nair",
    "spouseId": "n-ramachandran-nair-sakuntala",
    "memberCount": 8
  },
  {
    "id": "radhakrishna-pillai",
    "title": "Radhakrishna Pillai",
    "subtitle": "5th Son",
    "stamp": "5TH SON",
    "accent": "#a4716a",
    "headId": "radhakrishna-pillai-radhakrishna-pillai",
    "spouseId": "radhakrishna-pillai-umayamma",
    "memberCount": 16
  }
];

export const FAMILY_MEMBERS: FamilyMember[] = [
  {
    "id": "rama-kurup",
    "name": "Rama Kurup",
    "title": "Appupan",
    "relationship": "Appupan",
    "generation": 1,
    "spouseId": "meenakshi-amma",
    "spouseName": "Meenakshi Amma (Ammuma)",
    "branchId": "root",
    "branchName": "Kalavoor (Alleppey)",
    "childrenIds": [
      "janaki-amma-janaki-amma",
      "saraswathi-amma-saraswathi-amma",
      "leela-amma-leela-amma",
      "n-ramachandran-nair-n-ramachandran-nair",
      "radhakrishna-pillai-radhakrishna-pillai"
    ],
    "note": "Appupan \u00b7 Root of the Kalavoor Family Tree"
  },
  {
    "id": "meenakshi-amma",
    "name": "Meenakshi Amma",
    "title": "Ammuma",
    "relationship": "Ammuma",
    "generation": 1,
    "spouseId": "rama-kurup",
    "spouseName": "Rama Kurup (Appupan)",
    "branchId": "root",
    "branchName": "Kalavoor (Alleppey)",
    "childrenIds": [
      "janaki-amma-janaki-amma",
      "saraswathi-amma-saraswathi-amma",
      "leela-amma-leela-amma",
      "n-ramachandran-nair-n-ramachandran-nair",
      "radhakrishna-pillai-radhakrishna-pillai"
    ],
    "note": "Ammuma \u00b7 Root of the Kalavoor Family Tree"
  },
  {
    "id": "nanikutty-amma-nanikutty-amma",
    "name": "Nanikutty Amma",
    "relationship": "Sister of Meenakshi Amma (Ammuma)",
    "generation": 2,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [],
    "childrenIds": [
      "nanikutty-amma-sivan-kutty",
      "nanikutty-amma-n-sasidharan",
      "nanikutty-amma-mini"
    ],
    "note": "Nanikutty Amma (Grand Ma Sister)",
    "spouseId": "nanikutty-amma-kesava-kurup",
    "spouseName": "Kesava Kurup"
  },
  {
    "id": "nanikutty-amma-kesava-kurup",
    "name": "Kesava Kurup",
    "relationship": "Husband of Nanikutty Amma",
    "generation": 2,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "spouseId": "nanikutty-amma-nanikutty-amma",
    "spouseName": "Nanikutty Amma",
    "parentIds": [],
    "childrenIds": [
      "nanikutty-amma-sivan-kutty",
      "nanikutty-amma-n-sasidharan",
      "nanikutty-amma-mini"
    ],
    "note": "Kesava Kurup (H/o Nanikutty Amma)"
  },
  {
    "id": "nanikutty-amma-sivan-kutty",
    "name": "Sivan Kutty",
    "relationship": "Son of Nanikutty Amma & Kesava Kurup",
    "generation": 3,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-nanikutty-amma",
      "nanikutty-amma-kesava-kurup"
    ],
    "childrenIds": [
      "nanikutty-amma-sunil",
      "nanikutty-amma-sujatha"
    ],
    "note": "Sivan Kutty (S/o Nani Kutti Amma)",
    "spouseId": "nanikutty-amma-usha",
    "spouseName": "Usha"
  },
  {
    "id": "nanikutty-amma-usha",
    "name": "Usha",
    "relationship": "Wife of Sivan Kutty",
    "generation": 3,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "spouseId": "nanikutty-amma-sivan-kutty",
    "spouseName": "Sivan Kutty",
    "parentIds": [],
    "childrenIds": [
      "nanikutty-amma-sunil",
      "nanikutty-amma-sujatha"
    ],
    "note": "Usha (W/o Shivan Kutty)"
  },
  {
    "id": "nanikutty-amma-sunil",
    "name": "Sunil",
    "relationship": "Son of Sivan Kutty & Usha",
    "generation": 4,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-sivan-kutty",
      "nanikutty-amma-usha"
    ],
    "childrenIds": [
      "nanikutty-amma-dhruv",
      "nanikutty-amma-arjun"
    ],
    "note": "Sunil (S/o SK)",
    "spouseId": "nanikutty-amma-prajina",
    "spouseName": "Prajina"
  },
  {
    "id": "nanikutty-amma-prajina",
    "name": "Prajina",
    "relationship": "Wife of Sunil",
    "generation": 4,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "spouseId": "nanikutty-amma-sunil",
    "spouseName": "Sunil",
    "parentIds": [],
    "childrenIds": [
      "nanikutty-amma-dhruv",
      "nanikutty-amma-arjun"
    ],
    "note": "Prajina (W/o Sunil)"
  },
  {
    "id": "nanikutty-amma-dhruv",
    "name": "Dhruv",
    "relationship": "Son of Prajina & Sunil",
    "generation": 5,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-prajina",
      "nanikutty-amma-sunil"
    ],
    "childrenIds": [],
    "note": "Dhruv (Son of S&P)"
  },
  {
    "id": "nanikutty-amma-arjun",
    "name": "Arjun",
    "relationship": "Son of Prajina & Sunil",
    "generation": 5,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-prajina",
      "nanikutty-amma-sunil"
    ],
    "childrenIds": [],
    "note": "Arjun (Son of S&P)"
  },
  {
    "id": "nanikutty-amma-sujatha",
    "name": "Sujatha",
    "relationship": "Daughter of Usha & Sivan Kutty",
    "generation": 4,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-usha",
      "nanikutty-amma-sivan-kutty"
    ],
    "childrenIds": [
      "nanikutty-amma-nidhi"
    ],
    "note": "Sujatha (D/o S&U)",
    "spouseId": "nanikutty-amma-hemanth",
    "spouseName": "Hemanth"
  },
  {
    "id": "nanikutty-amma-hemanth",
    "name": "Hemanth",
    "relationship": "Husband of Sujatha",
    "generation": 4,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "spouseId": "nanikutty-amma-sujatha",
    "spouseName": "Sujatha",
    "parentIds": [],
    "childrenIds": [
      "nanikutty-amma-nidhi"
    ],
    "note": "Hemanth (H/o Suja)"
  },
  {
    "id": "nanikutty-amma-nidhi",
    "name": "Nidhi",
    "relationship": "Daughter of Hemanth & Sujatha",
    "generation": 5,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-hemanth",
      "nanikutty-amma-sujatha"
    ],
    "childrenIds": [],
    "note": "Nidhi (D/o S&H)"
  },
  {
    "id": "nanikutty-amma-n-sasidharan",
    "name": "N Sasidharan",
    "relationship": "Son of Nanikutty Amma & Kesava Kurup",
    "generation": 3,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-nanikutty-amma",
      "nanikutty-amma-kesava-kurup"
    ],
    "childrenIds": [
      "nanikutty-amma-abhilash",
      "nanikutty-amma-arathi"
    ],
    "note": "N Sasidharan (S/o Nani Kutti Amma)",
    "spouseId": "nanikutty-amma-maya",
    "spouseName": "Maya"
  },
  {
    "id": "nanikutty-amma-maya",
    "name": "Maya",
    "relationship": "Wife of N Sasidharan",
    "generation": 3,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "spouseId": "nanikutty-amma-n-sasidharan",
    "spouseName": "N Sasidharan",
    "parentIds": [],
    "childrenIds": [
      "nanikutty-amma-abhilash",
      "nanikutty-amma-arathi"
    ],
    "note": "Maya (W/o Sasidharan)"
  },
  {
    "id": "nanikutty-amma-abhilash",
    "name": "Abhilash",
    "relationship": "Son of Maya & N Sasidharan",
    "generation": 4,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-maya",
      "nanikutty-amma-n-sasidharan"
    ],
    "childrenIds": [
      "nanikutty-amma-athithi",
      "nanikutty-amma-janica"
    ],
    "note": "Abhilash (S/o S&M)",
    "spouseId": "nanikutty-amma-veena",
    "spouseName": "Veena"
  },
  {
    "id": "nanikutty-amma-veena",
    "name": "Veena",
    "relationship": "Wife of Abhilash",
    "generation": 4,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "spouseId": "nanikutty-amma-abhilash",
    "spouseName": "Abhilash",
    "parentIds": [],
    "childrenIds": [
      "nanikutty-amma-athithi",
      "nanikutty-amma-janica"
    ],
    "note": "Veena (W/o Abhilash)"
  },
  {
    "id": "nanikutty-amma-athithi",
    "name": "Athithi",
    "relationship": "Daughter of Veena & Abhilash",
    "generation": 5,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-veena",
      "nanikutty-amma-abhilash"
    ],
    "childrenIds": [],
    "note": "Athithi (D/o A&V)"
  },
  {
    "id": "nanikutty-amma-janica",
    "name": "Janica",
    "relationship": "Daughter of Veena & Abhilash",
    "generation": 5,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-veena",
      "nanikutty-amma-abhilash"
    ],
    "childrenIds": [],
    "note": "Janica (D/o A&V)"
  },
  {
    "id": "nanikutty-amma-arathi",
    "name": "Arathi",
    "relationship": "Daughter of Maya & N Sasidharan",
    "generation": 4,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-maya",
      "nanikutty-amma-n-sasidharan"
    ],
    "childrenIds": [
      "nanikutty-amma-pranav",
      "nanikutty-amma-prithvik"
    ],
    "note": "Arathi (D/o S&M)",
    "spouseId": "nanikutty-amma-prajith",
    "spouseName": "Prajith"
  },
  {
    "id": "nanikutty-amma-prajith",
    "name": "Prajith",
    "relationship": "Husband of Arathi",
    "generation": 4,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "spouseId": "nanikutty-amma-arathi",
    "spouseName": "Arathi",
    "parentIds": [],
    "childrenIds": [
      "nanikutty-amma-pranav",
      "nanikutty-amma-prithvik"
    ],
    "note": "Prajith (H/o Arathi)"
  },
  {
    "id": "nanikutty-amma-pranav",
    "name": "Pranav",
    "relationship": "Son of Prajith & Arathi",
    "generation": 5,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-prajith",
      "nanikutty-amma-arathi"
    ],
    "childrenIds": [],
    "note": "Pranav (S/o A&P)"
  },
  {
    "id": "nanikutty-amma-prithvik",
    "name": "Prithvik",
    "relationship": "Son of Prajith & Arathi",
    "generation": 5,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-prajith",
      "nanikutty-amma-arathi"
    ],
    "childrenIds": [],
    "note": "Prithvik (S/o A&P)"
  },
  {
    "id": "nanikutty-amma-mini",
    "name": "Mini",
    "relationship": "Daughter of Nanikutty Amma & Kesava Kurup",
    "generation": 3,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-nanikutty-amma",
      "nanikutty-amma-kesava-kurup"
    ],
    "childrenIds": [
      "nanikutty-amma-akhilesh",
      "nanikutty-amma-anuja"
    ],
    "note": "Mini (D/o Nanikutty Amma)",
    "spouseId": "nanikutty-amma-vijayan",
    "spouseName": "Vijayan"
  },
  {
    "id": "nanikutty-amma-vijayan",
    "name": "Vijayan",
    "relationship": "Husband of Mini",
    "generation": 3,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "spouseId": "nanikutty-amma-mini",
    "spouseName": "Mini",
    "parentIds": [],
    "childrenIds": [
      "nanikutty-amma-akhilesh",
      "nanikutty-amma-anuja"
    ],
    "note": "Vijayan (H/o Mini)"
  },
  {
    "id": "nanikutty-amma-akhilesh",
    "name": "Akhilesh",
    "relationship": "Son of Vijayan & Mini",
    "generation": 4,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-vijayan",
      "nanikutty-amma-mini"
    ],
    "childrenIds": [
      "nanikutty-amma-dhanvi",
      "nanikutty-amma-darshika"
    ],
    "note": "Akhilesh (S/o M&V)",
    "spouseId": "nanikutty-amma-sharanya",
    "spouseName": "Sharanya"
  },
  {
    "id": "nanikutty-amma-sharanya",
    "name": "Sharanya",
    "relationship": "Wife of Akhilesh",
    "generation": 4,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "spouseId": "nanikutty-amma-akhilesh",
    "spouseName": "Akhilesh",
    "parentIds": [],
    "childrenIds": [
      "nanikutty-amma-dhanvi",
      "nanikutty-amma-darshika"
    ],
    "note": "Sharanya (W/o Akhilesh)"
  },
  {
    "id": "nanikutty-amma-dhanvi",
    "name": "Dhanvi",
    "relationship": "Daughter of Sharanya & Akhilesh",
    "generation": 5,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-sharanya",
      "nanikutty-amma-akhilesh"
    ],
    "childrenIds": [],
    "note": "Dhanvi (D/o A&S)"
  },
  {
    "id": "nanikutty-amma-darshika",
    "name": "Darshika",
    "relationship": "Daughter of Sharanya & Akhilesh",
    "generation": 5,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-sharanya",
      "nanikutty-amma-akhilesh"
    ],
    "childrenIds": [],
    "note": "Darshika (D/o A&S)"
  },
  {
    "id": "nanikutty-amma-anuja",
    "name": "Anuja",
    "relationship": "Daughter of Vijayan & Mini",
    "generation": 4,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-vijayan",
      "nanikutty-amma-mini"
    ],
    "childrenIds": [
      "nanikutty-amma-adwaith",
      "nanikutty-amma-adwik"
    ],
    "note": "Anuja (D/o M&V)",
    "spouseId": "nanikutty-amma-rateesh",
    "spouseName": "Rateesh"
  },
  {
    "id": "nanikutty-amma-rateesh",
    "name": "Rateesh",
    "relationship": "Husband of Anuja",
    "generation": 4,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "spouseId": "nanikutty-amma-anuja",
    "spouseName": "Anuja",
    "parentIds": [],
    "childrenIds": [
      "nanikutty-amma-adwaith",
      "nanikutty-amma-adwik"
    ],
    "note": "Rateesh (H/o Anuja)"
  },
  {
    "id": "nanikutty-amma-adwaith",
    "name": "Adwaith",
    "relationship": "Son of Rateesh & Anuja",
    "generation": 5,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-rateesh",
      "nanikutty-amma-anuja"
    ],
    "childrenIds": [],
    "note": "Adwaith (S/o A&R)"
  },
  {
    "id": "nanikutty-amma-adwik",
    "name": "Adwik",
    "relationship": "Son of Rateesh & Anuja",
    "generation": 5,
    "branchId": "nanikutty-amma",
    "branchName": "Nanikutty Amma",
    "parentIds": [
      "nanikutty-amma-rateesh",
      "nanikutty-amma-anuja"
    ],
    "childrenIds": [],
    "note": "Adwik (S/o A&R)"
  },
  {
    "id": "janaki-amma-janaki-amma",
    "name": "Janaki Amma",
    "relationship": "1st Daughter of Rama Kurup & Meenakshi Amma",
    "generation": 2,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "rama-kurup",
      "meenakshi-amma"
    ],
    "childrenIds": [
      "janaki-amma-sreedevi-amma",
      "janaki-amma-radhamani-amma",
      "janaki-amma-mohanan-nair"
    ],
    "note": "Janaki Amma 1st Daughter",
    "spouseId": "janaki-amma-padmanabha-pillai",
    "spouseName": "Padmanabha Pillai"
  },
  {
    "id": "janaki-amma-padmanabha-pillai",
    "name": "Padmanabha Pillai",
    "relationship": "Husband of Janaki Amma",
    "generation": 2,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "spouseId": "janaki-amma-janaki-amma",
    "spouseName": "Janaki Amma",
    "parentIds": [],
    "childrenIds": [
      "janaki-amma-sreedevi-amma",
      "janaki-amma-radhamani-amma",
      "janaki-amma-mohanan-nair"
    ],
    "note": "Padmanabha Pillai (H/o Janaki Amma)"
  },
  {
    "id": "janaki-amma-sreedevi-amma",
    "name": "Sreedevi Amma",
    "relationship": "Daughter of Janaki Amma & Padmanabha Pillai",
    "generation": 3,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-janaki-amma",
      "janaki-amma-padmanabha-pillai"
    ],
    "childrenIds": [
      "janaki-amma-rajasree",
      "janaki-amma-babu-raj"
    ],
    "note": "Sreedevi Amma (D/o Janna Amma)",
    "spouseId": "janaki-amma-vishwanathan-nair",
    "spouseName": "Vishwanathan Nair"
  },
  {
    "id": "janaki-amma-vishwanathan-nair",
    "name": "Vishwanathan Nair",
    "relationship": "Husband of Sreedevi Amma",
    "generation": 3,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "spouseId": "janaki-amma-sreedevi-amma",
    "spouseName": "Sreedevi Amma",
    "parentIds": [],
    "childrenIds": [
      "janaki-amma-rajasree",
      "janaki-amma-babu-raj"
    ],
    "note": "Vishwanathan Nair (H/o Sreedevi)"
  },
  {
    "id": "janaki-amma-rajasree",
    "name": "Rajasree",
    "relationship": "Daughter of Vishwanathan Nair & Sreedevi Amma",
    "generation": 4,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-vishwanathan-nair",
      "janaki-amma-sreedevi-amma"
    ],
    "childrenIds": [
      "janaki-amma-neeraj",
      "janaki-amma-needhin"
    ],
    "note": "Rajasree (D/o S&V)",
    "spouseId": "janaki-amma-nanda-kumar",
    "spouseName": "Nanda Kumar"
  },
  {
    "id": "janaki-amma-nanda-kumar",
    "name": "Nanda Kumar",
    "relationship": "Husband of Rajasree",
    "generation": 4,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "spouseId": "janaki-amma-rajasree",
    "spouseName": "Rajasree",
    "parentIds": [],
    "childrenIds": [
      "janaki-amma-neeraj",
      "janaki-amma-needhin"
    ],
    "note": "Nanda Kumar (H/o Rajasree)"
  },
  {
    "id": "janaki-amma-neeraj",
    "name": "Neeraj",
    "relationship": "Son of Nanda Kumar & Rajasree",
    "generation": 5,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-nanda-kumar",
      "janaki-amma-rajasree"
    ],
    "childrenIds": [
      "janaki-amma-viharika",
      "janaki-amma-anamika"
    ],
    "note": "Neeraj (S/o R&N)",
    "spouseId": "janaki-amma-ashwathi",
    "spouseName": "Ashwathi"
  },
  {
    "id": "janaki-amma-ashwathi",
    "name": "Ashwathi",
    "relationship": "Wife of Neeraj",
    "generation": 5,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "spouseId": "janaki-amma-neeraj",
    "spouseName": "Neeraj",
    "parentIds": [],
    "childrenIds": [
      "janaki-amma-viharika",
      "janaki-amma-anamika"
    ],
    "note": "Ashwathi (W/o Ne)"
  },
  {
    "id": "janaki-amma-viharika",
    "name": "Viharika",
    "relationship": "Daughter of Ashwathi & Neeraj",
    "generation": 6,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-ashwathi",
      "janaki-amma-neeraj"
    ],
    "childrenIds": [],
    "note": "Viharika (D/o N&A)"
  },
  {
    "id": "janaki-amma-anamika",
    "name": "Anamika",
    "relationship": "Daughter of Ashwathi & Neeraj",
    "generation": 6,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-ashwathi",
      "janaki-amma-neeraj"
    ],
    "childrenIds": [],
    "note": "Anamika (D/o N&A)"
  },
  {
    "id": "janaki-amma-needhin",
    "name": "Needhin",
    "relationship": "Son of Nanda Kumar & Rajasree",
    "generation": 5,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-nanda-kumar",
      "janaki-amma-rajasree"
    ],
    "childrenIds": [],
    "note": "Needhin (S/o R&N)",
    "spouseId": "janaki-amma-parvathy",
    "spouseName": "Parvathy"
  },
  {
    "id": "janaki-amma-parvathy",
    "name": "Parvathy",
    "relationship": "Wife of Needhin",
    "generation": 5,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "spouseId": "janaki-amma-needhin",
    "spouseName": "Needhin",
    "parentIds": [],
    "childrenIds": [],
    "note": "Parvathy (W/o N)"
  },
  {
    "id": "janaki-amma-babu-raj",
    "name": "Babu Raj",
    "relationship": "Son of Vishwanathan Nair & Sreedevi Amma",
    "generation": 4,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-vishwanathan-nair",
      "janaki-amma-sreedevi-amma"
    ],
    "childrenIds": [
      "janaki-amma-suraj"
    ],
    "note": "Babu Raj (S/o S&V)",
    "spouseId": "janaki-amma-sudha",
    "spouseName": "Sudha"
  },
  {
    "id": "janaki-amma-sudha",
    "name": "Sudha",
    "relationship": "Wife of Babu Raj",
    "generation": 4,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "spouseId": "janaki-amma-babu-raj",
    "spouseName": "Babu Raj",
    "parentIds": [],
    "childrenIds": [
      "janaki-amma-suraj"
    ],
    "note": "Sudha (W/o Rajan)"
  },
  {
    "id": "janaki-amma-suraj",
    "name": "Suraj",
    "relationship": "Son of Sudha & Babu Raj",
    "generation": 5,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-sudha",
      "janaki-amma-babu-raj"
    ],
    "childrenIds": [],
    "note": "Suraj (S/o S&R)"
  },
  {
    "id": "janaki-amma-radhamani-amma",
    "name": "Radhamani Amma",
    "relationship": "Daughter of Janaki Amma & Padmanabha Pillai",
    "generation": 3,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-janaki-amma",
      "janaki-amma-padmanabha-pillai"
    ],
    "childrenIds": [
      "janaki-amma-jayashree",
      "janaki-amma-sreekala"
    ],
    "note": "Radhamani Amma (D/o Janaki Amma)",
    "spouseId": "janaki-amma-aravindaksha-menon",
    "spouseName": "Aravindaksha Menon"
  },
  {
    "id": "janaki-amma-aravindaksha-menon",
    "name": "Aravindaksha Menon",
    "relationship": "Husband of Radhamani Amma",
    "generation": 3,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "spouseId": "janaki-amma-radhamani-amma",
    "spouseName": "Radhamani Amma",
    "parentIds": [],
    "childrenIds": [
      "janaki-amma-jayashree",
      "janaki-amma-sreekala"
    ],
    "note": "Aravindaksha Menon (H/o R)"
  },
  {
    "id": "janaki-amma-jayashree",
    "name": "Jayashree",
    "relationship": "Daughter of Aravindaksha Menon & Radhamani Amma",
    "generation": 4,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-aravindaksha-menon",
      "janaki-amma-radhamani-amma"
    ],
    "childrenIds": [
      "janaki-amma-rahul",
      "janaki-amma-ranjana"
    ],
    "note": "Jayashree (D/o R&C)",
    "spouseId": "janaki-amma-rajeev",
    "spouseName": "Rajeev"
  },
  {
    "id": "janaki-amma-rajeev",
    "name": "Rajeev",
    "relationship": "Husband of Jayashree",
    "generation": 4,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "spouseId": "janaki-amma-jayashree",
    "spouseName": "Jayashree",
    "parentIds": [],
    "childrenIds": [
      "janaki-amma-rahul",
      "janaki-amma-ranjana"
    ],
    "note": "Rajeev (H/o J)"
  },
  {
    "id": "janaki-amma-rahul",
    "name": "Rahul",
    "relationship": "Son of Rajeev & Jayashree",
    "generation": 5,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-rajeev",
      "janaki-amma-jayashree"
    ],
    "childrenIds": [],
    "note": "Rahul (S/o R&J)"
  },
  {
    "id": "janaki-amma-ranjana",
    "name": "Ranjana",
    "relationship": "Daughter of Rajeev & Jayashree",
    "generation": 5,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-rajeev",
      "janaki-amma-jayashree"
    ],
    "childrenIds": [],
    "note": "Ranjana (D/o J&R)"
  },
  {
    "id": "janaki-amma-sreekala",
    "name": "Sreekala",
    "relationship": "Daughter of Aravindaksha Menon & Radhamani Amma",
    "generation": 4,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-aravindaksha-menon",
      "janaki-amma-radhamani-amma"
    ],
    "childrenIds": [
      "janaki-amma-rohit",
      "janaki-amma-arsha"
    ],
    "note": "Sreekala (D/o R&C)",
    "spouseId": "janaki-amma-manigadan-nair",
    "spouseName": "Manigadan Nair"
  },
  {
    "id": "janaki-amma-manigadan-nair",
    "name": "Manigadan Nair",
    "relationship": "Husband of Sreekala",
    "generation": 4,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "spouseId": "janaki-amma-sreekala",
    "spouseName": "Sreekala",
    "parentIds": [],
    "childrenIds": [
      "janaki-amma-rohit",
      "janaki-amma-arsha"
    ],
    "note": "Manigadan Nair (H/o Indu)"
  },
  {
    "id": "janaki-amma-rohit",
    "name": "Rohit",
    "relationship": "Son of Manigadan Nair & Sreekala",
    "generation": 5,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-manigadan-nair",
      "janaki-amma-sreekala"
    ],
    "childrenIds": [],
    "note": "Rohit (S/o S&M)"
  },
  {
    "id": "janaki-amma-arsha",
    "name": "Arsha",
    "relationship": "Daughter of Sreekala & Manigadan Nair",
    "generation": 5,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-sreekala",
      "janaki-amma-manigadan-nair"
    ],
    "childrenIds": [],
    "note": "Arsha (D/o)"
  },
  {
    "id": "janaki-amma-mohanan-nair",
    "name": "Mohanan Nair",
    "relationship": "Son of Janaki Amma & Padmanabha Pillai",
    "generation": 3,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-janaki-amma",
      "janaki-amma-padmanabha-pillai"
    ],
    "childrenIds": [
      "janaki-amma-deepak",
      "janaki-amma-dheeraj"
    ],
    "note": "Mohanan Nair (S/o Janaki Amma)",
    "spouseId": "janaki-amma-usha",
    "spouseName": "Usha"
  },
  {
    "id": "janaki-amma-usha",
    "name": "Usha",
    "relationship": "Wife of Mohanan Nair",
    "generation": 3,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "spouseId": "janaki-amma-mohanan-nair",
    "spouseName": "Mohanan Nair",
    "parentIds": [],
    "childrenIds": [
      "janaki-amma-deepak",
      "janaki-amma-dheeraj"
    ],
    "note": "Usha (W/o Mohanan)"
  },
  {
    "id": "janaki-amma-deepak",
    "name": "Deepak",
    "relationship": "Son of Usha & Mohanan Nair",
    "generation": 4,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-usha",
      "janaki-amma-mohanan-nair"
    ],
    "childrenIds": [
      "janaki-amma-tarika",
      "janaki-amma-tanish"
    ],
    "note": "Deepak (S/o M&U)",
    "spouseId": "janaki-amma-preetha",
    "spouseName": "Preetha"
  },
  {
    "id": "janaki-amma-preetha",
    "name": "Preetha",
    "relationship": "Wife of Deepak",
    "generation": 4,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "spouseId": "janaki-amma-deepak",
    "spouseName": "Deepak",
    "parentIds": [],
    "childrenIds": [
      "janaki-amma-tarika",
      "janaki-amma-tanish"
    ],
    "note": "Preetha (W/o De)"
  },
  {
    "id": "janaki-amma-tarika",
    "name": "Tarika",
    "relationship": "Daughter of Preetha & Deepak",
    "generation": 5,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-preetha",
      "janaki-amma-deepak"
    ],
    "childrenIds": [],
    "note": "Tarika (D/o D&P)"
  },
  {
    "id": "janaki-amma-tanish",
    "name": "Tanish",
    "relationship": "Son of Preetha & Deepak",
    "generation": 5,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-preetha",
      "janaki-amma-deepak"
    ],
    "childrenIds": [],
    "note": "Tanish (S/o D&P)"
  },
  {
    "id": "janaki-amma-dheeraj",
    "name": "Dheeraj",
    "relationship": "Son of Usha & Mohanan Nair",
    "generation": 4,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-usha",
      "janaki-amma-mohanan-nair"
    ],
    "childrenIds": [
      "janaki-amma-neel"
    ],
    "note": "Dheeraj (S/o M&U)",
    "spouseId": "janaki-amma-pooja",
    "spouseName": "Pooja"
  },
  {
    "id": "janaki-amma-pooja",
    "name": "Pooja",
    "relationship": "Wife of Dheeraj",
    "generation": 4,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "spouseId": "janaki-amma-dheeraj",
    "spouseName": "Dheeraj",
    "parentIds": [],
    "childrenIds": [
      "janaki-amma-neel"
    ],
    "note": "Pooja (W/o Dh)"
  },
  {
    "id": "janaki-amma-neel",
    "name": "Neel",
    "relationship": "Son of Pooja & Dheeraj",
    "generation": 5,
    "branchId": "janaki-amma",
    "branchName": "Janaki Amma",
    "parentIds": [
      "janaki-amma-pooja",
      "janaki-amma-dheeraj"
    ],
    "childrenIds": [],
    "note": "Neel (S/o D&P)"
  },
  {
    "id": "saraswathi-amma-saraswathi-amma",
    "name": "Saraswathi Amma",
    "relationship": "2nd Daughter of Rama Kurup & Meenakshi Amma",
    "generation": 2,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "rama-kurup",
      "meenakshi-amma"
    ],
    "childrenIds": [
      "saraswathi-amma-pb-omana",
      "saraswathi-amma-pb-raveendranath",
      "saraswathi-amma-pb-venunath",
      "saraswathi-amma-lekha-kumari"
    ],
    "note": "Saraswathi Amma 2nd Daughter",
    "spouseId": "saraswathi-amma-pg-bhaskara-kurup",
    "spouseName": "PG Bhaskara Kurup"
  },
  {
    "id": "saraswathi-amma-pg-bhaskara-kurup",
    "name": "PG Bhaskara Kurup",
    "relationship": "Husband of Saraswathi Amma",
    "generation": 2,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-saraswathi-amma",
    "spouseName": "Saraswathi Amma",
    "parentIds": [],
    "childrenIds": [
      "saraswathi-amma-pb-omana",
      "saraswathi-amma-pb-raveendranath",
      "saraswathi-amma-pb-venunath",
      "saraswathi-amma-lekha-kumari"
    ],
    "note": "PG Bhaskara Kurup (H/o Saraswathi Amma)"
  },
  {
    "id": "saraswathi-amma-pb-omana",
    "name": "PB Omana",
    "relationship": "Daughter of Saraswathi Amma & PG Bhaskara Kurup",
    "generation": 3,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-saraswathi-amma",
      "saraswathi-amma-pg-bhaskara-kurup"
    ],
    "childrenIds": [
      "saraswathi-amma-manju",
      "saraswathi-amma-maya"
    ],
    "note": "PB Omana (D/0 Saraswati Amma)",
    "spouseId": "saraswathi-amma-ramachandran-pillai",
    "spouseName": "Ramachandran Pillai"
  },
  {
    "id": "saraswathi-amma-ramachandran-pillai",
    "name": "Ramachandran Pillai",
    "relationship": "Husband of PB Omana",
    "generation": 3,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-pb-omana",
    "spouseName": "PB Omana",
    "parentIds": [],
    "childrenIds": [
      "saraswathi-amma-manju",
      "saraswathi-amma-maya"
    ],
    "note": "Ramachandran Pillai (H/o Omana)"
  },
  {
    "id": "saraswathi-amma-manju",
    "name": "Manju",
    "relationship": "Daughter of Ramachandran Pillai & PB Omana",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-ramachandran-pillai",
      "saraswathi-amma-pb-omana"
    ],
    "childrenIds": [
      "saraswathi-amma-gopika",
      "saraswathi-amma-devika"
    ],
    "note": "Manju (D/o O&R)",
    "spouseId": "saraswathi-amma-shiva-kumar",
    "spouseName": "Shiva Kumar"
  },
  {
    "id": "saraswathi-amma-shiva-kumar",
    "name": "Shiva Kumar",
    "relationship": "Husband of Manju",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-manju",
    "spouseName": "Manju",
    "parentIds": [],
    "childrenIds": [
      "saraswathi-amma-gopika",
      "saraswathi-amma-devika"
    ],
    "note": "Shiva Kumar (H/o Manju)"
  },
  {
    "id": "saraswathi-amma-gopika",
    "name": "Gopika",
    "relationship": "Daughter of Shiva Kumar & Manju",
    "generation": 5,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-shiva-kumar",
      "saraswathi-amma-manju"
    ],
    "childrenIds": [],
    "note": "Gopika (D/o M&S)"
  },
  {
    "id": "saraswathi-amma-devika",
    "name": "Devika",
    "relationship": "Daughter of Shiva Kumar & Manju",
    "generation": 5,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-shiva-kumar",
      "saraswathi-amma-manju"
    ],
    "childrenIds": [],
    "note": "Devika (D/o M&S)"
  },
  {
    "id": "saraswathi-amma-maya",
    "name": "Maya",
    "relationship": "Daughter of Ramachandran Pillai & PB Omana",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-ramachandran-pillai",
      "saraswathi-amma-pb-omana"
    ],
    "childrenIds": [
      "saraswathi-amma-anjali"
    ],
    "note": "Maya (D/o O&R)",
    "spouseId": "saraswathi-amma-biju",
    "spouseName": "Biju"
  },
  {
    "id": "saraswathi-amma-biju",
    "name": "Biju",
    "relationship": "Husband of Maya",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-maya",
    "spouseName": "Maya",
    "parentIds": [],
    "childrenIds": [
      "saraswathi-amma-anjali"
    ],
    "note": "Biju (H/o Maya)"
  },
  {
    "id": "saraswathi-amma-anjali",
    "name": "Anjali",
    "relationship": "Daughter of Biju & Maya",
    "generation": 5,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-biju",
      "saraswathi-amma-maya"
    ],
    "childrenIds": [],
    "note": "Anjali (D/o M&B)"
  },
  {
    "id": "saraswathi-amma-pb-raveendranath",
    "name": "PB Raveendranath",
    "relationship": "Son of Saraswathi Amma & PG Bhaskara Kurup",
    "generation": 3,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-saraswathi-amma",
      "saraswathi-amma-pg-bhaskara-kurup"
    ],
    "childrenIds": [
      "saraswathi-amma-rakesh",
      "saraswathi-amma-rashmi"
    ],
    "note": "PB Raveendranath (S/o Saraswati Amma)",
    "spouseId": "saraswathi-amma-prasanna",
    "spouseName": "Prasanna"
  },
  {
    "id": "saraswathi-amma-prasanna",
    "name": "Prasanna",
    "relationship": "Wife of PB Raveendranath",
    "generation": 3,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-pb-raveendranath",
    "spouseName": "PB Raveendranath",
    "parentIds": [],
    "childrenIds": [
      "saraswathi-amma-rakesh",
      "saraswathi-amma-rashmi"
    ],
    "note": "Prasanna (W/o Babu)"
  },
  {
    "id": "saraswathi-amma-rakesh",
    "name": "Rakesh",
    "relationship": "Son of Prasanna & PB Raveendranath",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-prasanna",
      "saraswathi-amma-pb-raveendranath"
    ],
    "childrenIds": [
      "saraswathi-amma-arush",
      "saraswathi-amma-kunyata"
    ],
    "note": "Rakesh (S/o R&P)",
    "spouseId": "saraswathi-amma-vidhya",
    "spouseName": "Vidhya"
  },
  {
    "id": "saraswathi-amma-vidhya",
    "name": "Vidhya",
    "relationship": "Wife of Rakesh",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-rakesh",
    "spouseName": "Rakesh",
    "parentIds": [],
    "childrenIds": [
      "saraswathi-amma-arush",
      "saraswathi-amma-kunyata"
    ],
    "note": "Vidhya (W/o P)"
  },
  {
    "id": "saraswathi-amma-arush",
    "name": "Arush",
    "relationship": "Son of Vidhya & Rakesh",
    "generation": 5,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-vidhya",
      "saraswathi-amma-rakesh"
    ],
    "childrenIds": [],
    "note": "Arush (S/o R&V)"
  },
  {
    "id": "saraswathi-amma-kunyata",
    "name": "Kunyata",
    "relationship": "Daughter of Vidhya & Rakesh",
    "generation": 5,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-vidhya",
      "saraswathi-amma-rakesh"
    ],
    "childrenIds": [],
    "note": "Kunyata (D/o R&V)"
  },
  {
    "id": "saraswathi-amma-rashmi",
    "name": "Rashmi",
    "relationship": "Daughter of Prasanna & PB Raveendranath",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-prasanna",
      "saraswathi-amma-pb-raveendranath"
    ],
    "childrenIds": [
      "saraswathi-amma-rishikesh"
    ],
    "note": "Rashmi (D/o R&P)",
    "spouseId": "saraswathi-amma-srijith",
    "spouseName": "Srijith"
  },
  {
    "id": "saraswathi-amma-srijith",
    "name": "Srijith",
    "relationship": "Husband of Rashmi",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-rashmi",
    "spouseName": "Rashmi",
    "parentIds": [],
    "childrenIds": [
      "saraswathi-amma-rishikesh"
    ],
    "note": "Srijith (H/o Sister)"
  },
  {
    "id": "saraswathi-amma-rishikesh",
    "name": "Rishikesh",
    "relationship": "Son of Srijith & Rashmi",
    "generation": 5,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-srijith",
      "saraswathi-amma-rashmi"
    ],
    "childrenIds": [],
    "note": "Rishikesh (S/o R&S)"
  },
  {
    "id": "saraswathi-amma-pb-venunath",
    "name": "PB Venunath",
    "relationship": "Son of Saraswathi Amma & PG Bhaskara Kurup",
    "generation": 3,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-saraswathi-amma",
      "saraswathi-amma-pg-bhaskara-kurup"
    ],
    "childrenIds": [
      "saraswathi-amma-anoop",
      "saraswathi-amma-akhila"
    ],
    "note": "PB Venunath (S/o Saraswati Amma)",
    "spouseId": "saraswathi-amma-valsala",
    "spouseName": "Valsala"
  },
  {
    "id": "saraswathi-amma-valsala",
    "name": "Valsala",
    "relationship": "Wife of PB Venunath",
    "generation": 3,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-pb-venunath",
    "spouseName": "PB Venunath",
    "parentIds": [],
    "childrenIds": [
      "saraswathi-amma-anoop",
      "saraswathi-amma-akhila"
    ],
    "note": "Valsala (W/o V)"
  },
  {
    "id": "saraswathi-amma-anoop",
    "name": "Anoop",
    "relationship": "Son of Valsala & PB Venunath",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-valsala",
      "saraswathi-amma-pb-venunath"
    ],
    "childrenIds": [
      "saraswathi-amma-adhivik"
    ],
    "note": "Anoop (S/o V&V)",
    "spouseId": "saraswathi-amma-athira",
    "spouseName": "Athira"
  },
  {
    "id": "saraswathi-amma-athira",
    "name": "Athira",
    "relationship": "Wife of Anoop",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-anoop",
    "spouseName": "Anoop",
    "parentIds": [],
    "childrenIds": [
      "saraswathi-amma-adhivik"
    ],
    "note": "Athira (W/o A)"
  },
  {
    "id": "saraswathi-amma-adhivik",
    "name": "Adhivik",
    "relationship": "Son of Athira & Anoop",
    "generation": 5,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-athira",
      "saraswathi-amma-anoop"
    ],
    "childrenIds": [],
    "note": "Adhivik (S/o A&A)"
  },
  {
    "id": "saraswathi-amma-akhila",
    "name": "Akhila",
    "relationship": "Daughter of Valsala & PB Venunath",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-valsala",
      "saraswathi-amma-pb-venunath"
    ],
    "childrenIds": [],
    "note": "Akhila (D/o V&V)",
    "spouseId": "saraswathi-amma-aromal",
    "spouseName": "Aromal"
  },
  {
    "id": "saraswathi-amma-aromal",
    "name": "Aromal",
    "relationship": "Husband of Akhila",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-akhila",
    "spouseName": "Akhila",
    "parentIds": [],
    "childrenIds": [],
    "note": "Aromal (H/o Akhila)"
  },
  {
    "id": "saraswathi-amma-lekha-kumari",
    "name": "Lekha Kumari",
    "relationship": "Daughter of Saraswathi Amma & PG Bhaskara Kurup",
    "generation": 3,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-saraswathi-amma",
      "saraswathi-amma-pg-bhaskara-kurup"
    ],
    "childrenIds": [
      "saraswathi-amma-aneesh",
      "saraswathi-amma-ajith"
    ],
    "note": "Lekha Kumari (D/o Saraswati Amma)",
    "spouseId": "saraswathi-amma-madhusudhanan-nair",
    "spouseName": "Madhusudhanan Nair"
  },
  {
    "id": "saraswathi-amma-madhusudhanan-nair",
    "name": "Madhusudhanan Nair",
    "relationship": "Husband of Lekha Kumari",
    "generation": 3,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-lekha-kumari",
    "spouseName": "Lekha Kumari",
    "parentIds": [],
    "childrenIds": [
      "saraswathi-amma-aneesh",
      "saraswathi-amma-ajith"
    ],
    "note": "Madhusudhanan Nair (H/o Lekha)"
  },
  {
    "id": "saraswathi-amma-aneesh",
    "name": "Aneesh",
    "relationship": "Son of Lekha Kumari & Madhusudhanan Nair",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-lekha-kumari",
      "saraswathi-amma-madhusudhanan-nair"
    ],
    "childrenIds": [
      "saraswathi-amma-devansh",
      "saraswathi-amma-dhruvansh"
    ],
    "note": "Aneesh (S/o M&M)",
    "spouseId": "saraswathi-amma-athira-2",
    "spouseName": "Athira"
  },
  {
    "id": "saraswathi-amma-athira-2",
    "name": "Athira",
    "relationship": "Wife of Aneesh",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-aneesh",
    "spouseName": "Aneesh",
    "parentIds": [],
    "childrenIds": [
      "saraswathi-amma-devansh",
      "saraswathi-amma-dhruvansh"
    ],
    "note": "Athira (W/o A)"
  },
  {
    "id": "saraswathi-amma-devansh",
    "name": "Devansh",
    "relationship": "Son of Athira & Aneesh",
    "generation": 5,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-athira-2",
      "saraswathi-amma-aneesh"
    ],
    "childrenIds": [],
    "note": "Devansh (S/o A&A)"
  },
  {
    "id": "saraswathi-amma-dhruvansh",
    "name": "Dhruvansh",
    "relationship": "Son of Athira & Aneesh",
    "generation": 5,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-athira-2",
      "saraswathi-amma-aneesh"
    ],
    "childrenIds": [],
    "note": "Dhruvansh (S/o A&A)"
  },
  {
    "id": "saraswathi-amma-ajith",
    "name": "Ajith",
    "relationship": "Son of Madhusudhanan Nair & Lekha Kumari",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-madhusudhanan-nair",
      "saraswathi-amma-lekha-kumari"
    ],
    "childrenIds": [
      "saraswathi-amma-bhageerth"
    ],
    "note": "Ajith (S/o L&M)",
    "spouseId": "saraswathi-amma-srilakshmi",
    "spouseName": "Srilakshmi"
  },
  {
    "id": "saraswathi-amma-srilakshmi",
    "name": "Srilakshmi",
    "relationship": "Wife of Ajith",
    "generation": 4,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "spouseId": "saraswathi-amma-ajith",
    "spouseName": "Ajith",
    "parentIds": [],
    "childrenIds": [
      "saraswathi-amma-bhageerth"
    ],
    "note": "Srilakshmi (W/o A)"
  },
  {
    "id": "saraswathi-amma-bhageerth",
    "name": "Bhageerth",
    "relationship": "Son of Srilakshmi & Ajith",
    "generation": 5,
    "branchId": "saraswathi-amma",
    "branchName": "Saraswathi Amma",
    "parentIds": [
      "saraswathi-amma-srilakshmi",
      "saraswathi-amma-ajith"
    ],
    "childrenIds": [],
    "note": "Bhageerth (S/o A&S)"
  },
  {
    "id": "leela-amma-leela-amma",
    "name": "Leela Amma",
    "relationship": "3rd Daughter of Rama Kurup & Meenakshi Amma",
    "generation": 2,
    "branchId": "leela-amma",
    "branchName": "Leela Amma",
    "parentIds": [
      "rama-kurup",
      "meenakshi-amma"
    ],
    "childrenIds": [
      "leela-amma-jayashree-kurup",
      "leela-amma-sreelatha-panicker",
      "leela-amma-rathish-panicker"
    ],
    "note": "Leela Amma 3rd Daughter",
    "spouseId": "leela-amma-raghava-panicker",
    "spouseName": "Raghava Panicker"
  },
  {
    "id": "leela-amma-raghava-panicker",
    "name": "Raghava Panicker",
    "relationship": "Husband of Leela Amma",
    "generation": 2,
    "branchId": "leela-amma",
    "branchName": "Leela Amma",
    "spouseId": "leela-amma-leela-amma",
    "spouseName": "Leela Amma",
    "parentIds": [],
    "childrenIds": [
      "leela-amma-jayashree-kurup",
      "leela-amma-sreelatha-panicker",
      "leela-amma-rathish-panicker"
    ],
    "note": "Raghava Panicker (W/o Leela Amma)"
  },
  {
    "id": "leela-amma-jayashree-kurup",
    "name": "Jayashree Kurup",
    "relationship": "Daughter of Leela Amma & Raghava Panicker",
    "generation": 3,
    "branchId": "leela-amma",
    "branchName": "Leela Amma",
    "parentIds": [
      "leela-amma-leela-amma",
      "leela-amma-raghava-panicker"
    ],
    "childrenIds": [
      "leela-amma-kavitha"
    ],
    "note": "Jayashree Kurup (D/o Leela Amma)",
    "spouseId": "leela-amma-balakrishna-kurup",
    "spouseName": "Balakrishna Kurup"
  },
  {
    "id": "leela-amma-balakrishna-kurup",
    "name": "Balakrishna Kurup",
    "relationship": "Husband of Jayashree Kurup",
    "generation": 3,
    "branchId": "leela-amma",
    "branchName": "Leela Amma",
    "spouseId": "leela-amma-jayashree-kurup",
    "spouseName": "Jayashree Kurup",
    "parentIds": [],
    "childrenIds": [
      "leela-amma-kavitha"
    ],
    "note": "Balakrishna Kurup (H/o Jayashree)"
  },
  {
    "id": "leela-amma-kavitha",
    "name": "Kavitha",
    "relationship": "Daughter of Balakrishna Kurup & Jayashree Kurup",
    "generation": 4,
    "branchId": "leela-amma",
    "branchName": "Leela Amma",
    "parentIds": [
      "leela-amma-balakrishna-kurup",
      "leela-amma-jayashree-kurup"
    ],
    "childrenIds": [],
    "note": "Kavitha (D/o J&Kup)",
    "spouseId": "leela-amma-nikhil",
    "spouseName": "Nikhil"
  },
  {
    "id": "leela-amma-nikhil",
    "name": "Nikhil",
    "relationship": "Husband of Kavitha",
    "generation": 4,
    "branchId": "leela-amma",
    "branchName": "Leela Amma",
    "spouseId": "leela-amma-kavitha",
    "spouseName": "Kavitha",
    "parentIds": [],
    "childrenIds": [],
    "note": "Nikhil (H/o Kavu)"
  },
  {
    "id": "leela-amma-sreelatha-panicker",
    "name": "Sreelatha Panicker",
    "relationship": "Daughter of Leela Amma & Raghava Panicker",
    "generation": 3,
    "branchId": "leela-amma",
    "branchName": "Leela Amma",
    "parentIds": [
      "leela-amma-leela-amma",
      "leela-amma-raghava-panicker"
    ],
    "childrenIds": [],
    "note": "Sreelatha Panicker (D/o Leela Amma)"
  },
  {
    "id": "leela-amma-rathish-panicker",
    "name": "Rathish Panicker",
    "relationship": "Son of Leela Amma & Raghava Panicker",
    "generation": 3,
    "branchId": "leela-amma",
    "branchName": "Leela Amma",
    "parentIds": [
      "leela-amma-leela-amma",
      "leela-amma-raghava-panicker"
    ],
    "childrenIds": [
      "leela-amma-nidhi",
      "leela-amma-nishi"
    ],
    "note": "Rathish Panicker (S/o Leela Amma)",
    "spouseId": "leela-amma-vijiyalakshmi",
    "spouseName": "VijiyaLakshmi"
  },
  {
    "id": "leela-amma-vijiyalakshmi",
    "name": "VijiyaLakshmi",
    "relationship": "Wife of Rathish Panicker",
    "generation": 3,
    "branchId": "leela-amma",
    "branchName": "Leela Amma",
    "spouseId": "leela-amma-rathish-panicker",
    "spouseName": "Rathish Panicker",
    "parentIds": [],
    "childrenIds": [
      "leela-amma-nidhi",
      "leela-amma-nishi"
    ],
    "note": "VijiyaLakshmi (W/o Murali)"
  },
  {
    "id": "leela-amma-nidhi",
    "name": "Nidhi",
    "relationship": "Daughter of VijiyaLakshmi & Rathish Panicker",
    "generation": 4,
    "branchId": "leela-amma",
    "branchName": "Leela Amma",
    "parentIds": [
      "leela-amma-vijiyalakshmi",
      "leela-amma-rathish-panicker"
    ],
    "childrenIds": [],
    "note": "Nidhi (D/o M&V)",
    "spouseId": "leela-amma-alinawaz-chitalwala",
    "spouseName": "Alinawaz Chitalwala"
  },
  {
    "id": "leela-amma-alinawaz-chitalwala",
    "name": "Alinawaz Chitalwala",
    "relationship": "Husband of Nidhi",
    "generation": 4,
    "branchId": "leela-amma",
    "branchName": "Leela Amma",
    "spouseId": "leela-amma-nidhi",
    "spouseName": "Nidhi",
    "parentIds": [],
    "childrenIds": [],
    "note": "Alinawaz Chitalwala (H/o Nidhi)"
  },
  {
    "id": "leela-amma-nishi",
    "name": "Nishi",
    "relationship": "Daughter of VijiyaLakshmi & Rathish Panicker",
    "generation": 4,
    "branchId": "leela-amma",
    "branchName": "Leela Amma",
    "parentIds": [
      "leela-amma-vijiyalakshmi",
      "leela-amma-rathish-panicker"
    ],
    "childrenIds": [],
    "note": "Nishi (D/o M&V)"
  },
  {
    "id": "n-ramachandran-nair-n-ramachandran-nair",
    "name": "N Ramachandran Nair",
    "relationship": "4th Son of Rama Kurup & Meenakshi Amma",
    "generation": 2,
    "branchId": "n-ramachandran-nair",
    "branchName": "N Ramachandran Nair",
    "parentIds": [
      "rama-kurup",
      "meenakshi-amma"
    ],
    "childrenIds": [
      "n-ramachandran-nair-ravichandran",
      "n-ramachandran-nair-jayachandran"
    ],
    "note": "N Ramachandran Nair 4th Son",
    "spouseId": "n-ramachandran-nair-sakuntala",
    "spouseName": "Sakuntala"
  },
  {
    "id": "n-ramachandran-nair-sakuntala",
    "name": "Sakuntala",
    "relationship": "Wife of N Ramachandran Nair",
    "generation": 2,
    "branchId": "n-ramachandran-nair",
    "branchName": "N Ramachandran Nair",
    "spouseId": "n-ramachandran-nair-n-ramachandran-nair",
    "spouseName": "N Ramachandran Nair",
    "parentIds": [],
    "childrenIds": [
      "n-ramachandran-nair-ravichandran",
      "n-ramachandran-nair-jayachandran"
    ],
    "note": "Sakuntala (W/o NRC)"
  },
  {
    "id": "n-ramachandran-nair-ravichandran",
    "name": "Ravichandran",
    "relationship": "Son of N Ramachandran Nair & Sakuntala",
    "generation": 3,
    "branchId": "n-ramachandran-nair",
    "branchName": "N Ramachandran Nair",
    "parentIds": [
      "n-ramachandran-nair-n-ramachandran-nair",
      "n-ramachandran-nair-sakuntala"
    ],
    "childrenIds": [
      "n-ramachandran-nair-rohit"
    ],
    "note": "Ravichandran (S/o NRC & Sakuntala)",
    "spouseId": "n-ramachandran-nair-rekha",
    "spouseName": "Rekha"
  },
  {
    "id": "n-ramachandran-nair-rekha",
    "name": "Rekha",
    "relationship": "Wife of Ravichandran",
    "generation": 3,
    "branchId": "n-ramachandran-nair",
    "branchName": "N Ramachandran Nair",
    "spouseId": "n-ramachandran-nair-ravichandran",
    "spouseName": "Ravichandran",
    "parentIds": [],
    "childrenIds": [
      "n-ramachandran-nair-rohit"
    ],
    "note": "Rekha (W/o Ravi)"
  },
  {
    "id": "n-ramachandran-nair-rohit",
    "name": "Rohit",
    "relationship": "Son of Rekha & Ravichandran",
    "generation": 4,
    "branchId": "n-ramachandran-nair",
    "branchName": "N Ramachandran Nair",
    "parentIds": [
      "n-ramachandran-nair-rekha",
      "n-ramachandran-nair-ravichandran"
    ],
    "childrenIds": [],
    "note": "Rohit (S/o R&R)"
  },
  {
    "id": "n-ramachandran-nair-jayachandran",
    "name": "Jayachandran",
    "relationship": "Son of N Ramachandran Nair & Sakuntala",
    "generation": 3,
    "branchId": "n-ramachandran-nair",
    "branchName": "N Ramachandran Nair",
    "parentIds": [
      "n-ramachandran-nair-n-ramachandran-nair",
      "n-ramachandran-nair-sakuntala"
    ],
    "childrenIds": [
      "n-ramachandran-nair-adithya"
    ],
    "note": "Jayachandran (S/o NRC & Sakuntala)",
    "spouseId": "n-ramachandran-nair-sindhu",
    "spouseName": "Sindhu"
  },
  {
    "id": "n-ramachandran-nair-sindhu",
    "name": "Sindhu",
    "relationship": "Wife of Jayachandran",
    "generation": 3,
    "branchId": "n-ramachandran-nair",
    "branchName": "N Ramachandran Nair",
    "spouseId": "n-ramachandran-nair-jayachandran",
    "spouseName": "Jayachandran",
    "parentIds": [],
    "childrenIds": [
      "n-ramachandran-nair-adithya"
    ],
    "note": "Sindhu (W/o Jayan)"
  },
  {
    "id": "n-ramachandran-nair-adithya",
    "name": "Adithya",
    "relationship": "Son of Sindhu & Jayachandran",
    "generation": 4,
    "branchId": "n-ramachandran-nair",
    "branchName": "N Ramachandran Nair",
    "parentIds": [
      "n-ramachandran-nair-sindhu",
      "n-ramachandran-nair-jayachandran"
    ],
    "childrenIds": [],
    "note": "Adithya (S/o J&S)"
  },
  {
    "id": "radhakrishna-pillai-radhakrishna-pillai",
    "name": "Radhakrishna Pillai",
    "relationship": "5th Son of Rama Kurup & Meenakshi Amma",
    "generation": 2,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "parentIds": [
      "rama-kurup",
      "meenakshi-amma"
    ],
    "childrenIds": [
      "radhakrishna-pillai-rathish",
      "radhakrishna-pillai-indu",
      "radhakrishna-pillai-jyothi"
    ],
    "note": "Radhakrishna Pillai 5th Son",
    "spouseId": "radhakrishna-pillai-umayamma",
    "spouseName": "Umayamma"
  },
  {
    "id": "radhakrishna-pillai-umayamma",
    "name": "Umayamma",
    "relationship": "Wife of Radhakrishna Pillai",
    "generation": 2,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "spouseId": "radhakrishna-pillai-radhakrishna-pillai",
    "spouseName": "Radhakrishna Pillai",
    "parentIds": [],
    "childrenIds": [
      "radhakrishna-pillai-rathish",
      "radhakrishna-pillai-indu",
      "radhakrishna-pillai-jyothi"
    ],
    "note": "Umayamma (W/o Radhakrishnan)"
  },
  {
    "id": "radhakrishna-pillai-rathish",
    "name": "Rathish",
    "relationship": "Son of Umayamma & Radhakrishna Pillai",
    "generation": 3,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "parentIds": [
      "radhakrishna-pillai-umayamma",
      "radhakrishna-pillai-radhakrishna-pillai"
    ],
    "childrenIds": [
      "radhakrishna-pillai-anjali",
      "radhakrishna-pillai-anjana"
    ],
    "note": "Rathish (S/o R&U)",
    "spouseId": "radhakrishna-pillai-renjitha",
    "spouseName": "Renjitha"
  },
  {
    "id": "radhakrishna-pillai-renjitha",
    "name": "Renjitha",
    "relationship": "Wife of Rathish",
    "generation": 3,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "spouseId": "radhakrishna-pillai-rathish",
    "spouseName": "Rathish",
    "parentIds": [],
    "childrenIds": [
      "radhakrishna-pillai-anjali",
      "radhakrishna-pillai-anjana"
    ],
    "note": "Renjitha (W/o Rathish)"
  },
  {
    "id": "radhakrishna-pillai-anjali",
    "name": "Anjali",
    "relationship": "Daughter of Renjitha & Rathish",
    "generation": 4,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "parentIds": [
      "radhakrishna-pillai-renjitha",
      "radhakrishna-pillai-rathish"
    ],
    "childrenIds": [],
    "note": "Anjali (D/o A&R)"
  },
  {
    "id": "radhakrishna-pillai-anjana",
    "name": "Anjana",
    "relationship": "Daughter of Renjitha & Rathish",
    "generation": 4,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "parentIds": [
      "radhakrishna-pillai-renjitha",
      "radhakrishna-pillai-rathish"
    ],
    "childrenIds": [],
    "note": "Anjana (D/o A&R)"
  },
  {
    "id": "radhakrishna-pillai-indu",
    "name": "Indu",
    "relationship": "Daughter of Umayamma & Radhakrishna Pillai",
    "generation": 3,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "parentIds": [
      "radhakrishna-pillai-umayamma",
      "radhakrishna-pillai-radhakrishna-pillai"
    ],
    "childrenIds": [
      "radhakrishna-pillai-kavya",
      "radhakrishna-pillai-hridya"
    ],
    "note": "Indu (D/o R&U)",
    "spouseId": "radhakrishna-pillai-rajendran",
    "spouseName": "Rajendran"
  },
  {
    "id": "radhakrishna-pillai-rajendran",
    "name": "Rajendran",
    "relationship": "Husband of Indu",
    "generation": 3,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "spouseId": "radhakrishna-pillai-indu",
    "spouseName": "Indu",
    "parentIds": [],
    "childrenIds": [
      "radhakrishna-pillai-kavya",
      "radhakrishna-pillai-hridya"
    ],
    "note": "Rajendran (H/o Indu)"
  },
  {
    "id": "radhakrishna-pillai-kavya",
    "name": "Kavya",
    "relationship": "Daughter of Rajendran & Indu",
    "generation": 4,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "parentIds": [
      "radhakrishna-pillai-rajendran",
      "radhakrishna-pillai-indu"
    ],
    "childrenIds": [
      "radhakrishna-pillai-nikitha"
    ],
    "note": "Kavya (D/o I&R)",
    "spouseId": "radhakrishna-pillai-ajith",
    "spouseName": "Ajith"
  },
  {
    "id": "radhakrishna-pillai-ajith",
    "name": "Ajith",
    "relationship": "Husband of Kavya",
    "generation": 4,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "spouseId": "radhakrishna-pillai-kavya",
    "spouseName": "Kavya",
    "parentIds": [],
    "childrenIds": [
      "radhakrishna-pillai-nikitha"
    ],
    "note": "Ajith (H/o Kavya)"
  },
  {
    "id": "radhakrishna-pillai-nikitha",
    "name": "Nikitha",
    "relationship": "Daughter of Ajith & Kavya",
    "generation": 5,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "parentIds": [
      "radhakrishna-pillai-ajith",
      "radhakrishna-pillai-kavya"
    ],
    "childrenIds": [],
    "note": "Nikitha (D/o K&A)"
  },
  {
    "id": "radhakrishna-pillai-hridya",
    "name": "Hridya",
    "relationship": "Daughter of Rajendran & Indu",
    "generation": 4,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "parentIds": [
      "radhakrishna-pillai-rajendran",
      "radhakrishna-pillai-indu"
    ],
    "childrenIds": [],
    "note": "Hridya (D/o I&R)"
  },
  {
    "id": "radhakrishna-pillai-jyothi",
    "name": "Jyothi",
    "relationship": "Daughter of Umayamma & Radhakrishna Pillai",
    "generation": 3,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "parentIds": [
      "radhakrishna-pillai-umayamma",
      "radhakrishna-pillai-radhakrishna-pillai"
    ],
    "childrenIds": [
      "radhakrishna-pillai-govind",
      "radhakrishna-pillai-hemand"
    ],
    "note": "Jyothi (D/o R&U)",
    "spouseId": "radhakrishna-pillai-sudish",
    "spouseName": "Sudish"
  },
  {
    "id": "radhakrishna-pillai-sudish",
    "name": "Sudish",
    "relationship": "Husband of Jyothi",
    "generation": 3,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "spouseId": "radhakrishna-pillai-jyothi",
    "spouseName": "Jyothi",
    "parentIds": [],
    "childrenIds": [
      "radhakrishna-pillai-govind",
      "radhakrishna-pillai-hemand"
    ],
    "note": "Sudish (H/o Jyothi)"
  },
  {
    "id": "radhakrishna-pillai-govind",
    "name": "Govind",
    "relationship": "Son of Sudish & Jyothi",
    "generation": 4,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "parentIds": [
      "radhakrishna-pillai-sudish",
      "radhakrishna-pillai-jyothi"
    ],
    "childrenIds": [],
    "note": "Govind (S/o J&S)"
  },
  {
    "id": "radhakrishna-pillai-hemand",
    "name": "Hemand",
    "relationship": "Son of Sudish & Jyothi",
    "generation": 4,
    "branchId": "radhakrishna-pillai",
    "branchName": "Radhakrishna Pillai",
    "parentIds": [
      "radhakrishna-pillai-sudish",
      "radhakrishna-pillai-jyothi"
    ],
    "childrenIds": [],
    "note": "Hemand (S/o J&S)"
  }
];
