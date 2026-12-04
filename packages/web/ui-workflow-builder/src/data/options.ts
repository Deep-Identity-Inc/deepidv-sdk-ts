// GENERATED from deepidv-backoffice (src/utils/constants.js, valid-id-types.js,
// country-id-types.js, src/assets/data/jurisdictions.js) at commit 68f03127. Regenerate rather than editing by hand, so the
// option keys stay identical to the ones the backoffice builder stores.

import type {
  AgeRestrictionCategory,
  AgeRestrictionCountry,
  StepPropertyOptionGroup,
} from '../types.js';

/** Countries accepted by ID verification, grouped by continent. Keys are ISO 3166-1 alpha-2. */
export const COUNTRY_OPTION_GROUPS: StepPropertyOptionGroup[] = [
  {
    label: 'North America',
    options: [
      {
        value: 'CA',
        label: 'Canada',
      },
      {
        value: 'US',
        label: 'United States',
      },
      {
        value: 'MX',
        label: 'Mexico',
      },
      {
        value: 'GT',
        label: 'Guatemala',
      },
      {
        value: 'BZ',
        label: 'Belize',
      },
      {
        value: 'HN',
        label: 'Honduras',
      },
      {
        value: 'SV',
        label: 'El Salvador',
      },
      {
        value: 'NI',
        label: 'Nicaragua',
      },
      {
        value: 'CR',
        label: 'Costa Rica',
      },
      {
        value: 'PA',
        label: 'Panama',
      },
      {
        value: 'CU',
        label: 'Cuba',
      },
      {
        value: 'JM',
        label: 'Jamaica',
      },
      {
        value: 'HT',
        label: 'Haiti',
      },
      {
        value: 'DO',
        label: 'Dominican Republic',
      },
      {
        value: 'TT',
        label: 'Trinidad and Tobago',
      },
      {
        value: 'BS',
        label: 'Bahamas',
      },
      {
        value: 'BB',
        label: 'Barbados',
      },
      {
        value: 'PR',
        label: 'Puerto Rico',
      },
    ],
  },
  {
    label: 'Europe',
    options: [
      {
        value: 'GB',
        label: 'United Kingdom',
      },
      {
        value: 'DE',
        label: 'Germany',
      },
      {
        value: 'FR',
        label: 'France',
      },
      {
        value: 'IT',
        label: 'Italy',
      },
      {
        value: 'ES',
        label: 'Spain',
      },
      {
        value: 'PT',
        label: 'Portugal',
      },
      {
        value: 'NL',
        label: 'Netherlands',
      },
      {
        value: 'BE',
        label: 'Belgium',
      },
      {
        value: 'CH',
        label: 'Switzerland',
      },
      {
        value: 'AT',
        label: 'Austria',
      },
      {
        value: 'SE',
        label: 'Sweden',
      },
      {
        value: 'NO',
        label: 'Norway',
      },
      {
        value: 'DK',
        label: 'Denmark',
      },
      {
        value: 'FI',
        label: 'Finland',
      },
      {
        value: 'IE',
        label: 'Ireland',
      },
      {
        value: 'PL',
        label: 'Poland',
      },
      {
        value: 'CZ',
        label: 'Czech Republic',
      },
      {
        value: 'RO',
        label: 'Romania',
      },
      {
        value: 'GR',
        label: 'Greece',
      },
      {
        value: 'HU',
        label: 'Hungary',
      },
      {
        value: 'BG',
        label: 'Bulgaria',
      },
      {
        value: 'HR',
        label: 'Croatia',
      },
      {
        value: 'SK',
        label: 'Slovakia',
      },
      {
        value: 'SI',
        label: 'Slovenia',
      },
      {
        value: 'LT',
        label: 'Lithuania',
      },
      {
        value: 'LV',
        label: 'Latvia',
      },
      {
        value: 'EE',
        label: 'Estonia',
      },
      {
        value: 'LU',
        label: 'Luxembourg',
      },
      {
        value: 'MT',
        label: 'Malta',
      },
      {
        value: 'CY',
        label: 'Cyprus',
      },
      {
        value: 'IS',
        label: 'Iceland',
      },
      {
        value: 'UA',
        label: 'Ukraine',
      },
      {
        value: 'RS',
        label: 'Serbia',
      },
      {
        value: 'BA',
        label: 'Bosnia and Herzegovina',
      },
      {
        value: 'AL',
        label: 'Albania',
      },
      {
        value: 'MK',
        label: 'North Macedonia',
      },
      {
        value: 'ME',
        label: 'Montenegro',
      },
      {
        value: 'MD',
        label: 'Moldova',
      },
      {
        value: 'GE',
        label: 'Georgia',
      },
      {
        value: 'AM',
        label: 'Armenia',
      },
      {
        value: 'RU',
        label: 'Russia',
      },
      {
        value: 'TR',
        label: 'Turkey',
      },
    ],
  },
  {
    label: 'South America',
    options: [
      {
        value: 'BR',
        label: 'Brazil',
      },
      {
        value: 'AR',
        label: 'Argentina',
      },
      {
        value: 'CO',
        label: 'Colombia',
      },
      {
        value: 'CL',
        label: 'Chile',
      },
      {
        value: 'PE',
        label: 'Peru',
      },
      {
        value: 'VE',
        label: 'Venezuela',
      },
      {
        value: 'EC',
        label: 'Ecuador',
      },
      {
        value: 'BO',
        label: 'Bolivia',
      },
      {
        value: 'PY',
        label: 'Paraguay',
      },
      {
        value: 'UY',
        label: 'Uruguay',
      },
      {
        value: 'GY',
        label: 'Guyana',
      },
      {
        value: 'SR',
        label: 'Suriname',
      },
    ],
  },
  {
    label: 'Asia',
    options: [
      {
        value: 'CN',
        label: 'China',
      },
      {
        value: 'JP',
        label: 'Japan',
      },
      {
        value: 'KR',
        label: 'South Korea',
      },
      {
        value: 'IN',
        label: 'India',
      },
      {
        value: 'ID',
        label: 'Indonesia',
      },
      {
        value: 'TH',
        label: 'Thailand',
      },
      {
        value: 'VN',
        label: 'Vietnam',
      },
      {
        value: 'PH',
        label: 'Philippines',
      },
      {
        value: 'MY',
        label: 'Malaysia',
      },
      {
        value: 'SG',
        label: 'Singapore',
      },
      {
        value: 'PK',
        label: 'Pakistan',
      },
      {
        value: 'BD',
        label: 'Bangladesh',
      },
      {
        value: 'LK',
        label: 'Sri Lanka',
      },
      {
        value: 'NP',
        label: 'Nepal',
      },
      {
        value: 'MM',
        label: 'Myanmar',
      },
      {
        value: 'KH',
        label: 'Cambodia',
      },
      {
        value: 'LA',
        label: 'Laos',
      },
      {
        value: 'MN',
        label: 'Mongolia',
      },
      {
        value: 'TW',
        label: 'Taiwan',
      },
      {
        value: 'HK',
        label: 'Hong Kong',
      },
      {
        value: 'SA',
        label: 'Saudi Arabia',
      },
      {
        value: 'AE',
        label: 'United Arab Emirates',
      },
      {
        value: 'QA',
        label: 'Qatar',
      },
      {
        value: 'KW',
        label: 'Kuwait',
      },
      {
        value: 'BH',
        label: 'Bahrain',
      },
      {
        value: 'OM',
        label: 'Oman',
      },
      {
        value: 'JO',
        label: 'Jordan',
      },
      {
        value: 'LB',
        label: 'Lebanon',
      },
      {
        value: 'IL',
        label: 'Israel',
      },
      {
        value: 'IQ',
        label: 'Iraq',
      },
      {
        value: 'IR',
        label: 'Iran',
      },
      {
        value: 'AF',
        label: 'Afghanistan',
      },
      {
        value: 'UZ',
        label: 'Uzbekistan',
      },
      {
        value: 'KZ',
        label: 'Kazakhstan',
      },
      {
        value: 'AZ',
        label: 'Azerbaijan',
      },
    ],
  },
  {
    label: 'Africa',
    options: [
      {
        value: 'ZA',
        label: 'South Africa',
      },
      {
        value: 'NG',
        label: 'Nigeria',
      },
      {
        value: 'KE',
        label: 'Kenya',
      },
      {
        value: 'EG',
        label: 'Egypt',
      },
      {
        value: 'ET',
        label: 'Ethiopia',
      },
      {
        value: 'GH',
        label: 'Ghana',
      },
      {
        value: 'TZ',
        label: 'Tanzania',
      },
      {
        value: 'UG',
        label: 'Uganda',
      },
      {
        value: 'RW',
        label: 'Rwanda',
      },
      {
        value: 'SN',
        label: 'Senegal',
      },
      {
        value: 'CI',
        label: "Cote d'Ivoire",
      },
      {
        value: 'CM',
        label: 'Cameroon',
      },
      {
        value: 'MA',
        label: 'Morocco',
      },
      {
        value: 'TN',
        label: 'Tunisia',
      },
      {
        value: 'DZ',
        label: 'Algeria',
      },
      {
        value: 'AO',
        label: 'Angola',
      },
      {
        value: 'MZ',
        label: 'Mozambique',
      },
      {
        value: 'MG',
        label: 'Madagascar',
      },
      {
        value: 'ZM',
        label: 'Zambia',
      },
      {
        value: 'ZW',
        label: 'Zimbabwe',
      },
      {
        value: 'BW',
        label: 'Botswana',
      },
      {
        value: 'MW',
        label: 'Malawi',
      },
      {
        value: 'NA',
        label: 'Namibia',
      },
      {
        value: 'LY',
        label: 'Libya',
      },
      {
        value: 'SD',
        label: 'Sudan',
      },
      {
        value: 'CD',
        label: 'DR Congo',
      },
      {
        value: 'CG',
        label: 'Congo',
      },
      {
        value: 'ML',
        label: 'Mali',
      },
      {
        value: 'BF',
        label: 'Burkina Faso',
      },
      {
        value: 'NE',
        label: 'Niger',
      },
    ],
  },
  {
    label: 'Oceania',
    options: [
      {
        value: 'AU',
        label: 'Australia',
      },
      {
        value: 'NZ',
        label: 'New Zealand',
      },
      {
        value: 'FJ',
        label: 'Fiji',
      },
      {
        value: 'PG',
        label: 'Papua New Guinea',
      },
      {
        value: 'WS',
        label: 'Samoa',
      },
      {
        value: 'TO',
        label: 'Tonga',
      },
      {
        value: 'VU',
        label: 'Vanuatu',
      },
      {
        value: 'SB',
        label: 'Solomon Islands',
      },
    ],
  },
];

