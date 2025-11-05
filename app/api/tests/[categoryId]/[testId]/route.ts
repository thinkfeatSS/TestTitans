import { NextResponse } from 'next/server';
import type { Test, Question } from '@/app/types/tests';

// GET /api/tests/[categoryId]/[testId] - return test meta + questions
export async function GET(
  request: Request,
  { params }: { params: Promise<{ categoryId: string; testId: string }> }
) {
  const { categoryId, testId } = await params;
  
  // Sample questions for different test categories
  const testData: Record<string, Record<string, any>> = {
    '1': {  // MDCAT Category
      '1': {
        meta: {
          id: '1',
          categoryId: '1',
          title: 'Pakistan General Knowledge Test - Level 1',
          description: 'Test your knowledge about Pakistan\'s history, geography, and culture',
          duration: 15,
          totalQuestions: 10,
          category: 'General Knowledge',
          difficulty: 'Easy',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'What is the capital of Pakistan?',
            options: ['Karachi', 'Lahore', 'Islamabad', 'Peshawar'],
            correctOption: 2,
            explanation: 'Islamabad is the capital city of Pakistan.'
          },
          {
            id: 'q2',
            text: 'Which mountain range is known as the "roof of the world"?',
            options: ['Himalayas', 'Karakoram', 'Hindu Kush', 'Pamir'],
            correctOption: 0,
            explanation: 'The Himalayas are often referred to as the "roof of the world".'
          },
          {
            id: 'q3',
            text: 'Who wrote "Allama Iqbal: Poet-Philosopher of Pakistan"?',
            options: ['Hafeez Malik', 'Javed Iqbal', 'Muhammad Ali', 'Annemarie Schimmel'],
            correctOption: 0,
            explanation: 'The book was written by Hafeez Malik.'
          },
          {
            id: 'q4',
            text: 'Which river is the longest in Pakistan?',
            options: ['Indus River', 'Chenab River', 'Jhelum River', 'Ravi River'],
            correctOption: 0,
            explanation: 'The Indus River is the longest river in Pakistan.'
          },
          {
            id: 'q5',
            text: 'In which year was Pakistan\'s constitution adopted?',
            options: ['1947', '1956', '1973', '1971'],
            correctOption: 2,
            explanation: 'The Constitution of Pakistan was adopted in 1973.'
          },
          {
            id: 'q6',
            text: 'What is the national flower of Pakistan?',
            options: ['Rose', 'Jasmine', 'Tulip', 'Sunflower'],
            correctOption: 1,
            explanation: 'Jasmine (Chameli) is the national flower of Pakistan.'
          },
          {
            id: 'q7',
            text: 'Which Pakistani scientist won the Nobel Prize in Physics?',
            options: ['Abdul Qadeer Khan', 'Abdus Salam', 'Pervez Hoodbhoy', 'Atta-ur-Rahman'],
            correctOption: 1,
            explanation: 'Dr. Abdus Salam won the Nobel Prize in Physics in 1979.'
          },
          {
            id: 'q8',
            text: 'What is the highest civilian award in Pakistan?',
            options: ['Nishan-e-Haider', 'Nishan-e-Pakistan', 'Sitara-e-Pakistan', 'Hilal-e-Pakistan'],
            correctOption: 1,
            explanation: 'Nishan-e-Pakistan is the highest civilian award in Pakistan.'
          },
          {
            id: 'q9',
            text: 'Which Pakistani city is known as the "City of Gardens"?',
            options: ['Karachi', 'Islamabad', 'Lahore', 'Faisalabad'],
            correctOption: 2,
            explanation: 'Lahore is known as the "City of Gardens".'
          },
          {
            id: 'q10',
            text: 'What is the official language of Pakistan?',
            options: ['Urdu', 'English', 'Punjabi', 'Both Urdu and English'],
            correctOption: 3,
            explanation: 'Both Urdu and English are official languages of Pakistan.'
          }
        ]
      },
      '2': {
        meta: {
          id: '2',
          categoryId: '1',
          title: 'Pakistan General Knowledge Test - Level 2',
          description: 'Advanced test on Pakistan\'s history, culture, and current affairs',
          duration: 20,
          totalQuestions: 10,
          category: 'General Knowledge',
          difficulty: 'Medium',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'Who was the first Prime Minister of Pakistan?',
            options: ['Liaquat Ali Khan', 'Muhammad Ali Jinnah', 'Khawaja Nazimuddin', 'Ayub Khan'],
            correctOption: 0,
            explanation: 'Liaquat Ali Khan was the first Prime Minister of Pakistan from 1947 to 1951.'
          },
          {
            id: 'q2',
            text: 'In which year did Pakistan become a nuclear power?',
            options: ['1988', '1998', '2000', '1995'],
            correctOption: 1,
            explanation: 'Pakistan conducted its first successful nuclear tests in May 1998.'
          },
          {
            id: 'q3',
            text: 'What is the name of Pakistan\'s highest military award?',
            options: ['Sitara-e-Jurat', 'Nishan-e-Haider', 'Hilal-e-Jurat', 'Tamgha-e-Jurat'],
            correctOption: 1,
            explanation: 'Nishan-e-Haider is Pakistan\'s highest military award for valor.'
          },
          {
            id: 'q4',
            text: 'Which Pakistani city is famous for its handicrafts and wood carving?',
            options: ['Multan', 'Chiniot', 'Sialkot', 'Gujranwala'],
            correctOption: 1,
            explanation: 'Chiniot is renowned for its intricate wood carving and furniture craftsmanship.'
          },
          {
            id: 'q5',
            text: 'What is the total length of the Karakoram Highway (KKH)?',
            options: ['1,200 km', '1,300 km', '1,000 km', '800 km'],
            correctOption: 1,
            explanation: 'The Karakoram Highway is approximately 1,300 km long, connecting Pakistan and China.'
          },
          {
            id: 'q6',
            text: 'Which lake in Pakistan is the highest paved international road?',
            options: ['Attabad Lake', 'Saif-ul-Malook', 'Keenjhar Lake', 'Manchar Lake'],
            correctOption: 0,
            explanation: 'Attabad Lake was formed in 2010 after a massive landslide in Hunza Valley.'
          },
          {
            id: 'q7',
            text: 'Who is known as the "Father of the Nation" in Pakistan?',
            options: ['Allama Iqbal', 'Liaquat Ali Khan', 'Quaid-e-Azam', 'Sir Syed Ahmad Khan'],
            correctOption: 2,
            explanation: 'Muhammad Ali Jinnah, known as Quaid-e-Azam, is the Father of the Nation.'
          },
          {
            id: 'q8',
            text: 'Which Pakistani poet wrote the national anthem?',
            options: ['Faiz Ahmed Faiz', 'Hafeez Jullundhri', 'Ahmed Faraz', 'Parveen Shakir'],
            correctOption: 1,
            explanation: 'Hafeez Jullundhri wrote the lyrics of Pakistan\'s national anthem.'
          },
          {
            id: 'q9',
            text: 'What is the area of Pakistan in square kilometers?',
            options: ['796,095 sq km', '881,913 sq km', '945,000 sq km', '700,000 sq km'],
            correctOption: 1,
            explanation: 'Pakistan covers an area of approximately 881,913 square kilometers.'
          },
          {
            id: 'q10',
            text: 'Which pass connects Pakistan with Afghanistan?',
            options: ['Khunjerab Pass', 'Khyber Pass', 'Bolan Pass', 'Lowari Pass'],
            correctOption: 1,
            explanation: 'Khyber Pass is the historic mountain pass connecting Pakistan with Afghanistan.'
          }
        ]
      },
      '3': {
        meta: {
          id: '3',
          categoryId: '1',
          title: 'Pakistan Current Affairs Test',
          description: 'Test your knowledge of recent developments and current affairs in Pakistan',
          duration: 15,
          totalQuestions: 10,
          category: 'General Knowledge',
          difficulty: 'Medium',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'What is the currency of Pakistan?',
            options: ['Rupee', 'Taka', 'Rial', 'Dinar'],
            correctOption: 0,
            explanation: 'The Pakistani Rupee (PKR) is the official currency of Pakistan.'
          },
          {
            id: 'q2',
            text: 'Which port is the largest seaport in Pakistan?',
            options: ['Gwadar Port', 'Karachi Port', 'Port Qasim', 'Pasni Port'],
            correctOption: 1,
            explanation: 'Karachi Port is Pakistan\'s largest and busiest seaport.'
          },
          {
            id: 'q3',
            text: 'What is CPEC?',
            options: ['China-Pakistan Economic Corridor', 'Central Pakistan Energy Commission', 'Coastal Pakistan Export Center', 'Combined Pakistan Education Council'],
            correctOption: 0,
            explanation: 'CPEC is the China-Pakistan Economic Corridor, a major infrastructure project.'
          },
          {
            id: 'q4',
            text: 'Which is the largest province of Pakistan by area?',
            options: ['Punjab', 'Sindh', 'Balochistan', 'Khyber Pakhtunkhwa'],
            correctOption: 2,
            explanation: 'Balochistan is the largest province covering 44% of Pakistan\'s total land area.'
          },
          {
            id: 'q5',
            text: 'What is the national sport of Pakistan?',
            options: ['Cricket', 'Hockey', 'Squash', 'Polo'],
            correctOption: 1,
            explanation: 'Field Hockey is the national sport of Pakistan.'
          },
          {
            id: 'q6',
            text: 'Which animal is the national animal of Pakistan?',
            options: ['Snow Leopard', 'Markhor', 'Indus Dolphin', 'Houbara Bustard'],
            correctOption: 1,
            explanation: 'The Markhor, a wild goat species, is the national animal of Pakistan.'
          },
          {
            id: 'q7',
            text: 'What is the name of Pakistan\'s space agency?',
            options: ['PASA', 'SUPARCO', 'PAKSAT', 'PSA'],
            correctOption: 1,
            explanation: 'SUPARCO (Space and Upper Atmosphere Research Commission) is Pakistan\'s space agency.'
          },
          {
            id: 'q8',
            text: 'Which mountain in Pakistan is the second highest in the world?',
            options: ['Nanga Parbat', 'K2', 'Broad Peak', 'Gasherbrum'],
            correctOption: 1,
            explanation: 'K2, at 8,611 meters, is the second highest mountain in the world.'
          },
          {
            id: 'q9',
            text: 'What does GDA stand for in Pakistan?',
            options: ['Government Development Authority', 'Gwadar Development Authority', 'General Defense Authority', 'Graduate Diploma Association'],
            correctOption: 1,
            explanation: 'GDA is the Gwadar Development Authority responsible for developing Gwadar city.'
          },
          {
            id: 'q10',
            text: 'Which organization regulates higher education in Pakistan?',
            options: ['Ministry of Education', 'HEC', 'PMDC', 'PEC'],
            correctOption: 1,
            explanation: 'HEC (Higher Education Commission) regulates higher education institutions in Pakistan.'
          }
        ]
      },
      '4': {
        meta: {
          id: '4',
          categoryId: '1',
          title: 'Pakistan Geography & Culture Test',
          description: 'Explore Pakistan\'s diverse geography and rich cultural heritage',
          duration: 18,
          totalQuestions: 10,
          category: 'General Knowledge',
          difficulty: 'Easy',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'How many provinces does Pakistan have?',
            options: ['3', '4', '5', '6'],
            correctOption: 1,
            explanation: 'Pakistan has 4 provinces: Punjab, Sindh, Khyber Pakhtunkhwa, and Balochistan.'
          },
          {
            id: 'q2',
            text: 'Which desert is located in Pakistan?',
            options: ['Sahara', 'Thar', 'Gobi', 'Arabian'],
            correctOption: 1,
            explanation: 'The Thar Desert, also known as the Great Indian Desert, is located in Pakistan and India.'
          },
          {
            id: 'q3',
            text: 'What is the name of the traditional Pakistani dress for men?',
            options: ['Kurta', 'Shalwar Kameez', 'Sherwani', 'Lungi'],
            correctOption: 1,
            explanation: 'Shalwar Kameez is the traditional dress worn by men in Pakistan.'
          },
          {
            id: 'q4',
            text: 'Which festival marks the end of Ramadan in Pakistan?',
            options: ['Eid-ul-Fitr', 'Eid-ul-Adha', 'Basant', 'Nowruz'],
            correctOption: 0,
            explanation: 'Eid-ul-Fitr is celebrated at the end of the holy month of Ramadan.'
          },
          {
            id: 'q5',
            text: 'What is the famous pass between Pakistan and China?',
            options: ['Khyber Pass', 'Khunjerab Pass', 'Bolan Pass', 'Lawari Pass'],
            correctOption: 1,
            explanation: 'Khunjerab Pass at 4,693 meters is the highest paved international border crossing.'
          },
          {
            id: 'q6',
            text: 'Which city is known as the "Manchester of Pakistan"?',
            options: ['Karachi', 'Lahore', 'Faisalabad', 'Sialkot'],
            correctOption: 2,
            explanation: 'Faisalabad is called the Manchester of Pakistan due to its textile industry.'
          },
          {
            id: 'q7',
            text: 'What is Pakistan\'s national tree?',
            options: ['Mango', 'Deodar', 'Neem', 'Banyan'],
            correctOption: 1,
            explanation: 'The Deodar (Cedrus deodara) is the national tree of Pakistan.'
          },
          {
            id: 'q8',
            text: 'Which sea borders Pakistan to the south?',
            options: ['Red Sea', 'Arabian Sea', 'Bay of Bengal', 'Persian Gulf'],
            correctOption: 1,
            explanation: 'The Arabian Sea forms Pakistan\'s southern coastline of about 1,046 km.'
          },
          {
            id: 'q9',
            text: 'What is the traditional food item of Pakistan made from wheat?',
            options: ['Rice', 'Roti', 'Pasta', 'Noodles'],
            correctOption: 1,
            explanation: 'Roti (flatbread) is a staple food in Pakistan made from wheat flour.'
          },
          {
            id: 'q10',
            text: 'Which valley in Pakistan is known as "Heaven on Earth"?',
            options: ['Swat Valley', 'Kaghan Valley', 'Neelum Valley', 'Hunza Valley'],
            correctOption: 0,
            explanation: 'Swat Valley is often called the "Switzerland of Pakistan" or "Heaven on Earth".'
          }
        ]
      }
    },
    '2': {  // ECAT Category
      '1': {
        meta: {
          id: '1',
          categoryId: '2',
          title: 'ECAT Mathematics Mock Test',
          description: 'Comprehensive mathematics test for engineering admission',
          duration: 120,
          totalQuestions: 10,
          category: 'ECAT',
          difficulty: 'Medium',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'What is the derivative of x² + 3x + 2?',
            options: ['2x + 3', 'x + 3', '2x + 2', 'x² + 3'],
            correctOption: 0,
            explanation: 'The derivative of x² is 2x, and the derivative of 3x is 3, so d/dx(x² + 3x + 2) = 2x + 3.'
          },
          {
            id: 'q2',
            text: 'Solve for x: 2x + 5 = 15',
            options: ['x = 5', 'x = 7.5', 'x = 10', 'x = 3'],
            correctOption: 0,
            explanation: '2x = 15 - 5 = 10, therefore x = 5.'
          },
          {
            id: 'q3',
            text: 'What is the value of sin(90°)?',
            options: ['0', '1', '0.5', '√3/2'],
            correctOption: 1,
            explanation: 'The sine of 90 degrees equals 1.'
          },
          {
            id: 'q4',
            text: 'What is the area of a circle with radius 7 cm? (Use π = 22/7)',
            options: ['44 cm²', '154 cm²', '308 cm²', '77 cm²'],
            correctOption: 1,
            explanation: 'Area = πr² = (22/7) × 7² = (22/7) × 49 = 154 cm².'
          },
          {
            id: 'q5',
            text: 'If log₁₀(x) = 2, what is x?',
            options: ['10', '20', '100', '1000'],
            correctOption: 2,
            explanation: 'log₁₀(x) = 2 means 10² = x, so x = 100.'
          },
          {
            id: 'q6',
            text: 'What is the slope of the line 3x + 4y = 12?',
            options: ['-3/4', '3/4', '-4/3', '4/3'],
            correctOption: 0,
            explanation: 'Rewrite as y = -3x/4 + 3. The slope is -3/4.'
          },
          {
            id: 'q7',
            text: 'Simplify: (x³)⁴',
            options: ['x⁷', 'x¹²', 'x⁶⁴', '4x³'],
            correctOption: 1,
            explanation: 'When raising a power to a power, multiply exponents: (x³)⁴ = x³ˣ⁴ = x¹².'
          },
          {
            id: 'q8',
            text: 'What is the sum of angles in a triangle?',
            options: ['90°', '180°', '270°', '360°'],
            correctOption: 1,
            explanation: 'The sum of all interior angles in any triangle is always 180°.'
          },
          {
            id: 'q9',
            text: 'Solve: √144',
            options: ['10', '11', '12', '13'],
            correctOption: 2,
            explanation: 'The square root of 144 is 12, as 12 × 12 = 144.'
          },
          {
            id: 'q10',
            text: 'What is 15% of 200?',
            options: ['15', '20', '30', '35'],
            correctOption: 2,
            explanation: '15% of 200 = (15/100) × 200 = 30.'
          }
        ]
      },
      '2': {
        meta: {
          id: '2',
          categoryId: '2',
          title: 'ECAT Physics Practice Test',
          description: 'Physics concepts and problem-solving for engineering entrance',
          duration: 120,
          totalQuestions: 10,
          category: 'ECAT',
          difficulty: 'Medium',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'What is Newton\'s First Law of Motion?',
            options: ['F = ma', 'An object at rest stays at rest unless acted upon by force', 'Every action has equal and opposite reaction', 'Objects fall at same rate'],
            correctOption: 1,
            explanation: 'Newton\'s First Law states that an object remains at rest or in uniform motion unless acted upon by an external force.'
          },
          {
            id: 'q2',
            text: 'The SI unit of force is:',
            options: ['Joule', 'Newton', 'Watt', 'Pascal'],
            correctOption: 1,
            explanation: 'Force is measured in Newtons (N) in the SI system.'
          },
          {
            id: 'q3',
            text: 'What is the acceleration due to gravity on Earth?',
            options: ['8.8 m/s²', '9.8 m/s²', '10.8 m/s²', '11.8 m/s²'],
            correctOption: 1,
            explanation: 'The standard acceleration due to gravity is approximately 9.8 m/s².'
          },
          {
            id: 'q4',
            text: 'Which quantity is scalar?',
            options: ['Velocity', 'Acceleration', 'Force', 'Energy'],
            correctOption: 3,
            explanation: 'Energy is a scalar quantity (has only magnitude), while velocity, acceleration, and force are vectors.'
          },
          {
            id: 'q5',
            text: 'What is the formula for kinetic energy?',
            options: ['mv', '½mv²', 'mgh', 'mv²'],
            correctOption: 1,
            explanation: 'Kinetic energy is calculated as KE = ½mv² where m is mass and v is velocity.'
          },
          {
            id: 'q6',
            text: 'Ohm\'s Law states:',
            options: ['V = IR', 'P = IV', 'E = mc²', 'F = ma'],
            correctOption: 0,
            explanation: 'Ohm\'s Law states that voltage (V) equals current (I) times resistance (R).'
          },
          {
            id: 'q7',
            text: 'The wavelength of visible light is in the range of:',
            options: ['400-700 nm', '100-200 nm', '1000-2000 nm', '50-100 nm'],
            correctOption: 0,
            explanation: 'Visible light wavelengths range from approximately 400 nm (violet) to 700 nm (red).'
          },
          {
            id: 'q8',
            text: 'What happens to resistance when temperature increases in a conductor?',
            options: ['Decreases', 'Increases', 'Remains same', 'Becomes zero'],
            correctOption: 1,
            explanation: 'In conductors, resistance typically increases with temperature due to increased atomic vibrations.'
          },
          {
            id: 'q9',
            text: 'The principle behind hydraulic lift is:',
            options: ['Archimedes principle', 'Pascal\'s principle', 'Bernoulli\'s principle', 'Newton\'s law'],
            correctOption: 1,
            explanation: 'Hydraulic lifts work on Pascal\'s principle of pressure transmission in fluids.'
          },
          {
            id: 'q10',
            text: 'What is the unit of electric charge?',
            options: ['Ampere', 'Coulomb', 'Volt', 'Ohm'],
            correctOption: 1,
            explanation: 'Electric charge is measured in Coulombs (C).'
          }
        ]
      },
      '3': {
        meta: {
          id: '3',
          categoryId: '2',
          title: 'ECAT Chemistry Full Test',
          description: 'Complete chemistry test covering organic, inorganic, and physical chemistry',
          duration: 120,
          totalQuestions: 10,
          category: 'ECAT',
          difficulty: 'Medium',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'What is the atomic number of Carbon?',
            options: ['4', '6', '8', '12'],
            correctOption: 1,
            explanation: 'Carbon has atomic number 6, meaning it has 6 protons in its nucleus.'
          },
          {
            id: 'q2',
            text: 'Which element is most abundant in Earth\'s crust?',
            options: ['Silicon', 'Oxygen', 'Aluminum', 'Iron'],
            correctOption: 1,
            explanation: 'Oxygen is the most abundant element in Earth\'s crust, comprising about 46% by mass.'
          },
          {
            id: 'q3',
            text: 'What is the pH of a neutral solution?',
            options: ['0', '7', '14', '1'],
            correctOption: 1,
            explanation: 'A neutral solution has a pH of 7 on the pH scale.'
          },
          {
            id: 'q4',
            text: 'Which gas is produced when acid reacts with metal?',
            options: ['Oxygen', 'Nitrogen', 'Hydrogen', 'Carbon dioxide'],
            correctOption: 2,
            explanation: 'When an acid reacts with a metal, hydrogen gas is typically produced.'
          },
          {
            id: 'q5',
            text: 'What is the molecular formula of glucose?',
            options: ['C6H12O6', 'C12H22O11', 'CH4', 'C2H5OH'],
            correctOption: 0,
            explanation: 'Glucose has the molecular formula C6H12O6.'
          },
          {
            id: 'q6',
            text: 'Which type of bond is present in NaCl?',
            options: ['Covalent', 'Ionic', 'Metallic', 'Hydrogen'],
            correctOption: 1,
            explanation: 'NaCl (table salt) has ionic bonds formed by electron transfer between sodium and chlorine.'
          },
          {
            id: 'q7',
            text: 'What is Avogadro\'s number?',
            options: ['6.022 × 10²³', '6.022 × 10²²', '3.14 × 10²³', '1.6 × 10⁻¹⁹'],
            correctOption: 0,
            explanation: 'Avogadro\'s number is 6.022 × 10²³, representing the number of particles in one mole.'
          },
          {
            id: 'q8',
            text: 'Which element has the symbol Au?',
            options: ['Silver', 'Gold', 'Aluminum', 'Argon'],
            correctOption: 1,
            explanation: 'Au is the chemical symbol for gold, from the Latin word "aurum".'
          },
          {
            id: 'q9',
            text: 'What is the process of conversion of solid to gas called?',
            options: ['Evaporation', 'Sublimation', 'Condensation', 'Deposition'],
            correctOption: 1,
            explanation: 'Sublimation is the direct conversion of a solid to a gas without passing through liquid phase.'
          },
          {
            id: 'q10',
            text: 'Which acid is present in vinegar?',
            options: ['Citric acid', 'Acetic acid', 'Sulfuric acid', 'Hydrochloric acid'],
            correctOption: 1,
            explanation: 'Vinegar contains acetic acid (CH3COOH), typically 4-8% by volume.'
          }
        ]
      },
      '4': {
        meta: {
          id: '4',
          categoryId: '2',
          title: 'ECAT English & Computer',
          description: 'English language skills and computer fundamentals test',
          duration: 120,
          totalQuestions: 10,
          category: 'ECAT',
          difficulty: 'Easy',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'Choose the correct spelling:',
            options: ['Accommodate', 'Acommodate', 'Accomodate', 'Acomodate'],
            correctOption: 0,
            explanation: 'The correct spelling is "Accommodate" with double "c" and double "m".'
          },
          {
            id: 'q2',
            text: 'What does CPU stand for?',
            options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility', 'Computer Processing Unit'],
            correctOption: 0,
            explanation: 'CPU stands for Central Processing Unit, the brain of a computer.'
          },
          {
            id: 'q3',
            text: 'Identify the noun in: "She quickly ran to the store."',
            options: ['Quickly', 'Ran', 'Store', 'To'],
            correctOption: 2,
            explanation: '"Store" is a noun (a place), while "quickly" is an adverb and "ran" is a verb.'
          },
          {
            id: 'q4',
            text: 'Which is a programming language?',
            options: ['HTML', 'Python', 'HTTP', 'DNS'],
            correctOption: 1,
            explanation: 'Python is a programming language. HTML is markup, HTTP is a protocol, DNS is a system.'
          },
          {
            id: 'q5',
            text: 'Choose the correct form: "Neither of the students ___ present."',
            options: ['is', 'are', 'were', 'been'],
            correctOption: 0,
            explanation: '"Neither" is singular and takes a singular verb "is".'
          },
          {
            id: 'q6',
            text: 'What is 1 GB equal to?',
            options: ['1000 MB', '1024 MB', '1000 KB', '1024 KB'],
            correctOption: 1,
            explanation: '1 Gigabyte = 1024 Megabytes in binary system (2¹⁰).'
          },
          {
            id: 'q7',
            text: 'Identify the passive voice sentence:',
            options: ['John writes letters', 'The letter was written by John', 'John is writing', 'John will write'],
            correctOption: 1,
            explanation: 'Passive voice places the object first: "The letter was written by John".'
          },
          {
            id: 'q8',
            text: 'What does RAM stand for?',
            options: ['Random Access Memory', 'Read Access Memory', 'Run Access Memory', 'Rapid Access Memory'],
            correctOption: 0,
            explanation: 'RAM stands for Random Access Memory, temporary computer memory.'
          },
          {
            id: 'q9',
            text: 'Choose the antonym of "Ancient":',
            options: ['Old', 'Modern', 'Historic', 'Traditional'],
            correctOption: 1,
            explanation: 'Ancient means very old, so the opposite is Modern.'
          },
          {
            id: 'q10',
            text: 'Which device is used for input?',
            options: ['Monitor', 'Printer', 'Keyboard', 'Speaker'],
            correctOption: 2,
            explanation: 'A keyboard is an input device. Monitor, printer, and speaker are output devices.'
          }
        ]
      }
    },
    '3': {  // IBA Test Category
      '1': {
        meta: {
          id: '1',
          categoryId: '3',
          title: 'IBA Undergraduate Test',
          description: 'Complete preparation test for IBA undergraduate admission',
          duration: 120,
          totalQuestions: 10,
          category: 'IBA Test',
          difficulty: 'Hard',
          passingScore: 65
        },
        questions: [
          {
            id: 'q1',
            text: 'Choose the correct synonym for "Eloquent":',
            options: ['Quiet', 'Articulate', 'Clumsy', 'Hesitant'],
            correctOption: 1,
            explanation: 'Eloquent means fluent or persuasive in speaking, so articulate is the correct synonym.'
          },
          {
            id: 'q2',
            text: 'Complete the analogy: Book : Library :: Car : ?',
            options: ['Road', 'Garage', 'Engine', 'Driver'],
            correctOption: 1,
            explanation: 'A book is stored in a library, just as a car is stored in a garage.'
          },
          {
            id: 'q3',
            text: 'If all roses are flowers and some flowers fade quickly, which statement is definitely true?',
            options: ['All roses fade quickly', 'Some roses are not flowers', 'Some roses might fade quickly', 'No roses fade quickly'],
            correctOption: 2,
            explanation: 'Since all roses are flowers and some flowers fade quickly, it\'s possible that some roses fade quickly.'
          },
          {
            id: 'q4',
            text: 'What comes next in the sequence: 2, 6, 12, 20, 30, ?',
            options: ['38', '40', '42', '44'],
            correctOption: 2,
            explanation: 'The differences are 4, 6, 8, 10, so the next difference is 12. 30 + 12 = 42.'
          },
          {
            id: 'q5',
            text: 'Choose the word that is spelled correctly:',
            options: ['Occurence', 'Occurrence', 'Occurance', 'Occurrance'],
            correctOption: 1,
            explanation: 'The correct spelling is "Occurrence" with double "r" and double "c".'
          },
          {
            id: 'q6',
            text: 'If a = 3 and b = 4, what is (a + b)² - (a² + b²)?',
            options: ['24', '25', '49', '0'],
            correctOption: 0,
            explanation: '(3+4)² - (3² + 4²) = 49 - (9 + 16) = 49 - 25 = 24.'
          },
          {
            id: 'q7',
            text: 'Identify the type of sentence: "What a beautiful day!"',
            options: ['Declarative', 'Interrogative', 'Exclamatory', 'Imperative'],
            correctOption: 2,
            explanation: 'This is an exclamatory sentence as it expresses strong emotion and ends with an exclamation mark.'
          },
          {
            id: 'q8',
            text: 'Which of the following is a prime number?',
            options: ['27', '29', '33', '35'],
            correctOption: 1,
            explanation: '29 is a prime number as it is only divisible by 1 and itself.'
          },
          {
            id: 'q9',
            text: 'Choose the correct preposition: She is good ___ mathematics.',
            options: ['in', 'at', 'on', 'with'],
            correctOption: 1,
            explanation: 'The correct preposition is "at" - "good at" is used for skills and subjects.'
          },
          {
            id: 'q10',
            text: 'If 5 workers can complete a job in 12 days, how many days will 3 workers take?',
            options: ['15', '18', '20', '24'],
            correctOption: 2,
            explanation: 'Total work = 5 × 12 = 60 worker-days. For 3 workers: 60 ÷ 3 = 20 days.'
          }
        ]
      },
      '2': {
        meta: {
          id: '2',
          categoryId: '3',
          title: 'IBA Graduate Test',
          description: 'Graduate admission test for IBA with advanced reasoning',
          duration: 120,
          totalQuestions: 10,
          category: 'IBA Test',
          difficulty: 'Hard',
          passingScore: 70
        },
        questions: [
          {
            id: 'q1',
            text: 'In a certain code, COMPUTER is written as RFUVQNPC. What is SCIENCE coded as?',
            options: ['TDJFODF', 'CMHESBD', 'TDKFMDF', 'VDKFQDF'],
            correctOption: 0,
            explanation: 'Each letter is shifted by +1 position: S→T, C→D, I→J, E→F, N→O, C→D, E→F.'
          },
          {
            id: 'q2',
            text: 'Complete the series: 1, 4, 9, 16, 25, ?',
            options: ['30', '32', '36', '40'],
            correctOption: 2,
            explanation: 'This is a series of perfect squares: 1², 2², 3², 4², 5², 6² = 36.'
          },
          {
            id: 'q3',
            text: 'Choose the word closest in meaning to "Meticulous":',
            options: ['Careless', 'Detailed', 'Quick', 'Lazy'],
            correctOption: 1,
            explanation: 'Meticulous means showing great attention to detail, similar to "detailed".'
          },
          {
            id: 'q4',
            text: 'If the ratio of boys to girls in a class is 3:2 and there are 30 students, how many are girls?',
            options: ['10', '12', '15', '18'],
            correctOption: 1,
            explanation: 'Total ratio parts = 3+2 = 5. Girls = (2/5) × 30 = 12.'
          },
          {
            id: 'q5',
            text: 'Which sentence uses "its" correctly?',
            options: ['Its a nice day', 'The dog wagged its tail', 'Its been raining', 'Its going well'],
            correctOption: 1,
            explanation: '"Its" (possessive) is correct in "The dog wagged its tail". Other options need "it\'s" (it is).'
          },
          {
            id: 'q6',
            text: 'In a race, if A is faster than B and B is faster than C, who is slowest?',
            options: ['A', 'B', 'C', 'Cannot determine'],
            correctOption: 2,
            explanation: 'By transitive property: A > B > C, so C is the slowest.'
          },
          {
            id: 'q7',
            text: 'What is 30% of 150?',
            options: ['40', '45', '50', '55'],
            correctOption: 1,
            explanation: '30% of 150 = (30/100) × 150 = 45.'
          },
          {
            id: 'q8',
            text: 'Choose the correctly punctuated sentence:',
            options: ['Let\'s eat Grandma!', 'Lets eat Grandma!', 'Let\'s eat, Grandma!', 'Lets eat, Grandma!'],
            correctOption: 2,
            explanation: 'The comma saves lives! "Let\'s eat, Grandma!" means inviting grandma to eat.'
          },
          {
            id: 'q9',
            text: 'If x² = 64, what are the possible values of x?',
            options: ['8 only', '-8 only', '±8', '±4'],
            correctOption: 2,
            explanation: 'x² = 64 means x = ±8 (both positive and negative roots).'
          },
          {
            id: 'q10',
            text: 'Which is NOT a prime number?',
            options: ['17', '19', '21', '23'],
            correctOption: 2,
            explanation: '21 is divisible by 3 and 7, so it\'s not prime. Others are prime numbers.'
          }
        ]
      },
      '3': {
        meta: {
          id: '3',
          categoryId: '3',
          title: 'IBA Mathematics Section',
          description: 'Focused mathematics test for IBA admission',
          duration: 60,
          totalQuestions: 10,
          category: 'IBA Test',
          difficulty: 'Medium',
          passingScore: 65
        },
        questions: [
          {
            id: 'q1',
            text: 'Simplify: 3(x + 2) - 2(x - 1)',
            options: ['x + 4', 'x + 8', 'x + 5', '5x + 4'],
            correctOption: 1,
            explanation: '3(x + 2) - 2(x - 1) = 3x + 6 - 2x + 2 = x + 8.'
          },
          {
            id: 'q2',
            text: 'What is the value of 2³ + 3²?',
            options: ['13', '17', '19', '23'],
            correctOption: 1,
            explanation: '2³ + 3² = 8 + 9 = 17.'
          },
          {
            id: 'q3',
            text: 'If y = 2x + 3 and x = 5, what is y?',
            options: ['8', '10', '13', '15'],
            correctOption: 2,
            explanation: 'y = 2(5) + 3 = 10 + 3 = 13.'
          },
          {
            id: 'q4',
            text: 'What is the average of 15, 20, 25, and 40?',
            options: ['20', '25', '30', '35'],
            correctOption: 1,
            explanation: 'Average = (15 + 20 + 25 + 40) ÷ 4 = 100 ÷ 4 = 25.'
          },
          {
            id: 'q5',
            text: 'Factor: x² - 9',
            options: ['(x - 3)(x - 3)', '(x + 3)(x + 3)', '(x - 3)(x + 3)', 'Cannot be factored'],
            correctOption: 2,
            explanation: 'x² - 9 is a difference of squares: (x - 3)(x + 3).'
          },
          {
            id: 'q6',
            text: 'What percent of 200 is 50?',
            options: ['20%', '25%', '30%', '40%'],
            correctOption: 1,
            explanation: '(50/200) × 100 = 25%.'
          },
          {
            id: 'q7',
            text: 'Solve: 4x - 8 = 12',
            options: ['x = 3', 'x = 4', 'x = 5', 'x = 6'],
            correctOption: 2,
            explanation: '4x = 12 + 8 = 20, so x = 20 ÷ 4 = 5.'
          },
          {
            id: 'q8',
            text: 'What is the perimeter of a rectangle with length 8 and width 5?',
            options: ['13', '26', '40', '48'],
            correctOption: 1,
            explanation: 'Perimeter = 2(length + width) = 2(8 + 5) = 2(13) = 26.'
          },
          {
            id: 'q9',
            text: 'If 3x + 2 = 17, what is x?',
            options: ['3', '4', '5', '6'],
            correctOption: 2,
            explanation: '3x = 17 - 2 = 15, so x = 15 ÷ 3 = 5.'
          },
          {
            id: 'q10',
            text: 'What is 20% of 80 plus 30% of 60?',
            options: ['30', '32', '34', '36'],
            correctOption: 2,
            explanation: '(20% × 80) + (30% × 60) = 16 + 18 = 34.'
          }
        ]
      },
      '4': {
        meta: {
          id: '4',
          categoryId: '3',
          title: 'IBA English Section',
          description: 'English language comprehension and vocabulary test',
          duration: 60,
          totalQuestions: 10,
          category: 'IBA Test',
          difficulty: 'Medium',
          passingScore: 65
        },
        questions: [
          {
            id: 'q1',
            text: 'Choose the synonym for "Abundant":',
            options: ['Scarce', 'Plentiful', 'Rare', 'Limited'],
            correctOption: 1,
            explanation: 'Abundant means existing in large quantities, similar to plentiful.'
          },
          {
            id: 'q2',
            text: 'Identify the adjective: "The beautiful sunset amazed everyone."',
            options: ['Sunset', 'Beautiful', 'Amazed', 'Everyone'],
            correctOption: 1,
            explanation: '"Beautiful" describes the noun "sunset", making it an adjective.'
          },
          {
            id: 'q3',
            text: 'Choose the correct form: "She ___ to the store yesterday."',
            options: ['go', 'goes', 'went', 'gone'],
            correctOption: 2,
            explanation: '"Went" is the past tense of "go", used with "yesterday".'
          },
          {
            id: 'q4',
            text: 'What is the plural of "Crisis"?',
            options: ['Crisises', 'Crisis', 'Crises', 'Crisiss'],
            correctOption: 2,
            explanation: 'The plural of crisis follows Greek rules: crises.'
          },
          {
            id: 'q5',
            text: 'Choose the antonym of "Optimistic":',
            options: ['Hopeful', 'Positive', 'Pessimistic', 'Cheerful'],
            correctOption: 2,
            explanation: 'Optimistic means hopeful; pessimistic means expecting the worst.'
          },
          {
            id: 'q6',
            text: 'Identify the verb: "They quickly finished their homework."',
            options: ['They', 'Quickly', 'Finished', 'Homework'],
            correctOption: 2,
            explanation: '"Finished" is the action verb showing what they did.'
          },
          {
            id: 'q7',
            text: 'Choose the correct preposition: "He is afraid ___ spiders."',
            options: ['from', 'of', 'with', 'by'],
            correctOption: 1,
            explanation: 'The correct idiom is "afraid of".'
          },
          {
            id: 'q8',
            text: 'What type of sentence is: "Please close the door."',
            options: ['Declarative', 'Interrogative', 'Imperative', 'Exclamatory'],
            correctOption: 2,
            explanation: 'This is an imperative sentence giving a command or request.'
          },
          {
            id: 'q9',
            text: 'Choose the correctly spelled word:',
            options: ['Maintainance', 'Maintenence', 'Maintenance', 'Maintanence'],
            correctOption: 2,
            explanation: 'The correct spelling is "Maintenance".'
          },
          {
            id: 'q10',
            text: 'Identify the metaphor:',
            options: ['He runs like the wind', 'Time is money', 'The sun shines brightly', 'She sings beautifully'],
            correctOption: 1,
            explanation: '"Time is money" is a metaphor directly comparing two things without using "like" or "as".'
          }
        ]
      }
    },
    '4': {  // Government Jobs Category
      '1': {
        meta: {
          id: '1',
          categoryId: '4',
          title: 'CSS General Science Test',
          description: 'Comprehensive general science test for CSS examination',
          duration: 60,
          totalQuestions: 10,
          category: 'Government Jobs',
          difficulty: 'Medium',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'What is the chemical formula for water?',
            options: ['H2O', 'CO2', 'O2', 'H2O2'],
            correctOption: 0,
            explanation: 'Water is composed of two hydrogen atoms and one oxygen atom: H2O.'
          },
          {
            id: 'q2',
            text: 'Which planet is known as the Red Planet?',
            options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
            correctOption: 1,
            explanation: 'Mars is called the Red Planet due to iron oxide (rust) on its surface.'
          },
          {
            id: 'q3',
            text: 'What is the speed of light in vacuum?',
            options: ['3 × 10⁸ m/s', '3 × 10⁶ m/s', '3 × 10⁵ m/s', '3 × 10⁷ m/s'],
            correctOption: 0,
            explanation: 'The speed of light in vacuum is approximately 3 × 10⁸ meters per second.'
          },
          {
            id: 'q4',
            text: 'Which organ in the human body filters blood?',
            options: ['Heart', 'Liver', 'Kidney', 'Lungs'],
            correctOption: 2,
            explanation: 'Kidneys filter waste products from the blood and produce urine.'
          },
          {
            id: 'q5',
            text: 'What is the powerhouse of the cell?',
            options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Chloroplast'],
            correctOption: 2,
            explanation: 'Mitochondria produce energy (ATP) for the cell through cellular respiration.'
          },
          {
            id: 'q6',
            text: 'What is the pH value of pure water?',
            options: ['0', '7', '14', '10'],
            correctOption: 1,
            explanation: 'Pure water has a pH of 7, which is neutral (neither acidic nor basic).'
          },
          {
            id: 'q7',
            text: 'Which gas do plants absorb from the atmosphere?',
            options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
            correctOption: 2,
            explanation: 'Plants absorb carbon dioxide for photosynthesis and release oxygen.'
          },
          {
            id: 'q8',
            text: 'What is the unit of electrical resistance?',
            options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
            correctOption: 2,
            explanation: 'Electrical resistance is measured in Ohms (Ω).'
          },
          {
            id: 'q9',
            text: 'How many bones are in the adult human body?',
            options: ['186', '196', '206', '216'],
            correctOption: 2,
            explanation: 'The adult human body typically has 206 bones.'
          },
          {
            id: 'q10',
            text: 'What is the chemical symbol for gold?',
            options: ['Go', 'Gd', 'Au', 'Ag'],
            correctOption: 2,
            explanation: 'Au is the chemical symbol for gold, from the Latin word "aurum".'
          }
        ]
      },
      '2': {
        meta: {
          id: '2',
          categoryId: '4',
          title: 'CSS Current Affairs',
          description: 'Pakistan and world current affairs for CSS preparation',
          duration: 60,
          totalQuestions: 10,
          category: 'Government Jobs',
          difficulty: 'Medium',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'What is the capital of Turkey?',
            options: ['Istanbul', 'Ankara', 'Izmir', 'Bursa'],
            correctOption: 1,
            explanation: 'Ankara is the capital of Turkey, though Istanbul is the largest city.'
          },
          {
            id: 'q2',
            text: 'Which organization was founded in 1945 after World War II?',
            options: ['NATO', 'United Nations', 'European Union', 'ASEAN'],
            correctOption: 1,
            explanation: 'The United Nations was founded in 1945 to promote international cooperation and peace.'
          },
          {
            id: 'q3',
            text: 'What does IMF stand for?',
            options: ['International Monetary Fund', 'International Money Foundation', 'Internal Monetary Fund', 'International Market Fund'],
            correctOption: 0,
            explanation: 'IMF stands for International Monetary Fund, established in 1944.'
          },
          {
            id: 'q4',
            text: 'Which country is known as the "Land of the Rising Sun"?',
            options: ['China', 'Korea', 'Japan', 'Thailand'],
            correctOption: 2,
            explanation: 'Japan is called the Land of the Rising Sun, derived from its name "Nippon".'
          },
          {
            id: 'q5',
            text: 'What is the largest ocean on Earth?',
            options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
            correctOption: 3,
            explanation: 'The Pacific Ocean is the largest, covering about 165 million square kilometers.'
          },
          {
            id: 'q6',
            text: 'Which city hosted the 2020 Summer Olympics (held in 2021)?',
            options: ['Beijing', 'Tokyo', 'London', 'Rio de Janeiro'],
            correctOption: 1,
            explanation: 'Tokyo, Japan hosted the 2020 Olympics, postponed to 2021 due to COVID-19.'
          },
          {
            id: 'q7',
            text: 'What is the currency of Japan?',
            options: ['Yuan', 'Won', 'Yen', 'Ringgit'],
            correctOption: 2,
            explanation: 'The Japanese Yen (¥) is the official currency of Japan.'
          },
          {
            id: 'q8',
            text: 'Which organization is responsible for maintaining international peace?',
            options: ['WHO', 'UNESCO', 'UN Security Council', 'World Bank'],
            correctOption: 2,
            explanation: 'The UN Security Council is the primary UN body responsible for maintaining international peace.'
          },
          {
            id: 'q9',
            text: 'How many members are in the G7 group?',
            options: ['5', '7', '10', '20'],
            correctOption: 1,
            explanation: 'G7 has 7 members: USA, UK, France, Germany, Italy, Japan, and Canada.'
          },
          {
            id: 'q10',
            text: 'Which is the longest river in the world?',
            options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'],
            correctOption: 1,
            explanation: 'The Nile River is generally considered the longest river at about 6,650 km.'
          }
        ]
      },
      '3': {
        meta: {
          id: '3',
          categoryId: '4',
          title: 'CSS English Essay',
          description: 'English comprehension and essay writing skills test',
          duration: 180,
          totalQuestions: 10,
          category: 'Government Jobs',
          difficulty: 'Hard',
          passingScore: 65
        },
        questions: [
          {
            id: 'q1',
            text: 'Choose the synonym for "Pragmatic":',
            options: ['Theoretical', 'Practical', 'Idealistic', 'Abstract'],
            correctOption: 1,
            explanation: 'Pragmatic means dealing with things in a practical way.'
          },
          {
            id: 'q2',
            text: 'Identify the figure of speech: "The world is a stage."',
            options: ['Simile', 'Metaphor', 'Personification', 'Hyperbole'],
            correctOption: 1,
            explanation: 'This is a metaphor comparing the world to a stage without using "like" or "as".'
          },
          {
            id: 'q3',
            text: 'Choose the correct usage: "The data ___ conclusive."',
            options: ['is', 'are', 'were', 'been'],
            correctOption: 1,
            explanation: '"Data" is plural (datum is singular), so use "are".'
          },
          {
            id: 'q4',
            text: 'What is the antonym of "Verbose"?',
            options: ['Talkative', 'Concise', 'Wordy', 'Lengthy'],
            correctOption: 1,
            explanation: 'Verbose means using more words than needed; concise means brief and clear.'
          },
          {
            id: 'q5',
            text: 'Identify the passive construction:',
            options: ['She writes novels', 'Novels are written by her', 'She is writing', 'She will write'],
            correctOption: 1,
            explanation: 'Passive voice: "Novels are written by her" - object becomes subject.'
          },
          {
            id: 'q6',
            text: 'Choose the correct spelling:',
            options: ['Liaison', 'Liason', 'Liaision', 'Liasion'],
            correctOption: 0,
            explanation: 'The correct spelling is "Liaison".'
          },
          {
            id: 'q7',
            text: 'What does "Quid pro quo" mean?',
            options: ['Status quo', 'Something for something', 'In good faith', 'By the way'],
            correctOption: 1,
            explanation: '"Quid pro quo" is Latin for "something for something" - a favor in exchange for another.'
          },
          {
            id: 'q8',
            text: 'Identify the subordinate clause: "When the rain stopped, we went outside."',
            options: ['When the rain stopped', 'We went outside', 'The rain stopped', 'Went outside'],
            correctOption: 0,
            explanation: '"When the rain stopped" is the subordinate clause (dependent clause).'
          },
          {
            id: 'q9',
            text: 'Choose the word with correct prefix: "Not legal"',
            options: ['Unlegal', 'Inlegal', 'Illegal', 'Dislegal'],
            correctOption: 2,
            explanation: 'The correct form is "Illegal" with the prefix "il-".'
          },
          {
            id: 'q10',
            text: 'What is an oxymoron?',
            options: ['A comparison using like', 'Contradictory terms together', 'Exaggeration', 'Repetition of sounds'],
            correctOption: 1,
            explanation: 'An oxymoron combines contradictory terms, like "deafening silence".'
          }
        ]
      },
      '4': {
        meta: {
          id: '4',
          categoryId: '4',
          title: 'PMS Political Science',
          description: 'Political science and governance test for PMS examination',
          duration: 60,
          totalQuestions: 10,
          category: 'Government Jobs',
          difficulty: 'Medium',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'What type of government does Pakistan have?',
            options: ['Presidential', 'Parliamentary', 'Monarchy', 'Dictatorship'],
            correctOption: 1,
            explanation: 'Pakistan has a parliamentary federal democratic republic system.'
          },
          {
            id: 'q2',
            text: 'Who is the head of state in Pakistan?',
            options: ['Prime Minister', 'President', 'Chief Justice', 'Army Chief'],
            correctOption: 1,
            explanation: 'The President is the head of state, while the PM is head of government.'
          },
          {
            id: 'q3',
            text: 'How many articles are in Pakistan\'s 1973 Constitution (originally)?',
            options: ['200', '250', '280', '300'],
            correctOption: 2,
            explanation: 'The 1973 Constitution originally contained 280 articles.'
          },
          {
            id: 'q4',
            text: 'What does "Democracy" literally mean in Greek?',
            options: ['Rule by elite', 'Rule by people', 'Rule by one', 'Rule by military'],
            correctOption: 1,
            explanation: 'Democracy comes from Greek "demos" (people) and "kratos" (rule).'
          },
          {
            id: 'q5',
            text: 'Which house of parliament has more power in Pakistan?',
            options: ['Senate', 'National Assembly', 'Both equal', 'Provincial Assembly'],
            correctOption: 1,
            explanation: 'The National Assembly has more legislative power, especially regarding money bills.'
          },
          {
            id: 'q6',
            text: 'What is the term of a Senator in Pakistan?',
            options: ['3 years', '4 years', '5 years', '6 years'],
            correctOption: 3,
            explanation: 'Senators in Pakistan serve for 6 years, with half retiring every 3 years.'
          },
          {
            id: 'q7',
            text: 'Which philosopher wrote "The Republic"?',
            options: ['Aristotle', 'Socrates', 'Plato', 'Machiavelli'],
            correctOption: 2,
            explanation: 'Plato wrote "The Republic", a foundational work in political philosophy.'
          },
          {
            id: 'q8',
            text: 'What is the minimum age to become Prime Minister of Pakistan?',
            options: ['21 years', '25 years', '30 years', '35 years'],
            correctOption: 1,
            explanation: 'The minimum age to be elected as PM is 25 years, same as for NA membership.'
          },
          {
            id: 'q9',
            text: 'Which article of the Constitution deals with Fundamental Rights?',
            options: ['Articles 1-16', 'Articles 8-28', 'Articles 50-88', 'Articles 90-110'],
            correctOption: 1,
            explanation: 'Articles 8-28 of Pakistan\'s Constitution deal with Fundamental Rights.'
          },
          {
            id: 'q10',
            text: 'What is a "Vote of No Confidence"?',
            options: ['Election process', 'Removal of government', 'Appointment of judges', 'Budget approval'],
            correctOption: 1,
            explanation: 'A vote of no confidence is a parliamentary motion to remove a government from power.'
          }
        ]
      }
    },
    '5': {  // University Entry Category
      '1': {
        meta: {
          id: '1',
          categoryId: '5',
          title: 'LUMS Entry Test',
          description: 'Mock test for Lahore University of Management Sciences admission',
          duration: 120,
          totalQuestions: 10,
          category: 'University Entry',
          difficulty: 'Hard',
          passingScore: 70
        },
        questions: [
          {
            id: 'q1',
            text: 'What is the integral of 2x?',
            options: ['x²', 'x² + C', '2x²', 'x² + C where C is constant'],
            correctOption: 3,
            explanation: 'The integral of 2x is x² plus an arbitrary constant C.'
          },
          {
            id: 'q2',
            text: 'Choose the antonym of "Benevolent":',
            options: ['Kind', 'Generous', 'Malevolent', 'Caring'],
            correctOption: 2,
            explanation: 'Benevolent means kind and well-meaning; malevolent means hostile and harmful.'
          },
          {
            id: 'q3',
            text: 'If f(x) = 3x + 2, what is f(5)?',
            options: ['13', '15', '17', '19'],
            correctOption: 2,
            explanation: 'f(5) = 3(5) + 2 = 15 + 2 = 17.'
          },
          {
            id: 'q4',
            text: 'Which programming paradigm does Python primarily support?',
            options: ['Only functional', 'Only object-oriented', 'Multi-paradigm', 'Only procedural'],
            correctOption: 2,
            explanation: 'Python supports multiple programming paradigms including OOP, functional, and procedural.'
          },
          {
            id: 'q5',
            text: 'What is the capital of France?',
            options: ['London', 'Berlin', 'Paris', 'Madrid'],
            correctOption: 2,
            explanation: 'Paris is the capital and largest city of France.'
          },
          {
            id: 'q6',
            text: 'In economics, what does GDP stand for?',
            options: ['General Domestic Product', 'Gross Domestic Product', 'Global Development Plan', 'Government Development Policy'],
            correctOption: 1,
            explanation: 'GDP stands for Gross Domestic Product, the total value of goods produced in a country.'
          },
          {
            id: 'q7',
            text: 'What is the past participle of "go"?',
            options: ['Went', 'Gone', 'Going', 'Goes'],
            correctOption: 1,
            explanation: 'The past participle of "go" is "gone" (used with have/has/had).'
          },
          {
            id: 'q8',
            text: 'Which law states that for every action there is an equal and opposite reaction?',
            options: ['First Law of Motion', 'Second Law of Motion', 'Third Law of Motion', 'Law of Gravity'],
            correctOption: 2,
            explanation: 'Newton\'s Third Law of Motion states this fundamental principle.'
          },
          {
            id: 'q9',
            text: 'What is 2⁵?',
            options: ['10', '16', '25', '32'],
            correctOption: 3,
            explanation: '2⁵ = 2 × 2 × 2 × 2 × 2 = 32.'
          },
          {
            id: 'q10',
            text: 'Which organelle contains DNA in eukaryotic cells?',
            options: ['Ribosome', 'Nucleus', 'Golgi apparatus', 'Endoplasmic reticulum'],
            correctOption: 1,
            explanation: 'The nucleus contains the cell\'s genetic material (DNA) in eukaryotic cells.'
          }
        ]
      },
      '2': {
        meta: {
          id: '2',
          categoryId: '5',
          title: 'NUST Entry Test',
          description: 'Mock test for National University of Sciences & Technology admission',
          duration: 120,
          totalQuestions: 10,
          category: 'University Entry',
          difficulty: 'Hard',
          passingScore: 70
        },
        questions: [
          {
            id: 'q1',
            text: 'What is the formula for force?',
            options: ['F = mv', 'F = ma', 'F = mgh', 'F = ½mv²'],
            correctOption: 1,
            explanation: 'Newton\'s second law: Force equals mass times acceleration (F = ma).'
          },
          {
            id: 'q2',
            text: 'Solve: log₂(8)',
            options: ['2', '3', '4', '8'],
            correctOption: 1,
            explanation: 'log₂(8) asks "2 to what power equals 8?" Answer: 2³ = 8, so log₂(8) = 3.'
          },
          {
            id: 'q3',
            text: 'Which programming language is known for artificial intelligence?',
            options: ['C++', 'Python', 'Assembly', 'Pascal'],
            correctOption: 1,
            explanation: 'Python is widely used in AI and machine learning due to its extensive libraries.'
          },
          {
            id: 'q4',
            text: 'What is the value of cos(0°)?',
            options: ['0', '1', '-1', '0.5'],
            correctOption: 1,
            explanation: 'The cosine of 0 degrees equals 1.'
          },
          {
            id: 'q5',
            text: 'What is the molecular weight of water (H₂O)?',
            options: ['16', '18', '20', '22'],
            correctOption: 1,
            explanation: 'H₂O molecular weight = 2(1) + 16 = 18 atomic mass units.'
          },
          {
            id: 'q6',
            text: 'In which year did Pakistan join the United Nations?',
            options: ['1945', '1947', '1948', '1950'],
            correctOption: 1,
            explanation: 'Pakistan became a UN member on September 30, 1947.'
          },
          {
            id: 'q7',
            text: 'What is the binary equivalent of decimal 10?',
            options: ['1010', '1100', '1001', '1011'],
            correctOption: 0,
            explanation: 'Decimal 10 = Binary 1010 (8 + 0 + 2 + 0).'
          },
          {
            id: 'q8',
            text: 'Which element has the highest electronegativity?',
            options: ['Oxygen', 'Fluorine', 'Chlorine', 'Nitrogen'],
            correctOption: 1,
            explanation: 'Fluorine is the most electronegative element with a value of 4.0.'
          },
          {
            id: 'q9',
            text: 'What is the limit of (1/x) as x approaches infinity?',
            options: ['0', '1', 'Infinity', 'Undefined'],
            correctOption: 0,
            explanation: 'As x gets larger, 1/x gets smaller, approaching 0.'
          },
          {
            id: 'q10',
            text: 'What type of wave is light?',
            options: ['Mechanical', 'Electromagnetic', 'Sound', 'Water'],
            correctOption: 1,
            explanation: 'Light is an electromagnetic wave that can travel through vacuum.'
          }
        ]
      },
      '3': {
        meta: {
          id: '3',
          categoryId: '5',
          title: 'GIKI Admission Test',
          description: 'Mock test for Ghulam Ishaq Khan Institute of Engineering',
          duration: 120,
          totalQuestions: 10,
          category: 'University Entry',
          difficulty: 'Hard',
          passingScore: 70
        },
        questions: [
          {
            id: 'q1',
            text: 'What is the SI unit of power?',
            options: ['Joule', 'Newton', 'Watt', 'Pascal'],
            correctOption: 2,
            explanation: 'Power is measured in Watts (W), where 1 Watt = 1 Joule/second.'
          },
          {
            id: 'q2',
            text: 'Factor completely: x² - 16',
            options: ['(x - 4)²', '(x + 4)²', '(x - 4)(x + 4)', 'Cannot factor'],
            correctOption: 2,
            explanation: 'x² - 16 is a difference of squares: (x - 4)(x + 4).'
          },
          {
            id: 'q3',
            text: 'Which data structure uses LIFO principle?',
            options: ['Queue', 'Stack', 'Array', 'Tree'],
            correctOption: 1,
            explanation: 'Stack uses Last In First Out (LIFO) - last element added is first to be removed.'
          },
          {
            id: 'q4',
            text: 'What is the pH of a strong acid?',
            options: ['0-3', '7', '11-14', '5-6'],
            correctOption: 0,
            explanation: 'Strong acids have pH values between 0 and 3 (highly acidic).'
          },
          {
            id: 'q5',
            text: 'What is the value of tan(45°)?',
            options: ['0', '0.5', '1', '√3'],
            correctOption: 2,
            explanation: 'The tangent of 45 degrees equals 1.'
          },
          {
            id: 'q6',
            text: 'What does HTML stand for?',
            options: ['HyperText Markup Language', 'High Transfer Markup Language', 'HyperText Machine Language', 'High Technical Modern Language'],
            correctOption: 0,
            explanation: 'HTML stands for HyperText Markup Language, used to structure web pages.'
          },
          {
            id: 'q7',
            text: 'What is the period of sin(x)?',
            options: ['π', '2π', 'π/2', '4π'],
            correctOption: 1,
            explanation: 'The sine function has a period of 2π radians (360 degrees).'
          },
          {
            id: 'q8',
            text: 'Which gas is the main component of natural gas?',
            options: ['Propane', 'Butane', 'Methane', 'Ethane'],
            correctOption: 2,
            explanation: 'Methane (CH₄) is the primary component of natural gas, typically 70-90%.'
          },
          {
            id: 'q9',
            text: 'What is the time complexity of binary search?',
            options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
            correctOption: 1,
            explanation: 'Binary search has O(log n) time complexity as it halves the search space each step.'
          },
          {
            id: 'q10',
            text: 'What is Planck\'s constant approximately?',
            options: ['6.626 × 10⁻³⁴ J·s', '3 × 10⁸ m/s', '9.8 m/s²', '6.022 × 10²³'],
            correctOption: 0,
            explanation: 'Planck\'s constant h ≈ 6.626 × 10⁻³⁴ J·s, fundamental in quantum mechanics.'
          }
        ]
      },
      '4': {
        meta: {
          id: '4',
          categoryId: '5',
          title: 'FAST Entry Test',
          description: 'Mock test for FAST National University of Computer Sciences',
          duration: 120,
          totalQuestions: 10,
          category: 'University Entry',
          difficulty: 'Hard',
          passingScore: 70
        },
        questions: [
          {
            id: 'q1',
            text: 'What is object-oriented programming?',
            options: ['Programming with functions', 'Programming with objects and classes', 'Low-level programming', 'Web programming'],
            correctOption: 1,
            explanation: 'OOP is a paradigm based on objects containing data and methods.'
          },
          {
            id: 'q2',
            text: 'Simplify: (a + b)(a - b)',
            options: ['a² + b²', 'a² - b²', 'a² + 2ab + b²', 'a² - 2ab + b²'],
            correctOption: 1,
            explanation: '(a + b)(a - b) = a² - b², a difference of squares formula.'
          },
          {
            id: 'q3',
            text: 'What does SQL stand for?',
            options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Language', 'System Query Language'],
            correctOption: 0,
            explanation: 'SQL stands for Structured Query Language, used for database management.'
          },
          {
            id: 'q4',
            text: 'What is the result of 5! (5 factorial)?',
            options: ['25', '60', '120', '720'],
            correctOption: 2,
            explanation: '5! = 5 × 4 × 3 × 2 × 1 = 120.'
          },
          {
            id: 'q5',
            text: 'Which sorting algorithm has the best average time complexity?',
            options: ['Bubble Sort', 'Merge Sort', 'Selection Sort', 'Insertion Sort'],
            correctOption: 1,
            explanation: 'Merge Sort has O(n log n) average time complexity, better than O(n²) algorithms.'
          },
          {
            id: 'q6',
            text: 'What is an IP address?',
            options: ['Internet Protocol address', 'Internal Program address', 'Internet Program address', 'Internal Protocol address'],
            correctOption: 0,
            explanation: 'IP (Internet Protocol) address uniquely identifies devices on a network.'
          },
          {
            id: 'q7',
            text: 'What is the derivative of ln(x)?',
            options: ['x', '1/x', 'ln(x)', 'e^x'],
            correctOption: 1,
            explanation: 'The derivative of natural logarithm ln(x) is 1/x.'
          },
          {
            id: 'q8',
            text: 'Which layer of OSI model handles routing?',
            options: ['Physical', 'Data Link', 'Network', 'Transport'],
            correctOption: 2,
            explanation: 'The Network layer (Layer 3) handles routing and IP addressing.'
          },
          {
            id: 'q9',
            text: 'What is a pointer in programming?',
            options: ['A function', 'A variable storing memory address', 'A loop', 'A data type'],
            correctOption: 1,
            explanation: 'A pointer is a variable that stores the memory address of another variable.'
          },
          {
            id: 'q10',
            text: 'What does API stand for?',
            options: ['Application Programming Interface', 'Advanced Programming Interface', 'Application Process Interface', 'Advanced Process Interface'],
            correctOption: 0,
            explanation: 'API stands for Application Programming Interface, allowing software communication.'
          }
        ]
      }
    },
    '6': {  // NTS Tests Category
      '1': {
        meta: {
          id: '1',
          categoryId: '6',
          title: 'NTS GAT General Test',
          description: 'Graduate Assessment Test general section preparation',
          duration: 120,
          totalQuestions: 10,
          category: 'NTS Tests',
          difficulty: 'Medium',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'Choose the correct word to complete: "The committee has made ___ decision."',
            options: ['its', 'it\'s', 'their', 'there'],
            correctOption: 0,
            explanation: '"Its" is the possessive form. "It\'s" means "it is".'
          },
          {
            id: 'q2',
            text: 'What is 25% of 80?',
            options: ['15', '20', '25', '30'],
            correctOption: 1,
            explanation: '25% of 80 = (25/100) × 80 = 20.'
          },
          {
            id: 'q3',
            text: 'Identify the figure of speech in: "The stars danced in the sky."',
            options: ['Simile', 'Metaphor', 'Personification', 'Hyperbole'],
            correctOption: 2,
            explanation: 'Personification gives human qualities (dancing) to non-human things (stars).'
          },
          {
            id: 'q4',
            text: 'If x + 5 = 12, what is 2x?',
            options: ['7', '10', '14', '24'],
            correctOption: 2,
            explanation: 'x = 12 - 5 = 7, so 2x = 2(7) = 14.'
          },
          {
            id: 'q5',
            text: 'Which continent has the largest population?',
            options: ['Africa', 'Europe', 'Asia', 'North America'],
            correctOption: 2,
            explanation: 'Asia has the largest population, with over 4.5 billion people.'
          },
          {
            id: 'q6',
            text: 'What is the main source of energy for Earth?',
            options: ['Moon', 'Sun', 'Stars', 'Earth\'s core'],
            correctOption: 1,
            explanation: 'The Sun is the primary source of energy for Earth through solar radiation.'
          },
          {
            id: 'q7',
            text: 'Choose the correctly punctuated sentence:',
            options: ['Its a beautiful day', 'Its\' a beautiful day', 'It\'s a beautiful day', 'Its a beautiful day.'],
            correctOption: 2,
            explanation: '"It\'s" is the contraction of "it is". The sentence needs both apostrophe and period.'
          },
          {
            id: 'q8',
            text: 'What is the square root of 169?',
            options: ['11', '12', '13', '14'],
            correctOption: 2,
            explanation: '13 × 13 = 169, so √169 = 13.'
          },
          {
            id: 'q9',
            text: 'Which of these is a renewable energy source?',
            options: ['Coal', 'Natural Gas', 'Solar Power', 'Petroleum'],
            correctOption: 2,
            explanation: 'Solar power is renewable as it comes from the sun, which is constantly available.'
          },
          {
            id: 'q10',
            text: 'What does "HTTP" stand for?',
            options: ['HyperText Transfer Protocol', 'High Transfer Text Protocol', 'HyperText Technical Protocol', 'High Technical Transfer Protocol'],
            correctOption: 0,
            explanation: 'HTTP stands for HyperText Transfer Protocol, used for web communication.'
          }
        ]
      },
      '2': {
        meta: {
          id: '2',
          categoryId: '6',
          title: 'NTS GAT Subject',
          description: 'Subject-specific Graduate Assessment Test preparation',
          duration: 120,
          totalQuestions: 10,
          category: 'NTS Tests',
          difficulty: 'Hard',
          passingScore: 65
        },
        questions: [
          {
            id: 'q1',
            text: 'What is the second law of thermodynamics?',
            options: ['Energy cannot be created', 'Entropy always increases', 'Heat flows from hot to cold', 'All of the above'],
            correctOption: 1,
            explanation: 'The second law states that entropy (disorder) in an isolated system always increases.'
          },
          {
            id: 'q2',
            text: 'Who wrote "Paradise Lost"?',
            options: ['Shakespeare', 'Milton', 'Chaucer', 'Wordsworth'],
            correctOption: 1,
            explanation: 'John Milton wrote the epic poem "Paradise Lost" in 1667.'
          },
          {
            id: 'q3',
            text: 'What is the quadratic formula?',
            options: ['x = -b ± √(b² - 4ac) / 2a', 'x = b² - 4ac', 'x = (-b ± √b) / 2a', 'x = a² + b² = c²'],
            correctOption: 0,
            explanation: 'The quadratic formula solves ax² + bx + c = 0: x = (-b ± √(b² - 4ac)) / 2a.'
          },
          {
            id: 'q4',
            text: 'What is photosynthesis?',
            options: ['Breaking down food', 'Converting light to chemical energy', 'Cell division', 'DNA replication'],
            correctOption: 1,
            explanation: 'Photosynthesis converts light energy into chemical energy stored in glucose.'
          },
          {
            id: 'q5',
            text: 'Which philosopher said "I think, therefore I am"?',
            options: ['Plato', 'Aristotle', 'Descartes', 'Kant'],
            correctOption: 2,
            explanation: 'René Descartes\'s famous philosophical statement: "Cogito, ergo sum".'
          },
          {
            id: 'q6',
            text: 'What is the integral of cos(x)?',
            options: ['-sin(x) + C', 'sin(x) + C', 'cos(x) + C', '-cos(x) + C'],
            correctOption: 1,
            explanation: 'The integral of cos(x) is sin(x) + C, where C is the constant of integration.'
          },
          {
            id: 'q7',
            text: 'What is the greenhouse effect?',
            options: ['Growing plants in greenhouses', 'Trapping heat in atmosphere', 'Ozone depletion', 'Acid rain'],
            correctOption: 1,
            explanation: 'Greenhouse effect is when gases trap heat in Earth\'s atmosphere, warming the planet.'
          },
          {
            id: 'q8',
            text: 'Who discovered penicillin?',
            options: ['Louis Pasteur', 'Alexander Fleming', 'Marie Curie', 'Jonas Salk'],
            correctOption: 1,
            explanation: 'Alexander Fleming discovered penicillin in 1928, revolutionizing medicine.'
          },
          {
            id: 'q9',
            text: 'What is a covalent bond?',
            options: ['Transfer of electrons', 'Sharing of electrons', 'Metallic bonding', 'Ionic attraction'],
            correctOption: 1,
            explanation: 'Covalent bonds form when atoms share pairs of electrons.'
          },
          {
            id: 'q10',
            text: 'What does "et cetera" mean?',
            options: ['For example', 'And so forth', 'In other words', 'That is'],
            correctOption: 1,
            explanation: '"Et cetera" (etc.) is Latin for "and other things" or "and so forth".'
          }
        ]
      },
      '3': {
        meta: {
          id: '3',
          categoryId: '6',
          title: 'NTS Teaching Tests',
          description: 'Teaching aptitude and subject knowledge assessment',
          duration: 120,
          totalQuestions: 10,
          category: 'NTS Tests',
          difficulty: 'Medium',
          passingScore: 60
        },
        questions: [
          {
            id: 'q1',
            text: 'What is the primary goal of education?',
            options: ['Memorization', 'Overall development', 'Passing exams', 'Getting jobs'],
            correctOption: 1,
            explanation: 'Education aims for overall development of personality, skills, and knowledge.'
          },
          {
            id: 'q2',
            text: 'Which teaching method involves students discovering knowledge themselves?',
            options: ['Lecture method', 'Discovery method', 'Demonstration', 'Drill method'],
            correctOption: 1,
            explanation: 'Discovery method encourages students to learn through exploration and investigation.'
          },
          {
            id: 'q3',
            text: 'What does pedagogy mean?',
            options: ['Study of children', 'Art of teaching', 'School management', 'Curriculum design'],
            correctOption: 1,
            explanation: 'Pedagogy is the art, science, and profession of teaching.'
          },
          {
            id: 'q4',
            text: 'Bloom\'s taxonomy includes how many levels?',
            options: ['4', '5', '6', '7'],
            correctOption: 2,
            explanation: 'Bloom\'s taxonomy has 6 levels: Remember, Understand, Apply, Analyze, Evaluate, Create.'
          },
          {
            id: 'q5',
            text: 'What is formative assessment?',
            options: ['Final exam', 'Ongoing feedback during learning', 'Entrance test', 'Standardized test'],
            correctOption: 1,
            explanation: 'Formative assessment provides ongoing feedback to improve learning during instruction.'
          },
          {
            id: 'q6',
            text: 'Which motivational theory has hierarchy of needs?',
            options: ['Skinner', 'Maslow', 'Piaget', 'Vygotsky'],
            correctOption: 1,
            explanation: 'Maslow\'s hierarchy of needs: physiological, safety, belonging, esteem, self-actualization.'
          },
          {
            id: 'q7',
            text: 'What is cooperative learning?',
            options: ['Individual study', 'Students learning together in groups', 'Teacher-centered', 'Online learning'],
            correctOption: 1,
            explanation: 'Cooperative learning involves students working together in small groups to achieve goals.'
          },
          {
            id: 'q8',
            text: 'Who is known as the father of modern education?',
            options: ['John Dewey', 'Jean Piaget', 'B.F. Skinner', 'Maria Montessori'],
            correctOption: 0,
            explanation: 'John Dewey is considered the father of modern education, promoting progressive education.'
          },
          {
            id: 'q9',
            text: 'What is differentiated instruction?',
            options: ['Same method for all', 'Tailoring teaching to student needs', 'Only gifted students', 'Remedial teaching'],
            correctOption: 1,
            explanation: 'Differentiated instruction adapts teaching methods to meet diverse student needs.'
          },
          {
            id: 'q10',
            text: 'What does IQ stand for?',
            options: ['Intelligence Quotient', 'Inquiry Question', 'Individual Quality', 'Intelligent Query'],
            correctOption: 0,
            explanation: 'IQ stands for Intelligence Quotient, a measure of cognitive abilities.'
          }
        ]
      },
      '4': {
        meta: {
          id: '4',
          categoryId: '6',
          title: 'NTS Engineering Tests',
          description: 'Engineering concepts and problem-solving assessment',
          duration: 120,
          totalQuestions: 10,
          category: 'NTS Tests',
          difficulty: 'Hard',
          passingScore: 65
        },
        questions: [
          {
            id: 'q1',
            text: 'What is the unit of electrical capacitance?',
            options: ['Henry', 'Farad', 'Ohm', 'Volt'],
            correctOption: 1,
            explanation: 'Capacitance is measured in Farads (F), named after Michael Faraday.'
          },
          {
            id: 'q2',
            text: 'What is Hooke\'s Law?',
            options: ['F = ma', 'F = kx', 'P = F/A', 'E = mc²'],
            correctOption: 1,
            explanation: 'Hooke\'s Law states that force is proportional to displacement: F = kx.'
          },
          {
            id: 'q3',
            text: 'What does CAD stand for?',
            options: ['Computer Aided Design', 'Computer Automated Design', 'Central Aided Design', 'Computer Applied Design'],
            correctOption: 0,
            explanation: 'CAD stands for Computer Aided Design, used for creating technical drawings.'
          },
          {
            id: 'q4',
            text: 'What is the first law of thermodynamics?',
            options: ['Energy is conserved', 'Entropy increases', 'Heat flows downward', 'Pressure equals force'],
            correctOption: 0,
            explanation: 'First law: Energy cannot be created or destroyed, only converted (conservation of energy).'
          },
          {
            id: 'q5',
            text: 'What is Young\'s modulus?',
            options: ['Measure of stiffness', 'Measure of hardness', 'Measure of density', 'Measure of conductivity'],
            correctOption: 0,
            explanation: 'Young\'s modulus measures material stiffness - ratio of stress to strain.'
          },
          {
            id: 'q6',
            text: 'In AC circuits, what does RMS stand for?',
            options: ['Rapid Mean Square', 'Root Mean Square', 'Real Mean System', 'Reactive Mean Square'],
            correctOption: 1,
            explanation: 'RMS (Root Mean Square) is the effective value of AC voltage or current.'
          },
          {
            id: 'q7',
            text: 'What is the Carnot cycle?',
            options: ['Engine cycle', 'Ideal heat engine cycle', 'Refrigeration cycle', 'Pump cycle'],
            correctOption: 1,
            explanation: 'Carnot cycle is the most efficient theoretical heat engine cycle.'
          },
          {
            id: 'q8',
            text: 'What does FEA stand for in engineering?',
            options: ['Final Element Analysis', 'Finite Element Analysis', 'Force Element Application', 'Fluid Element Analysis'],
            correctOption: 1,
            explanation: 'FEA (Finite Element Analysis) is a numerical method for solving engineering problems.'
          },
          {
            id: 'q9',
            text: 'What is the SI unit of frequency?',
            options: ['Watt', 'Hertz', 'Joule', 'Newton'],
            correctOption: 1,
            explanation: 'Frequency is measured in Hertz (Hz), representing cycles per second.'
          },
          {
            id: 'q10',
            text: 'What is Kirchhoff\'s Current Law (KCL)?',
            options: ['Sum of voltages is zero', 'Sum of currents at node is zero', 'V = IR', 'P = IV'],
            correctOption: 1,
            explanation: 'KCL states that the algebraic sum of currents entering a node equals zero.'
          }
        ]
      }
    }
  };

  try {
    const { categoryId, testId } = await params;
    const test = testData[categoryId as keyof typeof testData]?.[testId as keyof typeof testData[keyof typeof testData]];

    if (!test) {
      return NextResponse.json(
        { success: false, error: 'Test not found' },
        { status: 404 }
      );
    }

    // Don't send correct answers to client
    const questions = test.questions.map((q: any) => ({
      ...q,
      correctOption: undefined,
      explanation: undefined
    }));

    return NextResponse.json({
      success: true,
      meta: test.meta,
      questions
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Server error' },
      { status: 500 }
    );
  }
}