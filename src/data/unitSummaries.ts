import type { AccentColor } from '../types/curriculum';

export interface UnitSummary {
  id: string;
  number: number;
  title: string;
  titleVi: string;
  bookPages: string;
  pdfPages: string;
  accentColor: AccentColor;
  overviewVi: string;
  vocabCount: number;
  grammarCount: number;
  readingCount: number;
  listeningCount: number;
}

export const UNIT_SUMMARIES: UnitSummary[] = [
  {
    id: 'unit-01',
    number: 1,
    title: 'Daily Life',
    titleVi: 'Cuộc Sống Hằng Ngày',
    bookPages: 'p.10–19',
    pdfPages: 'p.11–20',
    accentColor: 'indigo',
    overviewVi:
      'Unit 1 xây dựng nền tảng từ vựng và ngữ pháp thiết yếu để mô tả thói quen hằng ngày, giờ giấc, việc nhà và hoạt động giải trí của học sinh – sinh viên. Bạn sẽ luyện kỹ năng đọc lướt chọn đáp án (Reading), nhận diện từ đồng nghĩa/bẫy gây nhiễu trong Listening, nói trôi chảy 1–2 phút về một ngày bình thường (IELTS Speaking Part 2 nền tảng) và viết đoạn văn miêu tả lịch trình mạch lạc với từ nối trình tự thời gian.',
    vocabCount: 24,
    grammarCount: 3,
    readingCount: 3,
    listeningCount: 1,
  },
  {
    id: 'unit-02',
    number: 2,
    title: 'House and Home',
    titleVi: 'Nhà Cửa & Chỗ Ở',
    bookPages: 'p.20–33',
    pdfPages: 'p.21–34',
    accentColor: 'emerald',
    overviewVi:
      'Unit 2 trang bị hệ thống từ vựng toàn diện về các phòng trong nhà, đồ nội thất, các loại hình nhà ở và chỗ ở sinh viên đại học (ký túc xá trong khuôn viên trường vs. nhà thuê riêng). Bạn sẽ nắm vững cách đặt câu phủ định, câu hỏi Yes/No và Wh- trong thì Hiện tại đơn, vị trí chính xác của trạng từ tần suất và giới từ chỉ vị trí; đồng thời luyện IELTS Listening giới hạn số từ (2–3 words), đọc điền ghi chú đối chiếu 2 văn bản, thảo luận so sánh chọn chỗ ở và viết email thân mật phản hồi bạn bè.',
    vocabCount: 26,
    grammarCount: 3,
    readingCount: 3,
    listeningCount: 2,
  },
  {
    id: 'unit-03',
    number: 3,
    title: 'Hobbies, Leisure and Entertainment',
    titleVi: 'Sở thích, Thời gian rảnh và Giải trí',
    bookPages: 'p.34–46',
    pdfPages: 'p.35–47',
    accentColor: 'amber',
    overviewVi:
      'Unit 3 giúp bạn làm chủ từ vựng về các hoạt động giải trí, thể thao mạo hiểm và động từ đi kèm (play / do / go), đồng thời phân biệt chính xác thì Hiện tại đơn (Present Simple) và Hiện tại tiếp diễn (Present Continuous) cùng nhóm Động từ trạng thái (State Verbs). Bạn sẽ luyện kỹ năng nhận diện "bẫy gây nhiễu" (distractors) trong IELTS Reading True/False/Not Given và Listening Multiple Choice, mô tả môn thể thao/tranh ảnh trong Speaking, và viết tin nhắn trả lời bạn bè khi tham gia lễ hội phim.',
    vocabCount: 24,
    grammarCount: 4,
    readingCount: 3,
    listeningCount: 1,
  },
  {
    id: 'unit-04',
    number: 4,
    title: 'Travel and Holidays',
    titleVi: 'Du lịch và Kỳ nghỉ',
    bookPages: 'p.47–57',
    pdfPages: 'p.48–58',
    accentColor: 'sky',
    overviewVi:
      'Unit 4 trang bị trọn bộ từ vựng về các loại hình kỳ nghỉ (city break, beach holiday, adventure holiday, language exchange...), 12 cụm hoạt động du lịch thông dụng và các tính từ miêu tả trải nghiệm. Về ngữ pháp, bạn sẽ làm chủ cách kết hợp Quá khứ đơn (Past Simple) và Hiện tại đơn (Present Simple), động từ bất quy tắc, cùng liên từ chỉ nguyên nhân – kết quả (because / as / so). Đồng thời, bạn sẽ luyện kỹ năng đọc nối thông tin (Matching People to Holidays), nghe phỏng vấn radio (Anna’s Cultural Exchange), nói IELTS Speaking Part 2 (1–2 phút) về một chuyến đi yêu thích, và viết email kể về kỳ nghỉ dài 150–175 từ.',
    vocabCount: 25,
    grammarCount: 3,
    readingCount: 2,
    listeningCount: 2,
  },
  {
    id: 'unit-05',
    number: 5,
    title: 'Food',
    titleVi: 'Ẩm thực & Nấu nướng',
    bookPages: 'p.58–69',
    pdfPages: 'p.59–70',
    accentColor: 'rose',
    overviewVi:
      'Unit 5 giúp bạn xây dựng vốn từ vựng phong phú về ẩm thực quốc tế, nhóm nguyên liệu, phương pháp chế biến món ăn và lễ hội ẩm thực. Về ngữ pháp, bạn sẽ nắm vững danh từ đếm được / không đếm được, lượng từ (a/an, some, any, much, many, a lot of) và cách dùng câu mệnh lệnh kết hợp từ nối trình tự (First, Next, Then, After this, Finally) để mô tả quy trình nấu một món ăn — nền tảng trực tiếp cho IELTS Reading (True/False/Not Given & Sentence Completion), Listening (Matching & Process Labelling), Speaking Part 1–2 và Writing Task 1 Process.',
    vocabCount: 26,
    grammarCount: 4,
    readingCount: 3,
    listeningCount: 2,
  },
  {
    id: 'unit-06',
    number: 6,
    title: 'Transport and Places in Town',
    titleVi: 'Giao thông & Địa điểm trong Thành phố',
    bookPages: 'p.70–79',
    pdfPages: 'p.71–80',
    accentColor: 'violet',
    overviewVi:
      'Unit 6 mở rộng vốn từ vựng thiết yếu về các công trình biểu tượng, địa điểm công cộng trong thành phố, phương tiện giao thông, giới từ chỉ vị trí trên bản đồ và tính từ miêu tả đô thị. Trọng tâm ngữ pháp là So sánh hơn (Comparatives) và So sánh nhất (Superlatives) với đầy đủ quy tắc biến đổi chính tả và tính từ bất quy tắc. Bạn sẽ luyện chuyên sâu IELTS Reading (đọc hiểu biển báo, tin nhắn, email thực tế), Listening (điền thông tin số/mã bưu chính/đánh vần & dán nhãn bản đồ Map Labelling), Speaking (so sánh phương tiện & giới thiệu quê hương) và Writing (viết email tư vấn du lịch dài ~100 từ).',
    vocabCount: 26,
    grammarCount: 3,
    readingCount: 2,
    listeningCount: 2,
  },
  {
    id: 'unit-07',
    number: 7,
    title: 'Jobs, Work and Study',
    titleVi: 'Công việc, Nghề nghiệp và Học tập',
    bookPages: 'p.80–91',
    pdfPages: 'p.81–92',
    accentColor: 'teal',
    overviewVi:
      'Unit 7 tập trung vào chủ đề Công việc, Nghề nghiệp và Học tập (Jobs, Work and Study). Bạn sẽ học hệ thống từ vựng về kỹ năng & năng lực cá nhân, các công việc làm thêm mùa hè (summer jobs) và từ vựng môi trường làm việc (nhà hàng, khách sạn, cửa hàng). Về ngữ pháp, bạn sẽ nắm vững cách dùng động từ khuyết thiếu can / can\'t / could / couldn\'t để diễn tả khả năng ở hiện tại và quá khứ, cùng giới từ in / on / at trong ngữ cảnh công việc và thời gian. Ở các kỹ năng IELTS, bạn sẽ luyện chiến thuật đoán loại thông tin còn thiếu trong Listening Note Completion, kỹ thuật đọc lướt (skimming) và xử lý dạng bài True / False / Not Given trong Reading, cách mở rộng câu trả lời bằng lý do và ví dụ trong Speaking, và viết email ứng tuyển việc làm mùa hè chuẩn cấu trúc 60–80 từ.',
    vocabCount: 24,
    grammarCount: 2,
    readingCount: 1,
    listeningCount: 1,
  },
  {
    id: 'unit-08',
    number: 8,
    title: 'Health and Medicine',
    titleVi: 'Sức khỏe và Y học',
    bookPages: 'p.92–102',
    pdfPages: 'p.93–103',
    accentColor: 'orange',
    overviewVi:
      'Unit 8 khám phá chủ đề Sức khỏe, Lối sống lành mạnh và Cách thư giãn (Health and Medicine). Bạn sẽ mở rộng vốn từ vựng về các môn thể thao, thói quen sống khỏe (chế độ ăn, giấc ngủ, tập luyện), các cách giảm căng thẳng mùa thi và cụm động từ cố định (collocations) chủ đề sức khỏe. Về ngữ pháp, bạn sẽ làm chủ hai cấu trúc trọng tâm: should / shouldn\'t để đưa ra lời khuyên & quan điểm, và have to / don\'t have to để phân biệt quy định bắt buộc với sự lựa chọn không bắt buộc. Về kỹ năng IELTS, bạn sẽ luyện Listening Matching (ghép quan điểm theo người nói) & Multiple-Choice (tránh bẫy gây nhiễu), Reading Opinion-based Essay với chiến thuật trắc nghiệm, Speaking mô tả tranh 3 bước kèm lời khuyên sức khỏe, và Writing viết email khuyên bạn cách giữ sức khỏe (80–100 từ).',
    vocabCount: 24,
    grammarCount: 2,
    readingCount: 1,
    listeningCount: 2,
  },
  {
    id: 'unit-09',
    number: 9,
    title: 'Language',
    titleVi: 'Ngôn ngữ & Học ngoại ngữ',
    bookPages: 'p.103–113',
    pdfPages: 'p.104–114',
    accentColor: 'cyan',
    overviewVi:
      'Unit 09 xoay quanh chủ đề Ngôn ngữ và phương pháp học ngoại ngữ. Bạn sẽ nắm vững từ vựng về cách học tiếng Anh, giới từ đi kèm động từ giao tiếp, cụm kết hợp từ (collocations với make/do/have/take/hold), thì tương lai dự định với be going to, kỹ năng tóm tắt ý chính & điền từ rút gọn trong IELTS Reading, thuyết trình 1–2 phút chuẩn IELTS Speaking Part 2 và viết bài luận 4 đoạn phân tích ưu – nhược điểm (nền tảng IELTS Writing Task 2).',
    vocabCount: 24,
    grammarCount: 3,
    readingCount: 2,
    listeningCount: 1,
  },
  {
    id: 'unit-10',
    number: 10,
    title: 'Science and Technology',
    titleVi: 'Khoa học & Công nghệ',
    bookPages: 'p.114–123',
    pdfPages: 'p.115–124',
    accentColor: 'fuchsia',
    overviewVi:
      'Unit 10 — bài học cuối cùng của giáo trình Mindset for IELTS Foundation — trang bị cho bạn vốn từ vựng công nghệ hiện đại (thiết bị số, động từ Internet, lỗi chính tả thường gặp, tính năng smartphone), cấu trúc dự đoán tương lai với will/won\'t, và đặc biệt là nền tảng ngôn ngữ mô tả xu hướng biểu đồ đường (Language of Change & Trends) — bước đệm trực tiếp cho IELTS Academic Writing Task 1.',
    vocabCount: 26,
    grammarCount: 3,
    readingCount: 2,
    listeningCount: 2,
  },
];

export const TOTAL_VOCAB_COUNT = UNIT_SUMMARIES.reduce((sum, u) => sum + u.vocabCount, 0);