/** Canadian provinces and US states an ID may be issued by. */
export const STATE_OPTION_GROUPS: StepPropertyOptionGroup[] = [
  {
    label: 'Canada',
    options: [
      {
        value: 'AB',
        label: 'Alberta',
      },
      {
        value: 'BC',
        label: 'British Columbia',
      },
      {
        value: 'MB',
        label: 'Manitoba',
      },
      {
        value: 'NB',
        label: 'New Brunswick',
      },
      {
        value: 'NL',
        label: 'Newfoundland and Labrador',
      },
      {
        value: 'NT',
        label: 'Northwest Territories',
      },
      {
        value: 'NS',
        label: 'Nova Scotia',
      },
      {
        value: 'NU',
        label: 'Nunavut',
      },
      {
        value: 'ON',
        label: 'Ontario',
      },
      {
        value: 'PE',
        label: 'Prince Edward Island',
      },
      {
        value: 'QC',
        label: 'Quebec',
      },
      {
        value: 'SK',
        label: 'Saskatchewan',
      },
      {
        value: 'YT',
        label: 'Yukon',
      },
    ],
  },
  {
    label: 'United States',
    options: [
      {
        value: 'AL',
        label: 'Alabama',
      },
      {
        value: 'AK',
        label: 'Alaska',
      },
      {
        value: 'AZ',
        label: 'Arizona',
      },
      {
        value: 'AR',
        label: 'Arkansas',
      },
      {
        value: 'CA',
        label: 'California',
      },
      {
        value: 'CO',
        label: 'Colorado',
      },
      {
        value: 'CT',
        label: 'Connecticut',
      },
      {
        value: 'DE',
        label: 'Delaware',
      },
      {
        value: 'FL',
        label: 'Florida',
      },
      {
        value: 'GA',
        label: 'Georgia',
      },
      {
        value: 'HI',
        label: 'Hawaii',
      },
      {
        value: 'ID',
        label: 'Idaho',
      },
      {
        value: 'IL',
        label: 'Illinois',
      },
      {
        value: 'IN',
        label: 'Indiana',
      },
      {
        value: 'IA',
        label: 'Iowa',
      },
      {
        value: 'KS',
        label: 'Kansas',
      },
      {
        value: 'KY',
        label: 'Kentucky',
      },
      {
        value: 'LA',
        label: 'Louisiana',
      },
      {
        value: 'ME',
        label: 'Maine',
      },
      {
        value: 'MD',
        label: 'Maryland',
      },
      {
        value: 'MA',
        label: 'Massachusetts',
      },
      {
        value: 'MI',
        label: 'Michigan',
      },
      {
        value: 'MN',
        label: 'Minnesota',
      },
      {
        value: 'MS',
        label: 'Mississippi',
      },
      {
        value: 'MO',
        label: 'Missouri',
      },
      {
        value: 'MT',
        label: 'Montana',
      },
      {
        value: 'NE',
        label: 'Nebraska',
      },
      {
        value: 'NV',
        label: 'Nevada',
      },
      {
        value: 'NH',
        label: 'New Hampshire',
      },
      {
        value: 'NJ',
        label: 'New Jersey',
      },
      {
        value: 'NM',
        label: 'New Mexico',
      },
      {
        value: 'NY',
        label: 'New York',
      },
      {
        value: 'NC',
        label: 'North Carolina',
      },
      {
        value: 'ND',
        label: 'North Dakota',
      },
      {
        value: 'OH',
        label: 'Ohio',
      },
      {
        value: 'OK',
        label: 'Oklahoma',
      },
      {
        value: 'OR',
        label: 'Oregon',
      },
      {
        value: 'PA',
        label: 'Pennsylvania',
      },
      {
        value: 'RI',
        label: 'Rhode Island',
      },
      {
        value: 'SC',
        label: 'South Carolina',
      },
      {
        value: 'SD',
        label: 'South Dakota',
      },
      {
        value: 'TN',
        label: 'Tennessee',
      },
      {
        value: 'TX',
        label: 'Texas',
      },
      {
        value: 'UT',
        label: 'Utah',
      },
      {
        value: 'VT',
        label: 'Vermont',
      },
      {
        value: 'VA',
        label: 'Virginia',
      },
      {
        value: 'WA',
        label: 'Washington',
      },
      {
        value: 'WV',
        label: 'West Virginia',
      },
      {
        value: 'WI',
        label: 'Wisconsin',
      },
      {
        value: 'WY',
        label: 'Wyoming',
      },
    ],
  },
];

/** Continent-level ID document types. All are accepted by default. */
export const ID_TYPE_OPTION_GROUPS: StepPropertyOptionGroup[] = [
  {
    label: 'North America',
    options: [
      {
        value: 'driver-license-ca',
        label: "Driver's License (CA)",
      },
      {
        value: 'passport-ca',
        label: 'Passport (CA)',
      },
      {
        value: 'pr-card-ca',
        label: 'PR Card (CA)',
      },
      {
        value: 'military-id-ca',
        label: 'Military ID (CA)',
      },
      {
        value: 'firearm-license-ca',
        label: 'Firearms License (CA)',
      },
      {
        value: 'nexus-card-ca',
        label: 'Nexus Card (CA)',
      },
      {
        value: 'driver-license-us',
        label: "Driver's License (US)",
      },
      {
        value: 'passport-us',
        label: 'Passport (US)',
      },
      {
        value: 'pr-card-us',
        label: 'Green Card (US)',
      },
      {
        value: 'military-id-us',
        label: 'Military ID (US)',
      },
      {
        value: 'firearm-license-us',
        label: 'Firearms License (US)',
      },
      {
        value: 'nexus-card-us',
        label: 'Nexus Card (US)',
      },
      {
        value: 'driver-license-mx',
        label: "Driver's License (MX)",
      },
      {
        value: 'passport-mx',
        label: 'Passport (MX)',
      },
      {
        value: 'national-id-mx',
        label: 'INE / National ID (MX)',
      },
    ],
  },
  {
    label: 'Europe',
    options: [
      {
        value: 'passport-eu',
        label: 'Passport',
      },
      {
        value: 'driver-license-eu',
        label: "Driver's License",
      },
      {
        value: 'national-id-eu',
        label: 'National ID Card',
      },
      {
        value: 'residence-permit-eu',
        label: 'Residence Permit',
      },
      {
        value: 'military-id-eu',
        label: 'Military ID Card',
      },
    ],
  },
  {
    label: 'South America',
    options: [
      {
        value: 'passport-sa',
        label: 'Passport',
      },
      {
        value: 'driver-license-sa',
        label: "Driver's License",
      },
      {
        value: 'national-id-sa',
        label: 'National ID Card',
      },
    ],
  },
  {
    label: 'Asia',
    options: [
      {
        value: 'passport-as',
        label: 'Passport',
      },
      {
        value: 'driver-license-as',
        label: "Driver's License",
      },
      {
        value: 'national-id-as',
        label: 'National ID Card',
      },
      {
        value: 'aadhaar-in',
        label: 'Aadhaar Card',
      },
      {
        value: 'pan-card-in',
        label: 'PAN Card',
      },
    ],
  },
  {
    label: 'Africa',
    options: [
      {
        value: 'passport-af',
        label: 'Passport',
      },
      {
        value: 'driver-license-af',
        label: "Driver's License",
      },
      {
        value: 'national-id-af',
        label: 'National ID Card',
      },
    ],
  },
  {
    label: 'Oceania',
    options: [
      {
        value: 'passport-oc',
        label: 'Passport',
      },
      {
        value: 'driver-license-oc',
        label: "Driver's License",
      },
      {
        value: 'national-id-oc',
        label: 'National ID Card',
      },
      {
        value: 'medicare-card-au',
        label: 'Medicare Card',
      },
    ],
  },
];

