export interface Flight {
  icao24: string;
  callsign: string;
  originCountry: string;
  longitude: number;
  latitude: number;
  altitude: number;
  velocity: number;
  heading: number;
  verticalRate: number;
  onGround: boolean;
  lastUpdate: number;
}

export interface FlightFilters {
  search: string;
  country: string;
  altitudeRange: string;
  speedRange: string;
}

export interface FilterOptions {
  countries: string[];
  altitudeRanges: { label: string; value: string }[];
  speedRanges: { label: string; value: string }[];
}

export const DEFAULT_FILTERS: FlightFilters = {
  search: '',
  country: '',
  altitudeRange: '',
  speedRange: '',
};

export const ARAB_COUNTRIES = [
  'Yemen',
  'Saudi Arabia',
  'United Arab Emirates',
  'Egypt',
  'Jordan',
  'Kuwait',
  'Qatar',
  'Bahrain',
  'Oman',
  'Iraq',
  'Lebanon',
  'Syria',
  'Sudan',
  'Libya',
  'Tunisia',
  'Algeria',
  'Morocco',
  'Mauritania',
];

export const COUNTRY_NAMES_AR: Record<string, string> = {
  'Yemen': 'اليمن',
  'Saudi Arabia': 'السعودية',
  'United Arab Emirates': 'الإمارات',
  'Egypt': 'مصر',
  'Jordan': 'الأردن',
  'Kuwait': 'الكويت',
  'Qatar': 'قطر',
  'Bahrain': 'البحرين',
  'Oman': 'عمان',
  'Iraq': 'العراق',
  'Lebanon': 'لبنان',
  'Syria': 'سوريا',
  'Sudan': 'السودان',
  'Libya': 'ليبيا',
  'Tunisia': 'تونس',
  'Algeria': 'الجزائر',
  'Morocco': 'المغرب',
  'Mauritania': 'موريتانيا',
  'Turkey': 'تركيا',
  'Iran': 'إيران',
  'Pakistan': 'باكستان',
  'India': 'الهند',
  'United Kingdom': 'بريطانيا',
  'Germany': 'ألمانيا',
  'France': 'فرنسا',
  'United States': 'أمريكا',
  'Russia': 'روسيا',
  'China': 'الصين',
  'Ethiopia': 'إثيوبيا',
  'Kenya': 'كينيا',
};

export const ALTITUDE_RANGES = [
  { label: 'جميع الارتفاعات', value: '' },
  { label: 'منخفض (0 - 5,000 قدم)', value: '0-5000' },
  { label: 'متوسط (5,000 - 15,000 قدم)', value: '5000-15000' },
  { label: 'عالي (15,000 - 30,000 قدم)', value: '15000-30000' },
  { label: 'مرتفع جداً (30,000+ قدم)', value: '30000+' },
];

export const SPEED_RANGES = [
  { label: 'جميع السرعات', value: '' },
  { label: 'بطيء (0 - 200 عقدة)', value: '0-200' },
  { label: 'متوسط (200 - 400 عقدة)', value: '200-400' },
  { label: 'سريع (400 - 600 عقدة)', value: '400-600' },
  { label: 'فائق (600+ عقدة)', value: '600+' },
];
