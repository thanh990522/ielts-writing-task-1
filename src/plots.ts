type Series = Record<string, number[]>
type Row = (string | number)[]
type Kind = 'line' | 'bar' | 'horizontal' | 'mixed' | 'stacked' | 'pie'
export type Graph = { kind: Kind; title: string; labels: Row; series: Series; approx: boolean }
export type Panel =
  | Graph
  | { kind: 'table'; title: string; rows: Row[] }
  | { kind: 'diagram'; title: string; drawing: 'paper' | 'bracket' | 'weather' | 'map' }
const chart =
  (kind: Kind) =>
  (title: string, labels: Row, series: Series, approx = true): Graph => ({
    kind,
    title,
    labels,
    series,
    approx,
  })
const line = chart('line'),
  bar = chart('bar'),
  horizontal = chart('horizontal')
const pie = (title: string, labels: string[], series: Series) =>
  chart('pie')(title, labels, series, false)
const table = (title: string, ...rows: Row[]): Panel => ({ kind: 'table', title, rows })
const years = (a: number, b: number, d = 1) =>
  Array.from({ length: Math.floor((b - a) / d) + 1 }, (_, i) => a + i * d)
const diagram = (title: string, drawing: 'paper' | 'bracket' | 'weather' | 'map'): Panel => ({
  kind: 'diagram',
  title,
  drawing,
})
const trendData = [
  [105, 85, 65, 45, 25, 5],
  [15, 105],
  [55, 50, 45, 40, 35, 30],
  [95, 25, 95, 25, 95, 25],
  [45, 47, 49, 51, 53, 55],
  [100, 20, 40, 105, 20, 95],
  [105, 85, 85, 65, 65, 45],
  [55, 55, 55, 55, 55, 55],
  [65, 55, 65, 55, 65, 55],
  [55, 55, 55, 35, 55, 55],
]
const trendPlots = Object.fromEntries(
  trendData.map((d, i) => {
    const letter = 'ABCDEFGHIJ'[i],
      name = ['Car sales', 'Net users', 'Cases of polio', 'Radio'][Math.floor(i / 3)]
    return [
      'trend' + letter,
      [
        line(letter + ' · ' + name + ' (thousands)', years(1960, 2010, 10).slice(0, d.length), {
          [name]: d,
        }),
      ],
    ]
  }),
)
const months = ['April', 'May', 'June', 'July']
export const plots: Record<string, Panel[]> = {
  ...trendPlots,
  airports: [
    table(
      'Annual airport passengers (millions)',
      ['Airport', 2000, 2005, 2010, 2015],
      ['Hong Kong', 28.6, 32.4, 42, 55.4],
      ['Tokyo', 56.4, 63.3, 64.2, 75.3],
      ['Detroit', 35.5, 36.4, 32.4, 33.4],
      ['Toronto', 28.9, 29.9, 31.9, 41],
    ),
  ],
  canadaEducation: [
    pie(
      'Highest level of education completed in Canada',
      ['Middle school', 'High school', 'Bachelor’s degree', 'Master’s degree'],
      { 1960: [42, 36, 11, 11], 2010: [11, 28, 39, 22] },
    ),
  ],
  // These bars have no printed values. Use estimates from the axis, not the discrepant answer key.
  rice: [
    bar('Annual rice consumption per person (kg, approximate)', years(1995, 2015, 5), {
      India: [56, 61, 61, 52, 55],
      China: [64, 77, 89, 74, 68],
      Indonesia: [92, 108, 130, 124, 120],
    }),
  ],
  buyers: [
    line(
      'Designer & potential buyers',
      ['F1', 'F2', 'F3', 'F4', 'A1', 'A2', 'A3', 'A4', 'S1', 'S2', 'S3', 'E1', 'E2'],
      {
        Designer: [
          0.055, 0.03, 0.145, 0.26, 0.017, 0.075, 0.145, 0.03, 0.065, 0.01, 0.03, 0.025, 0.12,
        ],
        'Potential buyers': [
          0.035, 0.04, 0.18, 0.1, 0.04, 0.03, 0.1, 0.03, 0.1, 0.045, 0.05, 0.025, 0.1,
        ],
      },
    ),
  ],
  bracket: [diagram('2 · Teams', 'bracket')],
  skittles: [
    bar(
      '3 · What’s your favorite color Skittle?',
      ['Purple', 'Red', 'Yellow', 'Green', 'Orange'],
      { Votes: [4, 5, 1, 3, 2] },
      false,
    ),
  ],
  staff: [
    pie('4 · Staff Delegation', ['Staff Delegation', 'APP', 'DCC', 'Council'], {
      '%': [77, 11, 8.5, 3.5],
    }),
  ],
  facebook: [
    horizontal(
      '5 · Facebook use by age group (%)',
      ['18–29', '30–49', '50–64', '65+'],
      { Facebook: [88, 79, 61, 36] },
      false,
    ),
  ],
  mobile: [
    table(
      '6 · Percentages of mobile phone owners using various mobile phone features',
      ['Feature', '2006', '2008', '2010'],
      ['Make calls', 100, 100, 99],
      ['Take photos', 66, 71, 76],
      ['Send & receive text messages', 73, 75, 79],
      ['Play games', 17, 42, 41],
      ['Search the Internet', '–', 41, 73],
      ['Play music', 12, 18, 26],
      ['Record video', '–', 9, 35],
    ),
  ],
  leisure: [
    bar(
      'Leisure time in a typical week by sex and employment status, 1998–99 (hours)',
      ['Full time', 'Part time', 'Unemployed', 'Retired', 'Housewives'],
      { Males: [48, 0, 85, 85, 0], Females: [37, 42, 75, 75, 51] },
    ),
  ],
  acid: [
    line('UK acid rain emissions (million tonnes)', years(1990, 2007), {
      'Electricity, gas & water': [
        3.3, 3.2, 3, 2.9, 2.7, 2.1, 1.9, 1.6, 1.6, 1.3, 1.2, 1.2, 1, 1, 0.9, 0.8, 0.6, 0.5,
      ],
      'Other industries': [
        2.1, 2, 1.9, 1.8, 1.7, 1.7, 1.65, 1.6, 1.5, 1.4, 1.4, 1.3, 1.3, 1.3, 1.3, 1.25, 1.25, 1.2,
      ],
      Transport: [
        0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.8, 0.8, 0.85, 0.9, 0.95, 1, 0.8, 0.7,
      ],
      Domestic: [
        0.6, 0.6, 0.5, 0.5, 0.45, 0.4, 0.4, 0.4, 0.38, 0.35, 0.3, 0.3, 0.3, 0.25, 0.24, 0.24, 0.21,
        0.2,
      ],
    }),
  ],
  diet: [
    pie('Nutrients in three diets', ['Carbohydrates', 'Protein', 'Fat'], {
      'Average diet': [40, 40, 20],
      'Healthy diet': [50, 30, 20],
      'Healthy diet for sport': [60, 25, 15],
    }),
  ],
  spending: [
    table(
      'Consumer spending · 2002 (%)',
      ['Country', 'Food, drinks & tobacco', 'Clothing & footwear', 'Leisure & education'],
      ['Ireland', 28.91, 6.43, 2.21],
      ['Italy', 16.36, '9.00', '3.20'],
      ['Spain', '18.80', 6.51, 1.98],
      ['Sweden', 15.77, '5.40', 3.22],
      ['Turkey', 32.14, 6.63, 4.35],
    ),
  ],
  paper: [diagram('Waste paper recycling', 'paper')],
  map: [diagram('Village of Chorleywood showing development between 1868 and 1994', 'map')],
  weather: [diagram('Australian Bureau of Meteorology', 'weather')],
  online: [
    pie(
      'Online shopping sales',
      ['Electronics & appliances', 'Home furnishings', 'Food & beverage', 'Video games'],
      { 2005: [35, 25, 22, 18], 2010: [30, 15, 32, 23] },
    ),
  ],
  elderly: [
    line('Proportion of population aged 65 and over (%)', years(1940, 2040, 10), {
      Japan: [5, 4, 3, 3, 3, 3, 4, 5, 8, 10, 27],
      Sweden: [7, 8, 9, 11, 14, 13.5, 14, 20, 18, 20, 25],
      USA: [9, 9.5, 10, 13, 15, 14, 14, 14, 14, 16, 23],
    }),
  ],
  cars: [
    line('Households with regular use of a car, Great Britain (%)', years(1971, 2007, 4), {
      'One car': [44, 45, 45, 44, 45, 45, 44, 44, 43, 43],
      'No car': [48, 44, 41, 39, 36, 33, 30, 28, 26, 25],
      'Two cars': [7, 10, 13, 15, 17, 19, 21, 22, 24, 26],
      'Three or more': [1, 1, 1, 2, 2, 3, 5, 6, 7, 6],
    }),
  ],
  migration: [
    chart('mixed')('UK international migration (thousands)', years(1999, 2008), {
      'Net migration': [160, 160, 170, 160, 150, 250, 200, 200, 230, 170],
      Immigration: [450, 480, 480, 520, 510, 590, 560, 600, 570, 590],
      Emigration: [290, 320, 310, 360, 360, 340, 360, 400, 340, 420],
    }),
  ],
  reasons: [
    pie(
      'Main reason for migration · UK, 2007',
      [
        'Formal study',
        'Accompany / join',
        'Looking for work',
        'Definite job',
        'No reason stated',
        'Other',
      ],
      { Immigration: [26, 15, 12, 30, 6, 11], Emigration: [4, 13, 22, 29, 18, 14] },
    ),
  ],
  courses: [
    bar(
      'Evening courses · 2009',
      ['Drama', 'Painting', 'Sculpture', 'Language'],
      { Men: [10, 25, 10, 20], Women: [20, 30, 5, 40] },
      false,
    ),
    pie('Age of participants', ['Under 20', '20–29', '30–39', '40–49', '50 or over'], {
      Age: [5, 11, 16, 26, 42],
    }),
  ],
  education: [
    'Average years of schooling',
    'Scientists and technicians per 1,000 people',
    'Spending on R&D ($ billions)',
  ].map((name, i) =>
    bar(name, [1980, 1990], {
      Developing: [
        [2.5, 3.5],
        [10, 18],
        [50, 25],
      ][i],
      Industrialised: [
        [8.5, 10.5],
        [41, 70],
        [150, 350],
      ][i],
    }),
  ),
  underground: [
    table(
      'Underground railway systems',
      ['City', 'Opened', 'Route (km)', 'Passengers / year (millions)'],
      ['London', 1863, 394, 775],
      ['Paris', 1900, 199, 1191],
      ['Tokyo', 1927, 155, 1927],
      ['Washington DC', 1976, 126, 144],
      ['Kyoto', 1981, 11, 45],
      ['Los Angeles', 2001, 28, 50],
    ),
  ],
  goods: [
    bar('Consumer goods · 2010 (£)', ['Cars', 'Computers', 'Books', 'Perfume', 'Cameras'], {
      France: [400000, 380000, 300000, 200000, 150000],
      UK: [450000, 350000, 400000, 145000, 355000],
    }),
  ],
  commute: [
    line('Daily UK commuters (millions)', years(1970, 2030, 10), {
      Car: [5.3, 5.4, 6.2, 7, 7, 7.5, 9],
      Bus: [4, 4, 3.9, 3.7, 3.4, 3.2, 3],
      Train: [2.1, 2.2, 2.5, 3, 3, 4, 5],
    }),
  ],
  divorce: [
    bar('Divorce rates (%)', years(2011, 2015), {
      Finland: [37, 32, 39, 41, 41],
      Sweden: [44, 49, 47, 45, 37],
    }),
  ],
  museums: [
    bar('Annual museum visitors (millions)', years(2000, 2005), {
      'MET · New York': [12, 6, 6, 7, 12, 14],
      'Edo · Tokyo': [13, 13, 9.5, 6, 8, 10],
      'National · China': [6, 8, 9, 11, 11, 16],
    }),
  ],
  medals: [
    chart('stacked')(
      'Olympic medals',
      [
        'USA',
        'Soviet Union',
        'UK',
        'France',
        'Germany',
        'Italy',
        'Sweden',
        'Australia',
        'Hungary',
        'East Germany',
        'Japan',
        'China',
      ],
      {
        Gold: [900, 400, 210, 200, 190, 180, 150, 130, 150, 140, 120, 200],
        Silver: [750, 350, 250, 210, 160, 170, 170, 140, 140, 120, 110, 100],
        Bronze: [650, 300, 240, 220, 170, 170, 190, 160, 160, 110, 120, 100],
      },
    ),
  ],
  hotel: [
    pie('Hotel customer service', ['Excellent', 'Good', 'Satisfactory', 'Poor', 'Very poor'], {
      2005: [5, 14, 45, 21, 15],
      2010: [28, 39, 17, 12, 4],
    }),
  ],
  school: [
    pie(
      'Total school spending',
      [
        'Teachers’ salaries',
        'Furniture & equipment',
        'Resources',
        'Other workers’ salaries',
        'Insurance',
      ],
      { 1981: [40, 15, 15, 28, 2], 1991: [50, 5, 20, 22, 3], 2001: [45, 23, 9, 15, 8] },
    ),
  ],
  energy: [
    pie('Energy production · USA', ['Oil', 'Natural gas', 'Coal', 'Hydroelectric', 'Nuclear'], {
      1980: [42, 26, 22, 5, 5],
      1990: [33, 25, 27, 5, 10],
    }),
  ],
  income: [
    table(
      'Monthly household income (%)',
      ['Country', 'Food & drink', 'Housing', 'Clothing', 'Entertainment'],
      ['France', 25, 31, 7, 13],
      ['Germany', 22, 33, 15, 19],
      ['UK', 27, 37, 11, 11],
      ['Turkey', 36, 20, 12, 10],
      ['Spain', 31, 18, 8, 15],
    ),
  ],
  travelUS: [
    horizontal(
      'Reasons for travel · US, 2009 (%)',
      [
        'Friends / relatives',
        'Social / recreation',
        'Shopping',
        'Personal reasons',
        'To and from work',
      ],
      { Travel: [6, 10, 16, 19, 49] },
      false,
    ),
    pie(
      'Main issues for the travelling public',
      [
        'Price of travel',
        'Safety concerns',
        'Aggressive drivers',
        'Highway congestion',
        'Public transport access',
        'Space for pedestrians',
      ],
      { Issues: [36, 19, 17, 14, 8, 6] },
    ),
  ],
  daily: [
    table(
      'Time per day · UK (hours & minutes)',
      ['Activity', 'Males', 'Females'],
      ['Sleep', '8:04', '8:18'],
      ['Resting', '0:43', '0:48'],
      ['Personal care', '0:40', '0:48'],
      ['Eating and drinking', '1:25', '1:19'],
      ['TV, radio & music', '2:50', '2:25'],
      ['Social life & culture', '1:22', '1:32'],
      ['Hobbies & games', '0:37', '0:23'],
      ['Sport', '0:13', '0:07'],
      ['Reading', '0:23', '0:26'],
      ['All leisure', '5:25', '4:53'],
      ['Employment & study', '3:45', '2:26'],
      ['Housework', '1:41', '3:00'],
      ['Childcare', '0:15', '0:32'],
      ['Voluntary work & meetings', '0:15', '0:20'],
      ['Travel', '1:32', '1:22'],
      ['Other', '0:13', '0:15'],
    ),
  ],
  phone: [
    bar('UK telephone calls (billion minutes)', years(1995, 2002), {
      'Local · fixed line': [72, 79, 86, 90, 90, 85, 79, 72],
      'National & international · fixed line': [38, 41, 45, 49, 50, 56, 60, 61],
      Mobiles: [3, 5, 8, 12, 15, 25, 39, 45],
    }),
  ],
  internet: [
    line('Internet users (% of population)', years(1999, 2009, 2), {
      USA: [20, 40, 55, 70, 75, 80],
      Canada: [10, 20, 55, 70, 85, 100],
      Mexico: [5, 10, 20, 25, 32, 40],
    }),
  ],
  wildlife: [
    bar('Wildlife population', years(2017, 2022), {
      Dolphins: [150, 75, 30, 10, 5, 0],
      Whales: [80, 50, 100, 75, 90, 70],
    }),
  ],
  london: [
    line(
      'London Underground passengers',
      years(6, 22).map((t) => t + ':00'),
      {
        Passengers: [
          100, 200, 400, 300, 180, 200, 280, 280, 300, 200, 100, 200, 380, 300, 120, 160, 120,
        ],
      },
    ),
  ],
  declineTo: [line('Declined to 15% · April–May', months, { Percentage: [60, 15, 30, 32] })],
  declineBy: [
    line('Declined by 15 percentage points · April–May', months, { Percentage: [60, 45, 30, 32] }),
  ],
  sportCost: [
    line('Monthly spending on children’s sports (£)', years(2008, 2014, 2), {
      Spending: [20, 24, 28, 32],
    }),
  ],
  sports: [
    line('Children participating in sports (millions)', years(2008, 2014, 2), {
      Football: [8, 7.8, 8.5, 9],
      Swimming: [2, 2.4, 3.1, 4],
      Athletics: [1, 1, 5, 4.8],
    }),
  ],
  students: [
    bar('American students who have used illicit drugs · proportion', ['Male', 'Female', 'All'], {
      2000: [0.2, 0.05, 0.13],
      2005: [0.4, 0.3, 0.35],
      2010: [0.5, 0.55, 0.5],
      Present: [0.6, 0.58, 0.6],
    }),
  ],
  university: [
    table(
      'University survey · good ratings (%)',
      ['Aspect', 2000, 2005, 2010],
      ['Teaching quality', 65, 63, 69],
      ['Print resources', 87, 89, 88],
      ['Electronic resources', 45, 72, 88],
      ['Range of modules', 32, 30, 27],
      ['Buildings & teaching facilities', 77, 77, 77],
    ),
  ],
  fastFood: [
    bar(
      'Fast food frequency · USA (%)',
      ['Daily', 'Several / wk', 'Weekly', '1–2 / mo', 'Few / yr', 'Never'],
      { 2003: [4, 17, 31, 30, 13, 5], 2006: [3, 20, 33, 25, 15, 4], 2013: [3, 16, 28, 33, 15, 4] },
    ),
  ],
  coffee: [
    horizontal(
      'Price of a cup of coffee (£)',
      ['Latvia', 'Portugal', 'Spain', 'France', 'UK'],
      { Price: [0.35, 1, 1.9, 2, 2.9] },
      false,
    ),
  ],
  subjects: [
    pie(
      'Boys’ favourite subjects',
      ['PE', 'Science', 'Maths', 'Technology', 'English', 'Geography', 'History', 'Other'],
      { Boys: [30, 25, 18, 10, 8, 5, 2, 2] },
    ),
  ],
  gas: [
    table(
      'Natural gas · 2001 (million tonnes)',
      ['Country', 'Consumption', 'Production'],
      ['USA', 588.9, 500],
      ['UK', 86.1, 97.3],
      ['Former Soviet Union', 7.1, 0.4],
      ['UAE', 30, 35.9],
      ['Australia', 19.1, 28],
      ['Japan', 68.6, 0],
      ['New Zealand', 4.9, 5.1],
      ['South Korea', 18.9, 0],
      ['China', 24.3, 25],
    ),
  ],
  australia: [
    line('Australian teenagers · meals per year', years(1975, 2000, 5), {
      Hamburgers: [10, 40, 85, 100, 100, 100],
      'Fish and chips': [100, 85, 95, 65, 50, 38],
      Pizza: [5, 15, 35, 60, 85, 85],
    }),
  ],
  travel: [
    bar('Transport in a European city (%)', ['Bus', 'Car', 'Bike', 'Foot'], {
      1960: [18, 7, 27, 34],
      1980: [26, 23, 22, 17],
      2000: [16, 37, 9, 6],
    }),
  ],
  news: [
    pie('Access to news', ['TV', 'Online', 'Print', 'Radio', 'Not specified'], {
      UK: [41, 35, 15, 7, 2],
      Brazil: [38, 53, 6, 2, 1],
    }),
  ],
  poverty: [
    table(
      'People living in poverty · Australia, 1999',
      ['Family type', 'Share', 'People'],
      ['Single aged', '6%', '54,000'],
      ['Aged couple', '4%', '48,000'],
      ['Single, no children', '19%', '359,000'],
      ['Couple, no children', '7%', '211,000'],
      ['Sole parent', '21%', '232,000'],
      ['Couple with children', '12%', '933,000'],
      ['All households', '11%', '1,837,000'],
    ),
  ],
}