/** Country-specific ID documents. None are accepted by default. */
export const COUNTRY_ID_TYPE_OPTION_GROUPS: StepPropertyOptionGroup[] = [
  {
    label: 'Africa',
    options: [
      {
        value: 'cid-dz',
        label: 'Algeria: Biometric National Identity Card',
      },
      {
        value: 'cid-ao',
        label: 'Angola: Identity Card',
      },
      {
        value: 'cid-bj',
        label: 'Benin: Biometric National ID Card',
      },
      {
        value: 'cid-bw',
        label: 'Botswana: National Identity Card',
      },
      {
        value: 'cid-bf',
        label: 'Burkina Faso: National Identity Card',
      },
      {
        value: 'cid-bi',
        label: 'Burundi: National Identity Card',
      },
      {
        value: 'cid-cv',
        label: 'Cabo Verde: National Identification Card',
      },
      {
        value: 'cid-cm',
        label: 'Cameroon: National Identity Card',
      },
      {
        value: 'cid-cf',
        label: 'Central African Republic: National Identity Card',
      },
      {
        value: 'cid-td',
        label: 'Chad: National Identity Card',
      },
      {
        value: 'cid-km',
        label: 'Comoros: National Identity Card',
      },
      {
        value: 'cid-cg',
        label: 'Congo (Rep.): National Identity Card',
      },
      {
        value: 'cid-cd',
        label: 'Congo (DRC): National Identity Card',
      },
      {
        value: 'cid-ci',
        label: "Côte d'Ivoire: National Identity Card",
      },
      {
        value: 'cid-dj',
        label: 'Djibouti: National Identity Card',
      },
      {
        value: 'cid-eg',
        label: 'Egypt: National ID Card',
      },
      {
        value: 'cid-gq',
        label: 'Equatorial Guinea: Personal Identity Document',
      },
      {
        value: 'cid-er',
        label: 'Eritrea: National Identity Card',
      },
      {
        value: 'cid-sz',
        label: 'Eswatini: National Identity Card',
      },
      {
        value: 'cid-et',
        label: 'Ethiopia: National Digital ID',
      },
      {
        value: 'cid-ga',
        label: 'Gabon: National Identity Card',
      },
      {
        value: 'cid-gm',
        label: 'Gambia: National Identity Card',
      },
      {
        value: 'cid-gh',
        label: 'Ghana: Ghana Card',
      },
      {
        value: 'cid-gn',
        label: 'Guinea: National Identity Card',
      },
      {
        value: 'cid-gw',
        label: 'Guinea-Bissau: Identity Card',
      },
      {
        value: 'cid-ke',
        label: 'Kenya: National Identity Card',
      },
      {
        value: 'cid-ls',
        label: 'Lesotho: National Identity Card',
      },
      {
        value: 'cid-lr',
        label: 'Liberia: National Identification Card',
      },
      {
        value: 'cid-ly',
        label: 'Libya: National ID Number & Card',
      },
      {
        value: 'cid-mg',
        label: 'Madagascar: National Identity Card',
      },
      {
        value: 'cid-mw',
        label: 'Malawi: National Identity Card',
      },
      {
        value: 'cid-ml',
        label: 'Mali: Biometric National ID Card',
      },
      {
        value: 'cid-mr',
        label: 'Mauritania: National Identity Card',
      },
      {
        value: 'cid-mu',
        label: 'Mauritius: National Identity Card',
      },
      {
        value: 'cid-ma',
        label: 'Morocco: Electronic National Identity Card',
      },
      {
        value: 'cid-mz',
        label: 'Mozambique: Identity Card',
      },
      {
        value: 'cid-na',
        label: 'Namibia: National Identity Card',
      },
      {
        value: 'cid-ne',
        label: 'Niger: National Identity Card',
      },
      {
        value: 'cid-ng',
        label: 'Nigeria: National Identification Number & NIN Slip / Card',
      },
      {
        value: 'cid-ng-bvn',
        label: 'Nigeria: Bank Verification Number',
      },
      {
        value: 'cid-rw',
        label: 'Rwanda: National Identity Card',
      },
      {
        value: 'cid-st',
        label: 'São Tomé & Príncipe: Identity Card',
      },
      {
        value: 'cid-sn',
        label: 'Senegal: Biometric National ID Card',
      },
      {
        value: 'cid-sc',
        label: 'Seychelles: National Identity Card',
      },
      {
        value: 'cid-sl',
        label: 'Sierra Leone: National Identity Card',
      },
      {
        value: 'cid-so',
        label: 'Somalia: National Identity Card',
      },
      {
        value: 'cid-za',
        label: 'South Africa: Smart ID Card',
      },
      {
        value: 'cid-za-said',
        label: 'South Africa: South African ID number (Home Affairs)',
      },
      {
        value: 'cid-ss',
        label: 'South Sudan: National Identity Card',
      },
      {
        value: 'cid-sd',
        label: 'Sudan: National Identity Card',
      },
      {
        value: 'cid-tz',
        label: 'Tanzania: National Identity Card',
      },
      {
        value: 'cid-tg',
        label: 'Togo: National Identity Card / e-ID',
      },
      {
        value: 'cid-tn',
        label: 'Tunisia: National Identity Card',
      },
      {
        value: 'cid-ug',
        label: 'Uganda: National Identity Card',
      },
      {
        value: 'cid-zm',
        label: 'Zambia: National Registration Card',
      },
      {
        value: 'cid-zw',
        label: 'Zimbabwe: National Registration Card',
      },
    ],
  },
  {
    label: 'Americas',
    options: [
      {
        value: 'cid-ag',
        label: 'Antigua & Barbuda: National Identification Card',
      },
      {
        value: 'cid-ar',
        label: 'Argentina: National Identity Document',
      },
      {
        value: 'cid-bs',
        label: "Bahamas: National Insurance Card / Voter's Card",
      },
      {
        value: 'cid-bb',
        label: 'Barbados: Barbados National ID Card',
      },
      {
        value: 'cid-bz',
        label: 'Belize: Social Security Card',
      },
      {
        value: 'cid-bo',
        label: 'Bolivia: Identity Card',
      },
      {
        value: 'cid-br',
        label: 'Brazil: National Identity Card',
      },
      {
        value: 'cid-ca',
        label: 'Canada: Provincial Photo ID Cards (non-driver)',
      },
      {
        value: 'cid-cl',
        label: 'Chile: Identity Card',
      },
      {
        value: 'cid-co',
        label: 'Colombia: Citizenship Card',
      },
      {
        value: 'cid-cr',
        label: 'Costa Rica: Identity Card',
      },
      {
        value: 'cid-cu',
        label: 'Cuba: Identity Card',
      },
      {
        value: 'cid-dm',
        label: 'Dominica: National ID Card',
      },
      {
        value: 'cid-do',
        label: 'Dominican Republic: Identity & Electoral Card',
      },
      {
        value: 'cid-ec',
        label: 'Ecuador: Identity Card',
      },
      {
        value: 'cid-sv',
        label: 'El Salvador: Unique Identity Document',
      },
      {
        value: 'cid-gd',
        label: 'Grenada: National Identification Card',
      },
      {
        value: 'cid-gt',
        label: 'Guatemala: Personal Identification Document',
      },
      {
        value: 'cid-gy',
        label: 'Guyana: National Identification Card',
      },
      {
        value: 'cid-ht',
        label: 'Haiti: National Identification Card',
      },
      {
        value: 'cid-hn',
        label: 'Honduras: National Identity Document',
      },
      {
        value: 'cid-jm',
        label: 'Jamaica: National Identification Card (NIDS)',
      },
      {
        value: 'cid-mx',
        label: 'Mexico: Voter Credential (de facto national ID)',
      },
      {
        value: 'cid-mx-curp',
        label: 'Mexico: CURP (RENAPO)',
      },
      {
        value: 'cid-ni',
        label: 'Nicaragua: Identity Card',
      },
      {
        value: 'cid-pa',
        label: 'Panama: Identity Card',
      },
      {
        value: 'cid-py',
        label: 'Paraguay: Identity Card',
      },
      {
        value: 'cid-pe',
        label: 'Peru: National Identity Document',
      },
      {
        value: 'cid-kn',
        label: 'St. Kitts & Nevis: National Identification Card',
      },
      {
        value: 'cid-lc',
        label: 'St. Lucia: National Identification Card',
      },
      {
        value: 'cid-vc',
        label: 'St. Vincent & the Grenadines: National Identification Card',
      },
      {
        value: 'cid-sr',
        label: 'Suriname: Identity Card',
      },
      {
        value: 'cid-tt',
        label: 'Trinidad & Tobago: National Identification Card',
      },
      {
        value: 'cid-us',
        label: 'United States: State ID Card (non-driver) / Social Security Number',
      },
      {
        value: 'cid-uy',
        label: 'Uruguay: Identity Card',
      },
      {
        value: 'cid-ve',
        label: 'Venezuela: Identity Card',
      },
    ],
  },
  {
    label: 'Asia',
    options: [
      {
        value: 'cid-af',
        label: 'Afghanistan: National Identity Card',
      },
      {
        value: 'cid-am',
        label: 'Armenia: Identification Card',
      },
      {
        value: 'cid-az',
        label: 'Azerbaijan: Identity Card',
      },
      {
        value: 'cid-bh',
        label: 'Bahrain: Identity Card',
      },
      {
        value: 'cid-bd',
        label: 'Bangladesh: National Identity Card',
      },
      {
        value: 'cid-bt',
        label: 'Bhutan: Citizenship Identity Card',
      },
      {
        value: 'cid-bn',
        label: 'Brunei: Identity Card',
      },
      {
        value: 'cid-kh',
        label: 'Cambodia: Khmer Identity Card',
      },
      {
        value: 'cid-cn',
        label: 'China: Resident Identity Card',
      },
      {
        value: 'cid-ge',
        label: 'Georgia: Identity Card',
      },
      {
        value: 'cid-hk',
        label: 'Hong Kong SAR: Hong Kong Identity Card',
      },
      {
        value: 'cid-mo',
        label: 'Macau SAR: Macau Resident Identity Card',
      },
      {
        value: 'cid-in',
        label: 'India: Aadhaar',
      },
      {
        value: 'cid-id',
        label: 'Indonesia: Resident Identity Card',
      },
      {
        value: 'cid-ir',
        label: 'Iran: National Card',
      },
      {
        value: 'cid-iq',
        label: 'Iraq: Unified National Card',
      },
      {
        value: 'cid-il',
        label: 'Israel: Identity Card',
      },
      {
        value: 'cid-jp',
        label: 'Japan: Individual Number Card',
      },
      {
        value: 'cid-jo',
        label: 'Jordan: National Identity Card',
      },
      {
        value: 'cid-kz',
        label: 'Kazakhstan: Identity Card',
      },
      {
        value: 'cid-kw',
        label: 'Kuwait: Civil ID',
      },
      {
        value: 'cid-kg',
        label: 'Kyrgyzstan: Identity Card',
      },
      {
        value: 'cid-la',
        label: 'Laos: National Identity Card',
      },
      {
        value: 'cid-lb',
        label: 'Lebanon: National Identity Card',
      },
      {
        value: 'cid-my',
        label: 'Malaysia: National Identity Card',
      },
      {
        value: 'cid-mv',
        label: 'Maldives: National Identity Card',
      },
      {
        value: 'cid-mn',
        label: 'Mongolia: National Identity Card',
      },
      {
        value: 'cid-mm',
        label: 'Myanmar: Citizenship Scrutiny Card',
      },
      {
        value: 'cid-np',
        label: 'Nepal: National Identity Card',
      },
      {
        value: 'cid-kp',
        label: "North Korea: Citizen's Certificate",
      },
      {
        value: 'cid-om',
        label: 'Oman: National ID Card',
      },
      {
        value: 'cid-pk',
        label: 'Pakistan: Computerized National Identity Card',
      },
      {
        value: 'cid-ps',
        label: 'Palestine: Identity Card',
      },
      {
        value: 'cid-ph',
        label: 'Philippines: Philippine Identification (National ID)',
      },
      {
        value: 'cid-qa',
        label: 'Qatar: Qatar ID Card',
      },
      {
        value: 'cid-sa',
        label: 'Saudi Arabia: National Identity Card',
      },
      {
        value: 'cid-sg',
        label: 'Singapore: National Registration Identity Card',
      },
      {
        value: 'cid-kr',
        label: 'South Korea: Resident Registration Card',
      },
      {
        value: 'cid-lk',
        label: 'Sri Lanka: National Identity Card',
      },
      {
        value: 'cid-sy',
        label: 'Syria: National Identity Card',
      },
      {
        value: 'cid-tw',
        label: 'Taiwan: National Identification Card',
      },
      {
        value: 'cid-tj',
        label: 'Tajikistan: Identity Card / Internal Passport',
      },
      {
        value: 'cid-th',
        label: 'Thailand: National Identity Card',
      },
      {
        value: 'cid-tl',
        label: 'Timor-Leste: Identity Card',
      },
      {
        value: 'cid-tm',
        label: 'Turkmenistan: Internal Passport',
      },
      {
        value: 'cid-ae',
        label: 'United Arab Emirates: Emirates ID',
      },
      {
        value: 'cid-uz',
        label: 'Uzbekistan: Identity Card',
      },
      {
        value: 'cid-vn',
        label: 'Vietnam: Citizen Identity Card',
      },
      {
        value: 'cid-ye',
        label: 'Yemen: National Identity Card',
      },
    ],
  },
  {
    label: 'Europe',
    options: [
      {
        value: 'cid-al',
        label: 'Albania: Identity Card',
      },
      {
        value: 'cid-ad',
        label: 'Andorra: Passport is sole national doc; census registration',
      },
      {
        value: 'cid-at',
        label: 'Austria: Identity Card',
      },
      {
        value: 'cid-by',
        label: 'Belarus: Identity Card',
      },
      {
        value: 'cid-be',
        label: 'Belgium: Electronic Identity Card',
      },
      {
        value: 'cid-ba',
        label: 'Bosnia & Herzegovina: Identity Card',
      },
      {
        value: 'cid-bg',
        label: 'Bulgaria: Identity Card',
      },
      {
        value: 'cid-hr',
        label: 'Croatia: Identity Card',
      },
      {
        value: 'cid-cy',
        label: 'Cyprus: Identity Card',
      },
      {
        value: 'cid-cz',
        label: 'Czechia: Identity Card',
      },
      {
        value: 'cid-dk',
        label: 'Denmark: CPR number + MitID (digital)',
      },
      {
        value: 'cid-ee',
        label: 'Estonia: Identity Card',
      },
      {
        value: 'cid-fi',
        label: 'Finland: Identity Card',
      },
      {
        value: 'cid-fr',
        label: 'France: National Identity Card',
      },
      {
        value: 'cid-de',
        label: 'Germany: Identity Card',
      },
      {
        value: 'cid-gr',
        label: 'Greece: Identity Card',
      },
      {
        value: 'cid-hu',
        label: 'Hungary: Identity Card',
      },
      {
        value: 'cid-is',
        label: 'Iceland: Identity Card',
      },
      {
        value: 'cid-ie',
        label: 'Ireland: Public Services Card (PSC) + PPS Number',
      },
      {
        value: 'cid-it',
        label: 'Italy: Electronic Identity Card',
      },
      {
        value: 'cid-xk',
        label: 'Kosovo: Identity Card',
      },
      {
        value: 'cid-lv',
        label: 'Latvia: Identity Card',
      },
      {
        value: 'cid-li',
        label: 'Liechtenstein: Identity Card',
      },
      {
        value: 'cid-lt',
        label: 'Lithuania: Identity Card',
      },
      {
        value: 'cid-lu',
        label: 'Luxembourg: Identity Card',
      },
      {
        value: 'cid-mt',
        label: 'Malta: Identity Card',
      },
      {
        value: 'cid-md',
        label: 'Moldova: Identity Card',
      },
      {
        value: 'cid-mc',
        label: 'Monaco: Identity Card',
      },
      {
        value: 'cid-me',
        label: 'Montenegro: Identity Card',
      },
      {
        value: 'cid-nl',
        label: 'Netherlands: Identity Card',
      },
      {
        value: 'cid-mk',
        label: 'North Macedonia: Identity Card',
      },
      {
        value: 'cid-no',
        label: 'Norway: National Identity Card',
      },
      {
        value: 'cid-pl',
        label: 'Poland: Identity Card',
      },
      {
        value: 'cid-pt',
        label: 'Portugal: Citizen Card',
      },
      {
        value: 'cid-ro',
        label: 'Romania: Identity Card',
      },
      {
        value: 'cid-ru',
        label: 'Russia: Internal Passport',
      },
      {
        value: 'cid-sm',
        label: 'San Marino: Identity Card',
      },
      {
        value: 'cid-rs',
        label: 'Serbia: Identity Card',
      },
      {
        value: 'cid-sk',
        label: 'Slovakia: Identity Card',
      },
      {
        value: 'cid-si',
        label: 'Slovenia: Identity Card',
      },
      {
        value: 'cid-es',
        label: 'Spain: National Identity Document',
      },
      {
        value: 'cid-se',
        label: 'Sweden: National Identity Card',
      },
      {
        value: 'cid-ch',
        label: 'Switzerland: Identity Card',
      },
      {
        value: 'cid-ua',
        label: 'Ukraine: Identity Card',
      },
      {
        value: 'cid-gb',
        label: 'United Kingdom: (digital ID scheme announced; not yet issued)',
      },
      {
        value: 'cid-va',
        label: 'Vatican City: Vatican Identity Card',
      },
    ],
  },
  {
    label: 'Oceania',
    options: [
      {
        value: 'cid-au',
        label: 'Australia: State/Territory Photo Card (non-driver); Digital ID (myID)',
      },
      {
        value: 'cid-fj',
        label: 'Fiji: (No single national ID)',
      },
      {
        value: 'cid-ki',
        label: 'Kiribati: National Identity Card',
      },
      {
        value: 'cid-mh',
        label: 'Marshall Islands: Social Security Card',
      },
      {
        value: 'cid-fm',
        label: 'Micronesia: Voter ID / SSN Card',
      },
      {
        value: 'cid-nr',
        label: 'Nauru: National ID (none issued)',
      },
      {
        value: 'cid-nz',
        label: 'New Zealand: Kiwi Access Card (18+); RealMe (digital)',
      },
      {
        value: 'cid-pw',
        label: 'Palau: Social Security Card',
      },
      {
        value: 'cid-pg',
        label: 'Papua New Guinea: National Identity Card',
      },
      {
        value: 'cid-ws',
        label: 'Samoa: National Identity Card',
      },
      {
        value: 'cid-sb',
        label: 'Solomon Islands: Voter ID Card',
      },
      {
        value: 'cid-to',
        label: 'Tonga: National Identity Card',
      },
      {
        value: 'cid-tv',
        label: 'Tuvalu: National Identity Card',
      },
      {
        value: 'cid-vu',
        label: 'Vanuatu: National Identity Card',
      },
    ],
  },
];

