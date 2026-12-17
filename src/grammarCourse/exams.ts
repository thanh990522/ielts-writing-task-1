const family =
  'Education comes from many places, not just formal schooling. People learn from their family, their friends, the television and personal experience among many other ways. Although these avenues of learning are certainly important, I believe that education within schools is much more important, as it lays the foundations for future achievement and wider success as I shall show.\n\nFirstly, formal qualifications which are earned at school are often the entry points to certain careers and jobs. In order to be a lawyer or doctor, you need to do well at school so you can go on to study for professional qualifications. Additionally, many jobs ask for basic qualifications in maths and English when you apply. Without these qualifications, individuals may find their career options limited.\n\nIn addition to this, school also prepares you for relationships outside your family, which is an important aspect of life. School is a good socialisation tool because a student needs to deal with relationships on many different levels, for example with teachers and school friends, and they also need to deal with threats to happiness such as bullying or workloads.\n\nFamilies are important as often children gain their moral outlook and aspirational goals from their parents. However, children can succeed without a favourable family setting to a certain extent. It is doubtful whether they could succeed without schooling.\n\nIn conclusion, although there are many beneficial forms of education, I believe schooling is more important than education within the family. This is because formal education gives you qualifications and socialisation that the family cannot offer.'
const health =
  'Healthcare costs all over the world are rising due to the rise in modern diseases which are a product of unhealthy lifestyles. These lifestyles include poor diet, smoking and lack of exercise. While many people do not need to use medical services, there are others who constantly need medication due to their unhealthy daily lives. In my view people who are responsible for their own illness should have to contribute towards the cost of their medical treatment.\n\nFirst of all, it is important to highlight the fact that ignorance is not an excuse. Information about health and fitness is widely available so everyone should know that smoking and eating fast food are not only bad for our health, but can cause serious diseases. Furthermore, there is a wide range of help services which people can consult for advice on improving their health from doctors to sports trainers and dieticians. People who continue to live unhealthy lifestyles despite advice from doctors or medical professionals should not receive free or reduced cost medical services.\n\nSecondly, it is clear that certain types of treatment are very expensive and some diseases can be prevented by adopting a healthy lifestyle. When public funds are limited, the cost of treating a preventable condition may reduce the amount available for another patient whose operation is costly but necessary. Therefore it could be a good solution to make people pay some money towards the cost of their treatment. If their health improved, this payment could be reduced.\n\nIn conclusion, making people contribute towards the cost of medical treatment for self-inflicted diseases could help reduce this type of disease and make more money available for other people.'
const parents =
  'Although the care of children has traditionally been the role of women, nowadays many men have decided to stay at home to raise children while the woman in the family goes to work. However, some people believe that women have a natural ability for childcare and this role should be left to them. I disagree with this for the following reasons.\n\nFirstly, both men and women have qualities which are important for bringing up and educating children. These qualities are not specific to men or women. Therefore, both genders are able to raise children successfully. If adults say that childcare is a specifically female role, children will receive a message which portrays women as carers only. For example, young girls who are taught to believe that the place of women is in the home may not try hard in school subjects which are more male dominated, such as science.\n\nSecondly, the role of women in the workplace has changed significantly in the last fifty years. Many women now hold senior positions in many areas of employment. Women contribute a range of skills to the workplace which are both valuable and important. In my opinion, women should continue to focus on their careers and ensure that their daughters are aware of the opportunities which are available to them in life. Men should also take on some of the responsibility of childcare and teach their sons that this is a valuable role in society for men as well as women.\n\nIn conclusion, it is important that men and women share childcare duties because both genders have important qualities and skills. However, women and men should also be allowed to focus on their careers and provide strong role models for children.'
