export interface Product {
  id: string;
  nameEn: string;
  nameAr: string;
  notesEn: string;
  notesAr: string;
  moodEn: string;
  moodAr: string;
  image: string;
  prices: {
    '50ml': number;
    '100ml': number;
  };
  isBestSeller?: boolean;
}

export const products: Product[] = [
  {
    id: 'blanc',
    nameEn: 'Blanc',
    nameAr: 'بلانك',
    notesEn: 'Fresh · Citrus · White Musk',
    notesAr: 'منعش · حمضيات · مسك أبيض',
    moodEn: 'Clean · Minimal · Fresh',
    moodAr: 'نظيف · بسيط · منعش',
    image: '/manus-storage/blanc-product_50546e03.jfif',
    prices: {
      '50ml': 800,
      '100ml': 1300,
    },
  },
  {
    id: 'velours',
    nameEn: 'Velours',
    nameAr: 'فيلور',
    notesEn: 'Cinnamon · Amber · Warm Spices',
    notesAr: 'قرفة · عنبر · توابل دافئة',
    moodEn: 'Warm · Sensual · Intimate',
    moodAr: 'دافئ · حسي · حميمي',
    image: '/manus-storage/velours-product_3f093a5d.jfif',
    prices: {
      '50ml': 800,
      '100ml': 1300,
    },
  },
  {
    id: 'noir',
    nameEn: 'Noir',
    nameAr: 'نوار',
    notesEn: 'Dark Vanilla · Tobacco · Woody',
    notesAr: 'فانيليا داكنة · تبغ · خشبي',
    moodEn: 'Dark · Rich · Powerful',
    moodAr: 'داكن · غني · قوي',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663640188462/7pRqyr49jdoKJdaXzt6h9f/noir-fragrance-Z7M3KtiZs85jRZ2Nc4qYNM.webp',
    prices: {
      '50ml': 800,
      '100ml': 1300,
    },
    isBestSeller: true,
  },
  {
    id: 'eclat',
    nameEn: 'Éclat',
    nameAr: 'إكلا',
    notesEn: 'Cardamom · Pink Pepper · Vanilla · Sandalwood',
    notesAr: 'هيل · فلفل وردي · فانيليا · صندل',
    moodEn: 'Oriental · Spicy · Niche',
    moodAr: 'شرقي · حار · نيش',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663640188462/7pRqyr49jdoKJdaXzt6h9f/eclat-fragrance-W5rBcwVhLw7wbepQ83qQjo.webp',
    prices: {
      '50ml': 1000,
      '100ml': 1600,
    },
  },
  {
    id: 'obscur',
    nameEn: 'Obscur',
    nameAr: 'أوبسكور',
    notesEn: 'Black Orchid · Dark Rose · Patchouli',
    notesAr: 'أوركيد أسود · ورد داكن · باتشولي',
    moodEn: 'Mysterious · Deep · Dramatic',
    moodAr: 'غامض · عميق · درامي',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663640188462/7pRqyr49jdoKJdaXzt6h9f/obscur-fragrance-nydELtYPYgUyhPfcGbJ3Q5.webp',
    prices: {
      '50ml': 800,
      '100ml': 1300,
    },
  },
];