/**
 * Jurisdictions for IP rules: countries as ISO 3166-1 alpha-2 (`US`) and subdivisions
 * as ISO 3166-2 (`US-NJ`).
 */
export const JURISDICTION_OPTION_GROUPS: StepPropertyOptionGroup[] = [
  {
    label: 'Countries',
    options: [
      {
        value: 'AD',
        label: 'Andorra',
      },
      {
        value: 'AE',
        label: 'United Arab Emirates',
      },
      {
        value: 'AF',
        label: 'Afghanistan',
      },
      {
        value: 'AG',
        label: 'Antigua and Barbuda',
      },
      {
        value: 'AI',
        label: 'Anguilla',
      },
      {
        value: 'AL',
        label: 'Albania',
      },
      {
        value: 'AM',
        label: 'Armenia',
      },
      {
        value: 'AO',
        label: 'Angola',
      },
      {
        value: 'AQ',
        label: 'Antarctica',
      },
      {
        value: 'AR',
        label: 'Argentina',
      },
      {
        value: 'AS',
        label: 'American Samoa',
      },
      {
        value: 'AT',
        label: 'Austria',
      },
      {
        value: 'AU',
        label: 'Australia',
      },
      {
        value: 'AW',
        label: 'Aruba',
      },
      {
        value: 'AX',
        label: 'Alland Islands',
      },
      {
        value: 'AZ',
        label: 'Azerbaijan',
      },
      {
        value: 'BA',
        label: 'Bosnia and Herzegovina',
      },
      {
        value: 'BB',
        label: 'Barbados',
      },
      {
        value: 'BD',
        label: 'Bangladesh',
      },
      {
        value: 'BE',
        label: 'Belgium',
      },
      {
        value: 'BF',
        label: 'Burkina Faso',
      },
      {
        value: 'BG',
        label: 'Bulgaria',
      },
      {
        value: 'BH',
        label: 'Bahrain',
      },
      {
        value: 'BI',
        label: 'Burundi',
      },
      {
        value: 'BJ',
        label: 'Benin',
      },
      {
        value: 'BL',
        label: 'Saint Barthelemy',
      },
      {
        value: 'BM',
        label: 'Bermuda',
      },
      {
        value: 'BN',
        label: 'Brunei Darussalam',
      },
      {
        value: 'BO',
        label: 'Bolivia',
      },
      {
        value: 'BR',
        label: 'Brazil',
      },
      {
        value: 'BS',
        label: 'Bahamas',
      },
      {
        value: 'BT',
        label: 'Bhutan',
      },
      {
        value: 'BV',
        label: 'Bouvet Island',
      },
      {
        value: 'BW',
        label: 'Botswana',
      },
      {
        value: 'BY',
        label: 'Belarus',
      },
      {
        value: 'BZ',
        label: 'Belize',
      },
      {
        value: 'CA',
        label: 'Canada',
      },
      {
        value: 'CC',
        label: 'Cocos (Keeling) Islands',
      },
      {
        value: 'CD',
        label: 'Congo, Democratic Republic of the',
      },
      {
        value: 'CF',
        label: 'Central African Republic',
      },
      {
        value: 'CG',
        label: 'Congo, Republic of the',
      },
      {
        value: 'CH',
        label: 'Switzerland',
      },
      {
        value: 'CI',
        label: "Cote d'Ivoire",
      },
      {
        value: 'CK',
        label: 'Cook Islands',
      },
      {
        value: 'CL',
        label: 'Chile',
      },
      {
        value: 'CM',
        label: 'Cameroon',
      },
      {
        value: 'CN',
        label: 'China',
      },
      {
        value: 'CO',
        label: 'Colombia',
      },
      {
        value: 'CR',
        label: 'Costa Rica',
      },
      {
        value: 'CU',
        label: 'Cuba',
      },
      {
        value: 'CV',
        label: 'Cape Verde',
      },
      {
        value: 'CW',
        label: 'Curacao',
      },
      {
        value: 'CX',
        label: 'Christmas Island',
      },
      {
        value: 'CY',
        label: 'Cyprus',
      },
      {
        value: 'CZ',
        label: 'Czech Republic',
      },
      {
        value: 'DE',
        label: 'Germany',
      },
      {
        value: 'DJ',
        label: 'Djibouti',
      },
      {
        value: 'DK',
        label: 'Denmark',
      },
      {
        value: 'DM',
        label: 'Dominica',
      },
      {
        value: 'DO',
        label: 'Dominican Republic',
      },
      {
        value: 'DZ',
        label: 'Algeria',
      },
      {
        value: 'EC',
        label: 'Ecuador',
      },
      {
        value: 'EE',
        label: 'Estonia',
      },
      {
        value: 'EG',
        label: 'Egypt',
      },
      {
        value: 'EH',
        label: 'Western Sahara',
      },
      {
        value: 'ER',
        label: 'Eritrea',
      },
      {
        value: 'ES',
        label: 'Spain',
      },
      {
        value: 'ET',
        label: 'Ethiopia',
      },
      {
        value: 'FI',
        label: 'Finland',
      },
      {
        value: 'FJ',
        label: 'Fiji',
      },
      {
        value: 'FK',
        label: 'Falkland Islands (Malvinas)',
      },
      {
        value: 'FM',
        label: 'Micronesia, Federated States of',
      },
      {
        value: 'FO',
        label: 'Faroe Islands',
      },
      {
        value: 'FR',
        label: 'France',
      },
      {
        value: 'GA',
        label: 'Gabon',
      },
      {
        value: 'GB',
        label: 'United Kingdom',
      },
      {
        value: 'GD',
        label: 'Grenada',
      },
      {
        value: 'GE',
        label: 'Georgia',
      },
      {
        value: 'GF',
        label: 'French Guiana',
      },
      {
        value: 'GG',
        label: 'Guernsey',
      },
      {
        value: 'GH',
        label: 'Ghana',
      },
      {
        value: 'GI',
        label: 'Gibraltar',
      },
      {
        value: 'GL',
        label: 'Greenland',
      },
      {
        value: 'GM',
        label: 'Gambia',
      },
      {
        value: 'GN',
        label: 'Guinea',
      },
      {
        value: 'GP',
        label: 'Guadeloupe',
      },
      {
        value: 'GQ',
        label: 'Equatorial Guinea',
      },
      {
        value: 'GR',
        label: 'Greece',
      },
      {
        value: 'GS',
        label: 'South Georgia and the South Sandwich Islands',
      },
      {
        value: 'GT',
        label: 'Guatemala',
      },
      {
        value: 'GU',
        label: 'Guam',
      },
      {
        value: 'GW',
        label: 'Guinea-Bissau',
      },
      {
        value: 'GY',
        label: 'Guyana',
      },
      {
        value: 'HK',
        label: 'Hong Kong',
      },
      {
        value: 'HM',
        label: 'Heard Island and McDonald Islands',
      },
      {
        value: 'HN',
        label: 'Honduras',
      },
      {
        value: 'HR',
        label: 'Croatia',
      },
      {
        value: 'HT',
        label: 'Haiti',
      },
      {
        value: 'HU',
        label: 'Hungary',
      },
      {
        value: 'ID',
        label: 'Indonesia',
      },
      {
        value: 'IE',
        label: 'Ireland',
      },
      {
        value: 'IL',
        label: 'Israel',
      },
      {
        value: 'IM',
        label: 'Isle of Man',
      },
      {
        value: 'IN',
        label: 'India',
      },
      {
        value: 'IO',
        label: 'British Indian Ocean Territory',
      },
      {
        value: 'IQ',
        label: 'Iraq',
      },
      {
        value: 'IR',
        label: 'Iran, Islamic Republic of',
      },
      {
        value: 'IS',
        label: 'Iceland',
      },
      {
        value: 'IT',
        label: 'Italy',
      },
      {
        value: 'JE',
        label: 'Jersey',
      },
      {
        value: 'JM',
        label: 'Jamaica',
      },
      {
        value: 'JO',
        label: 'Jordan',
      },
      {
        value: 'JP',
        label: 'Japan',
      },
      {
        value: 'KE',
        label: 'Kenya',
      },
      {
        value: 'KG',
        label: 'Kyrgyzstan',
      },
      {
        value: 'KH',
        label: 'Cambodia',
      },
      {
        value: 'KI',
        label: 'Kiribati',
      },
      {
        value: 'KM',
        label: 'Comoros',
      },
      {
        value: 'KN',
        label: 'Saint Kitts and Nevis',
      },
      {
        value: 'KP',
        label: "Korea, Democratic People's Republic of",
      },
      {
        value: 'KR',
        label: 'Korea, Republic of',
      },
      {
        value: 'KW',
        label: 'Kuwait',
      },
      {
        value: 'KY',
        label: 'Cayman Islands',
      },
      {
        value: 'KZ',
        label: 'Kazakhstan',
      },
      {
        value: 'LA',
        label: "Lao People's Democratic Republic",
      },
      {
        value: 'LB',
        label: 'Lebanon',
      },
      {
        value: 'LC',
        label: 'Saint Lucia',
      },
      {
        value: 'LI',
        label: 'Liechtenstein',
      },
      {
        value: 'LK',
        label: 'Sri Lanka',
      },
      {
        value: 'LR',
        label: 'Liberia',
      },
      {
        value: 'LS',
        label: 'Lesotho',
      },
      {
        value: 'LT',
        label: 'Lithuania',
      },
      {
        value: 'LU',
        label: 'Luxembourg',
      },
      {
        value: 'LV',
        label: 'Latvia',
      },
      {
        value: 'LY',
        label: 'Libya',
      },
      {
        value: 'MA',
        label: 'Morocco',
      },
      {
        value: 'MC',
        label: 'Monaco',
      },
      {
        value: 'MD',
        label: 'Moldova, Republic of',
      },
      {
        value: 'ME',
        label: 'Montenegro',
      },
      {
        value: 'MF',
        label: 'Saint Martin (French part)',
      },
      {
        value: 'MG',
        label: 'Madagascar',
      },
      {
        value: 'MH',
        label: 'Marshall Islands',
      },
      {
        value: 'MK',
        label: 'Macedonia, the Former Yugoslav Republic of',
      },
      {
        value: 'ML',
        label: 'Mali',
      },
      {
        value: 'MM',
        label: 'Myanmar',
      },
      {
        value: 'MN',
        label: 'Mongolia',
      },
      {
        value: 'MO',
        label: 'Macao',
      },
      {
        value: 'MP',
        label: 'Northern Mariana Islands',
      },
      {
        value: 'MQ',
        label: 'Martinique',
      },
      {
        value: 'MR',
        label: 'Mauritania',
      },
      {
        value: 'MS',
        label: 'Montserrat',
      },
      {
        value: 'MT',
        label: 'Malta',
      },
      {
        value: 'MU',
        label: 'Mauritius',
      },
      {
        value: 'MV',
        label: 'Maldives',
      },
      {
        value: 'MW',
        label: 'Malawi',
      },
      {
        value: 'MX',
        label: 'Mexico',
      },
      {
        value: 'MY',
        label: 'Malaysia',
      },
      {
        value: 'MZ',
        label: 'Mozambique',
      },
      {
        value: 'NA',
        label: 'Namibia',
      },
      {
        value: 'NC',
        label: 'New Caledonia',
      },
      {
        value: 'NE',
        label: 'Niger',
      },
      {
        value: 'NF',
        label: 'Norfolk Island',
      },
      {
        value: 'NG',
        label: 'Nigeria',
      },
      {
        value: 'NI',
        label: 'Nicaragua',
      },
      {
        value: 'NL',
        label: 'Netherlands',
      },
      {
        value: 'NO',
        label: 'Norway',
      },
      {
        value: 'NP',
        label: 'Nepal',
      },
      {
        value: 'NR',
        label: 'Nauru',
      },
      {
        value: 'NU',
        label: 'Niue',
      },
      {
        value: 'NZ',
        label: 'New Zealand',
      },
      {
        value: 'OM',
        label: 'Oman',
      },
      {
        value: 'PA',
        label: 'Panama',
      },
      {
        value: 'PE',
        label: 'Peru',
      },
      {
        value: 'PF',
        label: 'French Polynesia',
      },
      {
        value: 'PG',
        label: 'Papua New Guinea',
      },
      {
        value: 'PH',
        label: 'Philippines',
      },
      {
        value: 'PK',
        label: 'Pakistan',
      },
      {
        value: 'PL',
        label: 'Poland',
      },
      {
        value: 'PM',
        label: 'Saint Pierre and Miquelon',
      },
      {
        value: 'PN',
        label: 'Pitcairn',
      },
      {
        value: 'PR',
        label: 'Puerto Rico',
      },
      {
        value: 'PS',
        label: 'Palestine, State of',
      },
      {
        value: 'PT',
        label: 'Portugal',
      },
      {
        value: 'PW',
        label: 'Palau',
      },
      {
        value: 'PY',
        label: 'Paraguay',
      },
      {
        value: 'QA',
        label: 'Qatar',
      },
      {
        value: 'RE',
        label: 'Reunion',
      },
      {
        value: 'RO',
        label: 'Romania',
      },
      {
        value: 'RS',
        label: 'Serbia',
      },
      {
        value: 'RU',
        label: 'Russian Federation',
      },
      {
        value: 'RW',
        label: 'Rwanda',
      },
      {
        value: 'SA',
        label: 'Saudi Arabia',
      },
      {
        value: 'SB',
        label: 'Solomon Islands',
      },
      {
        value: 'SC',
        label: 'Seychelles',
      },
      {
        value: 'SD',
        label: 'Sudan',
      },
      {
        value: 'SE',
        label: 'Sweden',
      },
      {
        value: 'SG',
        label: 'Singapore',
      },
      {
        value: 'SH',
        label: 'Saint Helena',
      },
      {
        value: 'SI',
        label: 'Slovenia',
      },
      {
        value: 'SJ',
        label: 'Svalbard and Jan Mayen',
      },
      {
        value: 'SK',
        label: 'Slovakia',
      },
      {
        value: 'SL',
        label: 'Sierra Leone',
      },
      {
        value: 'SM',
        label: 'San Marino',
      },
      {
        value: 'SN',
        label: 'Senegal',
      },
      {
        value: 'SO',
        label: 'Somalia',
      },
      {
        value: 'SR',
        label: 'Suriname',
      },
      {
        value: 'SS',
        label: 'South Sudan',
      },
      {
        value: 'ST',
        label: 'Sao Tome and Principe',
      },
      {
        value: 'SV',
        label: 'El Salvador',
      },
      {
        value: 'SX',
        label: 'Sint Maarten (Dutch part)',
      },
      {
        value: 'SY',
        label: 'Syrian Arab Republic',
      },
      {
        value: 'SZ',
        label: 'Swaziland',
      },
      {
        value: 'TC',
        label: 'Turks and Caicos Islands',
      },
      {
        value: 'TD',
        label: 'Chad',
      },
      {
        value: 'TF',
        label: 'French Southern Territories',
      },
      {
        value: 'TG',
        label: 'Togo',
      },
      {
        value: 'TH',
        label: 'Thailand',
      },
      {
        value: 'TJ',
        label: 'Tajikistan',
      },
      {
        value: 'TK',
        label: 'Tokelau',
      },
      {
        value: 'TL',
        label: 'Timor-Leste',
      },
      {
        value: 'TM',
        label: 'Turkmenistan',
      },
      {
        value: 'TN',
        label: 'Tunisia',
      },
      {
        value: 'TO',
        label: 'Tonga',
      },
      {
        value: 'TR',
        label: 'Turkey',
      },
      {
        value: 'TT',
        label: 'Trinidad and Tobago',
      },
      {
        value: 'TV',
        label: 'Tuvalu',
      },
      {
        value: 'TW',
        label: 'Taiwan, Province of China',
      },
      {
        value: 'TZ',
        label: 'United Republic of Tanzania',
      },
      {
        value: 'UA',
        label: 'Ukraine',
      },
      {
        value: 'UG',
        label: 'Uganda',
      },
      {
        value: 'US',
        label: 'United States',
      },
      {
        value: 'UY',
        label: 'Uruguay',
      },
      {
        value: 'UZ',
        label: 'Uzbekistan',
      },
      {
        value: 'VA',
        label: 'Holy See (Vatican City State)',
      },
      {
        value: 'VC',
        label: 'Saint Vincent and the Grenadines',
      },
      {
        value: 'VE',
        label: 'Venezuela',
      },
      {
        value: 'VG',
        label: 'British Virgin Islands',
      },
      {
        value: 'VI',
        label: 'US Virgin Islands',
      },
      {
        value: 'VN',
        label: 'Vietnam',
      },
      {
        value: 'VU',
        label: 'Vanuatu',
      },
      {
        value: 'WF',
        label: 'Wallis and Futuna',
      },
      {
        value: 'WS',
        label: 'Samoa',
      },
      {
        value: 'XK',
        label: 'Kosovo',
      },
      {
        value: 'YE',
        label: 'Yemen',
      },
      {
        value: 'YT',
        label: 'Mayotte',
      },
      {
        value: 'ZA',
        label: 'South Africa',
      },
      {
        value: 'ZM',
        label: 'Zambia',
      },
      {
        value: 'ZW',
        label: 'Zimbabwe',
      },
    ],
  },
  {
    label: 'United States',
    options: [
      {
        value: 'US-AL',
        label: 'Alabama',
      },
      {
        value: 'US-AK',
        label: 'Alaska',
      },
      {
        value: 'US-AZ',
        label: 'Arizona',
      },
      {
        value: 'US-AR',
        label: 'Arkansas',
      },
      {
        value: 'US-CA',
        label: 'California',
      },
      {
        value: 'US-CO',
        label: 'Colorado',
      },
      {
        value: 'US-CT',
        label: 'Connecticut',
      },
      {
        value: 'US-DE',
        label: 'Delaware',
      },
      {
        value: 'US-FL',
        label: 'Florida',
      },
      {
        value: 'US-GA',
        label: 'Georgia',
      },
      {
        value: 'US-HI',
        label: 'Hawaii',
      },
      {
        value: 'US-ID',
        label: 'Idaho',
      },
      {
        value: 'US-IL',
        label: 'Illinois',
      },
      {
        value: 'US-IN',
        label: 'Indiana',
      },
      {
        value: 'US-IA',
        label: 'Iowa',
      },
      {
        value: 'US-KS',
        label: 'Kansas',
      },
      {
        value: 'US-KY',
        label: 'Kentucky',
      },
      {
        value: 'US-LA',
        label: 'Louisiana',
      },
      {
        value: 'US-ME',
        label: 'Maine',
      },
      {
        value: 'US-MD',
        label: 'Maryland',
      },
      {
        value: 'US-MA',
        label: 'Massachusetts',
      },
      {
        value: 'US-MI',
        label: 'Michigan',
      },
      {
        value: 'US-MN',
        label: 'Minnesota',
      },
      {
        value: 'US-MS',
        label: 'Mississippi',
      },
      {
        value: 'US-MO',
        label: 'Missouri',
      },
      {
        value: 'US-MT',
        label: 'Montana',
      },
      {
        value: 'US-NE',
        label: 'Nebraska',
      },
      {
        value: 'US-NV',
        label: 'Nevada',
      },
      {
        value: 'US-NH',
        label: 'New Hampshire',
      },
      {
        value: 'US-NJ',
        label: 'New Jersey',
      },
      {
        value: 'US-NM',
        label: 'New Mexico',
      },
      {
        value: 'US-NY',
        label: 'New York',
      },
      {
        value: 'US-NC',
        label: 'North Carolina',
      },
      {
        value: 'US-ND',
        label: 'North Dakota',
      },
      {
        value: 'US-OH',
        label: 'Ohio',
      },
      {
        value: 'US-OK',
        label: 'Oklahoma',
      },
      {
        value: 'US-OR',
        label: 'Oregon',
      },
      {
        value: 'US-PA',
        label: 'Pennsylvania',
      },
      {
        value: 'US-RI',
        label: 'Rhode Island',
      },
      {
        value: 'US-SC',
        label: 'South Carolina',
      },
      {
        value: 'US-SD',
        label: 'South Dakota',
      },
      {
        value: 'US-TN',
        label: 'Tennessee',
      },
      {
        value: 'US-TX',
        label: 'Texas',
      },
      {
        value: 'US-UT',
        label: 'Utah',
      },
      {
        value: 'US-VT',
        label: 'Vermont',
      },
      {
        value: 'US-VA',
        label: 'Virginia',
      },
      {
        value: 'US-WA',
        label: 'Washington',
      },
      {
        value: 'US-WV',
        label: 'West Virginia',
      },
      {
        value: 'US-WI',
        label: 'Wisconsin',
      },
      {
        value: 'US-WY',
        label: 'Wyoming',
      },
    ],
  },
  {
    label: 'Canada',
    options: [
      {
        value: 'CA-AB',
        label: 'Alberta',
      },
      {
        value: 'CA-BC',
        label: 'British Columbia',
      },
      {
        value: 'CA-MB',
        label: 'Manitoba',
      },
      {
        value: 'CA-NB',
        label: 'New Brunswick',
      },
      {
        value: 'CA-NL',
        label: 'Newfoundland and Labrador',
      },
      {
        value: 'CA-NT',
        label: 'Northwest Territories',
      },
      {
        value: 'CA-NS',
        label: 'Nova Scotia',
      },
      {
        value: 'CA-NU',
        label: 'Nunavut',
      },
      {
        value: 'CA-ON',
        label: 'Ontario',
      },
      {
        value: 'CA-PE',
        label: 'Prince Edward Island',
      },
      {
        value: 'CA-QC',
        label: 'Quebec',
      },
      {
        value: 'CA-SK',
        label: 'Saskatchewan',
      },
      {
        value: 'CA-YT',
        label: 'Yukon',
      },
    ],
  },
  {
    label: 'Nigeria',
    options: [
      {
        value: 'NG-AB',
        label: 'Abia',
      },
      {
        value: 'NG-FC',
        label: 'Abuja Federal Capital Territory',
      },
      {
        value: 'NG-AD',
        label: 'Adamawa',
      },
      {
        value: 'NG-AK',
        label: 'Akwa Ibom',
      },
      {
        value: 'NG-AN',
        label: 'Anambra',
      },
      {
        value: 'NG-BA',
        label: 'Bauchi',
      },
      {
        value: 'NG-BY',
        label: 'Bayelsa',
      },
      {
        value: 'NG-BE',
        label: 'Benue',
      },
      {
        value: 'NG-BO',
        label: 'Borno',
      },
      {
        value: 'NG-CR',
        label: 'Cross River',
      },
      {
        value: 'NG-DE',
        label: 'Delta',
      },
      {
        value: 'NG-EB',
        label: 'Ebonyi',
      },
      {
        value: 'NG-ED',
        label: 'Edo',
      },
      {
        value: 'NG-EK',
        label: 'Ekiti',
      },
      {
        value: 'NG-EN',
        label: 'Enugu',
      },
      {
        value: 'NG-GO',
        label: 'Gombe',
      },
      {
        value: 'NG-IM',
        label: 'Imo',
      },
      {
        value: 'NG-JI',
        label: 'Jigawa',
      },
      {
        value: 'NG-KD',
        label: 'Kaduna',
      },
      {
        value: 'NG-KN',
        label: 'Kano',
      },
      {
        value: 'NG-KT',
        label: 'Katsina',
      },
      {
        value: 'NG-KE',
        label: 'Kebbi',
      },
      {
        value: 'NG-KO',
        label: 'Kogi',
      },
      {
        value: 'NG-KW',
        label: 'Kwara',
      },
      {
        value: 'NG-LA',
        label: 'Lagos',
      },
      {
        value: 'NG-NA',
        label: 'Nasarawa',
      },
      {
        value: 'NG-NI',
        label: 'Niger',
      },
      {
        value: 'NG-OG',
        label: 'Ogun',
      },
      {
        value: 'NG-ON',
        label: 'Ondo',
      },
      {
        value: 'NG-OS',
        label: 'Osun',
      },
      {
        value: 'NG-OY',
        label: 'Oyo',
      },
      {
        value: 'NG-PL',
        label: 'Plateau',
      },
      {
        value: 'NG-RI',
        label: 'Rivers',
      },
      {
        value: 'NG-SO',
        label: 'Sokoto',
      },
      {
        value: 'NG-TA',
        label: 'Taraba',
      },
      {
        value: 'NG-YO',
        label: 'Yobe',
      },
      {
        value: 'NG-ZA',
        label: 'Zamfara',
      },
    ],
  },
];

