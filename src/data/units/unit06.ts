import type { UnitData } from '../../types/curriculum';

export const unit06: UnitData = {
  id: 'unit-06',
  number: 6,
  title: 'Transport and Places in Town',
  titleVi: 'Giao thông & Địa điểm trong Thành phố',
  bookPages: 'p.70–79',
  pdfPages: 'p.71–80',
  cefrLevel: 'A2–B1 (IELTS 3.5–4.5)',
  estimatedMinutes: 95,
  accentColor: 'violet',
  overviewVi:
    'Unit 6 mở rộng vốn từ vựng thiết yếu về các công trình biểu tượng, địa điểm công cộng trong thành phố, phương tiện giao thông, giới từ chỉ vị trí trên bản đồ và tính từ miêu tả đô thị. Trọng tâm ngữ pháp là So sánh hơn (Comparatives) và So sánh nhất (Superlatives) với đầy đủ quy tắc biến đổi chính tả và tính từ bất quy tắc. Bạn sẽ luyện chuyên sâu IELTS Reading (đọc hiểu biển báo, tin nhắn, email thực tế), Listening (điền thông tin số/mã bưu chính/đánh vần & dán nhãn bản đồ Map Labelling), Speaking (so sánh phương tiện & giới thiệu quê hương) và Writing (viết email tư vấn du lịch dài ~100 từ).',
  learningObjectives: [
    'Ghi nhớ và phân biệt chính xác từ vựng về công trình nổi tiếng, địa điểm trong thành phố, phương tiện giao thông, giới từ chỉ vị trí (opposite, between, next to) và tính từ miêu tả.',
    'Nắm chắc quy tắc thành lập So sánh hơn (-er / more + adj) và So sánh nhất (the + -est / the most + adj), bao gồm quy tắc gấp đôi phụ âm, đuôi -y và tính từ bất quy tắc (good, bad, far, much/many).',
    'Làm chuẩn dạng bài Reading đọc hiểu văn bản thực tế ngắn (biển báo, thông báo nhà ga, email, tin nhắn) mà không bị mắc bẫy từ khóa trùng lặp.',
    'Thành thạo Listening dạng điền thông tin cụ thể (đánh vần tên riêng, mã bưu chính, giờ giấc, giá vé) và dạng dán nhãn bản đồ (Map Labelling).',
    'Mở rộng câu trả lời Speaking về giao thông và quê hương bằng cấu trúc so sánh; viết email liền mạch ~100 từ tư vấn địa điểm tham quan và cách di chuyển (dùng if, so, because, after that).',
  ],

  leadIn: {
    warmUpQuestionEn:
      'What are the most famous buildings or monuments in your city, and what is the best way to travel around your town?',
    warmUpQuestionVi:
      'Những công trình hoặc tượng đài nổi tiếng nhất ở thành phố bạn là gì, và cách tốt nhất để di chuyển quanh thành phố là gì?',
    discussionPoints: [
      'Can you name famous landmarks around the world such as Sydney Harbour Bridge, Bird’s Nest Stadium, the Statue of Liberty, Neuschwanstein Castle, or the Leaning Tower of Pisa?',
      'Which places in your town do you visit most often (shopping centre, library, sports centre, park, cafe)?',
      'Is public transport (buses, trains, the underground) faster or cheaper than driving a car where you live?',
      'What makes a city enjoyable for both local residents and tourists?',
    ],
    vocab: [
      {
        id: 'u06-v-01',
        word: 'bridge',
        phonetic: '/brɪdʒ/',
        partOfSpeech: 'n.',
        meaningEn: 'a structure built over a river, road, or railway so people or vehicles can cross',
        meaningVi: 'cây cầu',
        example: 'Sydney Harbour Bridge is one of the most famous landmarks in Australia.',
        exampleVi: 'Cầu cảng Sydney là một trong những biểu tượng nổi tiếng nhất nước Úc.',
        collocation: 'cross a bridge / famous bridge',
        category: 'Landmarks & Buildings',
      },
      {
        id: 'u06-v-02',
        word: 'stadium',
        phonetic: '/ˈsteɪ.di.əm/',
        partOfSpeech: 'n.',
        meaningEn: 'a large sports ground surrounded by rows of seats for spectators',
        meaningVi: 'sân vận động',
        example: 'The Bird’s Nest Stadium in Beijing is famous for its modern design.',
        exampleVi: 'Sân vận động Tổ Chim ở Bắc Kinh nổi tiếng với thiết kế hiện đại.',
        collocation: 'football stadium / national stadium',
        category: 'Landmarks & Buildings',
      },
      {
        id: 'u06-v-03',
        word: 'statue',
        phonetic: '/ˈstætʃ.uː/',
        partOfSpeech: 'n.',
        meaningEn: 'a figure of a person or animal made from stone, metal, or wood',
        meaningVi: 'bức tượng, tượng đài',
        example: 'Millions of tourists visit the Statue of Liberty in New York every year.',
        exampleVi: 'Hàng triệu du khách đến thăm Tượng Nữ thần Tự do ở New York mỗi năm.',
        collocation: 'a famous statue / bronze statue',
        category: 'Landmarks & Buildings',
      },
      {
        id: 'u06-v-04',
        word: 'castle',
        phonetic: '/ˈkɑː.səl/',
        partOfSpeech: 'n.',
        meaningEn: 'a large strong historic building with thick walls and towers',
        meaningVi: 'lâu đài',
        example: 'We visited the museum and the old castle on our sightseeing bus tour.',
        exampleVi: 'Chúng tôi đã thăm bảo tàng và lâu đài cổ trên chuyến xe buýt tham quan.',
        collocation: 'historic castle / visit a castle',
        category: 'Landmarks & Buildings',
      },
      {
        id: 'u06-v-05',
        word: 'tower',
        phonetic: '/taʊər/',
        partOfSpeech: 'n.',
        meaningEn: 'a tall, narrow building or part of a building',
        meaningVi: 'tòa tháp',
        example: 'The Leaning Tower of Pisa in Italy attracts visitors from all over the world.',
        exampleVi: 'Tháp nghiêng Pisa ở Ý thu hút du khách từ khắp nơi trên thế giới.',
        collocation: 'clock tower / tall tower',
        category: 'Landmarks & Buildings',
      },
      {
        id: 'u06-v-06',
        word: 'square',
        phonetic: '/skweər/',
        partOfSpeech: 'n.',
        meaningEn: 'an open, usually four-sided public space surrounded by buildings in a town',
        meaningVi: 'quảng trường',
        example: 'The main square is older than any other part of the town.',
        exampleVi: 'Quảng trường chính cổ kính hơn bất kỳ khu vực nào khác trong thị trấn.',
        collocation: 'main square / town square',
        category: 'Places in Town',
      },
      {
        id: 'u06-v-07',
        word: 'department store',
        phonetic: '/dɪˈpɑːt.mənt stɔːr/',
        partOfSpeech: 'n. phr.',
        meaningEn: 'a large shop divided into separate sections selling many different kinds of goods',
        meaningVi: 'cửa hàng bách hóa lớn',
        example: 'You can buy gifts, kitchenware, and furniture at Green’s department store.',
        exampleVi: 'Bạn có thể mua quà tặng, đồ nhà bếp và nội thất tại cửa hàng bách hóa Green.',
        collocation: 'a large department store',
        category: 'Places in Town',
      },
      {
        id: 'u06-v-08',
        word: 'shopping centre',
        phonetic: '/ˈʃɒp.ɪŋ ˌsen.tər/',
        partOfSpeech: 'n. phr.',
        meaningEn: 'a large building or area containing many shops, restaurants, and sometimes a cinema',
        meaningVi: 'trung tâm thương mại',
        example: 'Northfields’ Shopping Centre is open seven days a week with late-night shopping on Thursday.',
        exampleVi: 'Trung tâm thương mại Northfields mở cửa 7 ngày trong tuần với buổi mua sắm tối muộn vào thứ Năm.',
        collocation: 'new shopping centre / indoor shopping centre',
        category: 'Places in Town',
      },
      {
        id: 'u06-v-09',
        word: 'post office',
        phonetic: '/ˈpəʊst ˌɒf.ɪs/',
        partOfSpeech: 'n. phr.',
        meaningEn: 'a place where you can buy stamps and send letters or parcels',
        meaningVi: 'bưu điện',
        example: 'You can go to the post office to send a parcel to another city.',
        exampleVi: 'Bạn có thể đến bưu điện để gửi bưu kiện sang thành phố khác.',
        collocation: 'send a parcel at the post office',
        category: 'Places in Town',
      },
      {
        id: 'u06-v-10',
        word: 'police station',
        phonetic: '/pəˈliːs ˌsteɪ.ʃən/',
        partOfSpeech: 'n. phr.',
        meaningEn: 'the local office of the police force in a town or city area',
        meaningVi: 'đồn cảnh sát',
        example: 'If you lose your passport in town, report it at the nearest police station.',
        exampleVi: 'Nếu bạn làm mất hộ chiếu trong thành phố, hãy trình báo tại đồn cảnh sát gần nhất.',
        collocation: 'local police station',
        category: 'Places in Town',
      },
      {
        id: 'u06-v-11',
        word: 'library',
        phonetic: '/ˈlaɪ.brər.i/',
        partOfSpeech: 'n.',
        meaningEn: 'a building where books and other materials are kept for people to read or borrow',
        meaningVi: 'thư viện',
        example: 'Manchester’s Chetham’s Library is the oldest public library in the English-speaking world.',
        exampleVi: 'Thư viện Chetham ở Manchester là thư viện công cộng lâu đời nhất trong thế giới nói tiếng Anh.',
        collocation: 'public library / borrow a book from the library',
        category: 'Places in Town',
      },
      {
        id: 'u06-v-12',
        word: 'sports centre',
        phonetic: '/ˈspɔːts ˌsen.tər/',
        partOfSpeech: 'n. phr.',
        meaningEn: 'a building where people can do different indoor sports and exercise',
        meaningVi: 'trung tâm thể thao',
        example: 'The sports centre is right behind the hotel, so guests can exercise easily.',
        exampleVi: 'Trung tâm thể thao nằm ngay phía sau khách sạn nên khách có thể tập thể dục dễ dàng.',
        collocation: 'local sports centre',
        category: 'Places in Town',
      },
      {
        id: 'u06-v-13',
        word: 'car park',
        phonetic: '/ˈkɑː pɑːk/',
        partOfSpeech: 'n. phr.',
        meaningEn: 'an area or building where people can leave their cars',
        meaningVi: 'bãi đỗ xe ô tô',
        example: 'Parking in the supermarket car park is free for customers for two hours.',
        exampleVi: 'Đỗ xe tại bãi đỗ xe siêu thị miễn phí trong hai giờ cho khách hàng.',
        collocation: 'free car park / car park entrance',
        category: 'Places in Town',
      },
      {
        id: 'u06-v-14',
        word: 'museum',
        phonetic: '/mjuːˈziː.əm/',
        partOfSpeech: 'n.',
        meaningEn: 'a building where objects of historical, scientific, or artistic interest are shown',
        meaningVi: 'bảo tàng',
        example: 'The Deutsches Museum in Munich is one of the largest science museums in Europe.',
        exampleVi: 'Bảo tàng Deutsches ở Munich là một trong những bảo tàng khoa học lớn nhất châu Âu.',
        collocation: 'science museum / visit a museum',
        category: 'Places in Town',
      },
      {
        id: 'u06-v-15',
        word: 'theatre',
        phonetic: '/ˈθɪə.tər/',
        partOfSpeech: 'n.',
        meaningEn: 'a building with a stage where plays, musicals, or live shows are performed',
        meaningVi: 'nhà hát',
        example: 'Alice is going to the theatre tonight, and Tim offered to drive her there.',
        exampleVi: 'Alice sẽ đi nhà hát tối nay và Tim đã ngỏ ý chở cô ấy đến đó.',
        collocation: 'go to the theatre',
        category: 'Places in Town',
      },
      {
        id: 'u06-v-16',
        word: 'the underground',
        phonetic: '/ði ˌʌn.dəˈɡraʊnd/',
        partOfSpeech: 'n.',
        meaningEn: 'a railway system in a city that runs mainly in tunnels beneath the ground',
        meaningVi: 'tàu điện ngầm',
        example: 'The underground is a bit more expensive than the bus, but it is much faster.',
        exampleVi: 'Tàu điện ngầm đắt hơn xe buýt một chút nhưng nhanh hơn rất nhiều.',
        collocation: 'take / use the underground',
        category: 'Transport & Travel',
      },
      {
        id: 'u06-v-17',
        word: 'coach',
        phonetic: '/kəʊtʃ/',
        partOfSpeech: 'n.',
        meaningEn: 'a comfortable bus used for long-distance journeys between cities',
        meaningVi: 'xe khách đường dài',
        example: 'Travelling between cities by coach is usually cheaper than taking the train.',
        exampleVi: 'Đi lại giữa các thành phố bằng xe khách thường rẻ hơn đi tàu hỏa.',
        collocation: 'travel by coach / coach station',
        category: 'Transport & Travel',
      },
      {
        id: 'u06-v-18',
        word: 'motorway',
        phonetic: '/ˈməʊ.tə.weɪ/',
        partOfSpeech: 'n.',
        meaningEn: 'a wide road built for fast traffic travelling long distances',
        meaningVi: 'đường cao tốc',
        example: 'Traffic moves very fast on the motorway, so drivers must follow all road signs.',
        exampleVi: 'Xe cộ di chuyển rất nhanh trên đường cao tốc, vì vậy tài xế phải tuân thủ mọi biển báo.',
        collocation: 'drive on the motorway',
        category: 'Transport & Travel',
      },
      {
        id: 'u06-v-19',
        word: 'platform',
        phonetic: '/ˈplæt.fɔːm/',
        partOfSpeech: 'n.',
        meaningEn: 'the raised area beside a railway track where passengers get on and off trains',
        meaningVi: 'sân ga (để lên/xuống tàu)',
        example: 'Please wait behind the yellow line on the platform until the train stops.',
        exampleVi: 'Vui lòng chờ sau vạch vàng trên sân ga cho đến khi tàu dừng hẳn.',
        collocation: 'train platform / wait on the platform',
        category: 'Transport & Travel',
      },
      {
        id: 'u06-v-20',
        word: 'motorbike',
        phonetic: '/ˈməʊ.tə.baɪk/',
        partOfSpeech: 'n.',
        meaningEn: 'a two-wheeled vehicle powered by an engine',
        meaningVi: 'xe máy, mô tô',
        example: 'Cars are noisy in the city centre, but motorbikes are even noisier.',
        exampleVi: 'Ô tô ở trung tâm thành phố đã ồn, nhưng xe máy còn ồn hơn nữa.',
        collocation: 'ride a motorbike',
        category: 'Transport & Travel',
      },
      {
        id: 'u06-v-21',
        word: 'flight',
        phonetic: '/flaɪt/',
        partOfSpeech: 'n.',
        meaningEn: 'a journey made by aircraft from one place to another',
        meaningVi: 'chuyến bay',
        example: 'Let’s book our flight soon before the ticket prices get too expensive.',
        exampleVi: 'Hãy đặt chuyến bay sớm trước khi giá vé trở nên quá đắt.',
        collocation: 'book a flight / enjoy the flight',
        category: 'Transport & Travel',
      },
      {
        id: 'u06-v-22',
        word: 'delayed',
        phonetic: '/dɪˈleɪd/',
        partOfSpeech: 'adj.',
        meaningEn: 'happening later than expected or planned',
        meaningVi: 'bị trễ, bị hoãn',
        example: 'Trains travelling north out of this station are delayed because of heavy snow.',
        exampleVi: 'Các chuyến tàu đi về phía bắc rời ga này đang bị trễ do tuyết rơi dày.',
        collocation: 'be delayed because of weather',
        category: 'Transport & Travel',
      },
      {
        id: 'u06-v-23',
        word: 'sightseeing',
        phonetic: '/ˈsaɪtˌsiː.ɪŋ/',
        partOfSpeech: 'n. (U)',
        meaningEn: 'the activity of visiting interesting and famous places as a tourist',
        meaningVi: 'việc tham quan, ngắm cảnh',
        example: 'I went sightseeing around the city today on an open-top bus.',
        exampleVi: 'Hôm nay tôi đã đi ngắm cảnh quanh thành phố trên xe buýt mui trần.',
        collocation: 'go sightseeing / sightseeing trip',
        category: 'Transport & Travel',
      },
      {
        id: 'u06-v-24',
        word: 'modern',
        phonetic: '/ˈmɒd.ən/',
        partOfSpeech: 'adj.',
        meaningEn: 'designed and made using the most recent ideas, styles, and materials',
        meaningVi: 'hiện đại',
        example: 'The new library looks very modern—the building is made of glass.',
        exampleVi: 'Thư viện mới trông rất hiện đại — tòa nhà được làm bằng kính.',
        collocation: 'modern architecture / modern building',
        category: 'City & Travel Adjectives',
      },
      {
        id: 'u06-v-25',
        word: 'comfortable',
        phonetic: '/ˈkʌmf.tə.bəl/',
        partOfSpeech: 'adj.',
        meaningEn: 'giving a pleasant feeling of physical relaxation',
        meaningVi: 'thoải mái, êm ái',
        example: 'I did not enjoy the flight because my seat was not at all comfortable.',
        exampleVi: 'Tôi không thích chuyến bay đó vì ghế ngồi hoàn toàn không thoải mái chút nào.',
        collocation: 'comfortable seat / more comfortable',
        category: 'City & Travel Adjectives',
      },
      {
        id: 'u06-v-26',
        word: 'crowded',
        phonetic: '/ˈkraʊ.dɪd/',
        partOfSpeech: 'adj.',
        meaningEn: 'full of people, leaving very little space to move',
        meaningVi: 'đông đúc, chật kín người',
        example: 'Trains are much more crowded during the morning rush hour.',
        exampleVi: 'Tàu hỏa đông đúc hơn rất nhiều vào giờ cao điểm buổi sáng.',
        collocation: 'crowded train / crowded streets',
        category: 'City & Travel Adjectives',
      },
    ],
    exercises: [
      {
        id: 'u06-ex-leadin-1',
        title: 'Famous Landmarks & Countries',
        titleVi: 'Công trình nổi tiếng thế giới & Quốc gia (Lead-in Ex 1–2)',
        instruction:
          'Match each famous landmark with its building type and country of origin.',
        instructionVi:
          'Nối các công trình biểu tượng trong bài Lead-in với đúng loại công trình và quốc gia.',
        bookRef: 'p.70, Ex 1–2',
        items: [
          {
            id: 'u06-ex-leadin-1-q1',
            type: 'match',
            prompt: 'Match the 5 famous landmarks from Exercise 2 with their countries.',
            promptVi: 'Nối 5 địa danh nổi tiếng với đúng quốc gia của chúng.',
            pairs: [
              { left: 'Sydney Harbour Bridge (bridge)', right: 'Australia' },
              { left: "Bird's Nest Stadium (stadium)", right: 'China' },
              { left: 'Statue of Liberty (statue)', right: 'USA' },
              { left: 'Neuschwanstein Castle (castle)', right: 'Germany' },
              { left: 'Leaning Tower of Pisa (tower)', right: 'Italy' },
            ],
            explanationVi:
              'Theo đáp án sách (p.70 Ex 1–2): 1 Sydney Harbour Bridge (Úc), 2 Bird’s Nest Stadium (Trung Quốc), 3 Statue of Liberty (Mỹ), 4 Neuschwanstein Castle (Đức), 5 Leaning Tower of Pisa (Ý).',
          },
        ],
      },
      {
        id: 'u06-ex-leadin-2',
        title: 'Places in a City vs. Travel & Transport',
        titleVi: 'Phân loại: Địa điểm trong thành phố & Giao thông (Ex 4–5)',
        instruction:
          'Decide which vocabulary group each set of words belongs to (p.71, Ex 4–5).',
        instructionVi:
          'Xác định nhóm từ vựng đúng theo bảng bài tập 4–5 trang 71.',
        bookRef: 'p.71, Ex 4–5',
        items: [
          {
            id: 'u06-ex-leadin-2-q1',
            type: 'mcq',
            prompt: 'Which word from Exercise 4 can be placed in BOTH "Places in a city" and "Travel and transport"?',
            promptVi: 'Từ nào trong bài 4 có thể xếp vào CẢ HAI cột "Places in a city" và "Travel and transport"?',
            options: ['car park', 'post office', 'library', 'motorbike'],
            answer: 0,
            explanationVi:
              'Theo đáp án Ex 4: "car park" (bãi đỗ xe) vừa là một địa điểm trong thành phố vừa liên quan trực tiếp đến việc di chuyển/đỗ xe.',
          },
          {
            id: 'u06-ex-leadin-2-q2',
            type: 'mcq',
            prompt: 'Which group contains ONLY "Travel and transport" words from Exercises 4–5?',
            promptVi: 'Nhóm nào CHỈ gồm từ vựng thuộc chủ đề "Travel and transport"?',
            options: [
              'coach, platform, motorway, the underground, flight',
              'square, department store, platform, theatre',
              'motorbike, police station, ticket, boat trip',
              'supermarket, bicycle, bus, parking',
            ],
            answer: 0,
            explanationVi:
              'Coach (xe khách), platform (sân ga), motorway (đường cao tốc), the underground (tàu điện ngầm) và flight (chuyến bay) đều thuộc nhóm Travel and transport.',
          },
          {
            id: 'u06-ex-leadin-2-q3',
            type: 'mcq',
            prompt: 'Which group contains ONLY "Places in a city" from Exercises 4–5?',
            promptVi: 'Nhóm nào CHỈ gồm từ vựng "Places in a city"?',
            options: [
              'post office, library, sports centre, museum, theatre',
              'department store, motorway, square, cafe',
              'park, station, coach, town centre',
              'castle, restaurant, ticket, shopping centre',
            ],
            answer: 0,
            explanationVi:
              'Post office, library, sports centre, museum và theatre đều là các địa điểm công cộng trong thành phố.',
          },
        ],
      },
      {
        id: 'u06-ex-leadin-3',
        title: 'Word Associations: Places & Transport',
        titleVi: 'Nhận diện địa điểm & phương tiện qua cụm từ liên quan',
        instruction:
          'Match each place or transport mode in the box to its set of 4 related words (Review Ex 2, p.77).',
        instructionVi:
          'Nối mỗi địa điểm/phương tiện với nhóm 4 từ gợi ý liên quan đến nó (Bài 2 trang 77).',
        bookRef: 'p.77, Review Ex 2',
        items: [
          {
            id: 'u06-ex-leadin-3-q1',
            type: 'match',
            prompt: 'Match each set of four related words with the correct place or transport word.',
            promptVi: 'Nối 7 nhóm từ khóa với đúng địa điểm/phương tiện tương ứng.',
            pairs: [
              { left: 'seat • ticket • platform • travel', right: 'train' },
              { left: 'lift • floor • clothes • toys', right: 'department store' },
              { left: 'cars • road • sign • fast', right: 'motorway' },
              { left: 'coffee • snack • talk • table', right: 'cafe' },
              { left: 'houses • cars • bikes • neighbours', right: 'street' },
              { left: 'history • visitors • building • museum', right: 'castle' },
              { left: 'flight • plane • passenger • pilot', right: 'airport' },
            ],
            explanationVi:
              'Đáp án chính thức (p.77 Ex 2): 1 train, 2 department store, 3 motorway, 4 cafe, 5 street, 6 castle, 7 airport.',
          },
        ],
      },
    ],
  },

  grammar: {
    points: [
      {
        id: 'u06-gram-1',
        title: 'Comparative Adjectives (So sánh hơn)',
        titleVi: 'Tính từ so sánh hơn (Comparatives)',
        summaryVi:
          'Ta dùng tính từ so sánh hơn (+ than) để so sánh 2 người, 2 địa điểm hoặc 2 phương tiện giao thông với nhau. Cách chia phụ thuộc vào số âm tiết và quy tắc chính tả của tính từ.',
        formula: [
          '1 âm tiết: adj + -er + than (smaller than, quicker than, safer than)',
          '1 âm tiết tận cùng Phụ âm – Nguyên âm – Phụ âm (CVC): gấp đôi phụ âm cuối + -er (bigger, hotter, thinner, sadder)',
          '2 âm tiết tận cùng -y: đổi -y thành -ier (easier, happier, busier, friendlier, prettier, noisier)',
          '2 âm tiết trở lên (không tận cùng -y): more + adj + than (more expensive than, more modern than)',
          'Bất quy tắc: good -> better | bad -> worse | far -> further | much/many -> more',
        ],
        usage: [
          {
            rule: 'Add -er (or -r if ending in -e) to most one-syllable adjectives.',
            ruleVi: 'Thêm -er (hoặc -r nếu đã tận cùng bằng -e như safe -> safer, large -> larger) cho hầu hết tính từ 1 âm tiết.',
            example: 'Trains are safer and faster than cars.',
            exampleVi: 'Tàu hỏa an toàn hơn và nhanh hơn ô tô.',
          },
          {
            rule: 'Double the final consonant for one-syllable CVC adjectives (big, hot, thin, sad).',
            ruleVi: 'Gấp đôi phụ âm cuối với tính từ 1 âm tiết có kết cấu Phụ âm – Nguyên âm – Phụ âm.',
            example: 'The Englischer Garten is bigger than Central Park in New York.',
            exampleVi: 'Công viên Englischer Garten lớn hơn Công viên Trung tâm ở New York.',
          },
          {
            rule: 'Use "more + adjective" for longer adjectives (2+ syllables like expensive, comfortable, interesting, crowded, modern).',
            ruleVi: 'Dùng "more + tính từ" cho tính từ dài từ 2 âm tiết trở lên (trừ đuôi -y).',
            example: 'The underground is more expensive than the bus, but much faster.',
            exampleVi: 'Tàu điện ngầm đắt hơn xe buýt, nhưng nhanh hơn nhiều.',
          },
        ],
        commonMistakes: [
          {
            wrong: 'My old house was more bigger than my new house.',
            right: 'My old house was bigger than my new house.',
            whyVi: 'Tuyệt đối KHÔNG dùng đồng thời cả "more" và đuôi "-er" cho cùng một tính từ.',
          },
          {
            wrong: 'The traffic is badder in the city than in the countryside.',
            right: 'The traffic is worse in the city than in the countryside.',
            whyVi: '"Bad" là tính từ bất quy tắc -> dạng so sánh hơn là "worse" (không phải badder).',
          },
        ],
      },
      {
        id: 'u06-gram-2',
        title: 'Superlative Adjectives (So sánh nhất)',
        titleVi: 'Tính từ so sánh nhất (Superlatives)',
        summaryVi:
          'Ta dùng tính từ so sánh nhất để nói một đối tượng nổi bật nhất trong một nhóm từ 3 đối tượng trở lên (ví dụ: thành phố lớn nhất, thư viện cổ nhất, phương tiện tốt nhất). Luôn nhớ đặt mạo từ "the" trước dạng so sánh nhất!',
        formula: [
          '1 âm tiết: the + adj + -est (the smallest, the oldest, the largest)',
          '1 âm tiết (CVC): the + gấp đôi phụ âm cuối + -est (the biggest, the hottest, the thinnest)',
          '2 âm tiết tận cùng -y: the + adj (-y -> -iest) (the easiest, the busiest, the friendliest)',
          '2 âm tiết trở lên: the most + adj (the most expensive, the most famous, the most interesting)',
          'Bất quy tắc: good -> the best | bad -> the worst | far -> the furthest | much/many -> the most',
        ],
        usage: [
          {
            rule: 'Always put "the" (or a possessive like "the UK’s") before a superlative adjective.',
            ruleVi: 'Luôn đặt "the" (hoặc sở hữu cách như "the UK’s") trước tính từ so sánh nhất.',
            example: 'Manchester Piccadilly is one of the busiest train stations in England.',
            exampleVi: 'Ga Manchester Piccadilly là một trong những nhà ga đông đúc nhất ở Anh.',
          },
          {
            rule: 'Use "one of the + superlative + plural noun" to say something is among the top group.',
            ruleVi: 'Cấu trúc ăn điểm IELTS: "one of the + so sánh nhất + danh từ số nhiều" (một trong những ... nhất).',
            example: 'London is one of the most famous cities in the world.',
            exampleVi: 'London là một trong những thành phố nổi tiếng nhất thế giới.',
          },
        ],
        table: {
          headers: ['Rule / Type', 'Base Adjective', 'Comparative', 'Superlative'],
          rows: [
            ['One syllable (+er / +est)', 'small / quick / old', 'smaller / quicker / older', 'the smallest / quickest / oldest'],
            ['One syllable CVC (double)', 'big / hot / thin / sad', 'bigger / hotter / thinner / sadder', 'the biggest / hottest / thinnest / saddest'],
            ['Two syllables + -y (+ier / +iest)', 'easy / busy / friendly', 'easier / busier / friendlier', 'the easiest / busiest / friendliest'],
            ['Two or more syllables', 'expensive / famous / interesting', 'more expensive / more famous / more interesting', 'the most expensive / famous / interesting'],
            ['Irregular', 'good / bad / far / much, many', 'better / worse / further / more', 'the best / worst / furthest / most'],
          ],
        },
        commonMistakes: [
          {
            wrong: 'It is one of largest museum in Europe.',
            right: 'It is one of the largest museums in Europe.',
            whyVi: 'Thiếu mạo từ "the" trước so sánh nhất "largest", và sau "one of the..." danh từ phải ở dạng số nhiều ("museums").',
          },
          {
            wrong: 'Recently, Manchester was voted the better UK city to live in.',
            right: 'Recently, Manchester was voted the best UK city to live in.',
            whyVi: 'Khi so sánh tất cả các thành phố ở Anh (từ 3 trở lên), dùng so sánh nhất "the best", không dùng "the better".',
          },
        ],
        proTipVi:
          'Mẹo phân biệt nhanh trong bài thi: Thấy có chữ "than" -> chọn So sánh hơn (-er / more). Thấy có "the", "one of the", "in the world / in England / in town" -> chọn So sánh nhất (-est / the most).',
      },
      {
        id: 'u06-gram-3',
        title: 'Prepositions of Place for Maps & Directions',
        titleVi: 'Giới từ chỉ vị trí trên bản đồ (Map Labelling)',
        summaryVi:
          'Khi làm bài Listening Map Labelling (như sơ đồ trung tâm thương mại Northfields) hoặc chỉ đường trong thành phố, bạn cần nắm vững 8 cụm giới từ chỉ vị trí chính xác.',
        formula: [
          'opposite + N (đối diện bên kia đường/hành lang)',
          'next to + N (ngay bên cạnh)',
          'between A and B (nằm giữa A và B)',
          'on the left of / on the right of + N (ở bên trái / bên phải của...)',
          'in front of / behind + N (phía trước / phía sau) | across the road from (bên kia đường đối diện)',
        ],
        usage: [
          {
            rule: 'Use "between A and B" when a place sits right in the middle of two other places.',
            ruleVi: 'Dùng "between A and B" khi một cửa hàng/địa điểm nằm kẹp giữa hai địa điểm khác.',
            example: 'The pharmacy is between the clothes shop and the cafe.',
            exampleVi: 'Hiệu thuốc nằm giữa cửa hàng quần áo và quán cà phê.',
          },
          {
            rule: 'Use "opposite" for places facing each other across a corridor or street.',
            ruleVi: 'Dùng "opposite" cho hai địa điểm đối mặt nhau qua hành lang hoặc con đường.',
            example: 'The sports shop is on the ground floor, opposite the cafe.',
            exampleVi: 'Cửa hàng thể thao ở tầng trệt, đối diện quán cà phê.',
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'u06-ex-gram-1',
        title: 'Forming Comparatives & Superlatives',
        titleVi: 'Chuyển đổi tính từ sang So sánh hơn & So sánh nhất (Ex 13)',
        instruction:
          'Write the correct comparative or superlative form of the adjectives from Exercise 13 (p.74).',
        instructionVi:
          'Viết đúng dạng so sánh hơn hoặc so sánh nhất của 8 tính từ trong bài 13 trang 74.',
        bookRef: 'p.74, Ex 13',
        items: [
          {
            id: 'u06-ex-gram-1-q1',
            type: 'fill',
            prompt: 'tall -> comparative: ___ (e.g. This tower is ___ than that building.)',
            acceptedAnswers: ['taller'],
            hint: '1 âm tiết -> thêm -er',
            explanationVi: 'Tall (1 âm tiết) -> taller / tallest.',
          },
          {
            id: 'u06-ex-gram-1-q2',
            type: 'fill',
            prompt: 'famous -> superlative: ___ (e.g. It is ___ castle in the country.)',
            acceptedAnswers: ['the most famous', 'most famous'],
            hint: '2 âm tiết -> the most + adj',
            explanationVi: 'Famous (tính từ dài 2 âm tiết) -> more famous / the most famous.',
          },
          {
            id: 'u06-ex-gram-1-q3',
            type: 'fill',
            prompt: 'hot -> comparative: ___ (remember CVC doubling!)',
            acceptedAnswers: ['hotter'],
            hint: 'Gấp đôi chữ t + er',
            explanationVi: 'Hot kết thúc bằng phụ âm – nguyên âm – phụ âm (h-o-t) -> gấp đôi "t": hotter / hottest.',
          },
          {
            id: 'u06-ex-gram-1-q4',
            type: 'fill',
            prompt: 'busy -> superlative: ___ (without "the", or with "the")',
            acceptedAnswers: ['busiest', 'the busiest'],
            hint: 'Đổi y -> iest',
            explanationVi: 'Busy (2 âm tiết tận cùng -y) -> đổi y thành i: busier / (the) busiest.',
          },
          {
            id: 'u06-ex-gram-1-q5',
            type: 'fill',
            prompt: 'interesting -> comparative: ___',
            acceptedAnswers: ['more interesting'],
            hint: '3 âm tiết -> more + adj',
            explanationVi: 'Interesting (tính từ dài) -> more interesting / the most interesting.',
          },
          {
            id: 'u06-ex-gram-1-q6',
            type: 'fill',
            prompt: 'friendly -> comparative: ___',
            acceptedAnswers: ['friendlier', 'more friendly'],
            hint: '2 âm tiết tận cùng -y -> -ier',
            explanationVi: 'Theo đáp án sách (Ex 13): friendly -> friendlier / friendliest (cũng có thể dùng more friendly).',
          },
          {
            id: 'u06-ex-gram-1-q7',
            type: 'fill',
            prompt: 'old -> superlative: ___ (e.g. the ___ part of town)',
            acceptedAnswers: ['oldest', 'the oldest'],
            explanationVi: 'Old (1 âm tiết) -> older / (the) oldest.',
          },
          {
            id: 'u06-ex-gram-1-q8',
            type: 'fill',
            prompt: 'thin -> comparative: ___ (remember CVC doubling!)',
            acceptedAnswers: ['thinner'],
            hint: 'Gấp đôi chữ n + er',
            explanationVi: 'Thin (1 âm tiết CVC) -> gấp đôi "n": thinner / thinnest.',
          },
        ],
      },
      {
        id: 'u06-ex-gram-2',
        title: 'Facts About Manchester: Comparatives vs. Superlatives',
        titleVi: '10 sự thật về thành phố Manchester (Ex 14)',
        instruction:
          'Read the sentences about Manchester and choose the correct form of the adjective (p.75, Ex 14).',
        instructionVi:
          'Đọc 10 câu sự thật về Manchester và chọn đúng dạng tính từ so sánh.',
        bookRef: 'p.75, Ex 14',
        items: [
          {
            id: 'u06-ex-gram-2-q1',
            type: 'mcq',
            prompt: "1. Manchester is in the north of England and is the UK's fifth ___ city.",
            options: ['largest', 'larger'],
            answer: 0,
            explanationVi: 'Số thứ tự + so sánh nhất ("the UK\'s fifth largest city" = thành phố lớn thứ 5 của Vương quốc Anh) -> largest.',
          },
          {
            id: 'u06-ex-gram-2-q2',
            type: 'mcq',
            prompt: '2. Manchester has ___ students than any other city in the world.',
            options: ['most', 'more'],
            answer: 1,
            explanationVi: 'Có từ "than" (so sánh hơn) -> dùng "more" (more students than...).',
          },
          {
            id: 'u06-ex-gram-2-q3',
            type: 'mcq',
            prompt: "3. Manchester's Chetham's Library is the ___ public library in the English-speaking world.",
            options: ['old', 'oldest'],
            answer: 1,
            explanationVi: 'Có "the ... in the English-speaking world" -> dùng so sánh nhất "oldest".',
          },
          {
            id: 'u06-ex-gram-2-q4',
            type: 'mcq',
            prompt: '4. ___ languages are spoken in Manchester than any other city in Western Europe.',
            options: ['Many', 'More'],
            answer: 1,
            explanationVi: 'Có "than any other city" -> dùng so sánh hơn "More".',
          },
          {
            id: 'u06-ex-gram-2-q5',
            type: 'mcq',
            prompt: "5. The world's ___ passenger train station was built in Manchester in 1830.",
            options: ['first', 'last'],
            answer: 0,
            explanationVi: 'Sự thật lịch sử (1830): nhà ga tàu chở khách ĐẦU TIÊN trên thế giới ("first") được xây ở Manchester.',
          },
          {
            id: 'u06-ex-gram-2-q6',
            type: 'mcq',
            prompt: '6. Recently, Manchester was voted the ___ UK city to live in.',
            options: ['better', 'best'],
            answer: 1,
            explanationVi: 'So sánh nhất giữa tất cả thành phố Anh -> "the best".',
          },
          {
            id: 'u06-ex-gram-2-q7',
            type: 'mcq',
            prompt: '7. Manchester airport is ___ than Birmingham airport.',
            options: ['larger', 'largest'],
            answer: 0,
            explanationVi: 'So sánh 2 sân bay có "than" -> dùng so sánh hơn "larger".',
          },
          {
            id: 'u06-ex-gram-2-q8',
            type: 'mcq',
            prompt: '8. Manchester United is the ___ successful football club in England with 20 league titles.',
            options: ['more', 'most'],
            answer: 1,
            explanationVi: 'Có "the ... in England" với tính từ dài "successful" -> dùng "most".',
          },
          {
            id: 'u06-ex-gram-2-q9',
            type: 'mcq',
            prompt: '9. Manchester Piccadilly is one of the ___ train stations in England.',
            options: ['busy', 'busiest'],
            answer: 1,
            explanationVi: 'Cấu trúc "one of the + so sánh nhất + danh từ số nhiều" -> "busiest".',
          },
          {
            id: 'u06-ex-gram-2-q10',
            type: 'mcq',
            prompt: '10. ___ than 20 Nobel prize winners have come from Manchester.',
            options: ['More', 'Most'],
            answer: 0,
            explanationVi: 'Cụm cố định "More than + con số" = hơn 20 người đoạt giải Nobel -> "More".',
          },
        ],
      },
      {
        id: 'u06-ex-gram-3',
        title: 'Comparative Transformations in Sentences',
        titleVi: 'Chia tính từ so sánh hơn trong câu (Review Ex 7)',
        instruction:
          'Complete each sentence with the correct comparative form of the adjective in brackets (p.78, Review Ex 7).',
        instructionVi:
          'Điền dạng so sánh hơn chính xác của tính từ trong ngoặc (Bài 7 trang 78).',
        bookRef: 'p.78, Review Ex 7',
        items: [
          {
            id: 'u06-ex-gram-3-q1',
            type: 'fill',
            prompt: '1. I think trains are ___ (safe) than cars.',
            acceptedAnswers: ['safer'],
            explanationVi: '"Safe" tận cùng bằng -e -> chỉ cần thêm -r thành "safer" (câu gốc cũng có faster).',
          },
          {
            id: 'u06-ex-gram-3-q2',
            type: 'fill',
            prompt: '2. The traffic is usually ___ (bad) in the city than in the countryside.',
            acceptedAnswers: ['worse'],
            explanationVi: '"Bad" là tính từ bất quy tắc -> so sánh hơn là "worse".',
          },
          {
            id: 'u06-ex-gram-3-q3',
            type: 'fill',
            prompt: '3. In London, the bus is ___ (cheap) than the trains.',
            acceptedAnswers: ['cheaper'],
            explanationVi: '"Cheap" (1 âm tiết) -> thêm -er thành "cheaper".',
          },
          {
            id: 'u06-ex-gram-3-q4',
            type: 'fill',
            prompt: '4. The main square is ___ (old) than any other part of the town.',
            acceptedAnswers: ['older'],
            explanationVi: '"Old" (1 âm tiết) -> "older".',
          },
          {
            id: 'u06-ex-gram-3-q5',
            type: 'fill',
            prompt: '5. My old house was ___ (big) than the one I live in now.',
            acceptedAnswers: ['bigger'],
            explanationVi: '"Big" (1 âm tiết CVC) -> gấp đôi "g" thành "bigger".',
          },
          {
            id: 'u06-ex-gram-3-q6',
            type: 'fill',
            prompt: '6. I live far from college so I have to get up ___ (early) than my friends.',
            acceptedAnswers: ['earlier'],
            explanationVi: '"Early" tận cùng -y -> đổi y thành -ier: "earlier".',
          },
          {
            id: 'u06-ex-gram-3-q7',
            type: 'fill',
            prompt: '7. Our garden always looks ___ (pretty) in summer than in winter.',
            acceptedAnswers: ['prettier'],
            explanationVi: '"Pretty" (2 âm tiết tận cùng -y) -> "prettier".',
          },
          {
            id: 'u06-ex-gram-3-q8',
            type: 'fill',
            prompt: '8. My friend has lost weight and is much ___ (thin) than last year.',
            acceptedAnswers: ['thinner'],
            explanationVi: '"Thin" (1 âm tiết CVC) -> gấp đôi "n" thành "thinner".',
          },
          {
            id: 'u06-ex-gram-3-q9',
            type: 'fill',
            prompt: '9. It is ___ (good) for your health to cycle to work than get the bus.',
            acceptedAnswers: ['better'],
            explanationVi: '"Good" bất quy tắc -> so sánh hơn là "better".',
          },
          {
            id: 'u06-ex-gram-3-q10',
            type: 'fill',
            prompt: '10. Jon lives ___ (far) away from me than Pete.',
            acceptedAnswers: ['further', 'farther'],
            explanationVi: 'Theo đáp án sách: "further" (hoặc "farther") là dạng so sánh hơn của "far".',
          },
        ],
      },
    ],
  },

  reading: {
    passages: [
      {
        id: 'u06-read-1',
        title: 'Real-World Signs, Notices, Messages & Emails',
        subtitle: 'Reading & Vocabulary — Understanding Main Ideas in Short Texts',
        bookRef: 'p.71–72, Ex 5–6',
        strategyTip: {
          title: 'IELTS Reading Tip: Short Real-World Texts & Word Traps',
          contentEn:
            'In short signs, notices, postcards, and messages, all three options (A, B, C) often repeat words from the text as distractors. Read the whole text first and identify its main purpose or exact meaning rather than matching single words.',
          contentVi:
            'Với dạng bài đọc biển báo, thông báo, bưu thiếp và tin nhắn ngắn, cả 3 đáp án A, B, C thường lặp lại y hệt từ trong bài để gây nhiễu. Hãy đọc trọn vẹn văn bản để hiểu đúng mục đích và ý chính, thay vì chỉ chọn đáp án có nhiều từ giống nhất.',
        },
        paragraphs: [
          {
            label: '1. Supermarket Notice',
            text: 'PARKING FOR SUPERMARKET CUSTOMERS ONLY. Free for two hours – after that £2 an hour.',
            keyVocab: [
              { word: 'customers only', meaningVi: 'chỉ dành cho khách hàng' },
              { word: 'free for two hours', meaningVi: 'miễn phí trong 2 giờ đầu' },
            ],
          },
          {
            label: '2. Message from Harry',
            text: "Hi Tom, Jim and I are playing football in the park today. Do you want to join us? We'll get on the bus at the town centre at 12:30pm. Let me know, Harry",
            keyVocab: [
              { word: 'get on the bus', meaningVi: 'lên xe buýt' },
              { word: 'let me know', meaningVi: 'nhắn lại cho mình biết nhé' },
            ],
          },
          {
            label: '3. Train Station Notice',
            text: 'Trains travelling north out of this station are delayed because of heavy snow.',
            keyVocab: [
              { word: 'delayed', meaningVi: 'bị trì hoãn, chạy trễ' },
              { word: 'heavy snow', meaningVi: 'tuyết rơi dày' },
            ],
          },
          {
            label: '4. Email from Lee to Su (Subject: Holiday Plans)',
            text: "I just checked and there are seats available on the flight we want. Let's book them soon before the price gets too expensive!",
            keyVocab: [
              { word: 'seats available', meaningVi: 'còn chỗ trống' },
              { word: 'book a flight', meaningVi: 'đặt vé máy bay' },
            ],
          },
          {
            label: '5. Postcard from George to Deon',
            text: "Hi Deon, I went sightseeing around the city today on an open-top bus. We visited the museum and the castle along the way. We're going on a boat trip tomorrow and we'll be back home on Friday. George",
            keyVocab: [
              { word: 'open-top bus', meaningVi: 'xe buýt hai tầng mui trần' },
              { word: 'along the way', meaningVi: 'dọc đường đi' },
            ],
          },
          {
            label: '6. Station Bicycle Notice',
            text: 'Bicycles should be left in the bicycle stands only. For advice, please speak to a member of staff, who can give more details.',
            keyVocab: [
              { word: 'bicycle stands', meaningVi: 'giá để xe đạp' },
              { word: 'member of staff', meaningVi: 'nhân viên nhà ga' },
            ],
          },
          {
            label: '7. Text Message from Sonia to Alice',
            text: "Alice, how are you going to the theatre tonight? It's close enough for me to walk but Tim's going by car and he's offered to drive me. Let him know if you want him to drive you, too. Sonia",
            keyVocab: [
              { word: 'offer to drive someone', meaningVi: 'ngỏ ý chở ai đó đi nhờ xe' },
              { word: 'a lift', meaningVi: 'chuyến đi nhờ xe' },
            ],
          },
        ],
        exercises: [
          {
            id: 'u06-ex-read-1',
            title: 'Reading Comprehension: Signs & Messages (1–7)',
            titleVi: 'Đọc hiểu 7 biển báo, thông báo và tin nhắn thực tế (Ex 6)',
            instruction:
              'Read the 7 signs and messages above again and choose the correct answer, A, B or C.',
            instructionVi: 'Đọc kỹ 7 văn bản ngắn ở trên và chọn đáp án đúng nhất A, B hoặc C.',
            bookRef: 'p.72, Ex 6',
            items: [
              {
                id: 'u06-ex-read-1-q1',
                type: 'mcq',
                prompt: '1. What does the supermarket notice say?',
                options: [
                  'You can pay £2 to leave your car in the supermarket car park all day.',
                  'Supermarket customers can only park here for 2 hours at a time.',
                  "You don't need to pay if you finish shopping within 2 hours.",
                ],
                answer: 2,
                explanationVi:
                  'Đáp án C: "Free for two hours – after that £2 an hour" nghĩa là bạn không phải trả tiền nếu mua sắm xong trong vòng 2 giờ (A sai vì £2 mỗi giờ chứ không phải cả ngày; B sai vì vẫn đỗ quá 2 giờ được nhưng phải trả phí).',
              },
              {
                id: 'u06-ex-read-1-q2',
                type: 'mcq',
                prompt: '2. Why did Harry write this message?',
                options: [
                  'To give Tom and Jim instructions on how to get to the park.',
                  'To invite Tom to play football with him and Jim.',
                  'To find out what time Tom would like to play football.',
                ],
                answer: 1,
                explanationVi:
                  'Đáp án B: Mục đích chính là lời mời "Do you want to join us?" (rủ Tom đi đá bóng cùng Harry và Jim).',
              },
              {
                id: 'u06-ex-read-1-q3',
                type: 'mcq',
                prompt: '3. What is the notice telling passengers?',
                options: [
                  'They should wait for news about the weather before travelling.',
                  'Some passengers will be late today because of the weather.',
                  'The station is closed until the weather improves.',
                ],
                answer: 1,
                explanationVi:
                  'Đáp án B: Các chuyến tàu đi hướng bắc bị trễ ("delayed because of heavy snow") -> một số hành khách sẽ bị muộn do thời tiết (nhà ga không đóng cửa).',
              },
              {
                id: 'u06-ex-read-1-q4',
                type: 'mcq',
                prompt: '4. What does Lee suggest?',
                options: [
                  'To book the flights as soon as possible.',
                  'To choose a less expensive flight.',
                  "To change the date of his and Su's flight.",
                ],
                answer: 0,
                explanationVi:
                  'Đáp án A: "Let\'s book them soon before the price gets too expensive!" = đặt vé càng sớm càng tốt trước khi giá tăng.',
              },
              {
                id: 'u06-ex-read-1-q5',
                type: 'mcq',
                prompt: '5. What does George say?',
                options: [
                  'His sightseeing trip included a visit to a museum and castle.',
                  'He visited the castle and museum after going on the boat trip.',
                  'He hopes to do a boat trip and an open bus tour before returning home.',
                ],
                answer: 0,
                explanationVi:
                  'Đáp án A: George đã đi xe buýt ngắm cảnh hôm nay và ghé bảo tàng cùng lâu đài ("visited the museum and the castle along the way"); chuyến đi thuyền diễn ra vào ngày mai.',
              },
              {
                id: 'u06-ex-read-1-q6',
                type: 'mcq',
                prompt: '6. What are train passengers told at the station?',
                options: [
                  'They must not leave bikes at the station.',
                  'Cycle parking is only for members of station staff.',
                  'If they need to know more, they can ask someone who works there.',
                ],
                answer: 2,
                explanationVi:
                  'Đáp án C: "For advice, please speak to a member of staff, who can give more details" = nếu cần biết thêm chi tiết, hãy hỏi nhân viên nhà ga.',
              },
              {
                id: 'u06-ex-read-1-q7',
                type: 'mcq',
                prompt: '7. What should Alice do?',
                options: [
                  'Contact Tim if she would like a lift to the theatre.',
                  'Tell Sonia what her travel plans are for this evening.',
                  "Let Tim or Sonia know if she's going to the theatre.",
                ],
                answer: 0,
                explanationVi:
                  'Đáp án A: "Let him know if you want him to drive you, too" = liên hệ Tim nếu Alice cũng muốn đi nhờ xe ("a lift") tới nhà hát.',
              },
            ],
          },
        ],
      },
      {
        id: 'u06-read-2',
        title: 'Discovering Manchester: A City of Records',
        subtitle: 'Reading City Facts — Comparatives & Superlatives in Context',
        bookRef: 'p.75, Ex 14–15',
        strategyTip: {
          title: 'IELTS Reading Tip: Scanning for Superlatives & Numbers',
          contentEn:
            'When answering questions about records, rankings, or statistics (such as "oldest", "first", "fifth largest", or "more than 20"), scan the text quickly for capital letters, dates, and superlative forms to locate the exact sentence.',
          contentVi:
            'Khi trả lời câu hỏi về kỷ lục, thứ hạng hoặc số liệu (như "oldest", "first", "fifth largest", "more than 20"), hãy đọc lướt (scan) tìm chữ viết hoa, mốc năm và dạng so sánh nhất để định vị câu chứa đáp án thật nhanh.',
        },
        paragraphs: [
          {
            label: 'Location & Diversity',
            text: "Manchester is located in the north of England and is the UK's fifth largest city. It is an exciting international place: more languages are spoken in Manchester than in any other city in Western Europe, and the city also has more students than almost anywhere else. Recently, Manchester was voted the best UK city to live in.",
            keyVocab: [
              { word: 'be voted', meaningVi: 'được bình chọn là' },
              { word: 'Western Europe', meaningVi: 'Tây Âu' },
            ],
          },
          {
            label: 'History, Culture & Education',
            text: "Manchester is famous for its rich history and academic achievements. Chetham's Library in Manchester is the oldest public library in the English-speaking world. In addition, more than 20 Nobel Prize winners have come from Manchester, and Manchester United is the most successful football club in England with 20 league titles.",
            keyVocab: [
              { word: 'league titles', meaningVi: 'chức vô địch giải quốc gia' },
              { word: 'Nobel Prize winners', meaningVi: 'những người đoạt giải Nobel' },
            ],
          },
          {
            label: 'Transport Connections',
            text: "The city has always played a major role in transport history. The world's first passenger train station was built in Manchester in 1830. Today, Manchester Piccadilly is one of the busiest train stations in England, and Manchester Airport is larger than Birmingham Airport, connecting travellers across the globe.",
            keyVocab: [
              { word: 'passenger train station', meaningVi: 'nhà ga tàu chở khách' },
              { word: 'busiest', meaningVi: 'đông đúc, nhộn nhịp nhất' },
            ],
          },
        ],
        exercises: [
          {
            id: 'u06-ex-read-2',
            title: 'True / False / Not Given & Fact Check',
            titleVi: 'Kiểm tra đọc hiểu thông tin về thành phố Manchester',
            instruction:
              'Decide if each statement is True, False, or Not Given according to the text about Manchester.',
            instructionVi:
              'Đọc bài giới thiệu về Manchester và chọn True, False hoặc Not Given.',
            bookRef: 'p.75, Ex 14–15',
            items: [
              {
                id: 'u06-ex-read-2-q1',
                type: 'tfng',
                prompt: '1. Manchester is located in the south of England.',
                options: ['True', 'False', 'Not Given'],
                answer: 'False',
                explanationVi:
                  'False: Đoạn 1 nêu rõ "Manchester is located in the north of England" (miền Bắc nước Anh, không phải miền Nam).',
              },
              {
                id: 'u06-ex-read-2-q2',
                type: 'tfng',
                prompt: '2. No other city in Western Europe has more spoken languages than Manchester.',
                options: ['True', 'False', 'Not Given'],
                answer: 'True',
                explanationVi:
                  'True: "more languages are spoken in Manchester than in any other city in Western Europe" khớp hoàn toàn về nghĩa.',
              },
              {
                id: 'u06-ex-read-2-q3',
                type: 'tfng',
                prompt: '3. Birmingham Airport is larger than Manchester Airport.',
                options: ['True', 'False', 'Not Given'],
                answer: 'False',
                explanationVi:
                  'False: Đoạn 3 nói ngược lại: "Manchester Airport is larger than Birmingham Airport".',
              },
              {
                id: 'u06-ex-read-2-q4',
                type: 'tfng',
                prompt: '4. The world’s first passenger railway station opened in Manchester in 1830.',
                options: ['True', 'False', 'Not Given'],
                answer: 'True',
                explanationVi:
                  'True: Đoạn 3 xác nhận "The world\'s first passenger train station was built in Manchester in 1830."',
              },
              {
                id: 'u06-ex-read-2-q5',
                type: 'tfng',
                prompt: '5. Chetham’s Library is open seven days a week to tourists.',
                options: ['True', 'False', 'Not Given'],
                answer: 'Not Given',
                explanationVi:
                  'Not Given: Bài chỉ nói Chetham’s Library là thư viện công cộng cổ nhất thế giới nói tiếng Anh, không đề cập giờ mở cửa.',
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
        id: 'u06-list-1',
        title: "Northfields' Shopping Centre — Part 1: Visitor Information",
        titleVi: 'Phần 1: Thông tin khai trương Trung tâm thương mại Northfields',
        bookRef: 'p.72–73, Track 11, Ex 7–8',
        contextVi:
          'Người thuyết trình đang giới thiệu về trung tâm thương mại mới Northfields sắp khai trương cuối tuần tới: tên kiến trúc sư (có đánh vần), địa chỉ & mã bưu chính (postcode), giờ mở cửa, buổi mua sắm tối muộn và các cách di chuyển bằng ô tô, xe buýt, tàu điện ngầm.',
        strategyTip: {
          title: 'IELTS Listening Tip: Spelling, Postcodes & Numbers',
          contentEn:
            'Always read the form BEFORE listening so you know exactly what kind of information is missing (a surname spelling, a postcode with letters & numbers, a day of the week, a price, or a journey time). Practise saying and recognising letters of the English alphabet clearly!',
          contentVi:
            'Luôn đọc kỹ phiếu điền từ TRƯỚC khi nghe để đoán loại thông tin còn thiếu (đánh vần họ tên, mã bưu chính gồm chữ + số, thứ trong tuần, giá vé hay thời gian đi lại). Hãy luyện thuộc bảng chữ cái tiếng Anh để không bị nhầm khi băng đánh vần!',
        },
        script: [
          {
            speaker: 'Presenter',
            text: "Hello everyone and welcome to this talk about Northfields' Shopping Centre. It opens next weekend and I'm very excited to be able to tell you about it tonight. It's a beautiful building, full of light and colour and a wonderful place to spend time in. It was designed by a prize-winning architect — John Gadzen. That's G-A-D-Z-E-N. Have a look at his website — he's done some fantastic work.",
            voiceGender: 'female',
          },
          {
            speaker: 'Presenter',
            text: "Northfields is just outside town, on Forest Drive. If you're coming by car and want to use your sat nav, then the postcode is WT3 5BX. That's the easiest way to do it; it works better than using the address.",
            voiceGender: 'female',
          },
          {
            speaker: 'Presenter',
            text: "We are open seven days a week, and our opening hours are ten am until six pm every day except Thursday. That's when we have late-night shopping until 8:00 pm. We're planning to open late on Wednesdays too, but that won't happen until we see how popular the centre is.",
            voiceGender: 'female',
          },
          {
            speaker: 'Presenter',
            text: "There are lots of ways to get to us. We have a large car park, which at the moment is free to use. You can also come by bus from the town centre. Bus 635 brings you to the entrance. There's also bus 729, but that stops further away and it's a five-minute walk to the shopping centre. And of course, you can use the underground. A ticket from town is only £3.50. The bus costs £2.00, so the underground is a bit more expensive but much faster. From the town centre, it only takes fifteen minutes!",
            voiceGender: 'female',
          },
        ],
        exercises: [
          {
            id: 'u06-ex-list-1a',
            title: 'Numbers, Times & Prices Recognition (Ex 7)',
            titleVi: 'Nghe nhận diện số, giờ mở cửa và giá vé (Ex 7)',
            instruction:
              'Listen to Part 1 and answer the quick check questions about the numbers and prices mentioned.',
            instructionVi: 'Nghe Phần 1 và chọn đúng các mốc giờ, số tuyến xe và giá vé xuất hiện trong bài.',
            bookRef: 'p.72, Track 11, Ex 7',
            items: [
              {
                id: 'u06-ex-list-1a-q1',
                type: 'mcq',
                prompt: 'Which TWO bus numbers go from the town centre towards Northfields?',
                options: ['356 and 790', '635 and 729', '635 and 790', '356 and 729'],
                answer: 1,
                explanationVi: 'Transcript: "Bus 635 brings you to the entrance. There\'s also bus 729..." -> 635 và 729.',
              },
              {
                id: 'u06-ex-list-1a-q2',
                type: 'mcq',
                prompt: 'How much are the bus ticket and the underground ticket from town?',
                options: [
                  'Bus £2.50 / Underground £3.00',
                  'Bus £2.00 / Underground £3.50',
                  'Bus £3.50 / Underground £15.00',
                  'Bus £2.00 / Underground £2.50',
                ],
                answer: 1,
                explanationVi:
                  'Transcript: "A ticket from town is only £3.50. The bus costs £2.00, so the underground is a bit more expensive but much faster."',
              },
            ],
          },
          {
            id: 'u06-ex-list-1b',
            title: 'Form Completion: Northfields Visitor Info (Ex 8)',
            titleVi: 'Điền thông tin còn thiếu vào bảng hướng dẫn (Ex 8)',
            instruction:
              'Listen again to Part 1 and complete the missing information (1–5).',
            instructionVi: 'Nghe lại Phần 1 và điền chính xác 5 thông tin còn thiếu (Bài 8 trang 73).',
            bookRef: 'p.73, Track 11, Ex 8',
            items: [
              {
                id: 'u06-ex-list-1b-q1',
                type: 'fill',
                prompt: "1. Name of architect who designed Northfields': John ___",
                acceptedAnswers: ['Gadzen'],
                hint: 'Được đánh vần G-A-D-Z-E-N',
                explanationVi: 'Đáp án: Gadzen (người nói đánh vần từng chữ cái: G-A-D-Z-E-N).',
              },
              {
                id: 'u06-ex-list-1b-q2',
                type: 'fill',
                prompt: '2. Address and postcode: Forest Drive, ___',
                acceptedAnswers: ['WT3 5BX', 'WT35BX', 'WT3 SBX', 'WT3SBX'],
                hint: 'Mã bưu chính gồm 6 ký tự bắt đầu bằng WT3...',
                explanationVi: 'Đáp án: WT3 5BX (mã bưu chính dùng nhập vào thiết bị định vị sat nav).',
              },
              {
                id: 'u06-ex-list-1b-q3',
                type: 'fill',
                prompt: '3. Late-night shopping until 8pm on ___',
                acceptedAnswers: ['Thursday', 'Thursdays'],
                hint: 'Một thứ trong tuần (cẩn thận bẫy Wednesday!)',
                explanationVi:
                  'Đáp án: Thursday. Chú ý bẫy distractor: "Wednesday" chỉ mới đang dự kiến (planning to), hiện tại chỉ mở muộn vào thứ Năm (Thursday).',
              },
              {
                id: 'u06-ex-list-1b-q4',
                type: 'fill',
                prompt: '4. By bus — there are ___ buses.',
                acceptedAnswers: ['2', 'two'],
                hint: 'Số lượng tuyến xe buýt (635 và 729)',
                explanationVi: 'Đáp án: 2 / two (gồm 2 tuyến xe buýt là số 635 và số 729).',
              },
              {
                id: 'u06-ex-list-1b-q5',
                type: 'fill',
                prompt: '5. Underground — From the town centre it only takes ___ .',
                acceptedAnswers: ['15 minutes', 'fifteen minutes', '15 mins', '15'],
                hint: 'Khoảng thời gian đi tàu điện ngầm',
                explanationVi: 'Transcript: "From the town centre, it only takes fifteen minutes!" -> 15 / fifteen minutes.',
              },
            ],
          },
        ],
      },
      {
        id: 'u06-list-2',
        title: "Northfields' Shopping Centre — Part 2: Map Labelling",
        titleVi: 'Phần 2: Sơ đồ tầng & Dán nhãn bản đồ (Map Labelling)',
        bookRef: 'p.73–74, Track 12, Ex 10–11',
        contextVi:
          'Người thuyết trình đang giới thiệu sơ đồ 2 tầng của trung tâm thương mại Northfields. Mô tả sơ đồ chữ cái A–F:\n• Tầng 1 (First Floor): Gồm khu "Cafes and Restaurants" và khu vực đối diện mang ký hiệu [F].\n• Tầng trệt (Ground Floor) có 2 lối vào ở phía dưới: Lối vào từ Trạm xe buýt (bên trái) và Lối vào từ Bãi đỗ xe (bên phải).\n  – Đi từ Lối vào Bãi đỗ xe nhìn sang bên phải theo thứ tự: Sports shop -> [B] (cửa hàng thứ 2 bên phải, cạnh Sports shop) -> [C] (cửa hàng LỚN NHẤT ở cuối cùng bên phải).\n  – Ở phía đối diện bên kia tòa nhà (góc trên bên trái): [A] (cửa hàng lớn thứ hai).\n  – Dãy giữa gần cửa hàng Quần áo Nam Nữ và Quán Cafe: [E] nằm giữa Men’s and Women’s Fashions và Cafe.\n  – Gần Ngân hàng (Bank) và Cửa hàng giày (Shoes): [D] là cửa hàng NHỎ NHẤT nằm giữa Bank và Shoes.',
        strategyTip: {
          title: 'IELTS Listening Tip: Map Labelling Anchors',
          contentEn:
            'Before the audio starts, locate the fixed anchor points on the map (entrances, floors, cafes, bank, sports shop). As you listen, track location phrases like "on the first floor", "the last shop on your right", "all the way over on the other side", and "between X and Y".',
          contentVi:
            'Trước khi băng chạy, hãy xác định ngay các điểm mốc cố định trên bản đồ (lối vào, số tầng, Bank, Cafe, Sports shop). Khi nghe, bám sát các cụm định vị như "on the first floor", "the last shop on your right", "on the other side", và "between ... and ...".',
        },
        script: [
          {
            speaker: 'Presenter',
            text: "OK, now let me show you a map of the shopping centre. As you can see, there are two floors. On the first floor there's a cinema, where you can see some great movies. And opposite that, in a smaller area, there are lots of places to eat and drink. There are fast-food restaurants as well, if you don't have time to sit and eat.",
            voiceGender: 'female',
          },
          {
            speaker: 'Presenter',
            text: "All the shops are on the ground floor. The biggest shop is the supermarket. If you use the car park entrance, it's the last shop on your right. Then, all the way over on the other side of the building, is the second biggest shop — Green's department store. You can get almost anything in there, including gifts, things for the kitchen, and furniture.",
            voiceGender: 'female',
          },
          {
            speaker: 'Presenter',
            text: "Also on the ground floor is a pharmacy selling medicine, and health and beauty products. You'll find it between the men's and women's clothes shop and the cafe. Male and female toilets are also on this floor, which is on the same side as the cafe. There's also a great book store selling everything you might need for school. If you're coming from the car park entrance, that's the second shop on your right, next to the sports shop. Oh, and if you need a mobile phone, that's the smallest shop in the shopping centre — between the bank and the shoe shop. You can get all the latest mobile phones there. So I hope you'll all visit Northfields' soon and that you'll have a great time here!",
            voiceGender: 'female',
          },
        ],
        exercises: [
          {
            id: 'u06-ex-list-2a',
            title: 'Map Labelling: Match Shops 1–6 to Letters A–F (Ex 10)',
            titleVi: 'Dán nhãn bản đồ: Nối 6 cửa hàng với đúng vị trí A–F (Ex 10)',
            instruction:
              'Listen to Part 2 and match each shop/facility (1–6) with the correct letter (A–F) using the floor plan description.',
            instructionVi:
              'Nghe Phần 2 và nối 6 địa điểm với đúng chữ cái vị trí A–F theo sơ đồ tầng của Northfields.',
            bookRef: 'p.73, Track 12, Ex 10',
            items: [
              {
                id: 'u06-ex-list-2a-q1',
                type: 'match',
                prompt: 'Match each place in Northfields’ Shopping Centre with its correct map letter (A–F).',
                promptVi: 'Nối 6 địa điểm với chữ cái vị trí A–F tương ứng.',
                pairs: [
                  { left: '1. cinema', right: 'F (First floor, opposite Cafes and Restaurants)' },
                  { left: '2. supermarket', right: 'C (Ground floor, biggest shop, last on the right from Car Park)' },
                  { left: "3. Green's department store", right: 'A (Ground floor, second biggest shop, far left side)' },
                  { left: '4. pharmacy', right: "E (Ground floor, between Men's & Women's Fashions and Cafe)" },
                  { left: '5. book store', right: 'B (Ground floor, second shop on the right, next to Sports shop)' },
                  { left: '6. mobile phone shop', right: 'D (Ground floor, smallest shop, between Bank and Shoes)' },
                ],
                explanationVi:
                  'Đáp án chính thức (Ex 10): 1F (rạp chiếu phim ở tầng 1), 2C (siêu thị là cửa hàng lớn nhất ở cuối bên phải), 3A (Green’s department store lớn thứ hai bên phía đối diện), 4E (hiệu thuốc giữa cửa hàng thời trang và cafe), 5B (hiệu sách thứ hai bên phải cạnh cửa hàng thể thao), 6D (cửa hàng điện thoại nhỏ nhất giữa ngân hàng và cửa hàng giày).',
              },
            ],
          },
          {
            id: 'u06-ex-list-2b',
            title: 'Listening for Specific Details in Part 2',
            titleVi: 'Kiểm tra chi tiết trong bài nghe Phần 2',
            instruction: 'Answer these detail questions based on the presenter’s description.',
            instructionVi: 'Trả lời câu hỏi chi tiết dựa vào nội dung bài nghe Phần 2.',
            bookRef: 'p.73–74, Track 12',
            items: [
              {
                id: 'u06-ex-list-2b-q1',
                type: 'mcq',
                prompt: 'Which shop is described as the SMALLEST shop in the shopping centre?',
                options: ['The pharmacy', 'The book store', 'The mobile phone shop', 'The sports shop'],
                answer: 2,
                explanationVi:
                  'Transcript: "Oh, and if you need a mobile phone, that\'s the smallest shop in the shopping centre — between the bank and the shoe shop."',
              },
              {
                id: 'u06-ex-list-2b-q2',
                type: 'mcq',
                prompt: 'Where are the male and female toilets located?',
                options: [
                  'On the first floor next to the cinema',
                  'On the ground floor on the same side as the cafe',
                  'Between the bank and the shoe shop',
                  'Inside Green’s department store',
                ],
                answer: 1,
                explanationVi:
                  'Transcript: "Male and female toilets are also on this floor (ground floor), which is on the same side as the cafe."',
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
        id: 'u06-speak-1',
        title: 'Talking About Transport',
        titleVi: 'Speaking: Thảo luận về giao thông đi lại (Ex 18 — Phần Transport)',
        bookRef: 'p.76, Ex 18',
        taskPrompt:
          'Answer the five questions about transport in your town and country. Give extended answers using Unit 6 vocabulary and comparative/superlative adjectives.',
        bulletPoints: [
          'How did you travel here today?',
          'How do people prefer to travel in your country?',
          'Is traffic a problem in your town?',
          'Is it better to walk or cycle where you live?',
          'What is the best way to travel in your town?',
        ],
        prepSeconds: 45,
        speakSeconds: 90,
        strategyTip: {
          title: 'IELTS Speaking Tip: Avoid Very Short Answers',
          contentEn:
            'Show the examiner you know topic vocabulary (motorbikes, public transport, crowded, traffic) and grammar (comparatives & superlatives). Instead of saying "By bus", explain WHY it is cheaper, faster, or more convenient than other choices.',
          contentVi:
            'Hãy cho giám khảo thấy bạn nắm vững từ vựng chủ đề (motorbikes, public transport, crowded, traffic) và ngữ pháp (so sánh hơn/nhất). Thay vì chỉ trả lời cụt "By bus", hãy giải thích vì sao phương tiện đó rẻ hơn, nhanh hơn hay tiện hơn các lựa chọn khác.',
        },
        usefulLanguage: [
          {
            category: 'Comparing transport modes (So sánh phương tiện)',
            phrases: [
              { en: 'The bus is cheaper than taking a taxi, but it is slower.', vi: 'Xe buýt rẻ hơn đi taxi, nhưng chậm hơn.' },
              { en: 'Cycling is healthier and more environmentally friendly than driving.', vi: 'Đạp xe tốt cho sức khỏe và thân thiện môi trường hơn lái ô tô.' },
              { en: 'The underground is by far the fastest way to travel in rush hour.', vi: 'Tàu điện ngầm là cách đi lại nhanh nhất vượt trội vào giờ cao điểm.' },
            ],
          },
          {
            category: 'Talking about traffic (Nói về tình trạng giao thông)',
            phrases: [
              { en: 'Traffic is definitely a big problem during rush hour.', vi: 'Giao thông chắc chắn là một vấn đề lớn vào giờ cao điểm.' },
              { en: 'The streets get much busier and noisier in the evening.', vi: 'Đường phố trở nên đông đúc và ồn ào hơn nhiều vào buổi tối.' },
            ],
          },
        ],
        modelAnswer: {
          speaker: 'Student Sample (Band 5.5)',
          text: "Today, I travelled to class by bus because the bus stop is right opposite my house and a ticket is much cheaper than a taxi. In my country, most people prefer to travel by motorbike because motorbikes are smaller and faster than cars on narrow city streets. Traffic is definitely a big problem in my town, especially between 7:30 and 8:30 in the morning, when the main roads are very crowded and noisy. Where I live, I think it is better to walk for short distances because the pavements are safer, although cycling is great for exercise in the park. Overall, the best way to travel across my city is by modern metro or bus, because you don't have to worry about finding a car park.",
          translationVi:
            'Hôm nay tôi đi học bằng xe buýt vì trạm xe buýt nằm ngay đối diện nhà tôi và giá vé rẻ hơn nhiều so với taxi. Ở nước tôi, hầu hết mọi người thích đi xe máy vì xe máy nhỏ hơn và nhanh hơn ô tô trên các con phố hẹp. Giao thông chắc chắn là một vấn đề lớn ở thành phố tôi, đặc biệt từ 7:30 đến 8:30 sáng khi các tuyến đường chính rất đông đúc và ồn ào. Ở nơi tôi sống, tôi nghĩ đi bộ tốt hơn cho quãng đường ngắn vì vỉa hè an toàn hơn, dù đạp xe rất tốt để tập thể dục trong công viên. Nhìn chung, cách tốt nhất để đi lại khắp thành phố là đi tàu điện hiện đại hoặc xe buýt, vì bạn không phải lo tìm bãi đỗ xe.',
          highlightNotesVi: [
            'Trả lời liền mạch cả 5 câu hỏi từ đề bài sách giáo khoa (Ex 18).',
            'Sử dụng tự nhiên 7 dạng so sánh hơn & so sánh nhất: "much cheaper than", "smaller and faster than", "better", "safer", "the best way".',
            'Lồng ghép chính xác từ vựng Unit 6: "opposite", "motorbike", "crowded", "noisy", "car park".',
          ],
        },
        followUpQuestions: [
          'Do you think public transport in your city will become more modern in the future?',
          'Would you rather take a long journey by train or by coach? Why?',
        ],
      },
      {
        id: 'u06-speak-2',
        title: 'Talking About Your Hometown',
        titleVi: 'Speaking: Giới thiệu quê hương / thành phố của bạn (Ex 18 — Phần Your Hometown)',
        bookRef: 'p.76, Ex 18',
        taskPrompt:
          'Answer the five questions about your hometown. Describe interesting places, historic areas, tourism, and one way to make your town even better.',
        bulletPoints: [
          'Where do you come from?',
          'Tell me about the most interesting places in your town.',
          'What is the oldest part of your town?',
          'Is your town popular with tourists?',
          'How could you make your town better?',
        ],
        prepSeconds: 45,
        speakSeconds: 90,
        strategyTip: {
          title: 'IELTS Speaking Tip: Using Superlatives to Describe Places',
          contentEn:
            'Questions about your hometown naturally invite superlatives: "the oldest part", "the most interesting museum", "the busiest market", and "the most famous landmark". Use them accurately with "the"!',
          contentVi:
            'Các câu hỏi về quê hương rất hợp để khoe cấu trúc so sánh nhất: "the oldest part", "the most interesting museum", "the busiest market", "the most famous landmark". Luôn nhớ đặt mạo từ "the" phía trước!',
        },
        usefulLanguage: [
          {
            category: 'Describing highlights (Miêu tả điểm nổi bật)',
            phrases: [
              { en: 'The most interesting place to visit is the national museum.', vi: 'Địa điểm thú vị nhất để tham quan là bảo tàng quốc gia.' },
              { en: 'The oldest part of my city is the historic Old Quarter.', vi: 'Khu vực cổ kính nhất thành phố tôi là Khu Phố Cổ.' },
              { en: 'It is very popular with tourists because of its food and friendly people.', vi: 'Nơi đây rất thu hút du khách nhờ ẩm thực và con người thân thiện.' },
            ],
          },
          {
            category: 'Suggesting improvements (Đề xuất cải thiện)',
            phrases: [
              { en: 'To make my town better, we should build more parks and cycle lanes.', vi: 'Để thành phố tốt hơn, chúng ta nên xây thêm công viên và làn xe đạp.' },
              { en: 'Public transport needs to be faster and more comfortable.', vi: 'Giao thông công cộng cần nhanh hơn và thoải mái hơn.' },
            ],
          },
        ],
        modelAnswer: {
          speaker: 'Student Sample (Band 5.5)',
          text: "I come from Hanoi, the capital city of Vietnam, which is in the north of the country. In my opinion, the most interesting places in my city are Hoan Kiem Lake, the Temple of Literature, and the many lively museums and cafes in the city centre. The oldest part of Hanoi is definitely the Old Quarter—it has narrow streets, historic buildings, and traditional shops that are hundreds of years old. Yes, my city is very popular with international tourists because it is famous for its delicious street food, rich history, and friendly local people. If I could make my town better, I would build more green parks and expand the underground train system so the streets become cleaner, quieter, and safer for everyone.",
          translationVi:
            'Tôi đến từ Hà Nội, thủ đô của Việt Nam, nằm ở miền Bắc đất nước. Theo tôi, những địa điểm thú vị nhất ở thành phố mình là Hồ Hoàn Kiếm, Văn Miếu và rất nhiều bảo tàng, quán cà phê sôi động ở trung tâm thành phố. Khu vực cổ kính nhất của Hà Nội chắc chắn là Phố Cổ — nơi có những con phố nhỏ, công trình lịch sử và cửa hàng truyền thống hàng trăm năm tuổi. Vâng, thành phố tôi rất nổi tiếng với khách du lịch quốc tế nhờ ẩm thực đường phố ngon tuyệt, lịch sử phong phú và người dân địa phương thân thiện. Nếu có thể làm thành phố tốt hơn, tôi sẽ xây thêm nhiều công viên xanh và mở rộng hệ thống tàu điện ngầm để đường phố sạch hơn, yên tĩnh hơn và an toàn hơn cho mọi người.',
          highlightNotesVi: [
            'Sử dụng chuỗi tính từ so sánh nhất & so sánh hơn rất tự nhiên: "the most interesting places", "The oldest part", "cleaner, quieter, and safer".',
            'Bổ sung tính từ miêu tả đô thị từ Unit 6: "historic", "famous", "friendly", "clean", "safe".',
            'Câu kết dùng cấu trúc điều kiện loại 2 nhẹ nhàng ("If I could make my town better, I would...") giúp tăng điểm ngữ pháp.',
          ],
        },
        followUpQuestions: [
          'Do you prefer living in a big, busy city or a quieter small town?',
          'What is the most modern building in your city?',
        ],
      },
    ],
  },

  writing: {
    tasks: [
      {
        id: 'u06-write-1',
        title: 'An Email to a Pen-Friend About Visiting Your Country',
        titleVi: 'Viết email tư vấn du lịch & giao thông cho bạn qua thư (Ex 20–22)',
        bookRef: 'p.76, Ex 20–22',
        taskType: 'Informal Email (~100 words)',
        prompt:
          "This is part of an email you receive from an English pen-friend, Sandy:\n\"I'm coming to your country next month on holiday. Where do you think I should go and why are those places interesting? What's the best way for me to travel around?\"\n• Now write an email answering ALL of Sandy's questions.\n• Write your email in about 100 words.\n• Include useful linkers: if, so, because, after that.",
        requirements: [
          'Start with a friendly greeting ("Hi Sandy,") and end with a closing ("Best wishes," + your name).',
          'Recommend at least 2 places to visit and explain clearly WHY each place is interesting.',
          'Advise Sandy on the BEST ways to travel around those places.',
          'Use comparative and superlative adjectives accurately (e.g. the most famous, the best, cheaper than).',
          'Use linkers such as "if", "so", "because", and "after that". Write around 90–130 words.',
        ],
        minWords: 90,
        maxWords: 130,
        strategyTip: {
          title: 'IELTS Writing Tip: Planning Continuous Writing',
          contentEn:
            'Before writing, make brief notes answering each question in the prompt (Place 1 + why + transport; Place 2 + why + transport). Use linkers ("if", "so", "because", "after that") to turn short sentences into smooth, natural paragraphs.',
          contentVi:
            'Trước khi viết, hãy phác thảo nhanh câu trả lời cho từng câu hỏi của Sandy (Địa điểm 1 + lý do + phương tiện; Địa điểm 2 + lý do + phương tiện). Dùng từ nối ("if", "so", "because", "after that") để ghép các ý thành đoạn văn mượt mà thay vì câu rời rạc.',
        },
        outline: [
          {
            step: '1. Greeting & Opening',
            guidanceVi: 'Chào Sandy và bày tỏ niềm vui khi bạn ấy sắp sang du lịch.',
            samplePhrase: "Hi Sandy,\nI'm really pleased you're coming to visit my country.",
          },
          {
            step: '2. First Destination & Local Transport',
            guidanceVi: 'Gợi ý địa điểm thứ nhất (thành phố lớn), giải thích điểm hấp dẫn bằng so sánh nhất và cách di chuyển tốt nhất.',
            samplePhrase: "The first place you should visit is London. It's one of the most famous cities in the world... The buses and the underground are the best ways to travel.",
          },
          {
            step: '3. Second Destination (with "After that")',
            guidanceVi: 'Chuyển sang địa điểm thứ hai bằng "After that", miêu tả cảnh đẹp thiên nhiên/lịch sử và phương tiện kết nối.',
            samplePhrase: 'After that, you should go to the Lake District. I think this is the most beautiful part of England... You can get there by train.',
          },
          {
            step: '4. Friendly Sign-off',
            guidanceVi: 'Kết thúc email thân mật.',
            samplePhrase: 'Best wishes,\nMartin',
          },
        ],
        usefulExpressions: [
          { en: "I'm really pleased you're coming to visit my country.", vi: 'Mình rất vui vì bạn sắp sang thăm đất nước mình.' },
          { en: 'The first place you should visit is...', vi: 'Địa điểm đầu tiên bạn nên ghé thăm là...' },
          { en: "It's one of the most famous / beautiful places in...", vi: 'Đó là một trong những nơi nổi tiếng / đẹp nhất ở...' },
          { en: 'It is perfect if you like shopping / history / nature.', vi: 'Nơi này thật hoàn hảo nếu bạn thích mua sắm / lịch sử / thiên nhiên.' },
          { en: 'After that, you should go to... You can get there by train.', vi: 'Sau đó, bạn nên tới... Bạn có thể đến đó bằng tàu hỏa.' },
        ],
        modelAnswer: {
          text: "Hi Sandy,\n\nI'm really pleased you're coming to visit my country. The first place you should visit is London. It's one of the most famous cities in the world. It has fantastic museums and parks and is perfect if you like shopping. The buses and the underground are the best ways to travel.\n\nAfter that you should go to the Lake District. I think this is the most beautiful part of England. It has the highest mountains in the country and the largest and deepest lakes. You can get there by train and then use the buses to get around.\n\nBest wishes,\nMartin",
          wordCount: 105,
          annotationsVi: [
            'Bài mẫu chính thức từ Answer Key của sách Mindset for IELTS Foundation (p.127, Ex 22) — đạt chuẩn 105 từ!',
            'Dùng tới 6 dạng so sánh nhất chính xác: "one of the most famous cities", "the best ways", "the most beautiful part", "the highest mountains", "the largest and deepest lakes".',
            'Trả lời trọn vẹn cả 3 câu hỏi của Sandy (đi đâu, tại sao thú vị, đi lại bằng gì) với từ nối tự nhiên ("if", "After that", "and then").',
          ],
        },
        selfCheckChecklist: [
          'Email đã có lời chào đầu thư và lời chúc cuối thư chưa?',
          'Tôi đã trả lời đủ cả 3 câu hỏi của Sandy (địa điểm, lý do thú vị, phương tiện đi lại) chưa?',
          'Tôi đã sử dụng chính xác các tính từ so sánh hơn / so sánh nhất (có đủ "the" trước so sánh nhất) chưa?',
          'Tôi đã dùng các từ nối (if, so, because, after that) và đảm bảo độ dài khoảng 90–130 từ chưa?',
        ],
      },
      {
        id: 'u06-write-2',
        title: 'Short City Profile: Comparing Places & Transport',
        titleVi: 'Viết đoạn văn giới thiệu một thành phố bằng cấu trúc So sánh (Ex 16)',
        bookRef: 'p.75, Ex 16',
        taskType: 'Descriptive Paragraph (Comparatives & Superlatives)',
        prompt:
          'Write a short city profile about a city you know well (similar to the Manchester facts on p.75). Describe its size, famous landmarks, public places, and transport options using at least 5 comparative and superlative adjectives.',
        requirements: [
          'Include at least 3 superlative adjectives (e.g. the largest, the oldest, the busiest, the most modern).',
          'Include at least 2 comparative adjectives with "than" (e.g. cheaper than, faster than, more crowded than).',
          'Mention at least 3 vocabulary items from Unit 6 (e.g. square, museum, shopping centre, airport, motorway, bus).',
          'Write between 80 and 120 words.',
        ],
        minWords: 80,
        maxWords: 120,
        outline: [
          {
            step: '1. City Overview',
            guidanceVi: 'Giới thiệu vị trí và quy mô thành phố bằng so sánh nhất.',
            samplePhrase: 'Da Nang is one of the cleanest and most modern cities in central Vietnam.',
          },
          {
            step: '2. Famous Landmarks & Places',
            guidanceVi: 'Kể tên cầu, bảo tàng, bãi biển hoặc trung tâm thương mại nổi tiếng.',
            samplePhrase: 'Its most famous landmark is the Dragon Bridge, and the city has beautiful beaches and lively cafes.',
          },
          {
            step: '3. Transport Comparison',
            guidanceVi: 'So sánh 2 phương tiện đi lại trong thành phố bằng so sánh hơn.',
            samplePhrase: 'Travelling by bus is much cheaper than taking a taxi, and the streets are quieter than in Hanoi.',
          },
        ],
        usefulExpressions: [
          { en: 'is located in the north / central / south of...', vi: 'nằm ở phía bắc / miền trung / phía nam của...' },
          { en: 'is one of the most popular destinations in...', vi: 'là một trong những điểm đến nổi tiếng nhất ở...' },
          { en: 'is much cheaper / faster / cleaner than...', vi: 'rẻ hơn / nhanh hơn / sạch hơn nhiều so với...' },
        ],
        modelAnswer: {
          text: 'Da Nang is located in central Vietnam and is one of the cleanest and most modern cities in the country. It is smaller than Ho Chi Minh City, so the traffic is much quieter and safer for visitors. One of the most famous landmarks in Da Nang is the Dragon Bridge, which attracts thousands of tourists every weekend. The city also has great museums, shopping centres, and some of the prettiest beaches in Southeast Asia. For transport, local buses are much cheaper than taxis, while renting a motorbike is faster and more convenient for exploring nearby mountains.',
          wordCount: 97,
          annotationsVi: [
            'Sử dụng 4 so sánh nhất ("the cleanest", "most modern", "the most famous", "the prettiest") và 5 so sánh hơn ("smaller than", "quieter", "safer", "cheaper than", "faster and more convenient").',
            'Đưa vào loạt từ vựng Unit 6: "traffic", "landmarks", "bridge", "museums", "shopping centres", "buses", "motorbike".',
            'Độ dài gọn gàng 97 từ, câu văn mạch lạc, phù hợp hoàn hảo trình độ Foundation.',
          ],
        },
        selfCheckChecklist: [
          'Tôi đã dùng ít nhất 3 dạng so sánh nhất và 2 dạng so sánh hơn có "than" chưa?',
          'Các tính từ gấp đôi phụ âm (bigger, hotter) hoặc đổi đuôi -y (busier, prettier) đã viết đúng chính tả chưa?',
          'Tôi đã kiểm tra lại dấu câu và chia động từ số ít/số nhiều chưa?',
        ],
      },
    ],
  },

  reviewQuiz: {
    title: 'Unit 6 Grammar & Vocabulary Review',
    descriptionVi:
      'Tổng ôn toàn diện cuối Unit 6 (trang 77–79): nối hoạt động với địa điểm trong thành phố, chọn tính từ miêu tả, luyện chia So sánh hơn / So sánh nhất và hoàn thành email du lịch Munich của William.',
    exercises: [
      {
        id: 'u06-rev-1',
        title: 'Review 1: Match Activities with Places in Town',
        titleVi: 'Ôn tập 1: Nối 10 hoạt động với đúng địa điểm trong thành phố (Ex 1)',
        instruction:
          'Match each activity (1–10: "You might go here to...") with the correct place in town (Review Ex 1, p.77).',
        instructionVi: 'Nối 10 mục đích/hoạt động với đúng địa điểm tương ứng trong thành phố.',
        bookRef: 'p.77, Review Ex 1',
        items: [
          {
            id: 'u06-rev-1-q1',
            type: 'match',
            prompt: 'Match activities 1–5 with the right places.',
            promptVi: 'Nối hoạt động 1–5 với đúng địa điểm.',
            pairs: [
              { left: '1. send a parcel', right: 'post office' },
              { left: '2. stay for a few days', right: 'hotel' },
              { left: '3. speak to a policeman', right: 'police station' },
              { left: '4. exercise', right: 'sports centre' },
              { left: '5. have a meal', right: 'restaurant' },
            ],
            explanationVi:
              'Đáp án chính thức (p.77 Ex 1): 1F (post office), 2G (hotel), 3B (police station), 4E (sports centre), 5J (restaurant).',
          },
          {
            id: 'u06-rev-1-q2',
            type: 'match',
            prompt: 'Match activities 6–10 with the right places.',
            promptVi: 'Nối hoạt động 6–10 với đúng địa điểm.',
            pairs: [
              { left: '6. do some food shopping', right: 'supermarket' },
              { left: '7. catch a bus or a train', right: 'station' },
              { left: '8. relax on the grass', right: 'park' },
              { left: '9. borrow a book', right: 'library' },
              { left: '10. look at things from the past', right: 'museum' },
            ],
            explanationVi:
              'Đáp án chính thức (p.77 Ex 1): 6A (supermarket), 7D (station), 8H (park), 9C (library), 10I (museum).',
          },
        ],
      },
      {
        id: 'u06-rev-2',
        title: 'Review 2: Adjectives for Describing Places & Experiences',
        titleVi: 'Ôn tập 2: Tính từ miêu tả địa điểm, cảm xúc & chuyến đi (Ex 4–5)',
        instruction:
          'Choose or fill in the correct adjective for each sentence (p.78, Review Ex 4 & Ex 5).',
        instructionVi:
          'Chọn hoặc điền tính từ thích hợp nhất theo ngữ cảnh (Bài 4 và Bài 5 trang 78).',
        bookRef: 'p.78, Review Ex 4–5',
        wordBank: ['friendly', 'high', 'comfortable', 'old', 'famous', 'interesting', 'modern'],
        items: [
          {
            id: 'u06-rev-2-q1',
            type: 'mcq',
            prompt: '1. Sally and her friend had nothing to do and they felt a bit ___.',
            options: ['bored', 'sorry', 'heavy'],
            answer: 0,
            explanationVi: '"Had nothing to do" (không có gì làm) -> cảm thấy buồn chán ("bored").',
          },
          {
            id: 'u06-rev-2-q2',
            type: 'mcq',
            prompt: '2. It was the weekend, and the shopping centre was ___ of people.',
            options: ['full', 'busy', 'crowded'],
            answer: 0,
            explanationVi: 'Cụm giới từ cố định là "full of people" (đầy người); "crowded" đi với "with", không đi với "of".',
          },
          {
            id: 'u06-rev-2-q3',
            type: 'mcq',
            prompt: '3. Sally was ___ not to spend too much money.',
            options: ['worried', 'ready', 'careful'],
            answer: 2,
            explanationVi: 'Cấu trúc "be careful not to + V" = cẩn thận để không tiêu quá nhiều tiền.',
          },
          {
            id: 'u06-rev-2-q4',
            type: 'mcq',
            prompt: '4. They had a drink and a ___ snack and then went home.',
            options: ['right', 'healthy', 'fast'],
            answer: 1,
            explanationVi: 'Cụm tự nhiên "a healthy snack" (một bữa ăn nhẹ lành mạnh) — theo đáp án Ex 4 câu 7.',
          },
          {
            id: 'u06-rev-2-q5',
            type: 'fill',
            prompt: "5. I didn't enjoy the flight because my seat was not at all ___.",
            acceptedAnswers: ['comfortable'],
            explanationVi: 'Ghế trên máy bay không thoải mái -> "comfortable" (Ex 5 câu 1).',
          },
          {
            id: 'u06-rev-2-q6',
            type: 'fill',
            prompt: '6. The library looks very ___ — the building is made of glass and has an unusual shape.',
            acceptedAnswers: ['modern'],
            explanationVi: 'Tòa nhà bằng kính với hình dáng độc đáo -> trông rất hiện đại ("modern", Ex 5 câu 2).',
          },
          {
            id: 'u06-rev-2-q7',
            type: 'fill',
            prompt: '7. The staff at the hotel were always polite and ___.',
            acceptedAnswers: ['friendly'],
            explanationVi: 'Cặp tính từ miêu tả nhân viên khách sạn: "polite and friendly" (lịch sự và thân thiện, Ex 5 câu 3).',
          },
          {
            id: 'u06-rev-2-q8',
            type: 'fill',
            prompt: '8. I sat next to a well-known actor on the train. I had never seen a ___ person before that.',
            acceptedAnswers: ['famous'],
            explanationVi: '"Well-known" đồng nghĩa trực tiếp với "famous" (nổi tiếng, Ex 5 câu 7).',
          },
        ],
      },
      {
        id: 'u06-rev-3',
        title: 'Review 3: Comparatives & Superlatives Drill',
        titleVi: 'Ôn tập 3: Luyện viết nhanh So sánh hơn & So sánh nhất (Ex 8–9)',
        instruction:
          'Complete items 1–6 with a comparative adjective (Ex 8) and items 7–11 with a superlative adjective (Ex 9).',
        instructionVi:
          'Hoàn thành câu 1–6 bằng tính từ so sánh hơn (Bài 8) và câu 7–11 bằng tính từ so sánh nhất (Bài 9, nhớ dùng "the").',
        bookRef: 'p.79, Review Ex 8–9',
        items: [
          {
            id: 'u06-rev-3-q1',
            type: 'fill',
            prompt: "1. My bike was expensive, but my brother's was ___.",
            acceptedAnswers: ['more expensive'],
            explanationVi: 'Expensive (3 âm tiết) -> so sánh hơn: "more expensive".',
          },
          {
            id: 'u06-rev-3-q2',
            type: 'fill',
            prompt: '2. Madrid is hot, but Kuwait is ___.',
            acceptedAnswers: ['hotter'],
            explanationVi: 'Hot (1 âm tiết CVC) -> gấp đôi "t": "hotter".',
          },
          {
            id: 'u06-rev-3-q3',
            type: 'fill',
            prompt: '3. This restaurant is good, but the Italian one is ___.',
            acceptedAnswers: ['better'],
            explanationVi: 'Good (bất quy tắc) -> so sánh hơn: "better".',
          },
          {
            id: 'u06-rev-3-q4',
            type: 'fill',
            prompt: '4. I was excited about the trip, but my friend was ___.',
            acceptedAnswers: ['more excited'],
            explanationVi: 'Excited (tính từ dài 3 âm tiết) -> "more excited".',
          },
          {
            id: 'u06-rev-3-q5',
            type: 'fill',
            prompt: '5. Cars are noisy, but motorbikes are ___.',
            acceptedAnswers: ['noisier'],
            explanationVi: 'Noisy (2 âm tiết tận cùng -y) -> đổi y thành -ier: "noisier".',
          },
          {
            id: 'u06-rev-3-q6',
            type: 'fill',
            prompt: "6. I'm bad at maths, but my friend is ___.",
            acceptedAnswers: ['worse'],
            explanationVi: 'Bad (bất quy tắc) -> so sánh hơn: "worse".',
          },
          {
            id: 'u06-rev-3-q7',
            type: 'fill',
            prompt: '7. (Comparing 3 cars) Car A is ___ (cheap).',
            acceptedAnswers: ['the cheapest'],
            explanationVi: 'So sánh nhất của 1 âm tiết "cheap" -> "the cheapest".',
          },
          {
            id: 'u06-rev-3-q8',
            type: 'fill',
            prompt: '8. (Comparing 3 cars) Car B has ___ (many) doors.',
            acceptedAnswers: ['the most'],
            explanationVi: 'So sánh nhất của bất quy tắc "many" -> "the most".',
          },
          {
            id: 'u06-rev-3-q9',
            type: 'fill',
            prompt: '9. (Comparing 3 cars) Car C has ___ (large) engine.',
            acceptedAnswers: ['the largest'],
            explanationVi: 'Large tận cùng -e -> "the largest".',
          },
          {
            id: 'u06-rev-3-q10',
            type: 'fill',
            prompt: '10. (Comparing 3 cars) Car C is ___ (expensive).',
            acceptedAnswers: ['the most expensive'],
            explanationVi: 'Expensive (3 âm tiết) -> "the most expensive".',
          },
          {
            id: 'u06-rev-3-q11',
            type: 'fill',
            prompt: '11. (Comparing 3 cars) Car B is ___ (old).',
            acceptedAnswers: ['the oldest'],
            explanationVi: 'Old (1 âm tiết) -> "the oldest".',
          },
        ],
      },
      {
        id: 'u06-rev-4',
        title: "Review 4: William's Holiday Email from Munich",
        titleVi: 'Ôn tập 4: Hoàn thành email du lịch Munich của William (Ex 10)',
        instruction:
          'Complete William’s email using the correct comparative or superlative form of the adjectives in brackets (p.79, Review Ex 10).',
        instructionVi:
          'Chia đúng dạng so sánh hơn hoặc so sánh nhất (có "the" khi cần) của 6 tính từ trong email của William.',
        bookRef: 'p.79, Review Ex 10',
        items: [
          {
            id: 'u06-rev-4-q1',
            type: 'fill',
            prompt: "1. We are staying in a little hotel near the city centre. It isn't ___ (good) hotel in town...",
            acceptedAnswers: ['the best'],
            explanationVi: 'So sánh nhất giữa tất cả khách sạn trong thành phố ("in town") -> "the best".',
          },
          {
            id: 'u06-rev-4-q2',
            type: 'fill',
            prompt: '2. ...but it is nice enough and it was ___ (cheap) than most of the others I looked at.',
            acceptedAnswers: ['cheaper'],
            explanationVi: 'Có "than" -> dùng so sánh hơn "cheaper".',
          },
          {
            id: 'u06-rev-4-q3',
            type: 'fill',
            prompt: "3. It's very close to the Englischer Garten, a beautiful park that is ___ (big) than Central Park in New York!",
            acceptedAnswers: ['bigger'],
            explanationVi: 'Có "than" và "big" là 1 âm tiết CVC -> gấp đôi "g": "bigger".',
          },
          {
            id: 'u06-rev-4-q4',
            type: 'fill',
            prompt: '4. Yesterday, we went to the Deutsches Museum, a big science museum — one of ___ (large) in Europe.',
            acceptedAnswers: ['the largest'],
            explanationVi: 'Cấu trúc "one of + so sánh nhất ... in Europe" -> "the largest".',
          },
          {
            id: 'u06-rev-4-q5',
            type: 'fill',
            prompt: '5. I liked all of it, but ___ (interesting) part for me was the space exhibition.',
            acceptedAnswers: ['the most interesting'],
            explanationVi: 'Phần thú vị NHẤT đối với William trong toàn bộ bảo tàng -> "the most interesting".',
          },
          {
            id: 'u06-rev-4-q6',
            type: 'fill',
            prompt: '6. Tomorrow, we are going to the Residenzmuseum. The guidebook says it is one of ___ (fine) palaces in the whole of Germany.',
            acceptedAnswers: ['the finest'],
            explanationVi: 'Cấu trúc "one of + so sánh nhất ... in the whole of Germany"; "fine" tận cùng -e -> "the finest".',
          },
        ],
      },
    ],
  },
};