import { gap, type Exam } from './model.ts'
export const exams: Record<number, Exam> = {
  1: {
    skill: 'Speaking',
    format: 'Part 1 · Holidays and travel',
    instruction:
      'Trả lời từng câu trong khoảng 30 giây. Nói thành tiếng rồi ghi lại ý chính hoặc câu trả lời để tự kiểm tra.',
    text: '1. What kinds of holidays do you like?\n2. What was the last place you visited on holiday?\n3. What kinds of transport do you use regularly?\n4. How long have you lived in your home town?\n5. Have you travelled to many different places in your country?',
    checks: [
      'Tôi dùng đúng thì theo từng câu hỏi.',
      'Tôi phân biệt since và for.',
      'Mỗi câu trả lời đều có thêm một chi tiết.',
    ],
    model:
      '1. I like beach holidays because I spend most of my working day indoors. A quiet swim in the morning helps me switch off.\n2. I went to Da Nang last summer. My sister and I hired bikes and explored the coast together.\n3. I usually take the bus to work. It stops near my apartment, so I rarely need to drive.\n4. I’ve lived here for about ten years. My family moved here when I started secondary school.\n5. Yes, I have. I’ve visited quite a few towns in the north, but I haven’t been to the Mekong Delta yet.',
  },
  2: {
    skill: 'Writing',
    format: 'Task 1 · Line graph',
    instruction:
      'Dành 20 phút. Chọn đặc điểm chính, viết overview và so sánh các nhóm khi phù hợp.',
    text: 'The graph below shows how elderly people in Europe spent their free time between 1980 and 2010. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    figure: 'leisure',
    words: 150,
    checks: [
      'Tôi giới thiệu biểu đồ bằng hiện tại đơn.',
      'Tôi mô tả dữ liệu quá khứ nhất quán.',
      'Tôi nêu được sự thay đổi thứ hạng của hiking và playing sport.',
    ],
    model:
      'The line graph compares the proportions of elderly Europeans who took part in five different leisure activities over four decades, from the 1980s to the 2010s.\nOverall, hiking became the most popular activity by the end of the period, overtaking sport. Internet use also increased considerably, while going to the theatre was the only activity that ended below its starting level.\nIn the 1980s, 60% of older people played sport, compared with just 20% who went hiking. While participation in hiking was rising steadily by twenty percentage points each decade, the figure for sport reached a peak of 70% in the 2000s before slipping to 65%. By the final decade, four in five older Europeans went hiking.\nReading and going to the theatre followed less consistent patterns. The proportion who read fell from 40% in the 1990s to 20% in the 2000s, then tripled to 60%. Theatre attendance recovered from 30% to 45% over the last two decades. Meanwhile, Internet use rose from only 5% at the start to 50% at the end.',
  },
  3: {
    skill: 'Reading',
    format: 'Multiple choice · The psychology of fame',
    instruction: 'Đọc đoạn văn. Chọn một cặp lý do ở câu đầu và một đáp án cho mỗi câu còn lại.',
    text: 'Until the early 1990s, Western psychologists had not systematically studied the desire for fame, although the amount of celebrity news had been increasing rapidly. Researchers at several US universities began asking why some people sought the spotlight. They surveyed people from a range of cultural backgrounds.\nThose who wanted to be famous often sought social acceptance. Many had found it difficult to make friends as children or had received little recognition from their parents. The researchers suggested that fame might compensate for this earlier lack of attention.\nThe people who wanted to be rich had often grown up with quite different expectations. Their families and friends had encouraged them to succeed. For them, wealth offered a visible measure of achievement.',
    questions: [
      gap(
        'Which TWO childhood experiences were associated with seeking fame? {Few friends + little parental attention}',
        'Đoạn hai đề cập cả khó kết bạn lẫn thiếu sự ghi nhận của cha mẹ.',
        'Few friends + little parental attention/Copying celebrities + wanting wealth/Parental pressure + copying celebrities',
      ),
      gap(
        'How did the researchers reach their conclusions? {Surveying different cultures}',
        'A range of cultural backgrounds tương đương different cultures.',
        'Analysing the news/Surveying different cultures/Interviewing psychologists',
      ),
      gap(
        'What distinguished people who wanted to be rich? {Encouragement from people close to them}',
        'Had encouraged mô tả tác động từ người thân trước khi trưởng thành.',
        'Business training from parents/A lack of friends/Encouragement from people close to them',
      ),
    ],
  },
  4: {
    skill: 'Listening',
    format: 'Section 1 · Student registration',
    instruction:
      'Nghe cuộc trao đổi. Chọn người làm từng việc ở câu 1–3, rồi xác định đúng nơi cung cấp dịch vụ ở câu 4–8.',
    text: 'Andy: Hi, I’m new here. Is this Student Affairs?\nCarol: Yes, I’m Carol. Do you know your way around the campus? I’ll give you a map. Now where are they?\nAndy: There are some on the wall. I’ll grab one. I’m going to go to the library later to book my tour.\nCarol: I’ll book it for you here. There’s a tour at four thirty.\nAndy: Great! I’m going to complete the New Student Form today.\nCarol: Actually, a member of staff at the Administration Office will have to fill that in for you.\nAndy: Where can I find a flat to rent?\nCarol: People often try the Administrative Department, but we have the list here at Student Affairs. Bring your tenancy agreement back here too. I’ll check it for you.\nAndy: I’m going to register with a doctor at the Administrative Department. Can they tell me about the town?\nCarol: For a doctor you’ll need Student Support. They have all the local information too. The Administrative Department deals with official matters like paying your course fees.',
    questions: [
      gap(
        'Finds the campus map → {Andy}',
        'Carol đề nghị giúp nhưng Andy tự thấy bản đồ trên tường.',
        'Andy/Carol/Administration Office',
      ),
      gap(
        'Books the library induction → {Carol}',
        'Carol nhận đặt tour thay Andy.',
        'Andy/Carol/Administration Office',
      ),
      gap(
        'Completes the New Student Form → {Administration Office}',
        'Nhân viên văn phòng mới là người phải điền mẫu.',
        'Andy/Carol/Administration Office',
      ),
      gap(
        'Flat rentals → {Student Affairs}',
        'Carol nói danh sách nằm ngay tại Student Affairs.',
        'Student Support/Administrative Department/Student Affairs',
      ),
      gap(
        'Tenancy agreement → {Student Affairs}',
        'Bring ... back here chỉ văn phòng của Carol.',
        'Student Support/Administrative Department/Student Affairs',
      ),
      gap(
        'Doctor registration → {Student Support}',
        'Carol sửa lại dự định của Andy.',
        'Student Support/Administrative Department/Student Affairs',
      ),
      gap(
        'Local area information → {Student Support}',
        'They trong câu tiếp theo vẫn chỉ Student Support.',
        'Student Support/Administrative Department/Student Affairs',
      ),
      gap(
        'Course fees → {Administrative Department}',
        'Paying your course fees được xếp vào nhóm thủ tục chính thức.',
        'Student Support/Administrative Department/Student Affairs',
      ),
    ],
  },
  5: {
    skill: 'Listening',
    format: 'Section 2 · Museum exhibitions',
    instruction:
      'Điền thông tin cho ba triển lãm. Dùng tối đa ba từ hoặc một số cho mỗi chỗ trống.',
    text: 'Welcome to the Museum of Technology. We’ll be taking a tour of three floors. We begin with The Internet, Past, Present and Future, on the first floor. It opened on July the tenth and its final day will be the thirty-first of July. You’ll see large three-dimensional touch screens showing how we’ll be using computers in five years.\nOn the third floor we have Social Networking, from the first to the thirtieth of August. Look at the world digital map showing how patterns of communication will have changed by the middle of this century.\nThe fourth floor is devoted to Portable Devices of the Twenty-First Century. It opens tomorrow, July the twenty-second, and closes on August the twentieth. You can explore sixth sense technology and see examples of satellite tracking systems that we’ll be using to plan our daily lives.',
    questions: [
      gap(
        'The Internet · Location → {first|1st|1} floor',
        'The first floor là nơi bắt đầu tham quan.',
      ),
      gap(
        'The Internet · Dates → {10th–31st|10th-31st|10–31|10-31|10th to 31st|10 to 31} July',
        'Triển lãm mở từ ngày 10 đến 31 tháng Bảy.',
      ),
      gap(
        'Third floor · Exhibition → {Social} Networking',
        'Tên triển lãm về giao tiếp qua Internet.',
      ),
      gap('Third floor · Display → world {digital map}', 'Điền hai từ đứng sau world.'),
      gap(
        'Portable Devices · Dates → {July 22nd|22nd July|July 22|22 July} – August 20th',
        'Ngày mở cửa là ngày 22 tháng Bảy.',
      ),
      gap('Fourth floor · Display → satellite {tracking systems}', 'Danh từ systems ở số nhiều.'),
    ],
  },
  6: {
    skill: 'Writing',
    format: 'Task 2 · Family and school',
    instruction: 'Dành 40 phút. Nêu mức độ đồng ý, giải thích và đưa ví dụ phù hợp.',
    text: 'The education you receive from your family is more important than the education you receive from school. To what extent do you agree with this statement and why?',
    words: 250,
    checks: [
      'Tôi nêu rõ quan điểm về hai nguồn giáo dục.',
      'Mỗi câu có chủ ngữ và động từ phù hợp.',
      'Tôi kiểm tra dấu phẩy và ranh giới mệnh đề.',
    ],
    model: family,
  },
  7: {
    skill: 'Reading',
    format: 'Sentence completion · Ocean biodiversity',
    instruction: 'Dùng tối đa ba từ nguyên văn từ bài đọc để hoàn thành mỗi câu.',
    text: 'Both fish stocks and mammal biodiversity in the oceans have declined because of overfishing and pollution. In the South Pacific, tuna fishermen now use deep sea nets to avoid catching smaller fish. The number of small fish caught has already fallen.\nIn the Gulf Stream, seasonal warmth is an important factor in maintaining the quantity and variety of marine life. Some fishing companies monitor chlorophyll levels to find areas rich in plankton and reduce unnecessary travel.\nIn the Atlantic, researchers have traced the routes used by whales. They believe the noise of ships interferes with breeding. From quieter shipping routes to changes in fishing methods, each new proposal is useful in the effort to protect the oceans.',
    questions: [
      gap(
        'Overfishing and pollution have reduced {both} marine diversity and fish stocks.',
        'Both ... and liên kết hai đối tượng chịu tác động.',
      ),
      gap(
        'The use of {deep sea nets|nets} has reduced the catch of small fish.',
        'Sau the use of là tên loại lưới số nhiều.',
      ),
      gap(
        'Ocean temperature is {an important factor} in preserving marine life.',
        'Seasonal warmth được diễn đạt lại thành ocean temperature.',
      ),
      gap(
        'The {noise of ships} affects the breeding habits of Atlantic whales.',
        'Noise là danh từ trung tâm số ít.',
      ),
      gap(
        'In protecting marine life, each creative idea {is useful}.',
        'Each đi với is. Dùng nguyên cụm có trong câu cuối.',
      ),
    ],
  },

  8: {
    skill: 'Speaking',
    format: 'Part 2 · A traditional dish',
    instruction: 'Chuẩn bị trong 1 phút. Nói từ 1 đến 2 phút và ghi lại phần trả lời hoặc dàn ý.',
    text: 'Describe a traditional dish from your country.\n• What is it made from?\n• How do you cook it?\n• When do people eat it?\nExplain why you like or dislike it.',
    checks: [
      'Tôi dùng lượng từ với đúng loại danh từ.',
      'Tôi mô tả cách nấu theo thứ tự.',
      'Tôi kể một kỷ niệm hoặc giải thích sở thích.',
    ],
    model:
      'I’d like to talk about bánh xèo, a crispy pancake that my family often makes at weekends. For the batter we mix some rice flour with water, a little turmeric and a small amount of coconut milk. We also need a few prawns, some thin slices of pork and a handful of bean sprouts.\nFirst, my mother heats a little oil in a heavy pan. She adds the meat and prawns, then pours in just enough batter to cover the bottom. As soon as the edges start to turn golden, she adds the bean sprouts and folds the pancake in half.\nWe usually have it for lunch when our relatives come over. Everyone takes a piece, wraps it in a lettuce leaf with fresh herbs and dips it in fish sauce. I love the contrast between the hot pancake and the cool leaves. I also enjoy the sound it makes when the batter hits the pan. It always reminds me of a busy Sunday at home.',
  },
  9: {
    skill: 'Writing',
    format: 'Task 1 · Bar chart',
    instruction:
      'Dành 20 phút để tóm tắt và so sánh tỷ lệ lao động bán thời gian. Đọc các cột theo giá trị xấp xỉ.',
    text: 'The graph below shows the percentage of part-time workers in each country of the United Kingdom in 1980 and 2010. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    figure: 'employment',
    words: 150,
    checks: [
      'Tôi dùng the UK và tên các vùng đúng mạo từ.',
      'Tôi so sánh tỷ lệ trong từng vùng.',
      'Tôi nêu cả xu hướng chung và vùng ngoại lệ.',
    ],
    model:
      'The bar chart compares the percentages of workers in part-time employment in the four countries of the United Kingdom in 1980 and 2010.\nOverall, part-time work was more common in Wales and England than in the other two countries in both years. Northern Ireland was the only country where the proportion of people working part time fell over the period.\nIn 1980, roughly a third of workers in Wales had a part-time job, compared with just over a quarter in England. By 2010 the figure for Wales had climbed to approximately 38%, while the proportion in England had risen to just above 30%. Wales therefore remained at the top of the group.\nThe order of the other two countries changed. In Scotland, the figure increased from just over 10% to around a fifth of the workforce. By contrast, the percentage in Northern Ireland slipped from about 17% in 1980 to approximately 15% in 2010, leaving it with the lowest proportion of the four countries.',
  },
  10: {
    skill: 'Reading',
    format: 'Table completion · The life of punk',
    instruction:
      'Hoàn thành các mục theo trình tự phát triển của một tiểu văn hóa. Dùng tối đa ba từ trong bài.',
    text: 'The birth of a subculture begins with cultural pioneers. In Britain, the stylist Malcolm McLaren helped create the punk look. In the 1970s these new ideas attracted a wider audience. A weak economy and high unemployment encouraged what researchers call the subcultural embrace.\nAfter this period of rapid growth comes a plateau. Members develop shared sub-norms of dress, behaviour and music. Mohawk hairstyles and piercings, for instance, made punks stand out from the crowd.\nAt this stage, smaller groups can break away. They sometimes display anti-social behaviour and distance themselves from the original movement. Finally, as a subculture ages and becomes familiar, its eventual rejection makes space for something new. In the case of punk, dance music and the New Romantics gained ground.',
    questions: [
      gap('Stage 1 · Subculture {birth} → cultural pioneers', 'Birth chỉ thời điểm hình thành.'),
      gap(
        'Stage 2 · Subcultural {embrace} → growing acceptance',
        'Embrace diễn tả giai đoạn được nhiều người đón nhận.',
      ),
      gap(
        'Stage 2 · Economic decline and {unemployment}',
        'High unemployment đi cùng a weak economy.',
      ),
      gap(
        'Plateau · Common musical and fashion {sub-norms|subnorms}',
        'Shared được thay bằng common.',
      ),
      gap(
        'Breakaway groups · {anti-social behaviour|antisocial behaviour} and rejection of the main group',
        'Bài nêu hành vi của nhóm nhỏ tách ra.',
      ),
      gap(
        'Final stage · {eventual rejection|rejection} → new movements',
        'Finally báo hiệu giai đoạn cuối.',
      ),
    ],
  },
  11: {
    skill: 'Listening',
    format: 'Section 3 · The New Seven Wonders',
    instruction: 'Nghe ba sinh viên trao đổi về dự án. Chọn phương án diễn đạt đúng ý người nói.',
    text: 'Alison: How much research have you two done for the project?\nGreg: Less than I planned, but I’ve found some useful books.\nKirsty: I think we need a more specific focus. The title Dr Jones suggested is too vague. Instead of describing the New Seven Wonders, why don’t we study how they were chosen?\nAlison: Didn’t some places get more votes than there were people in the country?\nGreg: Yes, it was like a talent show. It wasn’t nearly as scientific as political elections. Anyone with Internet access could vote as often as they wanted.\nKirsty: Most votes came from a site’s own country. Travellers chose the ancient wonders. We could compare the lists to see how the identity of the voters changes the result.\nGreg: Excellent. Our project will be considerably more original than the others in our class, though I’m worried about finding enough time to read.',
    questions: [
      gap(
        'What does Kirsty propose? {Narrow the focus}',
        'More specific đồng nghĩa với phạm vi hẹp hơn.',
        'Keep the original title/Narrow the focus/Make it more general',
      ),
      gap(
        'How scientific was the vote? {Much less scientific than political elections}',
        'Not nearly as scientific as chỉ khoảng cách lớn.',
        'More scientific than a talent show/As scientific as an election/Much less scientific than political elections',
      ),
      gap(
        'What do the students want to show? {Who votes affects the outcome}',
        'So sánh người đi du lịch và người dân trong nước.',
        'Tourism affects national income/Who votes affects the outcome/Online voting is expensive',
      ),
      gap(
        'Why does Greg like the project? {It will stand out from the others}',
        'More original là nét khác biệt Greg nhấn mạnh.',
        'They have read enough/Their tutor expects better results/It will stand out from the others',
      ),
    ],
  },
  12: {
    skill: 'Speaking',
    format: 'Part 3 · Crime',
    instruction:
      'Trả lời trực tiếp, giải thích và cho ví dụ. Dùng động từ khuyết thiếu để phân biệt nghĩa vụ, lời khuyên và khả năng.',
    text: '1. Why do you think people become criminals?\n2. What should the role of prisons be, punishment or rehabilitation?\n3. What is the best way to deal with juvenile crime?\n4. Do you think people commit crimes because of violence on TV or in video games?\n5. Is crime always linked to poverty?',
    checks: [
      'Tôi trả lời đủ các câu hỏi.',
      'Tôi dùng động từ nguyên mẫu sau modal.',
      'Tôi dùng may hoặc might khi chưa chắc chắn.',
    ],
    model:
      '1. People may break the law for very different reasons. Someone in debt might see theft as a quick solution, while a teenager might simply want to impress friends.\n2. Prisons must protect the public, but they should also help people return to society. Training can give former prisoners a genuine chance of finding work.\n3. I think young offenders should receive guidance as early as possible. A mentor could help a teenager return to school and avoid the group that encouraged the offence.\n4. Violent images might influence some viewers, but we should be careful about assuming a direct link. Two children who play the same game can react quite differently.\n5. No. Someone with a well-paid job can still commit fraud. Poverty may increase certain pressures, but it cannot explain every offence.',
  },
  13: {
    skill: 'Listening',
    format: 'Section 3 · Earthquake research',
    instruction:
      'Nghe ba sinh viên trao đổi về bài luận. Điền tối đa ba từ hoặc một số vào mỗi mục theo người nói.',
    text: 'Andrew: How are your essays on earthquakes going? I think it’s a fascinating topic.\nPenny: I should have made my topic more narrow. There’s far too much to cover.\nAndrew: I’d rather have too much material than too little.\nTerry: I agree with Andrew. It’s a fascinating subject.\nPenny: Andrew, how did you get on with the statistics?\nAndrew: It was difficult to find relevant information, but I’ve now got figures on past earthquakes.\nPenny: I’ve concentrated on plate movement. What about you, Terry?\nTerry: I didn’t find much information on future predictions. I should have looked at measurement instead.\nAndrew: Some earthquakes could have been predicted from earlier patterns.\nPenny: My research shows that the Earth is constantly moving. That movement creates mountains and sometimes causes earthquakes.\nTerry: I’ll have to change my focus.',
    questions: [
      gap(
        'Penny · Topic should have been more {narrow}',
        'Penny thấy chủ đề quá rộng và khó tổ chức.',
      ),
      gap('Terry · Agrees with {Andrew}', 'Terry đồng ý với Andrew về độ thú vị của chủ đề.'),
      gap(
        'Andrew · Difficult to find {relevant information}',
        'Cụm này đứng ngay sau difficult to find.',
      ),
      gap(
        'Terry · Not {much information} on future predictions',
        'Information không đếm được nên dùng much.',
      ),
      gap(
        'Penny · The Earth is {constantly moving}',
        'Đáp án gồm cả trạng từ và động từ dạng V-ing.',
      ),
    ],
  },
  14: {
    skill: 'Speaking',
    format: 'Part 3 · Globalization',
    instruction:
      'Phát triển từng câu trả lời bằng một lý do hoặc ví dụ. Dùng câu điều kiện khi cần diễn đạt giả định.',
    text: '1. What are the main disadvantages of globalization?\n2. Do you think globalization has made the world a better place?\n3. How has globalization changed the way we travel and communicate?\n4. How has globalization benefited people in your country?\n5. What are the consequences of allowing large companies to sell their products all over the world?',
    checks: [
      'Tôi phân biệt giả định hiện tại và quá khứ.',
      'Tôi tránh will trong mệnh đề if thông thường.',
      'Tôi đưa ví dụ cụ thể ở địa phương.',
    ],
    model:
      '1. If a large international chain enters a small market, local shops may struggle to compete. Customers can end up with fewer independent shops to choose from.\n2. On balance, yes. If researchers had not shared their findings across borders, many medical advances would have taken much longer.\n3. It has made international travel easier to plan. If I need to change a booking abroad, I can usually contact the hotel directly.\n4. In Vietnam, small producers can now sell coffee to buyers overseas. Without those links, many growers would depend on a single local buyer.\n5. Global sales can lower prices. However, if a few companies control the market, they may eventually be able to dictate prices themselves.',
  },

  15: {
    skill: 'Reading',
    format: 'True, False, Not Given · Museums',
    instruction:
      'Chọn True nếu nhận định phù hợp, False nếu trái với bài đọc và Not Given nếu thiếu thông tin để kết luận.',
    text: 'Who should keep objects taken from their countries of origin? Well-funded museums in developed countries often have greater financial resources for preservation than institutions in the countries where the objects were found. Archaeologist Irene Havers argues that these museums can provide the expertise necessary for conservation.\nMajor museums are often in capital cities that attract many tourists. The income from visitors helps to maintain the collections.\nOther academics say that objects should be returned so that people can learn about their own history. Dr Philips argues that foreign researchers may sometimes miss something important when interpreting objects from another culture. Havers responds that particularly old and valuable objects should be handled only by experienced experts.',
    questions: [
      gap(
        'Museums in developed countries have better financial resources for preservation. {True}',
        'Greater financial resources xác nhận nhận định.',
        'True/False/Not Given',
      ),
      gap(
        'Most tourists visit museums in famous capital cities. {Not Given}',
        'Many tourists không cho biết tỷ lệ có phải đa số hay không.',
        'True/False/Not Given',
      ),
      gap(
        'Some academics support returning objects for educational reasons. {True}',
        'So that people can learn diễn tả mục đích giáo dục.',
        'True/False/Not Given',
      ),
      gap(
        'Dr Philips said that researchers always misunderstood foreign cultures. {False}',
        'May sometimes khác với khẳng định luôn hiểu sai.',
        'True/False/Not Given',
      ),
      gap(
        'Havers said only experts can categorise ancient objects. {Not Given}',
        'Bà nói về việc trực tiếp xử lý hiện vật, không đề cập phân loại.',
        'True/False/Not Given',
      ),
    ],
  },
  16: {
    skill: 'Writing',
    format: 'Task 2 · Paying for health care',
    instruction:
      'Dành 40 phút. Trình bày quan điểm, giải thích và đưa ví dụ từ kiến thức hoặc trải nghiệm của bạn.',
    text: 'People who cause their own illnesses through unhealthy lifestyles and poor diets should have to pay more for health care. To what extent do you agree or disagree with this opinion?',
    words: 250,
    checks: [
      'Tôi làm rõ quan điểm về chi phí y tế.',
      'Mọi đại từ đều có đối tượng quy chiếu rõ ràng.',
      'Tôi dùng this, these và such đúng ngữ cảnh.',
    ],
    model: health,
  },
  17: {
    skill: 'Reading',
    format: 'Matching headings · Fashion',
    instruction: 'Ghép từng đoạn A–E với một tiêu đề. Ba tiêu đề không được sử dụng.',
    text: 'A. Semiotics examines the way signs carry meaning. A semiotic approach to fashion asks what a garment signifies to someone who sees it and how that meaning is created.\nB. The body itself can become a medium for messages. Hairstyles, jewellery and tattoos allow people to express ideas about themselves before they speak.\nC. Matching clothes can bring strangers together. A school uniform or a scarf in a team’s colours helps its wearers recognise one another as members of a community.\nD. Observers often assume that a style of dress reveals the personality of its wearer. Such judgements can be unfair, since clothes may suggest qualities that the individual does not possess.\nE. Despite its limitations, studying clothing helps historians understand the values and customs of societies in different periods. A garment can reveal much about the culture in which it was worn.\ni. Connecting fashion and character\nii. Fashion as a tool for unifying people\niii. Fashion is like a language\niv. The effect of consumerism on fashion\nv. Using fashion to develop cultural knowledge\nvi. Explaining fashion with signs\nvii. Individual and group identity in fashion\nviii. Fashioning the body for communication',
    questions: [
      gap(
        'Section A → {vi}',
        'Semiotics là phương pháp phân tích dấu hiệu.',
        'i/ii/iii/iv/v/vi/vii/viii',
      ),
      gap(
        'Section B → {viii}',
        'Tóc, trang sức và hình xăm đều dùng cơ thể để truyền tải thông điệp.',
        'i/ii/iii/iv/v/vi/vii/viii',
      ),
      gap(
        'Section C → {ii}',
        'Đồng phục và khăn cổ cùng minh họa sự gắn kết.',
        'i/ii/iii/iv/v/vi/vii/viii',
      ),
      gap(
        'Section D → {i}',
        'Đoạn này nói về suy đoán tính cách từ cách mặc.',
        'i/ii/iii/iv/v/vi/vii/viii',
      ),
      gap(
        'Section E → {v}',
        'Trang phục cung cấp thông tin văn hóa cho nhà sử học.',
        'i/ii/iii/iv/v/vi/vii/viii',
      ),
    ],
  },
  18: {
    skill: 'Speaking',
    format: 'Part 2 · A favourite film',
    instruction:
      'Chuẩn bị trong 1 phút rồi nói tối đa 2 phút. Ghi lại câu trả lời để kiểm tra các dạng bị động.',
    text: 'Describe a film that you particularly liked.\n• What is it called?\n• What is it about?\n• Why do you like it?\nExplain what types of people would like the film.',
    checks: [
      'Tôi giới thiệu tên phim và bối cảnh.',
      'Tôi dùng be đúng thì và theo sau bằng V3.',
      'Tôi giải thích ai có thể thích phim và vì sao.',
    ],
    model:
      'A film I particularly enjoyed was a short documentary called The Last Crossing. It was filmed in a small riverside village where a bridge was being built to replace an old ferry. The story is told through the eyes of the woman who has operated the boat for most of her adult life.\nAt first I expected a simple story about transport. Instead, we are shown how much the passengers depend on the conversations they have every morning. One scene was shot entirely from the back of the boat. You hear children talking about school while the new bridge slowly comes into view.\nI loved that scene because it reminded me of the ferry I took to visit my grandparents. I think the film would appeal to people who enjoy quiet stories about ordinary lives. It could also be shown to students interested in how a single building project can change a community.',
  },
  19: {
    skill: 'Listening',
    format: 'Diagram labelling · The rainforest',
    instruction: 'Quan sát sơ đồ từ dưới lên. Nghe và điền tối đa ba từ hoặc một số vào mỗi nhãn.',
    text: 'Today we’ll explore the layers of the rainforest. Starting at the bottom, we can hardly see the forest floor, which is covered with leaves and branches. This area is home to spiders and many other creatures.\nOccasionally there is a shrub layer. This layer, which is found only near rivers, contains small trees and shrubs. It attracts amphibians.\nThe next area is dark, hot and damp. It is called the understory, written as one word. Snakes and lizards live here.\nThe canopy forms a roof of densely packed treetops, which block the light. A few exceptionally tall trees rise above this roof into the emergent zone. These upper branches provide a perfect environment for birds and insects.',
    figure: 'forest',
    questions: [
      gap(
        '① Forest floor · Covered with {leaves and branches}',
        'Sau covered with là cụm ba từ gồm cả and.',
      ),
      gap('② Shrub layer · Found only {near rivers}', 'Giữ giới từ chỉ vị trí và rivers số nhiều.'),
      gap(
        '③ {Understory|understorey} · Dark, humid area below the canopy',
        'Tên tầng rừng này được viết liền.',
      ),
      gap(
        '④ Emergent zone · A {perfect environment for|environment for} birds and insects',
        'Giới từ for nối environment với nhóm sinh vật.',
      ),
    ],
  },
  20: {
    skill: 'Writing',
    format: 'Task 2 · Childcare and careers',
    instruction:
      'Dành 40 phút. Nêu mức độ đồng ý với nhận định trong đề, giải thích và minh họa bằng ví dụ.',
    text: 'Women are better at childcare than men. Therefore, they should focus more on raising children and less on their working lives. To what extent do you agree or disagree with this statement?',
    words: 250,
    checks: [
      'Tôi trả lời cả hai vế của nhận định.',
      'Tôi xác định danh từ trung tâm trước khi chia động từ.',
      'Cụm bổ nghĩa đứng gần đúng đối tượng.',
    ],
    model: parents,
  },
}
