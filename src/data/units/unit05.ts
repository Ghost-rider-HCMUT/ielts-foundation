import type { UnitData } from '../../types/curriculum';

export const unit05: UnitData = {
  id: 'unit-05',
  number: 5,
  title: 'Food',
  titleVi: 'Ẩm thực & Nấu nướng',
  bookPages: 'p.58–69',
  pdfPages: 'p.59–70',
  cefrLevel: 'A2–B1 (IELTS 3.5–4.5)',
  estimatedMinutes: 95,
  accentColor: 'rose',
  overviewVi:
    'Unit 5 giúp bạn xây dựng vốn từ vựng phong phú về ẩm thực quốc tế, nhóm nguyên liệu, phương pháp chế biến món ăn và lễ hội ẩm thực. Về ngữ pháp, bạn sẽ nắm vững danh từ đếm được / không đếm được, lượng từ (a/an, some, any, much, many, a lot of) và cách dùng câu mệnh lệnh kết hợp từ nối trình tự (First, Next, Then, After this, Finally) để mô tả quy trình nấu một món ăn — nền tảng trực tiếp cho IELTS Reading (True/False/Not Given & Sentence Completion), Listening (Matching & Process Labelling), Speaking Part 1–2 và Writing Task 1 Process.',
  learningObjectives: [
    'Phân loại chính xác từ vựng về các món ăn quốc tế, nhóm nguyên liệu (thịt, rau củ, hải sản, tinh bột) và động từ chế biến (chop, mix, cut, roll, fold, boil, fry, bake).',
    'Sử dụng thành thạo danh từ đếm được / không đếm được cùng mạo từ và lượng từ (a/an, some, any, a lot of, much, many) trong câu khẳng định, phủ định, nghi vấn và lời mời/yêu cầu.',
    'Làm tốt dạng bài IELTS Reading: True / False / Not Given và Sentence Completion (điền từ tự do & chọn từ trong danh sách).',
    'Rèn kỹ năng IELTS Listening: nối thông tin (Matching với nhiều lựa chọn gây nhiễu) và hoàn thành sơ đồ quy trình nấu ăn (Process Labelling).',
    'Trình bày mạch lạc về thói quen ăn uống, một món ăn yêu thích (Speaking) và viết bài mô tả quy trình nấu ăn / giới thiệu món ăn truyền thống có liên kết rõ ràng (Writing).',
  ],

  leadIn: {
    warmUpQuestionEn:
      'What is your favourite traditional dish from your country, and which international foods would you like to try?',
    warmUpQuestionVi:
      'Món ăn truyền thống yêu thích nhất ở đất nước bạn là gì, và bạn muốn thử món ăn quốc tế nào?',
    discussionPoints: [
      'Have you ever tried international dishes such as Beef Chow Mein, Al Kabsa, Pizza, Fish and chips, or Moqueca?',
      'What ingredients are most common in everyday cooking in your country?',
      'Do you prefer cooking meals at home, eating at food stalls, or going to restaurants?',
      'What activities can families enjoy at a traditional food festival?',
    ],
    vocab: [
      {
        id: 'u05-v-01',
        word: 'ingredient',
        phonetic: '/ɪnˈɡriː.di.ənt/',
        partOfSpeech: 'n.',
        meaningEn: 'one of the food items used to make a particular dish',
        meaningVi: 'nguyên liệu, thành phần món ăn',
        example: 'Fresh ingredients are the secret to a delicious meal.',
        exampleVi: 'Nguyên liệu tươi ngon là bí quyết cho một bữa ăn tuyệt vời.',
        collocation: 'main / fresh / basic ingredients',
        category: 'Food & Cooking Basics',
      },
      {
        id: 'u05-v-02',
        word: 'recipe',
        phonetic: '/ˈres.ɪ.pi/',
        partOfSpeech: 'n.',
        meaningEn: 'a set of instructions telling you how to prepare and cook a dish',
        meaningVi: 'công thức nấu ăn',
        example: 'You can change the recipe so the curry is spicy or mild.',
        exampleVi: 'Bạn có thể thay đổi công thức để món cà ri cay hoặc không cay.',
        collocation: 'follow a recipe / traditional recipe',
        category: 'Food & Cooking Basics',
      },
      {
        id: 'u05-v-03',
        word: 'dish',
        phonetic: '/dɪʃ/',
        partOfSpeech: 'n.',
        meaningEn: 'food prepared in a particular way as part of a meal',
        meaningVi: 'món ăn (đã chế biến)',
        example: 'Bulgogi is a famous Korean dish made with sliced beef.',
        exampleVi: 'Bulgogi là một món ăn nổi tiếng của Hàn Quốc làm từ thịt bò thái lát.',
        collocation: 'traditional / national / tasty dish',
        category: 'Food & Cooking Basics',
      },
      {
        id: 'u05-v-04',
        word: 'food stall',
        phonetic: '/ˈfuːd stɔːl/',
        partOfSpeech: 'n. phr.',
        meaningEn: 'a small table or open shop outdoors where food is sold',
        meaningVi: 'quầy bán đồ ăn (ngoài trời / ở lễ hội)',
        example: 'You can taste wonderful food at the many food stalls by the river.',
        exampleVi: 'Bạn có thể nếm thử đồ ăn tuyệt ngon tại nhiều quầy ẩm thực ven sông.',
        collocation: 'street food stall / visit a food stall',
        category: 'Food Festival',
      },
      {
        id: 'u05-v-05',
        word: 'chef',
        phonetic: '/ʃef/',
        partOfSpeech: 'n.',
        meaningEn: 'a skilled and trained cook who works in a restaurant or hotel',
        meaningVi: 'đầu bếp chuyên nghiệp',
        example: 'Watch famous chefs showing you how to make tasty dishes.',
        exampleVi: 'Xem các đầu bếp nổi tiếng hướng dẫn bạn làm những món ăn ngon.',
        collocation: 'famous / head / professional chef',
        category: 'Food Festival',
      },
      {
        id: 'u05-v-06',
        word: 'tasty',
        phonetic: '/ˈteɪ.sti/',
        partOfSpeech: 'adj.',
        meaningEn: 'having a strong, pleasant flavour',
        meaningVi: 'ngon miệng, đậm đà',
        example: 'Spaghetti Bolognese is my favourite dish because it is simple and very tasty.',
        exampleVi: 'Mì Ý sốt bò bằm là món yêu thích của tôi vì nó dễ làm và rất ngon miệng.',
        collocation: 'a tasty meal / tasty snack',
        category: 'Food & Cooking Basics',
      },
      {
        id: 'u05-v-07',
        word: 'dumpling',
        phonetic: '/ˈdʌm.plɪŋ/',
        partOfSpeech: 'n.',
        meaningEn: 'a small piece of dough wrapped around meat or vegetables and boiled or steamed',
        meaningVi: 'há cảo, sủi cảo, bánh bao nhỏ',
        example: 'Chinese jiaozi dumplings have the beautiful shape of a half-moon.',
        exampleVi: 'Sủi cảo Trung Quốc có hình bán nguyệt rất đẹp mắt.',
        collocation: 'boiled / steamed dumplings',
        category: 'International Dishes',
      },
      {
        id: 'u05-v-08',
        word: 'dough',
        phonetic: '/dəʊ/',
        partOfSpeech: 'n. (U)',
        meaningEn: 'a mixture of flour and water used for making bread, pizza, or dumplings',
        meaningVi: 'bột nhào (làm bánh, vỏ sủi cảo, đế pizza)',
        example: 'First, cut the dough into twenty equal pieces to make the cases.',
        exampleVi: 'Trước tiên, cắt khối bột nhào thành 20 phần bằng nhau để làm vỏ bánh.',
        collocation: 'make / roll / cut the dough',
        category: 'Ingredients',
      },
      {
        id: 'u05-v-09',
        word: 'filling',
        phonetic: '/ˈfɪl.ɪŋ/',
        partOfSpeech: 'n.',
        meaningEn: 'food put inside a sandwich, pastry, or dumpling',
        meaningVi: 'nhân bánh / phần nhân bên trong',
        example: 'Do not put too much filling in, or you will not be able to close the cases.',
        exampleVi: 'Đừng cho quá nhiều nhân vào, nếu không bạn sẽ không thể gấp kín vỏ bánh.',
        collocation: 'meat filling / make the filling',
        category: 'Ingredients',
      },
      {
        id: 'u05-v-10',
        word: 'flour',
        phonetic: '/flaʊər/',
        partOfSpeech: 'n. (U)',
        meaningEn: 'a powder made from grain, especially wheat, used for baking and cooking',
        meaningVi: 'bột mì',
        example: 'To make twenty dumpling cases, you need four cups of flour.',
        exampleVi: 'Để làm 20 vỏ sủi cảo, bạn cần 4 cốc bột mì.',
        collocation: 'cups of flour / flour for bread',
        category: 'Ingredients',
      },
      {
        id: 'u05-v-11',
        word: 'lamb',
        phonetic: '/læm/',
        partOfSpeech: 'n. (U)',
        meaningEn: 'meat from a young sheep',
        meaningVi: 'thịt cừu non',
        example: 'You can use any meat for the filling, but today I am using lamb.',
        exampleVi: 'Bạn có thể dùng bất kỳ loại thịt nào làm nhân, nhưng hôm nay tôi dùng thịt cừu.',
        collocation: 'roast lamb / minced lamb',
        category: 'Meat & Seafood',
      },
      {
        id: 'u05-v-12',
        word: 'salmon',
        phonetic: '/ˈsæm.ən/',
        partOfSpeech: 'n. (U/C)',
        meaningEn: 'a large fish with pink flesh that is popular to eat',
        meaningVi: 'cá hồi',
        example: 'Salmon is a healthy seafood option rich in protein.',
        exampleVi: 'Cá hồi là một lựa chọn hải sản lành mạnh giàu đạm.',
        collocation: 'grilled / smoked / fresh salmon',
        category: 'Meat & Seafood',
      },
      {
        id: 'u05-v-13',
        word: 'shrimp',
        phonetic: '/ʃrɪmp/',
        partOfSpeech: 'n. (C)',
        meaningEn: 'a small shellfish with a long tail and many legs',
        meaningVi: 'tôm nhỏ, tép biển',
        example: 'Chop the spring onions and shrimps into small pieces.',
        exampleVi: 'Thái nhỏ hành lá và tôm thành những miếng nhỏ.',
        collocation: 'fresh shrimps / prawn and shrimp',
        category: 'Meat & Seafood',
      },
      {
        id: 'u05-v-14',
        word: 'lobster',
        phonetic: '/ˈlɒb.stər/',
        partOfSpeech: 'n. (C/U)',
        meaningEn: 'a large sea animal with a hard shell and two big claws',
        meaningVi: 'tôm hùm',
        example: 'Lobster is considered a luxury seafood dish in many restaurants.',
        exampleVi: 'Tôm hùm được coi là món hải sản cao cấp ở nhiều nhà hàng.',
        collocation: 'fresh / boiled lobster',
        category: 'Meat & Seafood',
      },
      {
        id: 'u05-v-15',
        word: 'spring onion',
        phonetic: '/ˌsprɪŋ ˈʌn.jən/',
        partOfSpeech: 'n. (C)',
        meaningEn: 'a type of small onion with long green leaves eaten raw or cooked',
        meaningVi: 'hành lá',
        example: 'In China, people like to add spring onions to their dumplings.',
        exampleVi: 'Ở Trung Quốc, mọi người thích cho thêm hành lá vào sủi cảo.',
        collocation: 'chopped spring onions',
        category: 'Vegetables',
      },
      {
        id: 'u05-v-16',
        word: 'garlic',
        phonetic: '/ˈɡɑː.lɪk/',
        partOfSpeech: 'n. (U)',
        meaningEn: 'a plant with a strong taste and smell used in cooking',
        meaningVi: 'tỏi',
        example: 'While the cauliflower is boiling, chop some garlic.',
        exampleVi: 'Trong khi súp lơ đang luộc, hãy băm một ít tỏi.',
        collocation: 'a clove of garlic / chopped garlic',
        category: 'Vegetables',
      },
      {
        id: 'u05-v-17',
        word: 'cauliflower',
        phonetic: '/ˈkɒl.ɪ.flaʊ.ər/',
        partOfSpeech: 'n. (C/U)',
        meaningEn: 'a large round white vegetable surrounded by green leaves',
        meaningVi: 'súp lơ trắng, bông cải trắng',
        example: 'Take a large cauliflower and cut the leaves off so only the white part remains.',
        exampleVi: 'Lấy một bông súp lơ lớn và cắt bỏ lá để chỉ còn lại phần màu trắng.',
        collocation: 'boiled / roasted cauliflower',
        category: 'Vegetables',
      },
      {
        id: 'u05-v-18',
        word: 'cabbage',
        phonetic: '/ˈkæb.ɪdʒ/',
        partOfSpeech: 'n. (C/U)',
        meaningEn: 'a round vegetable with large green or purple leaves',
        meaningVi: 'bắp cải',
        example: 'Put the meat and chopped cabbage together and mix them by hand.',
        exampleVi: 'Cho thịt và bắp cải thái nhỏ vào nhau rồi trộn bằng tay.',
        collocation: 'a cabbage / finely chopped cabbage',
        category: 'Vegetables',
      },
      {
        id: 'u05-v-19',
        word: 'chop',
        phonetic: '/tʃɒp/',
        partOfSpeech: 'v.',
        meaningEn: 'to cut food into small pieces with a knife',
        meaningVi: 'băm, chặt, thái nhỏ',
        example: 'First of all, chop the onions and garlic finely.',
        exampleVi: 'Trước hết, hãy băm nhỏ hành tây và tỏi.',
        collocation: 'chop finely / chop into small pieces',
        category: 'Cooking Methods',
      },
      {
        id: 'u05-v-20',
        word: 'mix',
        phonetic: '/mɪks/',
        partOfSpeech: 'v.',
        meaningEn: 'to put two or more ingredients together so they combine',
        meaningVi: 'trộn đều',
        example: 'Mix the tahini paste, lemon juice, and garlic together in a bowl.',
        exampleVi: 'Trộn sốt tahini, nước cốt chanh và tỏi với nhau trong một cái bát.',
        collocation: 'mix together / mix by hand',
        category: 'Cooking Methods',
      },
      {
        id: 'u05-v-21',
        word: 'boil',
        phonetic: '/bɔɪl/',
        partOfSpeech: 'v.',
        meaningEn: 'to cook food in very hot, bubbling water',
        meaningVi: 'luộc, đun sôi',
        example: 'Add the pasta to the pot and boil it for about 11 minutes.',
        exampleVi: 'Cho mì ống vào nồi và luộc trong khoảng 11 phút.',
        collocation: 'boil water / boiling water',
        category: 'Cooking Methods',
      },
      {
        id: 'u05-v-22',
        word: 'fry',
        phonetic: '/fraɪ/',
        partOfSpeech: 'v.',
        meaningEn: 'to cook food in hot oil or fat in a pan',
        meaningVi: 'chiên, rán, xào',
        example: 'I do not have an oven, so I fry the chicken in a pan.',
        exampleVi: 'Tôi không có lò nướng nên tôi chiên thịt gà trong chảo.',
        collocation: 'fry in oil / fry until soft',
        category: 'Cooking Methods',
      },
      {
        id: 'u05-v-23',
        word: 'bake',
        phonetic: '/beɪk/',
        partOfSpeech: 'v.',
        meaningEn: 'to cook bread, cakes, or pizza using dry heat inside an oven',
        meaningVi: 'nướng (bằng lò nướng)',
        example: 'Bake the pizza in the oven for 10 to 15 minutes until it is ready.',
        exampleVi: 'Nướng bánh pizza trong lò từ 10 đến 15 phút cho đến khi chín.',
        collocation: 'bake in the oven / bake bread',
        category: 'Cooking Methods',
      },
      {
        id: 'u05-v-24',
        word: 'fold',
        phonetic: '/fəʊld/',
        partOfSpeech: 'v.',
        meaningEn: 'to bend one part of something over another part',
        meaningVi: 'gấp, gói lại',
        example: 'Put the filling in the centre and fold the dough into half-moon shapes.',
        exampleVi: 'Đặt nhân vào giữa và gấp miếng bột thành hình bán nguyệt.',
        collocation: 'fold in half / fold the dough',
        category: 'Cooking Methods',
      },
      {
        id: 'u05-v-25',
        word: 'roll',
        phonetic: '/rəʊl/',
        partOfSpeech: 'v.',
        meaningEn: 'to flatten dough by moving a rolling pin over it',
        meaningVi: 'cán (bột), cuộn tròn',
        example: 'Roll each piece of dough into a flat, circular case.',
        exampleVi: 'Cán từng miếng bột thành vỏ bánh tròn và dẹt.',
        collocation: 'roll the dough / roll into flat shapes',
        category: 'Cooking Methods',
      },
      {
        id: 'u05-v-26',
        word: 'carbohydrate',
        phonetic: '/ˌkɑː.bəʊˈhaɪ.dreɪt/',
        partOfSpeech: 'n.',
        meaningEn: 'a substance in foods such as rice, pasta, bread, and potatoes that gives energy',
        meaningVi: 'tinh bột, chất bột đường',
        example: 'Rice, noodles, spaghetti, and potatoes are common carbohydrates.',
        exampleVi: 'Cơm, mì sợi, mì Ý và khoai tây là những nguồn tinh bột phổ biến.',
        collocation: 'rich in carbohydrates',
        category: 'Food Groups',
      },
    ],
    exercises: [
      {
        id: 'u05-ex-leadin-1',
        title: 'International Dishes, Countries & Ingredients',
        titleVi: 'Món ăn quốc tế, quốc gia & nguyên liệu chính',
        instruction:
          'Match the traditional dishes with their countries of origin and main ingredients (Lead-in Ex 1–2).',
        instructionVi:
          'Nối các món ăn truyền thống với quốc gia xuất xứ và nguyên liệu chính của chúng.',
        bookRef: 'p.58, Ex 1–2',
        items: [
          {
            id: 'u05-ex-leadin-1-q1',
            type: 'match',
            prompt: 'Match each international dish with its country of origin.',
            promptVi: 'Nối mỗi món ăn quốc tế với quốc gia tương ứng.',
            pairs: [
              { left: 'Beef Chow Mein', right: 'China' },
              { left: 'Al Kabsa', right: 'Saudi Arabia' },
              { left: 'Pizza', right: 'Italy' },
              { left: 'Fish and chips', right: 'the United Kingdom' },
              { left: 'Moqueca', right: 'Brazil' },
            ],
            explanationVi:
              'Theo đáp án sách (Ex 1): Beef Chow Mein (Trung Quốc), Al Kabsa (Ả Rập Xê Út), Pizza (Ý), Fish and chips (Vương quốc Anh), Moqueca (Brazil).',
          },
          {
            id: 'u05-ex-leadin-1-q2',
            type: 'match',
            prompt: 'Match each dish (1–5) with its main ingredients (A–E).',
            promptVi: 'Nối từng món ăn với cặp nguyên liệu chính của nó.',
            pairs: [
              { left: 'Beef Chow Mein', right: 'meat, noodles' },
              { left: 'Al Kabsa', right: 'chicken, rice' },
              { left: 'Pizza', right: 'tomatoes, cheese' },
              { left: 'Fish and chips', right: 'fish, potatoes' },
              { left: 'Moqueca', right: 'tomatoes, fish' },
            ],
            explanationVi:
              'Theo đáp án Ex 2: 1D (Beef Chow Mein: thịt & mì), 2E (Al Kabsa: gà & cơm), 3A (Pizza: cà chua & phô mai), 4C (Fish and chips: cá & khoai tây), 5B (Moqueca: cà chua & cá).',
          },
        ],
      },
      {
        id: 'u05-ex-leadin-2',
        title: 'Categorising Food Words',
        titleVi: 'Phân loại nhóm thực phẩm',
        instruction:
          'Choose the correct food category for each ingredient from the unit.',
        instructionVi: 'Chọn nhóm thực phẩm đúng cho từng nguyên liệu trong bài học.',
        bookRef: 'p.61 Ex 11 & p.66 Ex 2',
        items: [
          {
            id: 'u05-ex-leadin-2-q1',
            type: 'mcq',
            prompt: 'Which food group does "lamb" belong to?',
            promptVi: '"Lamb" (thịt cừu) thuộc nhóm thực phẩm nào?',
            options: ['Meat', 'Vegetables', 'Fish / Seafood', 'Carbohydrates'],
            answer: 0,
            explanationVi: 'Lamb (thịt cừu) cùng với chicken, beef và duck thuộc nhóm Meat (Thịt).',
          },
          {
            id: 'u05-ex-leadin-2-q2',
            type: 'mcq',
            prompt: 'Which food group do "rice", "pasta", and "spaghetti" belong to?',
            promptVi: '"Rice", "pasta" và "spaghetti" thuộc nhóm nào?',
            options: ['Meat', 'Vegetables', 'Carbohydrates', 'Other ingredients'],
            answer: 2,
            explanationVi:
              'Cơm (rice), mì ống (pasta), mì Ý (spaghetti), khoai tây (potatoes) và mì sợi (noodles) đều thuộc nhóm Carbohydrates (Tinh bột).',
          },
          {
            id: 'u05-ex-leadin-2-q3',
            type: 'mcq',
            prompt: 'Which food group do "salmon" and "lobster" belong to?',
            promptVi: '"Salmon" (cá hồi) và "lobster" (tôm hùm) thuộc nhóm nào?',
            options: ['Meat', 'Fish / Seafood', 'Vegetables', 'Other ingredients'],
            answer: 1,
            explanationVi: 'Salmon, lobster và shrimps đều thuộc nhóm Fish / Seafood (Cá & Hải sản).',
          },
          {
            id: 'u05-ex-leadin-2-q4',
            type: 'mcq',
            prompt: 'Which group do "spring onion", "garlic", "lettuce", and "cauliflower" belong to?',
            promptVi: '"Spring onion", "garlic", "lettuce" và "cauliflower" thuộc nhóm nào?',
            options: ['Vegetables', 'Carbohydrates', 'Fish / Seafood', 'Other ingredients'],
            answer: 0,
            explanationVi:
              'Hành lá, tỏi, rau diếp và súp lơ trắng đều thuộc nhóm Vegetables (Rau củ).',
          },
          {
            id: 'u05-ex-leadin-2-q5',
            type: 'mcq',
            prompt: 'In Exercise 11 (p.61), which column does "flour" go into alongside salt and pepper?',
            promptVi: 'Trong bài 11 (trang 61), "flour" (bột mì) được xếp cùng cột nào với muối và tiêu?',
            options: ['Meat', 'Vegetables', 'Fish / Seafood', 'Other ingredients'],
            answer: 3,
            explanationVi:
              'Theo đáp án Ex 11: flour (bột mì) được xếp vào cột Other ingredients (Nguyên liệu khác) cùng với salt và pepper.',
          },
        ],
      },
      {
        id: 'u05-ex-leadin-3',
        title: 'Cooking Methods & Definitions',
        titleVi: 'Động từ chế biến món ăn & Định nghĩa',
        instruction: 'Match each cooking method (1–5) to its exact definition (A–E).',
        instructionVi: 'Nối từng phương pháp nấu ăn với định nghĩa tiếng Anh tương ứng.',
        bookRef: 'p.67, Review Ex 3',
        items: [
          {
            id: 'u05-ex-leadin-3-q1',
            type: 'match',
            prompt: 'Match the cooking verbs with their definitions.',
            promptVi: 'Nối các động từ chế biến với nghĩa tương ứng.',
            pairs: [
              {
                left: 'bake',
                right: 'to cook something such as bread or a cake with dry heat in the oven',
              },
              { left: 'boil', right: 'to cook food in water' },
              { left: 'chop', right: 'to cut something into small pieces' },
              { left: 'fry', right: 'to cook something in hot oil or fat' },
              { left: 'mix', right: 'to put two or more ingredients together' },
            ],
            explanationVi:
              'Đáp án chính thức (p.67 Ex 3): 1C (bake = nướng trong lò), 2A (boil = luộc trong nước), 3B (chop = băm/thái nhỏ), 4E (fry = chiên trong dầu nóng), 5D (mix = trộn nguyên liệu).',
          },
        ],
      },
    ],
  },

  grammar: {
    points: [
      {
        id: 'u05-gram-1',
        title: 'Countable and Uncountable Nouns',
        titleVi: 'Danh từ đếm được (Countable) & Danh từ không đếm được (Uncountable)',
        summaryVi:
          'Trong tiếng Anh, danh từ chỉ đồ ăn được chia làm 2 loại rõ rệt: danh từ đếm được (có dạng số ít và số nhiều) và danh từ không đếm được (chỉ chất lỏng, bột, thịt nói chung — luôn chia số ít và không thêm -s/-es).',
        formula: [
          'Singular Countable: a / an + singular noun (an apple, a cabbage, a carrot)',
          'Plural Countable: (some / number) + noun + -s/-es (some potatoes, two onions, some shrimps)',
          'Uncountable: (some) + uncountable noun — KHÔNG dùng a/an, KHÔNG thêm -s (some flour, some meat, some water)',
        ],
        usage: [
          {
            rule: 'Use a/an before singular countable nouns (a before consonant sounds, an before vowel sounds).',
            ruleVi: 'Dùng "a/an" trước danh từ đếm được số ít ("a" trước phụ âm, "an" trước nguyên âm a, e, i, o, u).',
            example: 'Take a large onion and an apple from the kitchen.',
            exampleVi: 'Hãy lấy một củ hành tây lớn và một quả táo từ nhà bếp.',
          },
          {
            rule: 'Plural countable nouns usually take -s/-es and pair with plural verbs (are / have).',
            ruleVi: 'Danh từ đếm được số nhiều thường thêm -s/-es và đi với động từ số nhiều (are / have).',
            example: 'There are some oranges in the cupboard.',
            exampleVi: 'Có vài quả cam trong tủ bếp.',
          },
          {
            rule: 'Uncountable nouns cannot be counted individually; they never take a/an or -s and always use singular verbs (is).',
            ruleVi: 'Danh từ không đếm được không thể đếm từng cái riêng lẻ; không dùng a/an hay -s và luôn chia động từ số ít (is).',
            example: 'There is some milk and some rice in the kitchen.',
            exampleVi: 'Có một ít sữa và một ít gạo trong bếp.',
          },
        ],
        table: {
          headers: ['Countable (Singular)', 'Countable (Plural)', 'Uncountable'],
          rows: [
            ['an apple', '(some) potatoes', '(some) flour'],
            ['a cabbage', '(some) oranges', '(some) meat / beef / lamb'],
            ['a carrot', '(some) onions', '(some) milk / water / oil'],
            ['a sandwich', '(some) shrimps', '(some) rice / salt / sugar'],
          ],
        },
        commonMistakes: [
          {
            wrong: 'I need a flour and two waters.',
            right: 'I need some flour and two cups of water.',
            whyVi: 'Flour và water là danh từ không đếm được nên không dùng "a" hay thêm "-s". Muốn đếm, hãy dùng đơn vị đo lường (two cups of water).',
          },
          {
            wrong: 'There are some rice on the plate.',
            right: 'There is some rice on the plate.',
            whyVi: 'Rice là danh từ không đếm được nên phải đi với động từ số ít "is", không dùng "are".',
          },
        ],
        proTipVi:
          'Mẹo nhớ nhanh: Các đồ ăn dạng hạt nhỏ (rice, sugar, salt), dạng bột (flour), chất lỏng (water, milk, oil, juice, soy sauce) và tên thịt chung (beef, chicken, lamb, meat) hầu hết đều là KHÔNG ĐẾM ĐƯỢC.',
      },
      {
        id: 'u05-gram-2',
        title: 'Using a / an, some and any',
        titleVi: 'Cách dùng a / an, some và any',
        summaryVi:
          'Sự khác biệt giữa "some" và "any" phụ thuộc vào loại câu (khẳng định, phủ định hay nghi vấn) và đặc biệt là ngoại lệ rất hay ra trong đề thi: lời mời và lời yêu cầu lịch sự luôn dùng "some".',
        formula: [
          '(+) Positive: some + plural countable / uncountable',
          '(-) Negative: any + plural countable / uncountable',
          '(?) General Question: any + plural countable / uncountable',
          '(?) Offers & Requests: Would you like some...? / Can I have some...?',
        ],
        usage: [
          {
            rule: 'Use "some" in positive sentences with plural countable nouns and uncountable nouns.',
            ruleVi: 'Dùng "some" trong câu khẳng định với danh từ đếm được số nhiều và danh từ không đếm được.',
            example: 'I have got some juice in the fridge and some apples on the table.',
            exampleVi: 'Tôi có một ít nước ép trong tủ lạnh và vài quả táo trên bàn.',
          },
          {
            rule: 'Use "any" in negative sentences and normal questions.',
            ruleVi: 'Dùng "any" trong câu phủ định và câu hỏi thông thường.',
            example: "I don't have any cabbages. Is there any fish on the menu?",
            exampleVi: 'Tôi không có bắp cải nào. Trên thực đơn có món cá nào không?',
          },
          {
            rule: 'Use "some" in polite offers and requests even though they are questions.',
            ruleVi: 'Dùng "some" trong lời mời (Would you like...?) và lời yêu cầu lịch sự (Can I have...?) dù là câu hỏi.',
            example: 'Can I have some water, please? Would you like some tea?',
            exampleVi: 'Cho tôi xin một ít nước được không? Bạn có muốn dùng chút trà không?',
          },
        ],
        table: {
          headers: ['Sentence Type', 'Countable Plural', 'Uncountable'],
          rows: [
            ['Positive (+)', 'I have some apples.', 'I have some rice.'],
            ['Negative (-)', "I don't have any cabbages.", "I don't have any milk."],
            ['Question (?)', 'Do you have any onions?', 'Do you have any meat?'],
            ['Offer / Request (?)', 'Would you like some chips?', 'Can I have some water, please?'],
          ],
        },
        commonMistakes: [
          {
            wrong: 'Can I have any water, please?',
            right: 'Can I have some water, please?',
            whyVi: 'Đây là câu yêu cầu lịch sự (request), tiếng Anh luôn dùng "some" thay vì "any".',
          },
          {
            wrong: "We don't have some beef left.",
            right: "We don't have any beef left.",
            whyVi: 'Trong câu phủ định ("don\'t have"), phải dùng "any" thay vì "some".',
          },
        ],
      },
      {
        id: 'u05-gram-3',
        title: 'Quantifiers: a lot of, much and many',
        titleVi: 'Lượng từ chỉ số lượng nhiều: a lot of, much, many',
        summaryVi:
          'Để diễn tả số lượng lớn (hoặc hỏi về số lượng), tiếng Anh phân biệt rõ giữa "a lot of" (dùng được cho cả hai loại danh từ), "many" (chỉ đi với danh từ đếm được số nhiều) và "much" (chỉ đi với danh từ không đếm được).',
        formula: [
          'a lot of (+ / -) + countable plural OR uncountable',
          'How many + countable plural ...? / not many + countable plural',
          'How much + uncountable ...? / not much + uncountable',
        ],
        usage: [
          {
            rule: 'Use "a lot of" in positive and negative sentences with both countable and uncountable nouns.',
            ruleVi: 'Dùng "a lot of" trong câu khẳng định và phủ định với cả danh từ đếm được và không đếm được.',
            example: 'We have a lot of sweets in the cupboard and a lot of ice cream in the freezer.',
            exampleVi: 'Chúng tôi có rất nhiều kẹo trong tủ và rất nhiều kem trong ngăn đá.',
          },
          {
            rule: 'Use "many" in questions and negative sentences with plural countable nouns.',
            ruleVi: 'Dùng "many" trong câu hỏi và câu phủ định với danh từ đếm được số nhiều.',
            example: "How many carrots do we need? There aren't many cauliflowers in the shop.",
            exampleVi: 'Chúng ta cần bao nhiêu củ cà rốt? Không có nhiều súp lơ trong cửa hàng.',
          },
          {
            rule: 'Use "much" in questions and negative sentences with uncountable nouns.',
            ruleVi: 'Dùng "much" trong câu hỏi và câu phủ định với danh từ không đếm được.',
            example: "How much water do I put in? You don't need to add much oil.",
            exampleVi: 'Tôi cần cho bao nhiêu nước? Bạn không cần thêm nhiều dầu ăn đâu.',
          },
        ],
        table: {
          headers: ['Quantifier', 'Countable (Plural)', 'Uncountable', 'Sentence Type'],
          rows: [
            ['a lot of', 'a lot of oranges', 'a lot of ice cream', '(+) và (-)'],
            ['many', 'How many lemons? / not many', '— (Không dùng)', '(?) và (-)'],
            ['much', '— (Không dùng)', 'How much sugar? / not much', '(?) và (-)'],
          ],
        },
        commonMistakes: [
          {
            wrong: 'How many sugar would you like in your coffee?',
            right: 'How much sugar would you like in your coffee?',
            whyVi: 'Sugar (đường) là danh từ không đếm được nên phải hỏi bằng "How much".',
          },
          {
            wrong: 'Nowadays, a lot people eat pizza.',
            right: 'Nowadays, a lot of people eat pizza.',
            whyVi: 'Trước danh từ, luôn phải có giới từ "of" trong cụm "a lot of".',
          },
        ],
        proTipVi:
          'Trong văn nói và viết IELTS hằng ngày, ở câu khẳng định (+), người bản xứ gần như luôn dùng "a lot of" thay vì "much" (ví dụ: nói "I drink a lot of water", không nói "I drink much water").',
      },
      {
        id: 'u05-gram-4',
        title: 'Imperatives & Sequencers for Describing a Process',
        titleVi: 'Câu mệnh lệnh & Từ nối trình tự khi mô tả quy trình nấu ăn',
        summaryVi:
          'Khi hướng dẫn công thức nấu ăn hoặc mô tả quy trình (Process Writing), ta sử dụng động từ nguyên mẫu (Imperatives) hoặc "you need to + V" kết hợp chặt chẽ với các từ nối chỉ thứ tự thời gian.',
        formula: [
          'First / First of all, + V (base) / you need to + V ...',
          'Then / Next / After this / Afterwards, + V (base) ...',
          'While + S + is/are + V-ing, + V (base) ...',
          'Finally, + V (base) ...',
        ],
        usage: [
          {
            rule: 'Start with "First" or "First of all" to introduce the opening step.',
            ruleVi: 'Mở đầu bằng "First" hoặc "First of all" để giới thiệu bước đầu tiên.',
            example: 'First of all, chop the onions and garlic and fry them until they are soft.',
            exampleVi: 'Trước hết, hãy băm nhỏ hành tây và tỏi rồi phi đến khi chúng mềm.',
          },
          {
            rule: 'Connect middle steps with "Then", "Next", "After this", "Afterwards", or "While...".',
            ruleVi: 'Nối các bước tiếp theo bằng "Then", "Next", "After this", "Afterwards", hoặc "While..." (cho hai việc xảy ra song song).',
            example: 'While the sauce is cooking, boil some water for the pasta.',
            exampleVi: 'Trong khi nước sốt đang nấu, hãy đun sôi một ít nước cho mì ống.',
          },
          {
            rule: 'Close the process with "Finally".',
            ruleVi: 'Kết thúc quy trình bằng "Finally".',
            example: 'Finally, put the food on a plate and serve it to your friends.',
            exampleVi: 'Cuối cùng, bày thức ăn ra đĩa và mời bạn bè thưởng thức.',
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'u05-ex-gram-1',
        title: 'Countable vs. Uncountable Nouns & Rules',
        titleVi: 'Danh từ đếm được / không đếm được & Quy tắc dùng a/an/some',
        instruction:
          'Complete the grammar rules and classify the ingredients (p.63, Ex 16–17).',
        instructionVi:
          'Hoàn thành quy tắc ngữ pháp và chọn đúng loại danh từ theo bài 16–17 trang 63.',
        bookRef: 'p.63, Ex 16–17',
        items: [
          {
            id: 'u05-ex-gram-1-q1',
            type: 'mcq',
            prompt: 'Which list contains ONLY uncountable nouns from Exercise 16?',
            promptVi: 'Nhóm nào CHỈ gồm các danh từ không đếm được trong bài 16?',
            options: [
              'flour, meat, milk, rice, salt, water',
              'apple, cabbage, orange, potato',
              'shrimps, onions, flour, salt',
              'milk, water, oranges, rice',
            ],
            answer: 0,
            explanationVi:
              'Theo đáp án Ex 16: flour, meat, milk, rice, salt và water đều là danh từ không đếm được (Uncountable).',
          },
          {
            id: 'u05-ex-gram-1-q2',
            type: 'fill',
            prompt: 'For singular countable nouns, we put a / an before the word, e.g. ___ cabbage.',
            promptVi: 'Với danh từ đếm được số ít, ta đặt a/an trước từ, ví dụ: ___ cabbage.',
            acceptedAnswers: ['a'],
            hint: 'cabbage bắt đầu bằng phụ âm /k/',
            explanationVi:
              'Cabbage là danh từ đếm được số ít và bắt đầu bằng âm phụ âm /k/, nên dùng "a cabbage".',
          },
          {
            id: 'u05-ex-gram-1-q3',
            type: 'fill',
            prompt: 'For plural countable nouns, we can put ___ before the word and usually add an "s", e.g. ___ dumplings.',
            promptVi: 'Với danh từ đếm được số nhiều, ta có thể đặt ___ trước từ (ví dụ: ___ dumplings).',
            acceptedAnswers: ['some'],
            hint: 'Dùng trong câu khẳng định cho số nhiều',
            explanationVi:
              'Theo đáp án Ex 17: với danh từ đếm được số nhiều, ta dùng "some" trước danh từ (some dumplings).',
          },
          {
            id: 'u05-ex-gram-1-q4',
            type: 'fill',
            prompt: 'For uncountable nouns in positive sentences, we put ___ before the word, e.g. ___ milk.',
            promptVi: 'Với danh từ không đếm được trong câu khẳng định, ta đặt ___ trước từ (ví dụ: ___ milk).',
            acceptedAnswers: ['some'],
            hint: 'Cùng từ với câu trên',
            explanationVi:
              'Với danh từ không đếm được như milk, flour, water trong câu khẳng định, ta dùng "some" (some milk).',
          },
        ],
      },
      {
        id: 'u05-ex-gram-2',
        title: 'Complete with a, an, some or any',
        titleVi: 'Điền a, an, some hoặc any',
        instruction:
          'Complete each sentence using "a", "an", "some", or "any" (Review Ex 4, p.67).',
        instructionVi: 'Hoàn thành mỗi câu sau bằng "a", "an", "some" hoặc "any".',
        bookRef: 'p.67, Review Ex 4',
        wordBank: ['a', 'an', 'some', 'any'],
        items: [
          {
            id: 'u05-ex-gram-2-q1',
            type: 'fill',
            prompt: 'I have ___ sandwich for lunch.',
            acceptedAnswers: ['a'],
            explanationVi: 'Sandwich là danh từ đếm được số ít bắt đầu bằng phụ âm /s/ -> dùng "a".',
          },
          {
            id: 'u05-ex-gram-2-q2',
            type: 'fill',
            prompt: 'I had ___ apple for a snack today.',
            acceptedAnswers: ['an'],
            explanationVi: 'Apple là danh từ đếm được số ít bắt đầu bằng nguyên âm /æ/ -> dùng "an".',
          },
          {
            id: 'u05-ex-gram-2-q3',
            type: 'fill',
            prompt: 'I have got ___ juice in the fridge.',
            acceptedAnswers: ['some'],
            explanationVi: 'Câu khẳng định với danh từ không đếm được "juice" -> dùng "some".',
          },
          {
            id: 'u05-ex-gram-2-q4',
            type: 'fill',
            prompt: 'There are ___ oranges in the cupboard.',
            acceptedAnswers: ['some'],
            explanationVi: 'Câu khẳng định với danh từ đếm được số nhiều "oranges" -> dùng "some".',
          },
          {
            id: 'u05-ex-gram-2-q5',
            type: 'fill',
            prompt: 'Are there ___ tomatoes?',
            acceptedAnswers: ['any'],
            explanationVi: 'Câu hỏi thông thường với danh từ số nhiều "tomatoes" -> dùng "any".',
          },
          {
            id: 'u05-ex-gram-2-q6',
            type: 'fill',
            prompt: 'Is there ___ fish on the menu?',
            acceptedAnswers: ['any'],
            explanationVi: 'Câu hỏi thông thường với danh từ không đếm được "fish" -> dùng "any".',
          },
          {
            id: 'u05-ex-gram-2-q7',
            type: 'fill',
            prompt: 'Can I have ___ water, please?',
            acceptedAnswers: ['some'],
            explanationVi: 'Đây là lời yêu cầu lịch sự (request), vì vậy luôn dùng "some" thay vì "any".',
          },
          {
            id: 'u05-ex-gram-2-q8',
            type: 'fill',
            prompt: 'Would you like ___ tea?',
            acceptedAnswers: ['some'],
            explanationVi: 'Đây là lời mời lịch sự (offer), vì vậy dùng "some".',
          },
        ],
      },
      {
        id: 'u05-ex-gram-3',
        title: 'Choose: a lot of, much or many',
        titleVi: 'Chọn đúng lượng từ: a lot of, much hoặc many',
        instruction:
          'Choose the correct quantifier for each sentence (Review Ex 5, p.67).',
        instructionVi: 'Chọn lượng từ đúng cho từng câu (Bài tập 5 trang 67).',
        bookRef: 'p.67, Review Ex 5',
        items: [
          {
            id: 'u05-ex-gram-3-q1',
            type: 'mcq',
            prompt: 'We have ___ oranges to eat because we have an orange tree in our garden.',
            options: ['much', 'a lot of'],
            answer: 1,
            explanationVi: 'Câu khẳng định với danh từ đếm được số nhiều "oranges" -> dùng "a lot of" (không dùng much).',
          },
          {
            id: 'u05-ex-gram-3-q2',
            type: 'mcq',
            prompt: "We don't have ___ fruit to eat in winter.",
            options: ['a lot of', 'many'],
            answer: 0,
            explanationVi: '"Fruit" (trái cây nói chung) là danh từ không đếm được nên không đi với "many" -> dùng "a lot of".',
          },
          {
            id: 'u05-ex-gram-3-q3',
            type: 'mcq',
            prompt: 'How ___ lemons do you need for the recipe?',
            options: ['much', 'many'],
            answer: 1,
            explanationVi: '"Lemons" là danh từ đếm được số nhiều nên phải hỏi bằng "How many".',
          },
          {
            id: 'u05-ex-gram-3-q4',
            type: 'mcq',
            prompt: "There aren't ___ cauliflowers in the shop.",
            options: ['much', 'many'],
            answer: 1,
            explanationVi: '"Cauliflowers" là danh từ đếm được số nhiều trong câu phủ định -> dùng "many".',
          },
          {
            id: 'u05-ex-gram-3-q5',
            type: 'mcq',
            prompt: 'How ___ coffee is there in the cupboard?',
            options: ['many', 'much'],
            answer: 1,
            explanationVi: '"Coffee" là danh từ không đếm được -> dùng "How much".',
          },
          {
            id: 'u05-ex-gram-3-q6',
            type: 'mcq',
            prompt: "There isn't ___ sugar in the dish.",
            options: ['many', 'much'],
            answer: 1,
            explanationVi: '"Sugar" là danh từ không đếm được trong câu phủ định -> dùng "much".',
          },
        ],
      },
    ],
  },

  reading: {
    passages: [
      {
        id: 'u05-read-1',
        title: 'Chinese Food Festival in London',
        subtitle: 'Vocabulary and Reading — True, False or Not Given',
        bookRef: 'p.59–60, Ex 5–6',
        strategyTip: {
          title: 'IELTS Reading Tip: True / False / Not Given',
          contentEn:
            'Look closely at qualifying words such as "every year", "only", or "must pay". Check whether the text directly confirms the statement (True), directly contradicts it (False), or gives no information about it (Not Given). Do not guess from outside knowledge.',
          contentVi:
            'Hãy chú ý kỹ những từ giới hạn như "every year" (mỗi năm), "only" (chỉ), hay "must pay" (phải trả tiền). Đối chiếu chính xác với văn bản: trùng nghĩa hoàn toàn = True; trái ngược rõ ràng với bài = False; bài không hề đề cập = Not Given. Tuyệt đối không tự suy diễn.',
        },
        paragraphs: [
          {
            label: 'Paragraph 1',
            text: 'This year, the Chinese food festival is at the South Bank Riverside Walkway by the River Thames in London.',
            keyVocab: [
              { word: 'Riverside Walkway', meaningVi: 'lối đi bộ ven sông' },
            ],
          },
          {
            label: 'Paragraph 2',
            text: 'The three-day food festival celebrates real Chinese cooking and dishes from other countries. You can taste wonderful food at the many food stalls, and watch famous chefs showing you how to make some tasty dishes.',
            keyVocab: [
              { word: 'celebrate', meaningVi: 'tôn vinh, tổ chức kỷ niệm' },
              { word: 'food stalls', meaningVi: 'các quầy hàng đồ ăn' },
              { word: 'famous chefs', meaningVi: 'các đầu bếp nổi tiếng' },
            ],
          },
          {
            label: 'Paragraph 3',
            text: 'All the family can come and enjoy food, traditional Chinese performances and try Chinese arts and crafts.',
            keyVocab: [
              { word: 'traditional performances', meaningVi: 'các tiết mục biểu diễn truyền thống' },
              { word: 'arts and crafts', meaningVi: 'nghệ thuật và thủ công mỹ nghệ' },
            ],
          },
        ],
        exercises: [
          {
            id: 'u05-ex-read-1',
            title: 'True, False or Not Given',
            titleVi: 'Đọc hiểu: Đúng (True), Sai (False) hay Không có thông tin (Not Given)',
            instruction:
              'Read the article carefully and decide if each statement (1–6) is True, False, or Not Given.',
            instructionVi:
              'Đọc kỹ bài viết về Lễ hội Ẩm thực Trung Quốc tại London và chọn True, False hoặc Not Given.',
            bookRef: 'p.60, Ex 6',
            items: [
              {
                id: 'u05-ex-read-1-q1',
                type: 'tfng',
                prompt: '1. The Chinese food festival is in London every year.',
                options: ['True', 'False', 'Not Given'],
                answer: 'Not Given',
                explanationVi:
                  'Đáp án Not Given (C): Bài chỉ nói "This year, the Chinese food festival is ... in London" (năm nay tổ chức ở London), hoàn toàn không nói lễ hội có diễn ra ở London MỖI NĂM hay không.',
              },
              {
                id: 'u05-ex-read-1-q2',
                type: 'tfng',
                prompt: '2. The festival only includes Chinese cooking.',
                options: ['True', 'False', 'Not Given'],
                answer: 'False',
                explanationVi:
                  'Đáp án False (B): Từ "only" mâu thuẫn với bài vì đoạn 2 ghi rõ lễ hội tôn vinh "real Chinese cooking and dishes from other countries" (cả món ăn từ các quốc gia khác).',
              },
              {
                id: 'u05-ex-read-1-q3',
                type: 'tfng',
                prompt: '3. You can learn to make some of the Chinese food at the festival.',
                options: ['True', 'False', 'Not Given'],
                answer: 'True',
                explanationVi:
                  'Đáp án True (A): Đoạn 2 nói "watch famous chefs showing you how to make some tasty dishes" — khớp nghĩa với việc học cách nấu món ăn tại lễ hội.',
              },
              {
                id: 'u05-ex-read-1-q4',
                type: 'tfng',
                prompt: '4. Children can come to the festival.',
                options: ['True', 'False', 'Not Given'],
                answer: 'True',
                explanationVi:
                  'Đáp án True (A): Đoạn 3 viết "All the family can come" (cả gia đình đều có thể đến), nghĩa là trẻ em có thể tham gia.',
              },
              {
                id: 'u05-ex-read-1-q5',
                type: 'tfng',
                prompt: '5. The festival is only about cooking.',
                options: ['True', 'False', 'Not Given'],
                answer: 'False',
                explanationVi:
                  'Đáp án False (B): Ngoài ẩm thực, khách tham quan còn có thể thưởng thức "traditional Chinese performances and try Chinese arts and crafts" (biểu diễn truyền thống và nghệ thuật thủ công).',
              },
              {
                id: 'u05-ex-read-1-q6',
                type: 'tfng',
                prompt: "6. If you don't download a ticket, you must pay to enter on the day.",
                options: ['True', 'False', 'Not Given'],
                answer: 'Not Given',
                explanationVi:
                  'Đáp án Not Given (C): Bài viết hoàn toàn không đề cập đến việc tải vé hay giá vé vào cổng.',
              },
            ],
          },
        ],
      },
      {
        id: 'u05-read-2',
        title: 'Korean Bulgogi Recipe',
        subtitle: 'Reading: Sentence Completion 1 — Describing a Cooking Process',
        bookRef: 'p.64, Ex 21–22',
        strategyTip: {
          title: 'IELTS Reading Tip: Open Cloze & Word Type Prediction',
          contentEn:
            'Sometimes you are asked to complete sentences with a word or number without a word box. Read the words directly before and after each gap to decide whether you need an article/quantifier (a / some) or an action verb (chop / mix / cut / fry).',
          contentVi:
            'Đôi khi đề bài yêu cầu tự điền từ hoặc số mà không có khung từ gợi ý. Hãy nhìn kỹ từ đứng ngay trước và sau chỗ trống để xác định loại từ cần điền: mạo từ/lượng từ (a / some) hay động từ nấu ăn (chop / mix / cut / fry).',
        },
        paragraphs: [
          {
            label: 'Step 1',
            text: 'First, take (1) ___ large onion and (2) ___ spring onions and (3) ___ them into small pieces.',
            keyVocab: [
              { word: 'into small pieces', meaningVi: 'thành những miếng nhỏ' },
            ],
          },
          {
            label: 'Step 2',
            text: 'Then, in a large bowl put (4) ___ soy sauce and (5) ___ cup of cold water. After this, add the onions and spring onions and (6) ___ them all together.',
            keyVocab: [
              { word: 'soy sauce', meaningVi: 'nước tương, xì dầu' },
              { word: 'bowl', meaningVi: 'cái bát lớn, tô' },
            ],
          },
          {
            label: 'Step 3',
            text: 'Then, you will need to take your beef and (7) ___ it into slices and then add it to the ingredients in the bowl. Put the bowl into the fridge for four hours. Afterwards, remove the meat from the bowl and (8) ___ for 5–10 minutes.',
            keyVocab: [
              { word: 'slices', meaningVi: 'lát mỏng' },
              { word: 'remove ... from', meaningVi: 'lấy ... ra khỏi' },
            ],
          },
          {
            label: 'Step 4',
            text: 'Finally, put the food on the plate and serve to your friends. Add salt and pepper if you wish.',
            keyVocab: [
              { word: 'serve', meaningVi: 'bày món, phục vụ' },
            ],
          },
        ],
        exercises: [
          {
            id: 'u05-ex-read-2',
            title: 'Complete the Bulgogi Instructions',
            titleVi: 'Hoàn thành công thức món thịt bò Bulgogi Hàn Quốc',
            instruction:
              'Complete gaps 1–8 using "a", "some", or a suitable cooking verb (chop, cut, mix, fry, cook).',
            instructionVi:
              'Điền vào chỗ trống 1–8 bằng "a", "some" hoặc một động từ nấu ăn thích hợp (Bài 22 trang 64).',
            bookRef: 'p.64, Ex 22',
            items: [
              {
                id: 'u05-ex-read-2-q1',
                type: 'fill',
                prompt: 'Gap 1: First, take ___ large onion...',
                acceptedAnswers: ['a'],
                hint: 'mạo từ số ít',
                explanationVi: '"Large onion" là danh từ đếm được số ít bắt đầu bằng phụ âm /l/ -> dùng "a".',
              },
              {
                id: 'u05-ex-read-2-q2',
                type: 'fill',
                prompt: 'Gap 2: ...and ___ spring onions...',
                acceptedAnswers: ['some'],
                hint: 'lượng từ cho số nhiều',
                explanationVi: '"Spring onions" là danh từ số nhiều trong câu khẳng định -> dùng "some".',
              },
              {
                id: 'u05-ex-read-2-q3',
                type: 'fill',
                prompt: 'Gap 3: ...and ___ them into small pieces.',
                acceptedAnswers: ['chop', 'cut'],
                hint: 'động từ thái/băm nhỏ',
                explanationVi: 'Theo đáp án sách: "chop" hoặc "cut" đều đúng (chop/cut into small pieces = thái thành miếng nhỏ).',
              },
              {
                id: 'u05-ex-read-2-q4',
                type: 'fill',
                prompt: 'Gap 4: Then, in a large bowl put ___ soy sauce...',
                acceptedAnswers: ['some'],
                hint: 'lượng từ cho danh từ không đếm được',
                explanationVi: '"Soy sauce" (nước tương) là danh từ không đếm được -> dùng "some".',
              },
              {
                id: 'u05-ex-read-2-q5',
                type: 'fill',
                prompt: 'Gap 5: ...and ___ cup of cold water.',
                acceptedAnswers: ['a'],
                hint: 'mạo từ cho "cup"',
                explanationVi: '"Cup" là danh từ đếm được số ít -> dùng "a cup of cold water".',
              },
              {
                id: 'u05-ex-read-2-q6',
                type: 'fill',
                prompt: 'Gap 6: ...add the onions and spring onions and ___ them all together.',
                acceptedAnswers: ['mix'],
                hint: 'động từ trộn đều',
                explanationVi: 'Cụm "mix them all together" = trộn tất cả lại với nhau.',
              },
              {
                id: 'u05-ex-read-2-q7',
                type: 'fill',
                prompt: 'Gap 7: ...take your beef and ___ it into slices...',
                acceptedAnswers: ['cut', 'slice'],
                hint: 'động từ cắt thành lát',
                explanationVi: 'Theo đáp án sách: "cut" (cut it into slices = cắt thịt bò thành từng lát).',
              },
              {
                id: 'u05-ex-read-2-q8',
                type: 'fill',
                prompt: 'Gap 8: Afterwards, remove the meat from the bowl and ___ for 5–10 minutes.',
                acceptedAnswers: ['fry', 'cook'],
                hint: 'động từ chiên/xào/nấu',
                explanationVi: 'Theo đáp án sách: "fry" hoặc "cook" (chiên/xào thịt trong 5–10 phút).',
              },
            ],
          },
        ],
      },
      {
        id: 'u05-read-3',
        title: 'My Favourite Meal: Chicken Curry',
        subtitle: 'Reading: Sentence Completion 2 — Multiple-Choice Cloze',
        bookRef: 'p.65, Ex 24',
        strategyTip: {
          title: 'IELTS Reading Tip: Choosing Words in Context',
          contentEn:
            'Look at collocations and grammar patterns around each gap: verb forms after "like" (like + -ing), prepositions of place and time ("go to", "at the weekend", "popular in"), and exact cooking verbs matching the equipment ("in a pan" -> fry, "in water" -> boil).',
          contentVi:
            'Hãy chú ý các cụm từ cố định (collocations) và cấu trúc ngữ pháp quanh chỗ trống: động từ sau "like" (like + V-ing), giới từ ("go to", "at the weekend", "popular in") và động từ nấu ăn khớp dụng cụ ("in a pan" -> fry, "in water" -> boil).',
        },
        paragraphs: [
          {
            label: 'Text',
            text: "I don't usually like (1) ___ meals and because I live alone, I often go (2) ___ restaurants or eat fast food in the week. (3) ___ the weekend, I have more (4) ___ time, so I usually cook my favourite meal. My (5) ___ meal is chicken curry with rice and vegetables. I don't have an oven, so I (6) ___ the chicken on its own in a pan and (7) ___ the rice in water. I like this meal so much that sometimes I also order it in restaurants. I sometimes also eat it four times a week! It is very popular (8) ___ my country, too. I think a lot of people like it because it is healthy and easy to make. You can also change the recipe so it is spicy or not, so everybody can enjoy it.",
            keyVocab: [
              { word: 'fast food', meaningVi: 'đồ ăn nhanh' },
              { word: 'on its own', meaningVi: 'riêng lẻ, một mình' },
              { word: 'spicy', meaningVi: 'cay' },
            ],
          },
        ],
        exercises: [
          {
            id: 'u05-ex-read-3',
            title: 'Multiple-Choice Gap Fill (1–8)',
            titleVi: 'Chọn từ đúng hoàn thành đoạn văn (1–8)',
            instruction: 'Read the text and choose the best answer, A, B, C or D.',
            instructionVi: 'Đọc đoạn văn trên và chọn đáp án đúng nhất cho mỗi chỗ trống (Bài 24 trang 65).',
            bookRef: 'p.65, Ex 24',
            items: [
              {
                id: 'u05-ex-read-3-q1',
                type: 'mcq',
                prompt: "1. I don't usually like ___ meals...",
                options: ['cooking', 'cook', 'do', 'doing'],
                answer: 0,
                explanationVi: 'Sau "like" dùng V-ing để nói sở thích chung, và ta nói "cook meals" -> "cooking" (A).',
              },
              {
                id: 'u05-ex-read-3-q2',
                type: 'mcq',
                prompt: '2. ...I often go ___ restaurants or eat fast food in the week.',
                options: ['in', 'at', 'to', 'for'],
                answer: 2,
                explanationVi: 'Cụm động từ chỉ hướng di chuyển đến nơi nào đó là "go to restaurants" -> C.',
              },
              {
                id: 'u05-ex-read-3-q3',
                type: 'mcq',
                prompt: '3. ___ the weekend, I have more ... time...',
                options: ['For', 'At', 'In', 'With'],
                answer: 1,
                explanationVi: 'Trong tiếng Anh Anh (British English), ta dùng cụm cố định "At the weekend" -> B.',
              },
              {
                id: 'u05-ex-read-3-q4',
                type: 'mcq',
                prompt: '4. ...I have more ___ time, so I usually cook my favourite meal.',
                options: ['extra', 'free', 'off', 'hobby'],
                answer: 1,
                explanationVi: 'Cụm từ tự nhiên chỉ thời gian rảnh rỗi là "free time" -> B.',
              },
              {
                id: 'u05-ex-read-3-q5',
                type: 'mcq',
                prompt: '5. My ___ meal is chicken curry with rice and vegetables.',
                options: ['lovely', 'liked', 'favourite', 'popular'],
                answer: 2,
                explanationVi: '"My favourite meal" = món ăn yêu thích nhất của tôi -> C.',
              },
              {
                id: 'u05-ex-read-3-q6',
                type: 'mcq',
                prompt: "6. I don't have an oven, so I ___ the chicken on its own in a pan...",
                options: ['fold', 'mix', 'fry', 'chop'],
                answer: 2,
                explanationVi: 'Nấu thịt gà trong chảo (in a pan) thì động từ phù hợp nhất là "fry" (chiên/rán) -> C.',
              },
              {
                id: 'u05-ex-read-3-q7',
                type: 'mcq',
                prompt: '7. ...and ___ the rice in water.',
                options: ['fry', 'cut', 'roll', 'boil'],
                answer: 3,
                explanationVi: 'Nấu gạo trong nước (in water) là "boil" (luộc/nấu sôi) -> D.',
              },
              {
                id: 'u05-ex-read-3-q8',
                type: 'mcq',
                prompt: '8. It is very popular ___ my country, too.',
                options: ['in', 'with', 'at', 'on'],
                answer: 0,
                explanationVi: 'Trước tên quốc gia hoặc cụm "my country", dùng giới từ "in" ("popular in my country") -> A.',
              },
            ],
          },
        ],
      },
    ],
  },

  listening: {
    sections: [
      {
        id: 'u05-list-1',
        title: 'Discussing the Chinese Food Festival',
        titleVi: 'Hội thoại: Mark và Jane bàn về Lễ hội Ẩm thực Trung Quốc',
        bookRef: 'p.60, Track 08, Ex 7–9',
        contextVi:
          'Mark và Jane đang rất hào hứng chuẩn bị đi lễ hội ẩm thực Trung Quốc ở London, nhưng hầu hết nhóm bạn của họ đều bận rộn với những lý do khác nhau. Hãy nghe kỹ từng người bạn và xác định đúng lý do họ không thể tham gia.',
        strategyTip: {
          title: 'IELTS Listening Tip: Matching with Distractors',
          contentEn:
            'There are more reasons (A–H) than people (1–6), so you will NOT use all the letters. Watch out for distractors! For example, Mark guesses Pierre is at work, and mentions Hang Yie’s mother owns a restaurant, but Jane corrects him with the real reason.',
          contentVi:
            'Số lý do (A–H) nhiều hơn số người (1–6), nên sẽ có 2 đáp án thừa. Hãy cẩn thận với thông tin gây nhiễu (distractors): ví dụ Mark đoán Pierre đi làm (work) hoặc nhắc đến nhà hàng của mẹ Hang Yie, nhưng Jane sẽ đính chính lý do thật ngay sau đó!',
        },
        script: [
          { speaker: 'Mark', text: 'Hi, Jane.', voiceGender: 'male' },
          { speaker: 'Jane', text: 'Oh, hi Mark.', voiceGender: 'female' },
          {
            speaker: 'Mark',
            text: "I'm really looking forward to the food festival. I love Chinese food and I hope our friends can come.",
            voiceGender: 'male',
          },
          {
            speaker: 'Jane',
            text: "Well, I'm afraid most of them are busy.",
            voiceGender: 'female',
          },
          {
            speaker: 'Mark',
            text: "What, even Marco? He always says he has nothing to do and that he's interested in trying new food.",
            voiceGender: 'male',
          },
          {
            speaker: 'Jane',
            text: "Mohammed says Marco has no money. Mohammed can't go because he is helping his flatmate decorate his room.",
            voiceGender: 'female',
          },
          { speaker: 'Mark', text: 'But the festival is free!', voiceGender: 'male' },
          {
            speaker: 'Jane',
            text: "Yes, but we have to go there on the underground and I'm sure he'll want to buy some food when he's there.",
            voiceGender: 'female',
          },
          {
            speaker: 'Mark',
            text: "Well, I don't have much money either, perhaps Pierre could lend him some. He's got a job and he is Marco's best friend.",
            voiceGender: 'male',
          },
          {
            speaker: 'Jane',
            text: "Oh, Pierre can't come either.",
            voiceGender: 'female',
          },
          {
            speaker: 'Mark',
            text: 'Really? Is he at work? All he thinks about is work!',
            voiceGender: 'male',
          },
          {
            speaker: 'Jane',
            text: "No, his parents are coming from France and he's going to show them around London... you know, Big Ben, Tower Bridge...",
            voiceGender: 'female',
          },
          {
            speaker: 'Mark',
            text: 'OK, what about Hang Yie? Her mother owns a Chinese restaurant, she must be interested.',
            voiceGender: 'male',
          },
          {
            speaker: 'Jane',
            text: "She is, but she's going to help with the cooking for her family's party on the day we're going. I don't know about Lucy and Larissa though.",
            voiceGender: 'female',
          },
          {
            speaker: 'Mark',
            text: "Well, I phoned Lucy, but her flatmate said she was on holiday in Italy and won't be back until the week after the festival.",
            voiceGender: 'male',
          },
          {
            speaker: 'Jane',
            text: "I didn't even know she was on holiday. And Larissa?",
            voiceGender: 'female',
          },
          {
            speaker: 'Mark',
            text: "She's got a really important exam, so she needs to prepare for it!",
            voiceGender: 'male',
          },
          {
            speaker: 'Jane',
            text: "Well, it looks like it's just going to be you and me then. Not to worry. We'll take lots of photos to show everyone!",
            voiceGender: 'female',
          },
        ],
        exercises: [
          {
            id: 'u05-ex-list-1a',
            title: 'Listening for Main Topic',
            titleVi: 'Nghe hiểu ý chính (Ex 7)',
            instruction:
              'What is the main topic of Mark and Jane’s conversation? Choose A, B or C.',
            instructionVi: 'Chủ đề chính của cuộc trò chuyện giữa Mark và Jane là gì?',
            bookRef: 'p.60, Track 08, Ex 7',
            items: [
              {
                id: 'u05-ex-list-1a-q1',
                type: 'mcq',
                prompt: 'What is the main topic of Mark and Jane’s conversation?',
                options: [
                  'The activities they want to see there.',
                  'The friends they will invite to the festival.',
                  "The reasons their other friends can't go.",
                ],
                answer: 2,
                explanationVi:
                  'Đáp án C: Toàn bộ hội thoại xoay quanh việc từng người bạn (Marco, Mohammed, Pierre, Hang Yie, Lucy, Larissa) bận vì lý do gì mà không thể đi lễ hội.',
              },
            ],
          },
          {
            id: 'u05-ex-list-1b',
            title: 'Matching Friends to Their Reasons',
            titleVi: 'Nối tên từng người bạn với lý do không thể đi (Ex 8)',
            instruction:
              'Listen again and match each friend (1–6) with the exact reason they cannot go.',
            instructionVi:
              'Nghe lại và nối từng người bạn với đúng lý do họ không thể tham dự lễ hội (lưu ý: các đáp án thừa "is working" và "is going to a restaurant" là bẫy!).',
            bookRef: 'p.60, Track 08, Ex 8',
            items: [
              {
                id: 'u05-ex-list-1b-q1',
                type: 'match',
                prompt: 'Match the six friends with the correct reason they cannot attend.',
                promptVi: 'Nối 6 người bạn với lý do chính xác trong bài nghe.',
                pairs: [
                  { left: '1. Marco', right: "can't afford to go (has no money)" },
                  { left: '2. Mohammed', right: 'is doing something with their flatmate' },
                  { left: '3. Pierre', right: 'is going sightseeing' },
                  { left: '4. Hang Yie', right: 'is helping someone' },
                  { left: '5. Lucy', right: 'is in a different country' },
                  { left: '6. Larissa', right: 'is studying' },
                ],
                explanationVi:
                  'Đáp án chính thức Ex 8: 1B (Marco "has no money" = can\'t afford to go), 2F (Mohammed giúp bạn cùng phòng sơn sửa phòng), 3A (Pierre dẫn bố mẹ đi tham quan Big Ben, Tower Bridge = sightseeing), 4E (Hang Yie phụ nấu ăn cho tiệc gia đình = helping someone), 5G (Lucy đang du lịch ở Ý = in a different country), 6H (Larissa ôn thi quan trọng = studying).',
              },
            ],
          },
        ],
      },
      {
        id: 'u05-list-2',
        title: "Chef's Cooking Demonstration: Chinese Dumplings",
        titleVi: 'Bài thuyết trình nấu ăn: Cách làm sủi cảo Trung Quốc (Jiaozi)',
        bookRef: 'p.62, Tracks 09–10, Ex 14–15',
        contextVi:
          'Một đầu bếp đang hướng dẫn từng bước cách làm món sủi cảo hình bán nguyệt truyền thống của Trung Quốc (Jiaozi). Phần 1 (Track 09) giới thiệu tên món ăn; Phần 2 (Track 10) hướng dẫn chi tiết 8 bước chế biến từ làm vỏ bánh, băm nhân đến luộc chín.',
        strategyTip: {
          title: 'IELTS Listening Tip: Predicting Process Verbs',
          contentEn:
            'Before you listen to a process description, look at the gaps and predict which cooking verb fits each object (e.g. water with flour -> mix; dough into 20 pieces -> cut; dough into flat cases -> roll; half-moon shapes -> fold).',
          contentVi:
            'Trước khi nghe mô tả quy trình, hãy đọc trước câu hỏi và đoán động từ chế biến đi kèm từng tân ngữ (ví dụ: trộn nước với bột -> mix; chia bột thành 20 phần -> cut; cán bột dẹt -> roll; gấp hình bán nguyệt -> fold).',
        },
        script: [
          {
            speaker: 'Chef (Part 1)',
            text: "Today, I'm going to show you how to make one of my favourite recipes. It's a type of food that's been popular for thousands of years. The Jiaozi or dumplings are beautiful and have the shape of a half-moon. You start by making them in a similar way to noodles. You need to make some dough first, but this is quite easy.",
            voiceGender: 'male',
          },
          {
            speaker: 'Chef (Part 2)',
            text: "OK, so what do you need to make the dumplings? First of all, you need to make the cases. These are the cases which you'll put the other ingredients in. To make the cases, you need to make the dough. Of course, you need flour for this. To make 20 cases, you'll need four cups of flour. Then, mix the flour with two cups of water. Don't forget to add some salt, but only a little to add some taste. When you've mixed the ingredients, leave the dough for ten minutes in the bowl to make sure it's ready. You can make the filling to go inside the dough while you wait.",
            voiceGender: 'male',
          },
          {
            speaker: 'Chef (Part 2)',
            text: "There are two main ingredients in the filling. Firstly, you have the cabbage. You need to chop this up finely and add it to another important ingredient, the meat. You can use any meat, but today I'm using lamb. Put the meat and cabbage together and mix it by hand. When it's mixed well, you can add some other ingredients. In China, people like to add spring onions to their dumplings and I do too! I'd like some seafood today, too, so I'm going to add some shrimps. Chop the spring onions and shrimps into small pieces and mix them together with the rest of the filling. To make sure that everything sticks together, add some vegetable oil.",
            voiceGender: 'male',
          },
          {
            speaker: 'Chef (Part 2)',
            text: "Now that the mixture is ready, you need to finish the cases. First, cut the dough into twenty pieces, making sure they're all the same size, and roll them into flat little circular shapes. Put the mixture into the centre of the cases. Make sure you don't put too much filling in at this stage otherwise you won't be able to close the cases and all the filling will come out when it's cooking. Then, fold them into half-moon shapes. Finally, boil the dumplings three times, and there you have it. Delicious half-moon dumplings ready to eat.",
            voiceGender: 'male',
          },
        ],
        exercises: [
          {
            id: 'u05-ex-list-2a',
            title: 'Part 1: Identify the Recipe (Track 09)',
            titleVi: 'Phần 1: Xác định món ăn đầu bếp sẽ nấu (Ex 14)',
            instruction: 'Listen to the introduction. Which recipe is the chef going to cook?',
            instructionVi: 'Nghe phần giới thiệu và chọn món ăn mà đầu bếp sắp hướng dẫn.',
            bookRef: 'p.62, Track 09, Ex 14',
            items: [
              {
                id: 'u05-ex-list-2a-q1',
                type: 'mcq',
                prompt: 'Which recipe is the chef going to demonstrate?',
                options: ['Mooncakes', 'Noodles', 'Dumplings'],
                answer: 2,
                explanationVi:
                  'Đáp án C (Dumplings): Đầu bếp nói rõ "The Jiaozi or dumplings are beautiful and have the shape of a half-moon." (Noodles chỉ được nhắc tới để so sánh cách làm bột).',
              },
            ],
          },
          {
            id: 'u05-ex-list-2b',
            title: 'Part 2: Complete the 8-Step Process Diagram (Track 10)',
            titleVi: 'Phần 2: Hoàn thành 8 bước làm sủi cảo (Ex 15)',
            instruction:
              'Complete the 8 diagram descriptions using verbs from the word bank: boil, chop (x2), cut, fold, mix (x2), roll.',
            instructionVi:
              'Điền đúng động từ nấu ăn từ khung từ vào 8 bước mô tả quy trình làm sủi cảo.',
            bookRef: 'p.62, Track 10, Ex 15',
            wordBank: ['boil', 'chop', 'cut', 'fold', 'mix', 'roll'],
            items: [
              {
                id: 'u05-ex-list-2b-q1',
                type: 'fill',
                prompt: 'Step 1: You need to ___ water with flour to make the cases.',
                acceptedAnswers: ['mix'],
                explanationVi: 'Transcript: "Then, mix the flour with two cups of water." -> mix.',
              },
              {
                id: 'u05-ex-list-2b-q2',
                type: 'fill',
                prompt: 'Step 2: You need to ___ the cabbage to make the filling.',
                acceptedAnswers: ['chop'],
                explanationVi: 'Transcript: "Firstly, you have the cabbage. You need to chop this up finely." -> chop.',
              },
              {
                id: 'u05-ex-list-2b-q3',
                type: 'fill',
                prompt: 'Step 3: You ___ the meat and cabbage by hand.',
                acceptedAnswers: ['mix'],
                explanationVi: 'Transcript: "Put the meat and cabbage together and mix it by hand." -> mix.',
              },
              {
                id: 'u05-ex-list-2b-q4',
                type: 'fill',
                prompt: 'Step 4: You need to ___ the spring onions and shrimps into small pieces.',
                acceptedAnswers: ['chop'],
                explanationVi: 'Transcript: "Chop the spring onions and shrimps into small pieces." -> chop.',
              },
              {
                id: 'u05-ex-list-2b-q5',
                type: 'fill',
                prompt: 'Step 5: You need to ___ the dough into 20 equal pieces to make the cases.',
                acceptedAnswers: ['cut'],
                explanationVi: 'Transcript: "First, cut the dough into twenty pieces, making sure they\'re all the same size." -> cut.',
              },
              {
                id: 'u05-ex-list-2b-q6',
                type: 'fill',
                prompt: 'Step 6: Then you ___ the dough into flat cases.',
                acceptedAnswers: ['roll'],
                explanationVi: 'Transcript: "...and roll them into flat little circular shapes." -> roll.',
              },
              {
                id: 'u05-ex-list-2b-q7',
                type: 'fill',
                prompt: 'Step 7: You ___ the dough into half-moon shapes.',
                acceptedAnswers: ['fold'],
                explanationVi: 'Transcript: "Then, fold them into half-moon shapes." -> fold.',
              },
              {
                id: 'u05-ex-list-2b-q8',
                type: 'fill',
                prompt: 'Step 8: You ___ the dumplings three times and they are ready to eat.',
                acceptedAnswers: ['boil'],
                explanationVi: 'Transcript: "Finally, boil the dumplings three times, and there you have it." -> boil.',
              },
            ],
          },
        ],
      },
    ],
  },

  speaking: {
    tasks: [
      {
        id: 'u05-speak-1',
        title: 'Talking About Eating Habits',
        titleVi: 'Speaking Part 1: Thảo luận về thói quen ăn uống',
        bookRef: 'p.63, Ex 19–20',
        taskPrompt:
          'Ask and answer questions about your daily eating habits using countable/uncountable nouns and quantifiers (a lot of, much, many, some, any).',
        bulletPoints: [
          'Do you eat a lot of ice cream or sweet snacks?',
          'How much water do you drink each day?',
          'How much meat or how many vegetables do you eat each week?',
          'Are there any foods you dislike, or any recipes you like to cook?',
        ],
        prepSeconds: 30,
        speakSeconds: 60,
        strategyTip: {
          title: 'IELTS Speaking Tip: Extending Answers with Quantifiers',
          contentEn:
            'Never answer with just "Yes" or "No". Give a direct answer using accurate quantifiers (a lot of, not much, some, any) and add one reason or example from your daily routine.',
          contentVi:
            'Đừng bao giờ chỉ trả lời "Yes" hoặc "No". Hãy trả lời trực tiếp bằng lượng từ chính xác (a lot of, not much, some, any) rồi mở rộng thêm một lý do hoặc ví dụ cụ thể từ sinh hoạt hằng ngày.',
        },
        usefulLanguage: [
          {
            category: 'Talking about quantities (Nói về số lượng)',
            phrases: [
              { en: 'I drink a lot of water every day, around two litres.', vi: 'Tôi uống rất nhiều nước mỗi ngày, khoảng 2 lít.' },
              { en: "I don't eat much fast food because it's unhealthy.", vi: 'Tôi không ăn nhiều đồ ăn nhanh vì nó không tốt cho sức khỏe.' },
              { en: 'I usually have some fruit and a lot of vegetables.', vi: 'Tôi thường ăn một ít trái cây và rất nhiều rau củ.' },
            ],
          },
          {
            category: 'Likes & Dislikes (Sở thích ăn uống)',
            phrases: [
              { en: "I'm a big fan of spicy food.", vi: 'Tôi rất thích đồ ăn cay.' },
              { en: "There aren't many foods I dislike, except...", vi: 'Không có nhiều món tôi ghét, ngoại trừ...' },
              { en: 'I love trying new recipes at the weekend.', vi: 'Tôi rất thích thử những công thức nấu ăn mới vào cuối tuần.' },
            ],
          },
        ],
        modelAnswer: {
          speaker: 'Student Sample (Band 5.0+)',
          text: "I try to have quite healthy eating habits. I drink a lot of water every day—usually about two litres—because it helps me stay focused when I study. I don't eat much ice cream or many sweets during the week, although I sometimes have a little dessert at the weekend. I eat a lot of fresh vegetables like broccoli and carrots, and I usually have some chicken or fish rather than red meat. Actually, there aren't many foods I dislike, except very oily fast food, because it makes me feel tired.",
          translationVi:
            'Tôi cố gắng duy trì thói quen ăn uống khá lành mạnh. Tôi uống rất nhiều nước mỗi ngày — thường khoảng hai lít — vì nó giúp tôi tập trung khi học bài. Tôi không ăn nhiều kem hay nhiều đồ ngọt trong tuần, dù thỉnh thoảng tôi có ăn chút tráng miệng vào cuối tuần. Tôi ăn rất nhiều rau củ tươi như bông cải xanh và cà rốt, và thường ăn ít thịt gà hoặc cá thay vì thịt đỏ. Thật ra không có nhiều món tôi không thích, ngoại trừ đồ ăn nhanh quá nhiều dầu mỡ, vì nó khiến tôi thấy mệt mỏi.',
          highlightNotesVi: [
            'Sử dụng chính xác cả 3 lượng từ trọng tâm: "a lot of water / vegetables", "much ice cream", "many sweets / foods".',
            'Phân biệt rõ danh từ không đếm được ("water", "ice cream", "fast food") và đếm được số nhiều ("sweets", "vegetables", "foods").',
            'Mỗi ý đều kèm lý do ("because it helps me stay focused...", "because it makes me feel tired").',
          ],
        },
        followUpQuestions: [
          'Have you ever eaten a traditional food from another country, like mooncakes or bulgogi?',
          'Are there many famous chefs on TV in your country?',
          'Do you think people in your country eat healthier food now than in the past?',
        ],
      },
      {
        id: 'u05-speak-2',
        title: 'A Meal You Enjoy',
        titleVi: 'Speaking Part 2: Kể về một món ăn / bữa ăn bạn yêu thích',
        bookRef: 'p.65, Ex 25',
        taskPrompt:
          'Talk for 1 to 2 minutes about a meal that you really enjoy. Use ideas from the unit to help you.',
        bulletPoints: [
          'what the meal is and what ingredients are in it',
          'who prepares it for you',
          'when you usually eat it',
          'why you like it so much',
        ],
        prepSeconds: 60,
        speakSeconds: 90,
        strategyTip: {
          title: 'IELTS Speaking Part 2 Tip: Structure Your Talk',
          contentEn:
            'Use your 1-minute preparation time to write 2–3 keywords for each bullet point. Include food vocabulary (ingredients, cooking verbs like boil/fry/chop) and adjectives (tasty, healthy, spicy, simple to make).',
          contentVi:
            'Dùng 1 phút chuẩn bị để ghi 2–3 từ khóa cho mỗi gạch đầu dòng. Hãy lồng ghép từ vựng chủ đề (nguyên liệu, động từ chế biến boil/fry/chop) và tính từ miêu tả vị giác (tasty, healthy, spicy, simple to make).',
        },
        usefulLanguage: [
          {
            category: 'Introducing the dish (Giới thiệu món ăn)',
            phrases: [
              { en: 'My favourite meal of all time is...', vi: 'Món ăn yêu thích nhất từ trước đến nay của tôi là...' },
              { en: 'It is a traditional dish made with...', vi: 'Đó là một món truyền thống được làm từ...' },
            ],
          },
          {
            category: 'Who cooks it & When (Ai nấu & Khi nào ăn)',
            phrases: [
              { en: 'My mum usually prepares it for our family at the weekend.', vi: 'Mẹ tôi thường chuẩn bị món này cho cả nhà vào cuối tuần.' },
              { en: 'When I have free time, I cook it myself.', vi: 'Khi có thời gian rảnh, tôi tự nấu món này.' },
            ],
          },
          {
            category: 'Giving reasons (Giải thích lý do thích)',
            phrases: [
              { en: 'I love it because it is both healthy and tasty.', vi: 'Tôi thích nó vì vừa tốt cho sức khỏe lại vừa ngon.' },
              { en: 'You can change the recipe so everyone can enjoy it.', vi: 'Bạn có thể điều chỉnh công thức để ai cũng ăn được.' },
            ],
          },
        ],
        modelAnswer: {
          speaker: 'Student Sample (Band 5.5)',
          text: "I'd like to talk about my favourite meal, which is Vietnamese beef pho. It is a traditional noodle soup made with flat rice noodles, thin slices of beef, fresh herbs, spring onions, and a rich broth that you boil for several hours with spices. Usually, my mother prepares it for us on Sunday mornings when the whole family has free time to sit down together. Sometimes, during the week, I also eat it at a small local restaurant near my college because I don't have enough time to cook at home. I really love this meal for two main reasons. First, it tastes wonderful—warm, savoury, and fresh at the same time. Second, it is very healthy and easy to customize: you can add some fresh chilli if you want it spicy, or some lime juice for extra flavour.",
          translationVi:
            'Tôi muốn kể về món ăn yêu thích nhất của mình, đó là phở bò Việt Nam. Đây là món phở nước truyền thống làm từ bánh phở gạo dẹt, thịt bò thái lát mỏng, rau thơm tươi, hành lá và nước dùng đậm đà được ninh/đun sôi nhiều giờ với gia vị. Thường thì mẹ tôi nấu món này vào các sáng Chủ nhật khi cả nhà có thời gian rảnh quây quần bên nhau. Đôi khi trong tuần, tôi cũng ăn ở một quán địa phương nhỏ gần trường vì không có đủ thời gian nấu ở nhà. Tôi rất thích món này vì hai lý do chính. Thứ nhất, hương vị tuyệt vời — vừa ấm nóng, đậm đà lại thanh mát. Thứ hai, món này rất lành mạnh và dễ tùy chỉnh: bạn có thể thêm chút ớt tươi nếu thích ăn cay, hoặc vắt thêm chanh để tăng hương vị.',
          highlightNotesVi: [
            'Trả lời trọn vẹn cả 4 ý: tên món & nguyên liệu, người nấu, thời điểm ăn và 2 lý do rõ ràng.',
            'Lồng ghép tự nhiên các từ vựng trong Unit 5: "thin slices of beef", "spring onions", "boil", "free time", "healthy", "spicy".',
            'Sử dụng từ nối mạch lạc: "Usually...", "Sometimes...", "First...", "Second...".',
          ],
        },
        followUpQuestions: [
          'Do you know how to cook this dish yourself?',
          'Is this meal popular with tourists who visit your country?',
        ],
      },
    ],
  },

  writing: {
    tasks: [
      {
        id: 'u05-write-1',
        title: 'Describing a Cooking Process',
        titleVi: 'Viết hướng dẫn quy trình nấu một món ăn',
        bookRef: 'p.64, Ex 23',
        taskType: 'Process Description (Recipe Instructions)',
        prompt:
          'Look back at the Korean Bulgogi recipe (p.64). Write clear step-by-step instructions for a simple meal that you know how to cook or prepare. Remember to link your steps using sequencing words.',
        requirements: [
          'List the main ingredients using accurate countable/uncountable nouns (a/an/some).',
          'Use at least 5 sequencing words (First, Then, Next, After this, While, Finally).',
          'Use accurate cooking verbs (chop, cut, mix, boil, fry, add, serve).',
          'Write between 75 and 110 words.',
        ],
        minWords: 75,
        maxWords: 110,
        strategyTip: {
          title: 'IELTS Writing Tip: Linking Process Steps',
          contentEn:
            'In IELTS Writing Task 1, you may need to describe a process. Always link stages logically with sequencers (First of all, Then, Next, After this, While..., Finally) so the reader can follow the exact order effortlessly.',
          contentVi:
            'Trong IELTS Writing Task 1, bạn có thể gặp dạng bài mô tả quy trình (Process). Luôn liên kết các bước thật logic bằng từ nối trình tự (First of all, Then, Next, After this, While..., Finally) để người đọc dễ theo dõi.',
        },
        outline: [
          {
            step: '1. Dish & Ingredients',
            guidanceVi: 'Giới thiệu tên món ăn và liệt kê nguyên liệu cần chuẩn bị.',
            samplePhrase: 'To make egg fried rice, you need some cooked rice, two eggs, a carrot, and some spring onions.',
          },
          {
            step: '2. Preparation Step',
            guidanceVi: 'Bắt đầu với bước sơ chế nguyên liệu bằng "First / First of all".',
            samplePhrase: 'First of all, chop the carrot, garlic, and spring onions into small pieces.',
          },
          {
            step: '3. Cooking Steps',
            guidanceVi: 'Mô tả các bước nấu chính bằng "Then", "Next", "After this".',
            samplePhrase: 'Then, heat some oil in a pan and fry the garlic until it smells good.',
          },
          {
            step: '4. Serving Step',
            guidanceVi: 'Kết thúc bằng "Finally" và cách trình bày món ăn.',
            samplePhrase: 'Finally, add some soy sauce, mix everything well, and serve it hot.',
          },
        ],
        usefulExpressions: [
          { en: 'First of all, take a ... and chop it finely.', vi: 'Trước hết, lấy một ... và băm nhỏ.' },
          { en: 'Then, put some oil in a pan and fry...', vi: 'Sau đó, cho một ít dầu vào chảo và chiên...' },
          { en: 'After this, add ... and mix them together.', vi: 'Sau bước này, thêm ... và trộn đều chúng lại.' },
          { en: 'While it is cooking, boil some water.', vi: 'Trong khi nó đang nấu, hãy đun sôi một ít nước.' },
          { en: 'Finally, put it on a plate and serve.', vi: 'Cuối cùng, cho ra đĩa và dọn lên thưởng thức.' },
        ],
        modelAnswer: {
          text: 'To make simple egg fried rice, you need some cooked rice, two eggs, a carrot, some garlic, and some spring onions. First of all, chop the garlic, carrot, and spring onions into small pieces. Then, break the eggs into a bowl and mix them with a little salt. Next, put some vegetable oil in a pan and fry the garlic and carrot for three minutes. After this, add the eggs and cook them until they are soft. Then, add the rice and some soy sauce, and fry everything together for five minutes. Finally, add the spring onions on top and serve the meal hot.',
          wordCount: 106,
          annotationsVi: [
            'Mở đầu rõ ràng với đầy đủ danh từ đếm được/không đếm được: "some cooked rice", "two eggs", "a carrot", "some garlic".',
            'Sử dụng 6 từ nối trình tự chuẩn xác: "First of all", "Then", "Next", "After this", "Then", "Finally".',
            'Dùng đa dạng động từ nấu ăn đã học trong bài: "chop", "mix", "fry", "add", "cook", "serve".',
          ],
        },
        selfCheckChecklist: [
          'Tôi đã dùng đúng a/an/some trước danh từ đếm được và không đếm được chưa?',
          'Tôi đã dùng ít nhất 4–5 từ nối trình tự (First, Then, Next, After this, Finally) chưa?',
          'Các bước nấu ăn có theo đúng thứ tự thời gian logic không?',
          'Độ dài bài viết có đạt từ 75–110 từ không?',
        ],
      },
      {
        id: 'u05-write-2',
        title: 'Essay: Food in Your Country (or a Meal You Enjoy)',
        titleVi: 'Viết bài luận ngắn: Món ăn phổ biến ở đất nước bạn',
        bookRef: 'p.65, Ex 26',
        taskType: 'Short Descriptive Essay',
        prompt:
          'Use the information from this unit to write an essay about a meal that is popular in your country or one that you enjoy. In your essay, you should include:\n• what ingredients you need\n• the instructions about how you make it\n• the reasons why it is popular',
        requirements: [
          'Paragraph 1: Introduce the dish, list all key ingredients, and explain step-by-step how to cook it.',
          'Paragraph 2: Explain why it is your favourite dish and why it is popular with many people.',
          'Use sequencers (First of all, After this, Next, While, Finally) and quantifiers accurately.',
          'Write between 110 and 165 words.',
        ],
        minWords: 110,
        maxWords: 165,
        strategyTip: {
          title: 'IELTS Writing Tip: Covering Every Bullet Point',
          contentEn:
            'Always divide your essay into clear paragraphs that directly answer every requirement in the prompt. Notice how the official Mindset model puts ingredients + cooking instructions in Paragraph 1, and personal opinion + reasons for popularity in Paragraph 2.',
          contentVi:
            'Luôn chia bài viết thành các đoạn rõ ràng và trả lời đủ mọi yêu cầu đề bài. Trong bài mẫu chính thức của sách Mindset, Đoạn 1 gồm nguyên liệu + hướng dẫn nấu; Đoạn 2 nêu lý do cá nhân yêu thích + lý do món ăn phổ biến.',
        },
        outline: [
          {
            step: '1. Topic Sentence & Ingredients',
            guidanceVi: 'Nêu tên món ăn yêu thích và các nguyên liệu cần dùng.',
            samplePhrase: 'My favourite meal is Spaghetti Bolognese. To make it, you need minced beef, onions, garlic, a can of chopped tomatoes, and pasta.',
          },
          {
            step: '2. Step-by-Step Instructions',
            guidanceVi: 'Trình bày cách nấu theo trình tự thời gian rõ ràng.',
            samplePhrase: 'First of all, you need to chop the onions and garlic and fry them until they are soft.',
          },
          {
            step: '3. Reasons Why You Like It',
            guidanceVi: 'Nêu lý do bạn yêu thích món ăn này (dễ làm, ngon, bổ dưỡng...).',
            samplePhrase: 'Spaghetti Bolognese is my favourite dish because it is simple to make and very tasty.',
          },
          {
            step: '4. Reasons Why It Is Popular',
            guidanceVi: 'Giải thích vì sao nhiều người yêu thích món này (dễ biến tấu, hợp khẩu vị mọi người).',
            samplePhrase: 'There are also many different ways to make it, so everyone can enjoy it.',
          },
        ],
        usefulExpressions: [
          { en: 'To make [dish], you need...', vi: 'Để làm món..., bạn cần...' },
          { en: 'Cook it until it is brown / soft.', vi: 'Nấu cho đến khi nó chuyển màu nâu / mềm.' },
          { en: 'While it is cooking, you need to boil...', vi: 'Trong khi nó đang nấu, bạn cần đun sôi...' },
          { en: 'Add salt and pepper if you want.', vi: 'Thêm muối và tiêu nếu bạn muốn.' },
          { en: 'I think that it is popular because...', vi: 'Tôi nghĩ rằng món này phổ biến vì...' },
        ],
        modelAnswer: {
          text: 'My favourite meal is Spaghetti Bolognese. To make Spaghetti Bolognese, you need minced beef, onions, garlic, a can of chopped tomatoes and pasta. First of all, you need to chop the onions and garlic and fry them until they are soft. After this, you add the minced beef and cook it until it is brown. Next, you need to add the chopped tomatoes and continue cooking. While it is cooking, you need to boil some water. When the water is ready, add the pasta and boil it for about 11 minutes. After this, put the pasta on plates and add the sauce. Finally, put some cheese on top and salt and pepper if you want and it is ready to eat.\n\nSpaghetti Bolognese is my favourite dish because it is simple to make and is very tasty. I think that it is popular because it tastes so good. There are also many different ways to make it and you can use more vegetables or different types of pasta, so everyone can enjoy it.',
          wordCount: 169,
          annotationsVi: [
            'Bài mẫu chính thức từ sách Mindset for IELTS Foundation (p.65).',
            'Đoạn 1 sử dụng loạt liên từ trình tự mẫu mực: "First of all", "After this", "Next", "While it is cooking", "When the water is ready", "Finally".',
            'Đoạn 2 dùng cấu trúc nguyên nhân – kết quả ("because", "so") và lượng từ ("many different ways", "more vegetables") để giải thích trọn vẹn sức hút của món ăn.',
          ],
        },
        selfCheckChecklist: [
          'Bài viết đã có đủ 3 nội dung đề yêu cầu (nguyên liệu, cách làm, lý do phổ biến) chưa?',
          'Tôi đã tách thành 2 đoạn văn rõ ràng chưa?',
          'Các lượng từ (some, many, a can of...) và thì Hiện tại đơn đã chia đúng chưa?',
          'Tôi đã kiểm tra chính tả các từ vựng nấu ăn (ingredients, garlic, tomatoes, boil, fry) chưa?',
        ],
      },
    ],
  },

  reviewQuiz: {
    title: 'Unit 5 Grammar & Vocabulary Review',
    descriptionVi:
      'Tổng ôn toàn diện cuối Unit 5 (trang 66–69): trắc nghiệm lượng từ, bài đọc điền từ về món Pizza và sắp xếp trình tự công thức món súp lơ kiểu Ả Rập.',
    exercises: [
      {
        id: 'u05-rev-1',
        title: 'Review 1: Quantifiers Multiple Choice',
        titleVi: 'Ôn tập 1: Trắc nghiệm lượng từ (some, any, much, many, a lot of)',
        instruction: 'Choose the best answer, A, B or C (Grammar & Vocabulary Review Ex 6).',
        instructionVi: 'Chọn đáp án đúng nhất A, B hoặc C cho mỗi câu sau.',
        bookRef: 'p.68, Review Ex 6',
        items: [
          {
            id: 'u05-rev-1-q1',
            type: 'mcq',
            prompt: "1. Could you go to the shop? There isn't ___ milk in the fridge.",
            options: ['some', 'many', 'much'],
            answer: 2,
            explanationVi: 'Câu phủ định với danh từ không đếm được "milk" -> dùng "much" (C).',
          },
          {
            id: 'u05-rev-1-q2',
            type: 'mcq',
            prompt: '2. How ___ eggs do we need to make the cake?',
            options: ['many', 'much', 'a lot of'],
            answer: 0,
            explanationVi: '"Eggs" là danh từ đếm được số nhiều -> hỏi bằng "How many" (A).',
          },
          {
            id: 'u05-rev-1-q3',
            type: 'mcq',
            prompt: '3. There are ___ potatoes in the cupboard, so we could make chips.',
            options: ['much', 'any', 'a lot of'],
            answer: 2,
            explanationVi: 'Câu khẳng định với danh từ đếm được số nhiều "potatoes" -> dùng "a lot of" (C).',
          },
          {
            id: 'u05-rev-1-q4',
            type: 'mcq',
            prompt: '4. Do you have ___ spaghetti?',
            options: ['any', 'many', 'a'],
            answer: 0,
            explanationVi: 'Câu hỏi với danh từ không đếm được "spaghetti" -> dùng "any" (A).',
          },
          {
            id: 'u05-rev-1-q5',
            type: 'mcq',
            prompt: '5. I think that we have ___ carrots in the fridge.',
            options: ['much', 'some', 'any'],
            answer: 1,
            explanationVi: 'Câu khẳng định với danh từ số nhiều "carrots" -> dùng "some" (B).',
          },
          {
            id: 'u05-rev-1-q6',
            type: 'mcq',
            prompt: '6. I would like ___ fish, please.',
            options: ['some', 'much', 'many'],
            answer: 0,
            explanationVi: 'Lời yêu cầu lịch sự ("I would like..., please") -> luôn dùng "some" (A).',
          },
          {
            id: 'u05-rev-1-q7',
            type: 'mcq',
            prompt: '7. How ___ sugar would you like in your coffee?',
            options: ['many', 'much', 'any'],
            answer: 1,
            explanationVi: '"Sugar" là danh từ không đếm được -> dùng "How much" (B).',
          },
          {
            id: 'u05-rev-1-q8',
            type: 'mcq',
            prompt: "8. There aren't ___ vegetables in the shop, just cauliflower and lettuce.",
            options: ['any', 'many', 'much'],
            answer: 1,
            explanationVi:
              'Vẫn còn súp lơ và rau diếp (chứ không phải hết sạch), nên phải dùng "not many" với danh từ đếm được số nhiều "vegetables" (B).',
          },
          {
            id: 'u05-rev-1-q9',
            type: 'mcq',
            prompt: "9. We don't have ___ beef left. Everyone ate it. Would you like chicken instead?",
            options: ['any', 'many', 'much'],
            answer: 0,
            explanationVi:
              '"Everyone ate it" (mọi người ăn hết rồi) cho thấy không còn chút thịt bò nào nữa -> câu phủ định với danh từ không đếm được dùng "any" (A).',
          },
          {
            id: 'u05-rev-1-q10',
            type: 'mcq',
            prompt: "10. There are ___ different salads on the menu. I don't know which one to choose.",
            options: ['any', 'much', 'a lot of'],
            answer: 2,
            explanationVi: 'Câu khẳng định với danh từ số nhiều "salads" -> dùng "a lot of" (C).',
          },
        ],
      },
      {
        id: 'u05-rev-2',
        title: 'Review 2: Narrative Cloze — Pizza',
        titleVi: 'Ôn tập 2: Đọc điền từ đoạn văn về món Pizza',
        instruction:
          'Read the narrative about pizza and choose the best answer, A, B or C (Review Ex 7).',
        instructionVi: 'Đọc đoạn văn về món Pizza và chọn đáp án đúng nhất cho 10 chỗ trống.',
        bookRef: 'p.68, Review Ex 7',
        items: [
          {
            id: 'u05-rev-2-q1',
            type: 'mcq',
            prompt: '1. My ___ food is pizza.',
            options: ['best', 'lovely', 'favourite'],
            answer: 2,
            explanationVi: '"My favourite food" = món ăn yêu thích nhất của tôi (C).',
          },
          {
            id: 'u05-rev-2-q2',
            type: 'mcq',
            prompt: '2. I like ___ pizzas because they are very easy to prepare.',
            options: ['eating', 'eat', 'ate'],
            answer: 0,
            explanationVi: 'Sau "like" dùng V-ing -> "eating" (A).',
          },
          {
            id: 'u05-rev-2-q3',
            type: 'mcq',
            prompt: '3. If you want to ___ your own pizza, all you need to do is make the bread for the base.',
            options: ['get', 'have', 'make'],
            answer: 2,
            explanationVi: 'Tự làm bánh pizza -> "make your own pizza" (C).',
          },
          {
            id: 'u05-rev-2-q4',
            type: 'mcq',
            prompt: '4. You can ___ tomatoes and cheese ... on top.',
            options: ['mix', 'fold', 'add'],
            answer: 2,
            explanationVi: 'Thêm cà chua và phô mai lên trên đế bánh -> "add ... on top" (C).',
          },
          {
            id: 'u05-rev-2-q5',
            type: 'mcq',
            prompt: '5. ...and ___ other ingredients on top.',
            options: ['a lot', 'many', 'much'],
            answer: 1,
            explanationVi: '"Other ingredients" là số nhiều; "a lot" thiếu "of", "much" cho không đếm được -> chỉ có "many" đúng (B).',
          },
          {
            id: 'u05-rev-2-q6',
            type: 'mcq',
            prompt: '6. You then ___ it in the oven for 10 to 15 minutes until it is ready to eat.',
            options: ['cook', 'boil', 'fry'],
            answer: 0,
            explanationVi: 'Không thể luộc (boil) hay chiên (fry) trong lò nướng (oven) -> dùng "cook" (A).',
          },
          {
            id: 'u05-rev-2-q7',
            type: 'mcq',
            prompt: "7. If you don't feel like making pizza, you can buy ___ pizza from your local supermarket.",
            options: ['much', 'some', 'a'],
            answer: 2,
            explanationVi: '"Pizza" ở đây là một chiếc bánh đếm được số ít -> dùng "a pizza" (C).',
          },
          {
            id: 'u05-rev-2-q8',
            type: 'mcq',
            prompt: "8. Nowadays, ___ of people are so busy that they don't have time to cook at home.",
            options: ['much', 'a lot', 'many'],
            answer: 1,
            explanationVi: 'Cụm "a lot of people" (đã có chữ "of" ngay sau chỗ trống) -> "a lot" (B).',
          },
          {
            id: 'u05-rev-2-q9',
            type: 'mcq',
            prompt: '9. ...or they like to have a rest ___ the weekend.',
            options: ['at', 'in', 'for'],
            answer: 0,
            explanationVi: 'Cụm giới từ thời gian chuẩn: "at the weekend" (A).',
          },
          {
            id: 'u05-rev-2-q10',
            type: 'mcq',
            prompt: '10. ...they go ___ a take-away restaurant and buy a pizza that has already been made.',
            options: ['in', 'for', 'to'],
            answer: 2,
            explanationVi: 'Cụm động từ "go to a restaurant" -> "to" (C).',
          },
        ],
      },
      {
        id: 'u05-rev-3',
        title: 'Review 3: Sequencing an Arabian Cauliflower Recipe',
        titleVi: 'Ôn tập 3: Sắp xếp thứ tự 7 bước công thức súp lơ kiểu Ả Rập',
        instruction:
          'Match Steps 1–7 in the correct chronological order for making the Arabian cauliflower dish (Review Ex 8).',
        instructionVi:
          'Nối các bước từ Bước 1 đến Bước 7 theo đúng trình tự nấu món súp lơ kiểu Ả Rập (dựa vào các từ nối First, Next, While, Finally).',
        bookRef: 'p.69, Review Ex 8',
        items: [
          {
            id: 'u05-rev-3-q1',
            type: 'match',
            prompt: 'Put the 7 instructions (A–G) in the correct order from Step 1 to Step 7.',
            promptVi: 'Ghép đúng thứ tự từ Bước 1 đến Bước 7.',
            pairs: [
              {
                left: 'Step 1',
                right: 'First, take a large cauliflower and cut the leaves off so that you only have the white part.',
              },
              {
                left: 'Step 2',
                right: 'Next, take the cauliflower and place it in boiling water.',
              },
              {
                left: 'Step 3',
                right: 'While the cauliflower is boiling, chop some garlic.',
              },
              {
                left: 'Step 4',
                right: 'Next, add the garlic to some special mixture called tahini paste and some lemon juice.',
              },
              {
                left: 'Step 5',
                right: 'Mix the paste, the lemon juice and the garlic together.',
              },
              {
                left: 'Step 6',
                right: 'Add the mixture of paste, garlic and lemon juice to the cauliflower.',
              },
              {
                left: 'Step 7',
                right: 'Finally, cover the dish and put it in the fridge until you are ready to eat it.',
              },
            ],
            explanationVi:
              'Đáp án chính thức (p.69 Ex 8): 1D -> 2F -> 3A -> 4C -> 5E -> 6B -> 7G. Chú ý manh mối trình tự: "First" (1D), đặt vào nước sôi (2F), "While the cauliflower is boiling" (3A), thêm tỏi vào sốt tahini và nước chanh (4C), trộn hỗn hợp (5E), rưới hỗn hợp lên súp lơ (6B), và "Finally" (7G).',
          },
        ],
      },
      {
        id: 'u05-rev-4',
        title: 'Review 4: Sentence Building with Food Quantifiers',
        titleVi: 'Ôn tập 4: Sắp xếp câu chuẩn ngữ pháp Unit 5',
        instruction: 'Put the words in the correct order to make grammatical sentences about food.',
        instructionVi: 'Sắp xếp các từ cho sẵn thành câu hoàn chỉnh đúng ngữ pháp.',
        bookRef: 'Unit 5 Consolidation',
        items: [
          {
            id: 'u05-rev-4-q1',
            type: 'reorder',
            prompt: 'Build a polite request for water.',
            words: ['Can', 'I', 'have', 'some', 'water,', 'please?'],
            correctSentence: 'Can I have some water, please?',
            explanationVi: 'Câu yêu cầu lịch sự: Can I have + some + danh từ không đếm được + please?',
          },
          {
            id: 'u05-rev-4-q2',
            type: 'reorder',
            prompt: 'Build a question asking about the number of carrots.',
            words: ['How', 'many', 'carrots', 'do', 'we', 'need?'],
            correctSentence: 'How many carrots do we need?',
            explanationVi: 'Hỏi số lượng với danh từ đếm được số nhiều: How many + N(s) + do + S + V?',
          },
          {
            id: 'u05-rev-4-q3',
            type: 'reorder',
            prompt: 'Build a recipe instruction with a sequencer.',
            words: ['First,', 'chop', 'the', 'onions', 'into', 'small', 'pieces.'],
            correctSentence: 'First, chop the onions into small pieces.',
            explanationVi: 'Câu mệnh lệnh mô tả quy trình: Sequencer (First,) + V nguyên mẫu + tân ngữ.',
          },
        ],
      },
    ],
  },
};