/** Categories a country age rule can apply to. */
export const AGE_RESTRICTION_CATEGORIES: AgeRestrictionCategory[] = [
  {
    id: 'online-gaming',
    label: 'Online Gaming / Gambling',
  },
  {
    id: 'alcohol-tobacco',
    label: 'Alcohol / Tobacco',
  },
  {
    id: 'adult-content',
    label: 'Adult Content',
  },
];

/** Legal minimum age per country and category. `null` means the category is prohibited there. */
export const AGE_RESTRICTION_COUNTRIES: AgeRestrictionCountry[] = [
  {
    country: 'Afghanistan',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Albania',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Algeria',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Andorra',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Angola',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Antigua and Barbuda',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Argentina',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Armenia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Australia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Austria',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Azerbaijan',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Bahamas',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Bahrain',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Bangladesh',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Barbados',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Belarus',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Belgium',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Belize',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Benin',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Bhutan',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Bolivia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Bosnia and Herzegovina',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Botswana',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Brazil',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Brunei',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Bulgaria',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Burkina Faso',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Burundi',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Cabo Verde',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Cambodia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Cameroon',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Canada',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Central African Republic',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Chad',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Chile',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'China',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Colombia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Comoros',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Congo (Brazzaville)',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Congo (Kinshasa)',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Costa Rica',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Croatia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Cuba',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Cyprus',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Czech Republic',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Denmark',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Djibouti',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Dominica',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Dominican Republic',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Ecuador',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Egypt',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': 21,
      'adult-content': 18,
    },
  },
  {
    country: 'El Salvador',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Equatorial Guinea',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Eritrea',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Estonia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Eswatini',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Ethiopia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Fiji',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Finland',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'France',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Gabon',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Gambia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Georgia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Germany',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Ghana',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Greece',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Grenada',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Guatemala',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Guinea',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Guinea-Bissau',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Guyana',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Haiti',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Honduras',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Hungary',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Iceland',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 20,
      'adult-content': 18,
    },
  },
  {
    country: 'India',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Indonesia',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': 21,
      'adult-content': 18,
    },
  },
  {
    country: 'Iran',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Iraq',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Ireland',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Israel',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Italy',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Ivory Coast',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Jamaica',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Japan',
    ages: {
      'online-gaming': 20,
      'alcohol-tobacco': 20,
      'adult-content': 18,
    },
  },
  {
    country: 'Jordan',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Kazakhstan',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Kenya',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Kiribati',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Kosovo',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Kuwait',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Kyrgyzstan',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Laos',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Latvia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Lebanon',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Lesotho',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Liberia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Libya',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Liechtenstein',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Lithuania',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 20,
      'adult-content': 18,
    },
  },
  {
    country: 'Luxembourg',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 16,
      'adult-content': 18,
    },
  },
  {
    country: 'Madagascar',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Malawi',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Malaysia',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': 21,
      'adult-content': 18,
    },
  },
  {
    country: 'Maldives',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Mali',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Malta',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Marshall Islands',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 21,
      'adult-content': 18,
    },
  },
  {
    country: 'Mauritania',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Mauritius',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Mexico',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Micronesia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 21,
      'adult-content': 18,
    },
  },
  {
    country: 'Moldova',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Monaco',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Mongolia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Montenegro',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Morocco',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Mozambique',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Myanmar',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Namibia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Nauru',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 21,
      'adult-content': 18,
    },
  },
  {
    country: 'Nepal',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Netherlands',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'New Zealand',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Nicaragua',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Niger',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Nigeria',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'North Korea',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'North Macedonia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Norway',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Oman',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Pakistan',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Palau',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 21,
      'adult-content': 18,
    },
  },
  {
    country: 'Palestine',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Panama',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Papua New Guinea',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Paraguay',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 20,
      'adult-content': 18,
    },
  },
  {
    country: 'Peru',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Philippines',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Poland',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Portugal',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Qatar',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Romania',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Russia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Rwanda',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Saint Kitts and Nevis',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Saint Lucia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Saint Vincent and the Grenadines',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Samoa',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 21,
      'adult-content': 18,
    },
  },
  {
    country: 'San Marino',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Sao Tome and Principe',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Saudi Arabia',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Senegal',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Serbia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Seychelles',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Sierra Leone',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Singapore',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': 18,
      'adult-content': 21,
    },
  },
  {
    country: 'Slovakia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Slovenia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Solomon Islands',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 21,
      'adult-content': 18,
    },
  },
  {
    country: 'Somalia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'South Africa',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'South Korea',
    ages: {
      'online-gaming': 19,
      'alcohol-tobacco': 19,
      'adult-content': 19,
    },
  },
  {
    country: 'South Sudan',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Spain',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Sri Lanka',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 21,
      'adult-content': 18,
    },
  },
  {
    country: 'Sudan',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Suriname',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Sweden',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Switzerland',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Syria',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Taiwan',
    ages: {
      'online-gaming': 20,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Tajikistan',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Tanzania',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Thailand',
    ages: {
      'online-gaming': 20,
      'alcohol-tobacco': 20,
      'adult-content': 20,
    },
  },
  {
    country: 'Timor-Leste',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Togo',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Tonga',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Trinidad and Tobago',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Tunisia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Turkey',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Turkmenistan',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Tuvalu',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 21,
      'adult-content': 18,
    },
  },
  {
    country: 'Uganda',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Ukraine',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'United Arab Emirates',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': null,
      'adult-content': 21,
    },
  },
  {
    country: 'United Kingdom',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'United States',
    ages: {
      'online-gaming': 21,
      'alcohol-tobacco': 21,
      'adult-content': 18,
    },
  },
  {
    country: 'Uruguay',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Uzbekistan',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 20,
      'adult-content': 18,
    },
  },
  {
    country: 'Vanuatu',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Vatican City',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Venezuela',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Vietnam',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Yemen',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': null,
      'adult-content': 18,
    },
  },
  {
    country: 'Zambia',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
  {
    country: 'Zimbabwe',
    ages: {
      'online-gaming': 18,
      'alcohol-tobacco': 18,
      'adult-content': 18,
    },
  },
];
