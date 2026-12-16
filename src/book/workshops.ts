import type { Chart, Exercise } from '../course.ts'

type Pair = [Exercise, Exercise]
type Source = Chart | 'airports' | 'canadaEducation' | 'rice' | 'news' | 'acid' | 'diet'
function q(prompt: string, answer: string, why: string, terms: string, source?: Source): Exercise {
  const figure =
    source === 'airports' ||
    source === 'canadaEducation' ||
    source === 'rice' ||
    source === 'news' ||
    source === 'acid' ||
    source === 'diet'
      ? { plot: source }
      : { chart: source }
  return { prompt, answer, why, concepts: terms.split(';'), ...figure }
}
const hard = (task: Exercise): Exercise => ({ ...task, advanced: true })
const report = (task: Exercise): Exercise => ({ ...hard(task), report: true })
function unit(
  title: string,
  rule: string,
  tip: string,
  example: string,
  practice: Pair,
  homework: Pair,
  advanced = false,
) {
  return { title, rule, tip, example, practice, homework, advanced }
}

// Each lesson has a guided pair and a transfer pair. Keep the order stable for saved work.
export const workshops: Record<string, ReturnType<typeof unit>> = {
  '1-1': unit(
    'Đọc đúng câu hỏi',
    'Hình → đại lượng → nhóm → thời gian',
    'Đọc cả tiêu đề và chú giải. Xác định mỗi điểm, cột hoặc ô biểu thị điều gì trước khi mô tả xu hướng.',
    'The table compares book loans at three libraries in three different years.',
    [
      q(
        'Viết một câu giới thiệu dạng hình, hai phương tiện, đơn vị và thời gian.',
        'The line graph shows rail and bus passenger numbers in millions from 2016 to 2022.',
        'Mỗi điểm biểu thị số triệu lượt khách tại một mốc.',
        'line;rail|train;bus;millions|million',
        'line',
      ),
      q(
        'Viết một câu nêu quy trình được minh họa và số công đoạn.',
        'The diagram shows the six stages of recycling plastic bottles.',
        'Đọc tên quy trình và đếm các bước theo mũi tên.',
        'diagram|process;six|6;bottles',
        'process',
      ),
    ],
    [
      q(
        'Viết một câu nêu hai nhóm tuổi, đối tượng được đếm và năm khảo sát.',
        'The bar chart compares club membership among students aged 12–14 and 15–17 in 2023.',
        'Ba cụm cột là ba câu lạc bộ. Hai màu biểu thị hai nhóm tuổi.',
        'club|clubs;students|pupils',
        'bar',
      ),
      q(
        'Giới thiệu cặp bản đồ bằng một câu có địa danh và hai năm.',
        'The maps show how Riverside changed between 2000 and 2020.',
        'Hai mặt bằng cùng nơi ở hai mốc cho phép mô tả sự thay đổi.',
        'maps;Riverside',
        'map',
      ),
    ],
  ),
  '1-2': unit(
    'Tự soát bốn tiêu chí',
    'Đủ ý → rõ mạch → đúng từ → đúng câu',
    'TA kiểm tra nhận xét có căn cứ. CC kiểm tra quan hệ giữa các câu. LR kiểm tra kết hợp từ. GRA kiểm tra chủ ngữ, động từ và dấu câu.',
    'Rail travel grew. By contrast, bus use declined.',
    [
      q(
        'TA · Viết lại “Rail use rose because fares fell.” Chỉ giữ nhận xét có bằng chứng và thêm hai mốc đầu, cuối.',
        'Rail use rose from 20 million passengers in 2016 to 70 million in 2022.',
        'Hình cho số khách và thời gian. Nguyên nhân về giá vé là suy đoán.',
        'rail|train;million',
        'line',
      ),
      q(
        'CC · Nối “Bus use fell. Rail use increased.” bằng while.',
        'Bus use fell while rail use increased.',
        'While đặt hai xu hướng trái chiều trong cùng một câu.',
        'while;bus;rail',
      ),
    ],
    [
      q(
        'LR · Thay cụm made a rise bằng một động từ trong “Sales made a rise from 40 to 50 units.”',
        'Sales rose from 40 to 50 units.',
        'Rose hoặc increased diễn đạt trực tiếp chiều thay đổi.',
        'rose|increased|grew;units',
      ),
      q(
        'GRA · Sửa hòa hợp chủ ngữ, dạng từ và dấu câu trong “the number of visitors have risen steady since 2015”.',
        'The number of visitors has risen steadily since 2015.',
        'Number là danh từ chính số ít. Risen cần trạng từ steadily.',
        'has;steadily',
      ),
    ],
  ),
  '1-3': unit(
    'Diễn giải mà giữ nghĩa',
    'how many + N + V ↔ the number of + N',
    'Đổi trật tự hoặc dạng từ trước. Kiểm tra lại nhóm người, địa điểm, đại lượng và thời gian. Tên riêng có thể giữ nguyên.',
    'The table shows how many books were borrowed. → The table presents figures for book loans.',
    [
      q(
        'Viết lại bằng the number of. “The chart shows how many people visited Rome in 2018.”',
        'The chart illustrates the number of visitors to Rome in 2018.',
        'Visitors to Rome giữ đúng nghĩa người đến thăm thành phố.',
        'number of;Rome',
      ),
      q(
        'Thay shows bằng compares và giữ hai thành phố. “The graph shows rent levels in Hanoi and Hue in 2019.”',
        'The graph compares rents in Hanoi and Hue in 2019.',
        'Compares cần các đối tượng có thể đối chiếu.',
        'compares;Hanoi;Hue',
      ),
    ],
    [
      q(
        'Dùng how many để diễn đạt lại “The table gives the number of passengers at four airports between 2000 and 2015.”',
        'The table shows how many passengers used four airports from 2000 to 2015.',
        'Sau how many dùng trật tự câu kể.',
        'how many;passengers;airports',
        'airports',
      ),
      hard(
        q(
          'Dùng cụm danh từ bắt đầu bằng changes để viết lại “The charts show how educational attainment in Canada changed between 1960 and 2010.”',
          'The charts illustrate changes in educational attainment in Canada between 1960 and 2010.',
          'Change chuyển thành danh từ đi với in. Chia illustrate theo charts.',
          'changes;Canada|Canadian|Canadians',
          'canadaEducation',
        ),
      ),
    ],
  ),
  '1-4': unit(
    'Đặt đúng mẫu số',
    'the proportion of + tổng thể + who / that + V',
    'Xác định ai nằm trong tổng thể. Tỷ lệ trong từng nhóm khác với tỷ lệ của nhóm đó trong toàn bộ mẫu.',
    '40% of adults cycled. ≠ 40% of cyclists were adults.',
    [
      q(
        'Viết một câu từ dữ kiện 65% hộ gia đình sở hữu máy tính năm 2012.',
        'In 2012, 65% of households owned a computer.',
        'Tổng thể là các hộ gia đình.',
        'households|homes;computer|computers',
      ),
      q(
        'Năm 2022, 30% người đi xe buýt là sinh viên. Dùng bus passengers.',
        'In 2022, 30% of bus passengers were students.',
        'Đặt bus passengers ngay sau of để giữ đúng mẫu số.',
        'bus passengers;students',
      ),
    ],
    [
      q(
        'Nêu tỷ lệ hộ ở nông thôn có Internet năm 2015 bằng một câu.',
        'In 2015, 55% of rural households had internet access.',
        'Chọn đường Rural và giữ đơn vị phần trăm.',
        'rural;households|homes;internet|online',
        'access',
      ),
      hard(
        q(
          'Dùng who để diễn đạt lại “One in five graduates worked abroad in 2021.” bằng phần trăm.',
          'The proportion of graduates who worked abroad in 2021 was 20%.',
          'Một phần năm bằng 20%. Who bổ nghĩa cho graduates, còn was đi với proportion.',
          'graduates;who;abroad',
        ),
      ),
    ],
  ),
  '2-1': unit(
    'Câu hỏi gián tiếp',
    'shows + how many / how much + N + S + V',
    'How many đi với danh từ đếm được số nhiều, how much đi với lượng. Giữ trật tự câu kể. Nếu danh từ nhận tác động, dùng be + V3 ngay sau danh từ.',
    'How much water did farms use? → The chart shows how much water farms used.',
    [
      q(
        'Đưa “How many tickets did the cinema sell in 2019?” vào sau The chart shows.',
        'The chart shows how many tickets the cinema sold in 2019.',
        'Bỏ did và chia sell ở quá khứ.',
        'how many;tickets;sold',
      ),
      q(
        'Dùng how much và bị động để giới thiệu lượng gạo tiêu thụ năm 2005. Bắt đầu bằng The chart shows.',
        'The chart shows how much rice was consumed in 2005.',
        'Rice là danh từ không đếm được nên dùng was.',
        'how much;rice;was consumed',
      ),
    ],
    [
      q(
        'Đưa “How much electricity did households consume in June?” vào sau The graph illustrates.',
        'The graph illustrates how much electricity households consumed in June.',
        'Đặt households trước động từ chính.',
        'how much;electricity;households;June',
      ),
      q(
        'Dùng how many và bị động để giới thiệu số sách được mượn tại ba thư viện từ 2019 đến 2023.',
        'The table shows how many books were borrowed from three libraries between 2019 and 2023.',
        'Books nhận tác động nên dùng were borrowed.',
        'how many;books;were borrowed;libraries',
        'table',
      ),
    ],
  ),
  '2-2': unit(
    'Chọn chủ động hay bị động',
    'S + be + V3 ↔ S + V nội động',
    'Đưa vật được xử lý lên làm chủ ngữ. Với hành động tự xảy ra như rise, flow hay cool, có thể dùng chủ động. Khi rút gọn mệnh đề bị động, giữ V3 sát danh từ.',
    'The water is heated. It then flows into a tank.',
    [
      q(
        'Chuyển sang bị động, bỏ tác nhân. “Workers sort the plastic bottles.”',
        'The plastic bottles are sorted.',
        'Chai được phân loại, do đó dùng are sorted.',
        'bottles;are sorted',
        'process',
      ),
      q(
        'Sửa lỗi bị động trong “The liquid is filtered and then is flows into a tank.”',
        'The liquid is filtered and then flows into a tank.',
        'Filter tác động lên chất lỏng. Flow mô tả chất lỏng tự chảy.',
        'is filtered;flows',
      ),
    ],
    [
      q(
        'Chuyển “A machine washes the bottles before shredding them.” thành câu bị động có before và hai mệnh đề đầy đủ.',
        'The bottles are washed before they are shredded.',
        'Cả hai công đoạn đều tác động lên chai.',
        'before;are washed;are shredded',
        'process',
      ),
      hard(
        q(
          'Rút gọn phần who were trong “The chart compares the numbers of workers who were employed in three sectors.”',
          'The chart compares the numbers of workers employed in three sectors.',
          'Employed là phân từ quá khứ bổ nghĩa cho workers.',
          'workers employed;sectors',
        ),
      ),
    ],
  ),
  '2-3': unit(
    'Ghép năm mảnh thông tin',
    'Dạng hình + động từ + nội dung + nơi + mốc',
    'Đọc tiêu đề và chú giải để tìm phần còn thiếu. Với hai năm rời, dùng in A and B. Với một giai đoạn, dùng from A to B.',
    'The table compares school enrolment in Japan in 2000 and 2010.',
    [
      q(
        'Viết mở bài từ năm mảnh “line graph / show / electricity use / Spain / 2001–2011”.',
        'The line graph shows electricity use in Spain from 2001 to 2011.',
        'Graph số ít đi với shows.',
        'line graph;electricity;Spain',
      ),
      q(
        'Sửa “The charts compares household size at France between 1990 to 2000.”',
        'The charts compare household size in France between 1990 and 2000.',
        'Charts dùng compare. Dùng in với tên nước và and sau between.',
        'charts compare;in France',
      ),
    ],
    [
      q(
        'Giới thiệu hai biểu đồ về trình độ học vấn của người Canada. Dùng hai mốc rời.',
        'The pie charts compare the educational qualifications of Canadians in 1960 and 2010.',
        'Canadians đã bao hàm quốc gia. Dùng in trước cặp năm.',
        'pie charts;Canadians|Canada|Canadian',
        'canadaEducation',
      ),
      q(
        'Giới thiệu bằng một câu có compares, nơi, đại lượng và khoảng năm của biểu đồ tiêu thụ gạo.',
        'The bar chart compares annual rice consumption per person in three Asian countries from 1995 to 2015.',
        'Phải giữ cả ý bình quân đầu người và ý mỗi năm.',
        'compares;rice;per person|per capita;annual|annually|yearly',
        'rice',
      ),
    ],
  ),
  '2-4': unit(
    'Phân nhóm theo sở hữu',
    'households with + số lượng + danh từ',
    'Đọc kỹ chú giải. “At least two” bao gồm cả hai. “More than two” bắt đầu từ ba. Giữ hộ gia đình làm đơn vị khảo sát.',
    'The chart groups households by the number of cars they owned.',
    [
      q(
        'Viết một câu về 15% hộ ở Anh không có ô tô năm 2007. Dùng without.',
        'In 2007, the share of British households without a car was 15%.',
        'Without a car tương ứng nhóm không xe.',
        'without;car|cars;households',
      ),
      q(
        'Viết lại bằng at least. “In 2010, 25% of households owned two or more cars.”',
        'In 2010, 25% of households owned at least two cars.',
        'At least giữ cả nhóm đúng hai xe.',
        'at least;households;cars',
      ),
    ],
    [
      q(
        'Biểu đồ đường cho biết tỷ lệ hộ ở Anh có đúng một ô tô giai đoạn 1980–2000. Viết mở bài.',
        'The line graph shows the proportion of households in Britain with exactly one car from 1980 to 2000.',
        'Exactly one khác với one or more.',
        'households;exactly one;Britain|British|UK',
      ),
      hard(
        q(
          'Khảo sát năm 2015 có 12% hộ sở hữu hai xe và 8% sở hữu từ ba xe trở lên. Viết một câu gộp hai nhóm bằng at least.',
          'In 2015, 20% of households owned at least two cars.',
          'Hai nhóm loại trừ nhau và có cùng mẫu số nên cộng được.',
          'at least two;households;cars',
        ),
      ),
    ],
  ),
  '2-5': unit(
    'Giới thiệu hai nguồn dữ liệu',
    'The first chart + V, while the second + V',
    'Ghi riêng đơn vị cho mỗi hình. Một biểu đồ tổng hợp cả giai đoạn chỉ cho phép so sánh tổng giữa các nhóm. Đặt mốc chung ở nơi áp dụng cho cả hai.',
    'The line graph shows annual sales, while the bar chart compares totals by region.',
    [
      q(
        'Giới thiệu nội dung biểu đồ cột về khách sạn, nêu đơn vị và khoảng năm.',
        'The bar chart shows hotel guest numbers in thousands from 2018 to 2021.',
        'Trục cột đo nghìn khách.',
        'bar chart;guests|guest;thousands',
        'mixed',
      ),
      q(
        'Giới thiệu riêng biểu đồ đường bằng the percentage of.',
        'The line graph shows the percentage of guests who returned to the hotel between 2018 and 2021.',
        'Đường biểu diễn tỷ lệ khách quay lại.',
        'percentage of;guests;returned|returning',
        'mixed',
      ),
    ],
    [
      q(
        'Đề có đường biểu diễn lượng sách bán mỗi năm và cột so sánh tổng số sách theo thể loại trong cả giai đoạn 2010–2015. Viết câu giới thiệu hình cột.',
        'The bar chart compares total book sales by genre over the period from 2010 to 2015.',
        'Total cho biết số gộp cả kỳ.',
        'total|totals;genre|category|type;book|books',
      ),
      hard(
        q(
          'Viết một mở bài chung cho hai hình khách sạn, nối bằng while. Nêu cả hai đơn vị.',
          'From 2018 to 2021, the bar chart shows hotel guest numbers in thousands, while the line graph gives the percentage of returning visitors.',
          'While nối hai mệnh đề, mỗi mệnh đề có chủ ngữ và đơn vị riêng.',
          'while;thousands;percentage|proportion;returning|returned',
          'mixed',
        ),
      ),
    ],
    true,
  ),
  '3-1': unit(
    'Chọn ngôn ngữ cho Overview',
    'Nhiều mốc có dữ liệu riêng → xu hướng · Tổng gộp → so sánh',
    'Kiểm tra xem có thể theo dõi cùng một nhóm qua từng năm hay không. Tuổi, địa điểm và nhóm nghề nghiệp là hạng mục so sánh.',
    'Overall, the largest share went to housing in both years.',
    [
      q(
        'Viết một câu Overview về hai xu hướng trái chiều, không dùng số.',
        'Overall, rail passenger numbers rose while bus use fell.',
        'Cùng hai phương tiện được đo qua bốn mốc.',
        'rail|train;bus',
        'line',
      ),
      q(
        'Dùng least popular để nêu điểm chung của hai nhóm tuổi.',
        'Overall, art was the least popular club in both age groups.',
        'Mỗi nhóm tuổi có ba lựa chọn trong cùng một năm.',
        'art;least popular',
        'bar',
      ),
    ],
    [
      q(
        'Bảng tổng lượt khách cả giai đoạn 2010–2020 cho A, B và C lần lượt là 2, 5 và 9 triệu. Viết Overview nêu hai cực trị, bỏ số.',
        'Overall, C attracted the most visitors and A the fewest.',
        'Chỉ có một tổng cho mỗi nơi nên có thể xếp hạng.',
        'C;A;visitors|tourists',
      ),
      q(
        'Nêu xu hướng chung của hai khu vực và sự thay đổi khoảng cách trong một câu.',
        'Overall, internet access increased in both areas and the gap between them narrowed.',
        'Hai tỷ lệ cùng tăng, khoảng cách thu hẹp từ 30 xuống 10 điểm phần trăm.',
        'both;gap|difference',
        'access',
      ),
    ],
  ),
  '3-2': unit(
    'Từ ghi nhanh đến hai ý lớn',
    'Xu hướng bao quát + ngoại lệ đáng chú ý',
    'Ghi một ký hiệu cho từng nhóm. Tìm nhóm đi ngược số đông, đổi hạng hoặc luôn đứng đầu. Dành con số minh họa cho thân bài.',
    'A ↑ · B ↑ · C ↓ → Overall, the figures for A and B rose, whereas that for C declined.',
    [
      q(
        'Trong bảng thư viện, viết một câu nêu vị trí của Central qua ba mốc.',
        'Central recorded the highest number of loans in every year shown.',
        'So sánh theo từng cột để kiểm tra vị trí dẫn đầu.',
        'Central;highest|most|largest',
        'table',
      ),
      q(
        'Nêu xu hướng đầu đến cuối của cả ba thư viện và ngoại lệ ở mốc giữa.',
        'Overall, lending rose at all three libraries despite a temporary dip at East.',
        'East giảm trước khi tăng trở lại. Dùng despite trước cụm danh từ.',
        'East;all|three',
        'table',
      ),
    ],
    [
      q(
        'Tìm và viết một câu về sân bay duy nhất có lượng khách cuối kỳ thấp hơn đầu kỳ.',
        'Detroit was the only airport to experience an overall fall in passenger numbers.',
        'Detroit giảm từ 35,5 xuống 33,4 triệu dù có hai lần tăng nhẹ.',
        'Detroit;only',
        'airports',
      ),
      hard(
        q(
          'Gộp hai ý vào một câu Overview bằng although. Nêu sân bay dẫn đầu và nơi có mức tăng tuyệt đối lớn nhất.',
          'Overall, although Tokyo remained the busiest airport, Hong Kong recorded the largest increase in passenger numbers.',
          'Hong Kong tăng 26,8 triệu, nhiều hơn mức tăng 18,9 triệu của Tokyo.',
          'although;Tokyo;Hong Kong',
          'airports',
        ),
      ),
    ],
  ),
  '3-3': unit(
    'Nhận diện đổi hạng',
    'A was ahead of B → B overtook A → B finished first',
    'Đọc thứ hạng theo từng mốc. Nếu hai đường đổi thứ tự giữa hai năm, chỉ xác định khoảng giao nhau hoặc năm đã vượt. Cột theo nhóm tuổi chỉ cho biết khác biệt giữa nhóm.',
    'By 2010, sales of tea had overtaken those of coffee.',
    [
      q(
        'Viết một câu cho biết phương tiện nào dẫn đầu vào năm 2016.',
        'In 2016, bus passengers outnumbered rail passengers.',
        'Outnumber là động từ, theo sau là nhóm ít hơn.',
        'bus;rail|train',
        'line',
      ),
      hard(
        q(
          'Bắt đầu bằng By 2020 và dùng quá khứ hoàn thành để mô tả sự đổi hạng.',
          'By 2020, rail passenger numbers had overtaken those for buses.',
          'Năm 2018 tàu vẫn thấp hơn. Đến 2020 thứ hạng đã đổi.',
          'by;had overtaken;rail|train',
          'line',
        ),
      ),
    ],
    [
      q(
        'Viết Overview về hai câu lạc bộ dẫn đầu ở hai nhóm tuổi. Dùng whereas.',
        'Overall, swimming was most popular with younger students, whereas older students preferred music.',
        'Đổi nhóm dẫn đầu theo tuổi, không suy ra thay đổi qua thời gian.',
        'swimming;whereas;music',
        'bar',
      ),
      hard(
        q(
          'Viết hai câu Overview cho biểu đồ gạo. Nêu thứ hạng và xu hướng của hai nước tiêu thụ nhiều nhất.',
          'Overall, Indonesia recorded the highest consumption throughout, while India had the lowest. Consumption in Indonesia and China rose to a peak before declining.',
          'Thứ hạng giữ nguyên dù hai dãy đạt đỉnh rồi giảm.',
          'Indonesia;India;China',
          'rice',
        ),
      ),
    ],
    true,
  ),
  '3-4': unit(
    'Ghép cùng lát cắt qua hai năm',
    'Tỷ trọng từng nhóm → đổi hạng → thay đổi cơ cấu',
    'Đọc một hạng mục ở cả hai hình rồi mới chuyển sang mục khác. Chỉ cộng các phần riêng biệt của cùng một tổng. Tỷ trọng tăng chưa đủ để kết luận số lượng tăng.',
    'The share of rent fell, but it remained the largest expense.',
    [
      q(
        'Nêu vị trí của chi phí nhà ở trong cả hai năm bằng một câu.',
        'Housing remained the largest item of household spending in both years.',
        'Tỷ trọng giảm nhưng vẫn xếp thứ nhất.',
        'housing;largest|biggest|highest',
        'pie',
      ),
      q(
        'Nêu hạng mục duy nhất tăng tỷ trọng và hạng mục giữ nguyên.',
        'Overall, transport was the only category to gain share, while the proportion for other expenses was unchanged.',
        'Transport tăng từ 15% lên 25%. Other giữ 20%.',
        'transport;other',
        'pie',
      ),
    ],
    [
      q(
        'Viết một câu về sự đổi ngôi giữa hai trình độ phổ biến nhất ở Canada qua hai năm.',
        'The largest group in 1960 had completed middle school, whereas in 2010 the largest group held a bachelor’s degree.',
        'So sánh lát lớn nhất của từng hình, lần lượt là 42% và 39%.',
        'middle school;bachelor’s|bachelor',
        'canadaEducation',
      ),
      hard(
        q(
          'Gộp hai nhóm có bằng đại học hoặc thạc sĩ. Viết một câu so sánh tỷ trọng gộp ở hai năm, kèm số.',
          'The proportion of Canadians with a university degree rose from 22% in 1960 to 61% in 2010.',
          'Cộng 11 với 11 ở năm đầu và 39 với 22 ở năm sau.',
          'degree|degrees;Canadians|Canada',
          'canadaEducation',
        ),
      ),
    ],
  ),
  '3-5': unit(
    'Quét bảng theo hai chiều',
    'Đọc dọc để xếp hạng → đọc ngang để tìm xu hướng',
    'Gạch chân giá trị lớn nhất mỗi cột. Đọc từng hàng từ đầu tới cuối, rồi kiểm tra các mốc giữa để tránh gọi một xu hướng có đảo chiều là tăng đều.',
    'Overall, two regions grew steadily, whereas the third recovered after a decline.',
    [
      q(
        'Dùng một câu nêu hai thư viện có mức tăng bằng nhau ở mỗi khoảng hai năm.',
        'Loans at Central and West increased by equal amounts in each interval.',
        'Cả hai đều tăng 10 nghìn trong mỗi giai đoạn.',
        'Central;West',
        'table',
      ),
      q(
        'Nêu nơi đổi hạng với East và mốc đầu tiên ghi nhận thứ hạng mới.',
        'By 2021, West had overtaken East in the number of loans.',
        'Năm 2019 West thấp hơn, đến 2021 West cao hơn.',
        'West;East',
        'table',
      ),
    ],
    [
      q(
        'Viết một câu gộp tên các sân bay có lượng khách tăng ở mọi mốc khảo sát.',
        'Passenger numbers rose at every recorded interval in Tokyo, Hong Kong and Toronto.',
        'Ba hàng này tăng sau từng lần đo.',
        'Tokyo;Hong Kong;Toronto',
        'airports',
      ),
      hard(
        q(
          'Viết hai câu Overview, nêu xu hướng chung, ngoại lệ và sân bay dẫn đầu xuyên suốt.',
          'Overall, three airports saw passenger growth, with Detroit the sole exception. Tokyo was the busiest airport in every year shown.',
          'Một câu gom nhóm, một câu xếp hạng. Chi tiết về số triệu khách dành cho thân bài.',
          'Detroit;Tokyo;three|most',
          'airports',
        ),
      ),
    ],
  ),
  '3-6': unit(
    'Khái quát theo loại hình',
    'Quy trình → đầu và cuối · Bản đồ → thay đổi và mốc cố định',
    'Đếm bước và kiểm tra quy trình thẳng hay tuần hoàn. Với bản đồ, chọn một mốc định hướng, một thay đổi lớn và một điểm còn nguyên. Với cặp hình, nêu một ý cho mỗi hình.',
    'Overall, the cycle ends when the collected water returns to the sea.',
    [
      q(
        'Viết Overview có số bước và hai đầu của quy trình tái chế chai.',
        'Overall, the process has six stages, beginning with collection and ending with moulding.',
        'Sơ đồ kết thúc ở khâu tạo hình, không có mũi tên quay lại.',
        'six|6;collection|collecting;moulding|molding',
        'process',
      ),
      q(
        'Viết một câu chỉ ra thay đổi ở phía tây bắc và địa điểm giữ nguyên ở phía đông bắc.',
        'Housing replaced farmland in the northwest, while the school in the northeast remained unchanged.',
        'Đường chính chia đôi khu vực, trường vẫn nằm ở phía bắc đường.',
        'housing|houses;farmland;school',
        'map',
      ),
    ],
    [
      q(
        'Một chu trình gồm bốc hơi, ngưng tụ, mưa và nước trở về biển. Viết một câu nêu tính tuần hoàn, bước đầu và cuối.',
        'Overall, the cycle begins with evaporation and ends with water returning to the sea.',
        'Returning diễn đạt việc nước quay lại nguồn.',
        'cycle|cyclical;evaporation|evaporates;sea|ocean',
      ),
      hard(
        q(
          'Đối chiếu hai hình khách sạn. Viết một câu Overview nêu khác biệt về tính liên tục của hai xu hướng.',
          'Overall, guest numbers fluctuated, whereas the percentage of returning visitors rose steadily.',
          'Cột đi lên rồi xuống rồi lên, đường phần trăm tăng qua từng năm.',
          'guest|guests;returning|returned',
          'mixed',
        ),
      ),
    ],
  ),
  '3-7': unit(
    'Viết Overview có chọn lọc',
    'Overall, + nhận xét bao quát. + Ý đối chiếu.',
    'Thử bỏ tên năm và các con số. Nếu vẫn hiểu điều nổi bật của toàn bộ hình, giữ lại hai ý đó. Với hai hình khác đơn vị, kiểm tra cả hai đã được nhắc tới.',
    'Overall, demand increased despite a brief dip. Supply, by contrast, remained stable.',
    [
      q(
        'Rút “Rail use rose from 20 to 70 million and bus use fell from 60 to 40 million.” thành một Overview có ý đổi hạng.',
        'Overall, rail use rose and overtook bus use, which declined.',
        'Giữ hướng biến động và kết quả so sánh.',
        'rail;bus',
        'line',
      ),
      q(
        'Viết hai câu Overview về phân bố chi tiêu và khoản tăng tỷ trọng.',
        'Overall, housing was the largest expense in both years. Transport alone took a growing share of the budget.',
        'Tìm lát lớn nhất từng năm rồi so sánh cùng lát qua hai năm.',
        'housing;transport',
        'pie',
      ),
    ],
    [
      q(
        'Viết hai câu Overview cho bản đồ. Đề cập đến hai khu đất đổi công năng và con đường.',
        'Overall, Riverside gained housing and a car park. The main road retained its original layout.',
        'Thay đổi công năng quan trọng hơn liệt kê từng góc bản đồ.',
        'housing|houses;car park|parking;road',
        'map',
      ),
      hard(
        q(
          'Viết hai câu Overview cho cặp hình khách sạn. Câu đầu nêu kết quả cuối kỳ của cả hai, câu sau chỉ ra thời điểm hai xu hướng trái chiều mà không dùng số.',
          'Overall, both guest numbers and the proportion of repeat visitors ended at their highest levels. Only the former fell in the penultimate year.',
          'The former chỉ đại lượng nêu trước. Penultimate là áp chót.',
          'guest|guests;repeat|returning|returned',
          'mixed',
        ),
      ),
    ],
    true,
  ),
  '4-1': unit(
    'Đọc hình dáng đường',
    'rise → peak at → fall → level off at',
    'Chọn động từ theo từng chặng. Đỉnh là mức cao nhất trong kỳ. Level off diễn tả đường chuyển sang đi ngang sau một thay đổi.',
    'Output peaked at 90 units before falling to 60.',
    [
      q(
        'Lượt xem mỗi ngày lần lượt là 20, 35 và 50. Mô tả xu hướng từ đầu đến cuối.',
        'Daily views rose from 20 to 50.',
        'Hai khoảng đều tăng.',
        'views;rose|increased|grew',
      ),
      q(
        'Sản lượng từng tháng là 20, 45 và 30 tấn. Viết một câu có peak at và mức cuối.',
        'Output peaked at 45 tonnes before falling to 30 tonnes.',
        'Peak là động từ, mức đỉnh theo sau at.',
        'peaked at;tonnes|tons',
      ),
    ],
    [
      q(
        'Giá vé lần lượt là £6, £8, £8 và £8. Nêu điểm đầu và mức chững lại.',
        'Ticket prices rose from £6 and then levelled off at £8.',
        'Hai chặng cuối nằm ngang.',
        'levelled off|leveled off;ticket|tickets',
      ),
      hard(
        q(
          'Dùng hai động từ trái chiều và before để mô tả sự thay đổi lượng khách ở Detroit từ 2005 đến 2015. Nêu cả ba mức.',
          'Passenger numbers in Detroit fell from 36.4 million in 2005 to 32.4 million in 2010 before recovering to 33.4 million in 2015.',
          'Recovering diễn đạt nhịp tăng sau đáy, dù chưa trở lại mức đầu.',
          'Detroit;before;million',
          'airports',
        ),
      ),
    ],
  ),
  '4-2': unit(
    'Mức độ và nhịp biến đổi',
    'slightly / sharply · slowly / rapidly · steadily',
    'Đọc độ chênh, thời lượng và các điểm trung gian. Steadily diễn tả sự đều đặn. Chỉ hai mốc đầu cuối thường chưa đủ để dùng từ này.',
    'The figure rose slightly, from 98 to 100.',
    [
      q(
        'Doanh thu các quý là 10, 20, 30 và 40 triệu đô. Mô tả nhịp tăng bằng một trạng từ, nêu hai đầu.',
        'Revenue increased steadily from $10 million to $40 million.',
        'Mỗi quý tăng cùng một lượng.',
        'steadily;million',
      ),
      q(
        'Sản lượng giảm từ 500 xuống 495 tấn. Dùng trạng từ thể hiện mức giảm nhỏ.',
        'Output fell slightly from 500 to 495 tonnes.',
        'Mức giảm chỉ bằng 1% ban đầu.',
        'slightly|marginally;tonnes|tons',
      ),
    ],
    [
      q(
        'Trong một ngày, giá một cổ phiếu giảm từ $80 xuống $20. Dùng sharply.',
        'The share price dropped sharply from $80 to $20 in one day.',
        'Sharply làm rõ mức sụt lớn trong thời gian ngắn.',
        'sharply;price',
      ),
      q(
        'Chỉ có hai mốc 2010 và 2020. Viết lại “Sales rose steadily from 10 to 90 units” với trạng từ chỉ mức tăng lớn và ghi cả hai năm.',
        'Sales rose substantially from 10 units in 2010 to 90 in 2020.',
        'Substantially mô tả quy mô thay đổi dù thiếu các điểm ở giữa.',
        'sales;substantially|considerably|significantly|dramatically|sharply',
      ),
    ],
  ),
  '4-3': unit(
    'Giữ đúng từ loại',
    'Đại lượng + V quá khứ + trạng từ',
    'Xác định thứ thực sự thay đổi như giá, số lượng hoặc tỷ lệ. Dùng trạng từ bổ nghĩa cho động từ. Các động từ mạnh như soar đã mang ý tăng vọt.',
    'The price of coffee fell gradually.',
    [
      q(
        'Chỉnh chủ ngữ và từ loại trong “Cars increased rapid in number.”',
        'The number of cars increased rapidly.',
        'Number là đại lượng đo và rapidly bổ nghĩa cho increased.',
        'cars;rapidly',
      ),
      q(
        'Dùng fall và một trạng từ để viết lại “There was a slight fall in demand.”',
        'Demand fell slightly.',
        'Slight chuyển thành slightly, fall chuyển thành fell.',
        'demand;fell slightly',
      ),
    ],
    [
      q(
        'Viết một câu từ “tỷ lệ thất nghiệp / giảm mạnh / từ 12% xuống 5%”. Dùng drop.',
        'The unemployment rate dropped sharply from 12% to 5%.',
        'Chọn unemployment rate làm chủ ngữ.',
        'unemployment;dropped',
      ),
      hard(
        q(
          'Ghép bằng while. Giá vé tăng dần, còn số hành khách giảm nhẹ trong năm 2021.',
          'Fares rose gradually while passenger numbers declined slightly in 2021.',
          'Mỗi mệnh đề có một chủ ngữ và một cặp động từ, trạng từ.',
          'while;gradually;slightly|marginally',
        ),
      ),
    ],
  ),
  '4-4': unit(
    'Danh từ sau There was',
    'There was + a / an + N + in + đại lượng',
    'Rise, fall và drop giữ dạng nguyên thể khi làm danh từ. Grow chuyển thành growth, thường dùng không có a. Sau in là thứ thay đổi.',
    'Exports grew rapidly. → There was rapid growth in exports.',
    [
      q(
        'Mở đầu bằng There was. “Demand fell.”',
        'There was a fall in demand.',
        'Fall là danh từ đếm được trong cụm a fall.',
        'there was;a fall in',
      ),
      q(
        'Viết lại “Car production increased.” với danh từ increase.',
        'There was an increase in car production.',
        'Dùng an trước âm đầu của increase.',
        'an increase;production',
      ),
    ],
    [
      q(
        'Dùng danh từ decline để viết lại “Attendance declined in 2018.”',
        'There was a decline in attendance in 2018.',
        'In đầu giới thiệu đại lượng, in sau chỉ thời điểm.',
        'a decline;attendance',
      ),
      q(
        'Mở đầu bằng There was. “Tourism grew considerably between 2000 and 2005.”',
        'There was considerable growth in tourism between 2000 and 2005.',
        'Growth có thể dùng như danh từ không đếm được.',
        'considerable growth;tourism',
      ),
    ],
  ),
  '4-5': unit(
    'Đổi trạng từ theo cả cụm',
    'V + adverb ↔ a / an + adjective + noun',
    'Không chỉ bỏ đuôi ly. Đối chiếu steadily với steady, dramatically với dramatic. Chọn a hoặc an theo âm ngay sau mạo từ.',
    'Output dropped abruptly. → There was an abrupt drop in output.',
    [
      q(
        'Dùng There was để đổi “Employment rose steadily.”',
        'There was a steady rise in employment.',
        'Steadily đổi thành steady khi bổ nghĩa cho rise.',
        'steady rise;employment',
      ),
      q(
        'Viết lại bằng a dramatic. “Demand fell dramatically.”',
        'There was a dramatic fall in demand.',
        'Dramatic đứng trước danh từ fall.',
        'a dramatic;demand',
      ),
    ],
    [
      q(
        'Dùng There was để đổi “Prices increased slightly in May.”',
        'There was a slight increase in prices in May.',
        'Dùng a vì slight bắt đầu bằng phụ âm.',
        'slight increase;May',
      ),
      q(
        'Viết lại bằng saw + cụm danh từ. “Online sales rose unexpectedly in April.”',
        'Online sales saw an unexpected rise in April.',
        'An đi với unexpected. Sau saw là cụm danh từ.',
        'saw;unexpected;April',
      ),
    ],
  ),
  '4-6': unit(
    'Mô tả tỷ lệ người cao tuổi',
    'a rise in the proportion of people aged 65 and over',
    'Phân biệt tỷ lệ với số người. Aged 65 and over tính cả người vừa tròn 65 tuổi. Gắn phạm vi tuổi sát danh từ people.',
    'The share of residents aged 65 and over remained at 12%.',
    [
      q(
        'Viết “Tỷ lệ người từ 65 tuổi trở lên tăng nhẹ” bằng There was.',
        'There was a slight rise in the proportion of people aged 65 and over.',
        'A slight rise đi với in trước đại lượng.',
        'there was;slight;proportion|share|percentage',
      ),
      q(
        'Sửa câu để nói về tỷ lệ, tính cả người đúng 65 tuổi. “The number of people over 65 rose to 18%.”',
        'The percentage of people aged 65 and over rose to 18%.',
        'Percentage phù hợp đơn vị %.',
        'percentage|share|proportion;and over|or older|and above',
      ),
    ],
    [
      q(
        'Dùng a gradual increase để mô tả tỷ lệ dân từ 65 tuổi trở lên ở A tăng dần từ 8% lên 11%.',
        'There was a gradual increase in the share of people aged 65 and over in A from 8% to 11%.',
        'From và to đánh dấu hai mức.',
        'gradual increase;share|proportion|percentage',
      ),
      hard(
        q(
          'Tỷ lệ người từ 65 tuổi trở lên tại B dự kiến tăng mạnh lên 24% vào 2040. Viết với There is expected to be.',
          'There is expected to be a sharp rise in the proportion of people aged 65 and over in B to 24% by 2040.',
          'Sau expected to be là cụm danh từ biểu thị sự thay đổi.',
          'there is expected to be;rise|increase;proportion|share|percentage',
        ),
      ),
    ],
  ),
  '4-7': unit(
    'Đổi cấu trúc, giữ số liệu',
    'X fell by D ↔ X saw a fall of D',
    'Khi đổi dạng, giữ nguyên chiều, mức độ, đơn vị và thời gian. Đổi by thành of nếu chuyển từ động từ sang danh từ chỉ mức chênh.',
    'Revenue rose by £5 million. → Revenue saw a rise of £5 million.',
    [
      q(
        'Viết lại bằng saw. “Sales fell by 60 units.”',
        'Sales saw a fall of 60 units.',
        'Of đứng sau a fall.',
        'saw;fall of',
      ),
      q(
        'Viết lại bằng động từ. “There was a steep increase in costs from $10 to $30.”',
        'Costs increased steeply from $10 to $30.',
        'Giữ cặp from và to khi đổi cấu trúc.',
        'costs;steeply',
      ),
    ],
    [
      q(
        'Viết lại với There was. “The population fell by 500 people, a slight decline.”',
        'There was a slight decline of 500 people in the population.',
        'Of giới thiệu độ giảm, in giới thiệu đại lượng.',
        'slight decline of;population',
      ),
      hard(
        q(
          'Giá vé tăng £2 còn lượng khách giảm 400 lượt. Viết một câu dùng a rise of cho giá và fell by cho lượt khách.',
          'There was a rise of £2 in fares, while passenger numbers fell by 400.',
          'Hai vế dùng hai cấu trúc khác nhau cho độ chênh.',
          'a rise of;fell by',
        ),
      ),
    ],
  ),
  '4-8': unit(
    'Phân biệt chững lại và dao động',
    'fluctuate between A and B · stabilise at C',
    'Dao động cần các lần đổi chiều. Nếu giá trị lên xuống rồi giữ nguyên, tách hai chặng. Nếu chỉ lệch nhẹ quanh một mức, dùng remain roughly stable at.',
    'Prices fluctuated between $8 and $12 before stabilising at $10.',
    [
      q(
        'Nhu cầu lần lượt là 40, 60, 45 và 55 tấn. Tóm tắt bằng hai biên.',
        'Demand fluctuated between 40 and 60 tonnes.',
        'Biên dưới và trên là cực trị của cả dãy.',
        'fluctuated;between',
      ),
      q(
        'Số người nghe giữ ở 90 nghìn trong ba năm. Dùng remained stable.',
        'The number of listeners remained stable at 90,000 for three years.',
        'At giới thiệu mức cố định.',
        'remained stable at;listeners',
      ),
    ],
    [
      q(
        'Giá vé qua bốn tháng là $19, $20, $21 và $20. Mô tả bằng roughly stable và mức trung tâm.',
        'Fares remained roughly stable at $20.',
        'Roughly cho phép sai lệch nhỏ quanh giá trị trung tâm.',
        'roughly stable;fares|prices',
      ),
      hard(
        q(
          'Sản lượng liên tiếp là 8, 14, 9, 12, 12 và 12 tấn. Nối hai chặng bằng before + V-ing.',
          'Output fluctuated between 8 and 14 tonnes before levelling off at 12 tonnes.',
          'Sau before, chủ thể vẫn là output nên có thể rút gọn bằng V-ing.',
          'fluctuated;before;levelling off|leveling off|stabilising|stabilizing',
        ),
      ),
    ],
  ),
  '5-1': unit(
    'Tính trước khi chọn giới từ',
    'from A to B · by |B − A| · a change of |B − A|',
    'Ghi mức đầu, mức cuối và hiệu ra ba vị trí riêng. Khi hai mức đều là tỷ lệ phần trăm, hiệu được đo bằng điểm phần trăm.',
    'The rate rose from 20% to 30%, an increase of 10 percentage points.',
    [
      q(
        'Số vé bán ra tăng từ 120 lên 180. Viết bằng from và to.',
        'Ticket sales rose from 120 to 180.',
        'Cặp giới từ bao lấy hai mức tuyệt đối.',
        'from;to;sales|tickets',
      ),
      q(
        'Giá giảm từ £75 xuống £55. Chỉ nêu mức giảm bằng by.',
        'The price fell by £20.',
        'Lấy 75 trừ 55 để tìm độ giảm.',
        'by;price',
      ),
    ],
    [
      q(
        'Số nhân viên từ 460 xuống 380. Viết với a fall of và chỉ nêu độ giảm.',
        'There was a fall of 80 in the number of employees.',
        'Dùng of sau danh từ chỉ mức thay đổi.',
        'a fall of;employees|staff|workers',
      ),
      hard(
        q(
          'Tỷ lệ tăng từ 40% lên 50%. Nêu hai mức và phần chênh bằng điểm phần trăm.',
          'The rate rose from 40% to 50%, a rise of 10 percentage points.',
          'Hiệu là 10 điểm phần trăm. Mức tăng tương đối là 25%.',
          'percentage points;from;to',
        ),
      ),
    ],
  ),
  '5-2': unit(
    'Neo mức, mốc và khoảng',
    'at + giá trị · in + năm · over + thời lượng',
    'Đọc từ đứng ngay trước giới từ. Stand và peak cần at khi chỉ mức. Reach nhận số trực tiếp. Dùng between với and để chỉ hai đầu khoảng.',
    'Sales stood at 80 in 2014 and reached 100 in 2016.',
    [
      q(
        'Sửa “Sales peaked to 45 units on 2009.”',
        'Sales peaked at 45 units in 2009.',
        'At đi với mức đỉnh, in đi với năm.',
        'peaked at;in',
      ),
      q(
        'Viết lại “Output reached at 500 tonnes between 2001 to 2005.” cho đúng giới từ.',
        'Output reached 500 tonnes between 2001 and 2005.',
        'Sau reached là mức sản lượng. Between kết hợp với and.',
        'reached;between;and',
      ),
    ],
    [
      q(
        'Dùng stood để mô tả 35.000 lượt mượn ở East năm 2023. Viết số đầy đủ.',
        'The number of loans at East stood at 35,000 in 2023.',
        'At East chỉ địa điểm, stood at giới thiệu mức.',
        'stood at;East;loans',
        'table',
      ),
      q(
        'Ghép “rent / fall / £50 / five years” thành một câu dùng by và over.',
        'Rent fell by £50 over five years.',
        'By chỉ mức chênh, over đi với độ dài giai đoạn.',
        'rent;by;over',
      ),
    ],
  ),
  '5-3': unit(
    'Chọn thì cho bản đồ và dự báo',
    'was built → is planned → is expected to be built',
    'Bản đồ trước và sau trong quá khứ cần động từ quá khứ. Bản quy hoạch thể hiện dự kiến. Với by + mốc tương lai, dùng will have been + V3 để nhấn mạnh việc hoàn tất.',
    'The bridge is expected to be completed by 2035.',
    [
      q(
        'Dùng was replaced by để mô tả thay đổi tại vị trí khu chợ từ 2000 tới 2020.',
        'Between 2000 and 2020, the market was replaced by a car park.',
        'Chợ là công trình cũ nên đứng trước was replaced.',
        'market;was replaced by;car park',
        'map',
      ),
      q(
        'Theo kế hoạch, một ga tàu sẽ được xây cạnh trường vào năm 2035. Dùng is expected.',
        'A station is expected to be built next to the school in 2035.',
        'Sau to là be built vì nhà ga nhận tác động.',
        'station;is expected to be built;school',
      ),
    ],
    [
      q(
        'Dùng thể chủ động để nêu thay đổi tại khu đất nông nghiệp ở Riverside trong giai đoạn 2000–2020.',
        'Housing replaced farmland in Riverside between 2000 and 2020.',
        'Trong thể chủ động, công trình mới đứng trước replaced.',
        'replaced;farmland;Riverside',
        'map',
      ),
      hard(
        q(
          'Theo dự báo, đến 2040 ba cây cầu sẽ được hoàn thành. Dùng tương lai hoàn thành bị động.',
          'By 2040, three bridges will have been completed.',
          'Have been completed diễn tả trạng thái đã hoàn thành tại mốc tương lai.',
          'by;bridges;will have been',
        ),
      ),
    ],
    true,
  ),
  '5-4': unit(
    'Kiểm tra điểm kết thúc',
    'in + năm đã qua → V2 · since + mốc → has / have + V3',
    'Xác định điểm cuối là quá khứ hay hiện tại. Since đi với mốc bắt đầu, for đi với thời lượng. Khoảng đã kết thúc vẫn dùng quá khứ đơn dù có for.',
    'Prices rose for two years until 2015. They have fallen since then.',
    [
      q(
        'Sửa thì trong “The price has fallen to $8 in 2019.”',
        'The price fell to $8 in 2019.',
        'Năm 2019 đã khép lại nên dùng fell.',
        'price;fell',
      ),
      q(
        'Từ năm 2020 tới nay lượng khách đã tăng gấp đôi. Dùng since.',
        'Visitor numbers have doubled since 2020.',
        'Numbers là số nhiều nên dùng have doubled.',
        'since;doubled',
      ),
    ],
    [
      q(
        'Viết một câu về doanh thu tăng liên tục trong ba năm kết thúc vào 2018, dùng for.',
        'Revenue rose steadily for three years until 2018.',
        'Until 2018 xác định điểm kết thúc quá khứ.',
        'for;revenue|sales;rose|increased|grew',
      ),
      hard(
        q(
          'Ghép hai mốc. Dân số đạt 2 triệu năm 2015 và từ đó đến nay giữ nguyên. Dùng since then.',
          'The population reached 2 million in 2015 and has remained stable since then.',
          'Reached gắn với mốc cũ. Has remained nối mốc đó với hiện tại.',
          'reached;has;since then',
        ),
      ),
    ],
  ),
  '6-1': unit(
    'Tách dữ liệu thật và dự báo',
    'Mốc thực tế + chuyển ý + is projected to + V',
    'Đánh dấu năm cuối có số liệu thực tế. Nhóm các thay đổi đã xảy ra trước khi chuyển sang dự báo. Dùng cùng một đơn vị và cùng nhóm tuổi ở cả hai phần.',
    'The share stood at 9% in 2010 and is forecast to reach 16% by 2040.',
    [
      q(
        'Tỷ lệ người từ 65 tuổi trở lên ở A tăng từ 6% năm 1990 lên 10% năm 2010. Viết một câu nêu cả hai mốc.',
        'The proportion of people aged 65 and over in A rose from 6% in 1990 to 10% in 2010.',
        'Cả hai mốc đều là số liệu quá khứ.',
        'proportion|share|percentage;rose|increased|grew',
      ),
      q(
        'Viết câu nối tiếp bằng This figure. Dự báo tỷ lệ sẽ lên 21% vào 2040.',
        'This figure is projected to reach 21% by 2040.',
        'This figure liên kết với đại lượng ở câu trước.',
        'this figure;projected|expected|forecast',
      ),
    ],
    [
      q(
        'Hai tỷ lệ người từ 65 tuổi trở lên của A và B năm 2000 là 7% và 12%. Viết câu có respectively.',
        'In 2000, the proportions of people aged 65 and over in A and B were 7% and 12%, respectively.',
        'Thứ tự tỷ lệ tương ứng thứ tự hai nước.',
        'respectively;proportions|percentages|shares',
      ),
      hard(
        q(
          'Tỷ lệ dân cao tuổi của A và B lần lượt là 10% và 15% năm 2020, dự báo 28% và 22% năm 2050. Viết hai câu có so sánh đổi hạng.',
          'In 2020, older people made up 10% of the population in A, compared with 15% in B. By 2050, A is projected to overtake B, with figures of 28% and 22% respectively.',
          'Mở bằng chênh lệch hiện có rồi nêu sự đảo hạng dự kiến.',
          'projected|expected|forecast|predicted;overtake|surpass|exceed|higher',
        ),
      ),
    ],
  ),
  '6-2': unit(
    'Câu chủ đề và minh chứng',
    'Nhóm chung → hai mốc → điểm tương phản',
    'Viết câu đầu về điều hai chuỗi có chung. Dùng một cặp số hoặc một ngoại lệ để giải thích. Với di cư, phân biệt luồng đến, luồng đi và hiệu số.',
    'Both flows increased. Arrivals, however, grew faster than departures.',
    [
      q(
        'Dùng both để viết câu chủ đề gộp xu hướng đầu đến cuối của nhóm tiện ích và các ngành công nghiệp khác.',
        'Emissions from both utilities and other industries fell overall.',
        'Hai nguồn đều giảm nếu so điểm cuối với điểm đầu.',
        'both;emissions;industries',
        'acid',
      ),
      q(
        'Nêu số liệu đầu và cuối cho ngành điện, khí đốt và nước, dùng số gần đúng và đơn vị triệu tấn.',
        'Emissions from electricity, gas and water fell from about 3.3 million tonnes in 1990 to 0.5 million in 2007.',
        'Đọc đúng chú giải và giữ đơn vị triệu tấn.',
        'emissions;million;tonnes|tons',
        'acid',
      ),
    ],
    [
      q(
        'Năm 2012 có 420.000 người nhập cư và 300.000 người xuất cư. Chỉ viết một câu về di cư ròng, dùng số đầy đủ.',
        'Net migration stood at 120,000 in 2012.',
        'Di cư ròng bằng số đến trừ số đi.',
        'net migration',
      ),
      hard(
        q(
          'Từ 2015 đến 2020, số người đến tăng từ 200.000 lên 260.000, số đi tăng từ 160.000 lên 180.000. Viết hai câu nêu xu hướng chung và thay đổi di cư ròng với hai mức đã tính.',
          'Both immigration and emigration increased between 2015 and 2020. Net migration doubled from 40,000 to 80,000.',
          'Lấy hiệu ở từng năm, sau đó đối chiếu hai kết quả.',
          'net migration;doubled|rose|increased',
        ),
      ),
    ],
  ),
  '6-3': unit(
    'Lập dàn ý theo điểm ngoặt',
    'Chủ đề → thứ hạng và xu hướng → trước đỉnh → sau đỉnh',
    'Với nhiều chuỗi, thử chia theo thời kỳ nếu có chung điểm ngoặt. Dùng about, nearly hoặc just over khi cột nằm giữa hai vạch. Kiểm tra đơn vị bình quân trước khi viết.',
    'After reaching a peak of about 90 kg, consumption declined gradually.',
    [
      q(
        'Dùng by để so sánh số khách đi tàu với xe buýt năm 2022. Chỉ nêu độ chênh.',
        'Rail passengers outnumbered bus passengers by 30 million in 2022.',
        'Lấy 70 trừ 40 và giữ đơn vị triệu.',
        'rail|train;bus;by;million',
        'line',
      ),
      hard(
        q(
          'Viết hai câu nêu điểm ngoặt về thứ hạng. So sánh tàu và xe buýt năm 2018 và 2020, kèm bốn số liệu.',
          'In 2018, rail and bus services carried 35 million and 50 million passengers respectively. By 2020, rail had taken the lead with 60 million, compared with 45 million for buses.',
          'Đối chiếu hai năm hai bên điểm giao nhau.',
          'rail|train;bus|buses;million',
          'line',
        ),
      ),
    ],
    [
      q(
        'Viết câu đầu thân bài. Nêu nước dẫn đầu, mức xuất phát và đỉnh tiêu thụ gạo kèm năm và đơn vị. Dùng số gần đúng.',
        'In Indonesia, annual rice consumption per person rose from about 92 kg in 1995 to a peak of around 130 kg in 2005.',
        'Mức đầu đọc xấp xỉ giữa hai vạch 80 và 100.',
        'Indonesia;rice;peak;kg|kilograms',
        'rice',
      ),
      report(
        q(
          'Viết báo cáo ít nhất 150 từ về mức tiêu thụ gạo bình quân. So sánh ba nước và dùng năm đổi chiều để chia thân bài.',
          'The bar chart compares the amount of rice consumed per person each year in India, China and Indonesia at five points between 1995 and 2015. The figures are given in kilograms.\n\nOverall, Indonesia had the highest consumption in every year shown, while India had the lowest. The figures for Indonesia and China both reached a peak in 2005, whereas Indian consumption changed relatively little over the period.\n\nIn 1995, the average person in Indonesia consumed just over 90 kg of rice, compared with roughly 65 kg in China and 55 kg in India. By 2005, the Indonesian figure had climbed to about 130 kg and that for China had risen to nearly 90 kg. Indian consumption stood at around 60 kg in both 2000 and 2005.\n\nOver the following decade, consumption fell to approximately 120 kg in Indonesia and just under 70 kg in China. In India, it dipped to a little over 50 kg in 2010 before returning to about its initial level in 2015.',
          'Hai đoạn thân bài chia tại đỉnh năm 2005. Đối chiếu thứ hạng, mức bình quân và dấu hiệu ước lượng.',
          'Indonesia;China;India;rice;kg|kilograms',
          'rice',
        ),
      ),
    ],
    true,
  ),
  '7-1': unit(
    'Từ hai nhóm đến cả tập hợp',
    'higher than + B · the highest + in / of + nhóm',
    'So sánh hai giá trị bằng dạng hơn. Khi xếp hạng cả tập hợp, dùng the và dạng nhất. Tính từ dài thường đi với more hoặc most.',
    'The rate in A was higher than that in B but lower than that in C.',
    [
      q(
        'Giá ở A là $9, ở B là $6. So sánh bằng high, không cần số.',
        'The price in A was higher than that in B.',
        'That thay cho the price.',
        'higher than;price',
      ),
      q(
        'Trong ba thành phố, A có chi phí sinh hoạt cao nhất. Dùng expensive để nói về A.',
        'A was the most expensive city to live in.',
        'Expensive dùng most trong cấu trúc so sánh nhất.',
        'most expensive;city',
      ),
    ],
    [
      q(
        'Trong ba câu lạc bộ, nhóm 12–14 ưa chuộng câu lạc bộ nào nhất? Viết một câu với popular và nêu độ tuổi.',
        'Swimming was the most popular club among students aged 12–14.',
        'Cột cao nhất ở nhóm tuổi này là Swimming.',
        'swimming;most popular',
        'bar',
      ),
      q(
        'Dùng low để so sánh lượt mượn ở East với Central trong năm 2023, bỏ số lượt.',
        'In 2023, the number of loans at East was lower than that at Central.',
        'So sánh số lượt mượn của hai nơi.',
        'lower than;East;Central',
        'table',
      ),
    ],
  ),
  '7-3': unit(
    'Đảo chiều so sánh',
    'A is higher than B ↔ B is lower than A',
    'Đổi cả vị trí hai đối tượng và tính từ trái nghĩa. Giữ nguyên mốc thời gian. Dùng fewer cho số lượng đếm được và less cho lượng.',
    'Trains carried more people than buses. → Buses carried fewer people than trains.',
    [
      q(
        'Đảo câu “Rent was higher in London than in York.” Bắt đầu bằng Rent was lower.',
        'Rent was lower in York than in London.',
        'Đặt York ngay sau lower in.',
        'lower;York;London',
      ),
      q(
        'Đảo “Coffee was cheaper than tea.” Dùng expensive.',
        'Tea was more expensive than coffee.',
        'Đối tượng đắt hơn chuyển lên đầu.',
        'tea;more expensive;coffee',
      ),
    ],
    [
      q(
        'Đảo “A sold more tickets than B.” bằng fewer.',
        'B sold fewer tickets than A.',
        'Tickets là danh từ đếm được số nhiều.',
        'fewer tickets;than A',
      ),
      q(
        'Đảo “Factories used more water than farms in 2010.” bằng less.',
        'Farms used less water than factories in 2010.',
        'Water chỉ lượng, cần less.',
        'less water;than factories',
      ),
    ],
  ),
  '7-2': unit(
    'Tỷ số hay hiệu số?',
    'twice as many + N số nhiều · twice as much + N chỉ lượng',
    'Lấy số lớn chia số nhỏ để tìm số lần. Lấy hiệu nếu muốn nói nhiều hơn bao nhiêu. Với price, rate hoặc figure có thể dùng twice that of.',
    '60 ÷ 30 = 2 → A sold twice as many tickets as B.',
    [
      q(
        'A dùng 80 lít nước, B dùng 40 lít. So sánh bằng số lần, bỏ số lít.',
        'A used twice as much water as B.',
        'Water đi với much.',
        'twice as much;water',
      ),
      q(
        'So sánh số học sinh ở câu lạc bộ bơi của nhóm nhỏ tuổi với nhóm lớn tuổi bằng twice, bỏ số.',
        'The swimming club attracted twice as many younger students as older ones.',
        '80 chia 40 bằng hai. Students dùng many.',
        'twice as many;swimming',
        'bar',
      ),
    ],
    [
      q(
        'A có 90 khách, B có 30 khách. Viết câu dùng số lần bằng chữ, bỏ số khách.',
        'A attracted three times as many visitors as B.',
        '90 chia 30 bằng ba.',
        'three times as many;visitors|guests',
      ),
      hard(
        q(
          'Vé tại A giá £18, tại B giá £9. Dùng twice that và nêu cả độ chênh, không ghi hai mức giá.',
          'The ticket price in A was twice that in B, a difference of £9.',
          'That thay cho ticket price. Hiệu bằng £9.',
          'twice that;price',
        ),
      ),
    ],
    true,
  ),
  '7-4': unit(
    'Hai phép so sánh trong một nhóm',
    'A and B + số 1 and số 2 + respectively',
    'Chọn một tiêu chí so sánh cho mỗi đoạn. Ghép hai đối tượng với hai giá trị theo cùng thứ tự, sau đó nêu nhóm bằng nhau hoặc đảo thứ hạng.',
    'Coffee cost £2 and £3 in York and Leeds respectively.',
    [
      q(
        'Giá cà phê ở Oslo và Rome lần lượt là €4 và €2. Viết câu với respectively.',
        'Coffee cost €4 and €2 in Oslo and Rome respectively.',
        'Đọc theo thứ tự Oslo rồi Rome.',
        'coffee;respectively;Oslo;Rome',
      ),
      q(
        'Cà phê ở A và B cùng £3, ở C là £5. Dùng the same và higher, nêu số tiền.',
        'Coffee cost the same in A and B at £3, but the price was higher in C at £5.',
        'Gộp hai mức bằng nhau trước khi nêu ngoại lệ.',
        'same;higher',
      ),
    ],
    [
      q(
        'Viết câu so sánh số thành viên nhạc của nhóm nhỏ tuổi rồi lớn tuổi bằng respectively. Dùng younger và older.',
        'The music club attracted 50 and 70 students from the younger and older groups respectively.',
        'Màu đầu tương ứng nhóm nhỏ tuổi.',
        'music;younger;older;respectively',
        'bar',
      ),
      hard(
        q(
          'Viết hai câu về câu lạc bộ bơi và mỹ thuật. So sánh bằng số lần trước, rồi nêu điểm bằng nhau. Bỏ tuổi, giữ số thành viên.',
          'Swimming attracted twice as many younger students as older ones, at 80 and 40 respectively. Art, by contrast, attracted 30 students from each group.',
          'Cặp 80 và 40 tạo tỷ lệ 2 trên 1, hai cột còn lại bằng nhau.',
          'twice;art;swimming',
          'bar',
        ),
      ),
    ],
  ),
  '8-1': unit(
    'Đảo so sánh phủ định',
    'A is lower than B ↔ A is not as high as B',
    'Bắt đầu bằng nhóm có mức thấp hơn khi dùng not as high as. Giữa hai từ as là tính từ nguyên dạng. Dùng as many hoặc as much cho danh từ.',
    'The rate in B was not as high as that in A.',
    [
      q(
        'Viết lại “Gold was more expensive than silver.” Bắt đầu bằng Silver.',
        'Silver was not as expensive as gold.',
        'Silver đứng trước cụm phủ định.',
        'silver;not as expensive as',
      ),
      q(
        'Sửa “The rent in A was not as higher as that in B.”',
        'The rent in A was not as high as that in B.',
        'High đứng giữa hai từ as.',
        'not as high as;rent',
      ),
    ],
    [
      q(
        'Dùng not as popular as để so sánh mỹ thuật với âm nhạc ở nhóm lớn tuổi, không nêu số.',
        'Art was not as popular as music among older students.',
        'Ở nhóm lớn tuổi, 30 thấp hơn 70.',
        'art;not as popular as;music',
        'bar',
      ),
      hard(
        q(
          'Viết lại “More books were borrowed at West than at East in 2023.” Dùng did not lend as many.',
          'In 2023, East did not lend as many books as West.',
          'Chuyển sang chủ động và bắt đầu phép so sánh bằng nơi có ít lượt mượn hơn.',
          'did not lend as many;books',
          'table',
        ),
      ),
    ],
  ),
  '8-2': unit(
    'So sánh lựa chọn của hai nhóm',
    'A was more popular among X than among Y',
    'So sánh cùng một môn giữa hai nhóm hoặc nhiều môn trong một nhóm. Nếu tổng số học sinh mỗi nhóm chưa biết, chỉ so sánh số đếm. Nêu chênh lệch tỷ lệ bằng điểm phần trăm.',
    'Art was chosen by 30% of girls and 20% of boys, a gap of 10 percentage points.',
    [
      q(
        '40% nữ và 25% nam thích sử. Dùng more popular và chỉ nêu mức chênh.',
        'History was more popular among girls than among boys by 15 percentage points.',
        '40 trừ 25 bằng 15 điểm phần trăm.',
        'history;more popular;percentage points',
      ),
      q(
        'Cùng 30% nam và nữ chọn toán. Dùng equally popular, bỏ số.',
        'Maths was equally popular among boys and girls.',
        'Tỷ lệ bằng nhau dù số học sinh có thể khác.',
        'equally popular;maths|math|mathematics',
      ),
    ],
    [
      q(
        'Nêu chênh lệch số học sinh lớn tuổi và nhỏ tuổi ở câu lạc bộ nhạc. Chỉ dùng số chênh lệch.',
        'The number of older students in the music club exceeded that of younger students by 20.',
        'Các cột đo học sinh. Hiệu là 70 trừ 50.',
        'music;older;younger',
        'bar',
      ),
      report(
        q(
          'Viết báo cáo ít nhất 150 từ cho biểu đồ câu lạc bộ. Nhóm các hoạt động khác biệt theo tuổi rồi nêu điểm giống nhau.',
          'The bar chart compares the numbers of students in two age groups who belonged to three school clubs in 2023. The activities shown are swimming, music and art.\n\nOverall, swimming attracted the most members among students aged 12 to 14, while music was the leading choice among those aged 15 to 17. Art was the smallest club in both groups and the only one with equal numbers of younger and older members.\n\nThe swimming club had 80 younger members, twice the number of older students who took part in this activity. The pattern was reversed for music, which attracted 70 older students and 50 younger ones. The difference between the two age groups was therefore twice as large for swimming as for music.\n\nIn the art club, each group contributed 30 members. This figure was only 10 below the number of older swimmers, but it was less than half the number of older students in the music club.',
          'Tách cặp đối lập bơi và nhạc, sau đó dùng mỹ thuật làm điểm chung. Tránh đổi số đếm thành tỷ lệ khi thiếu mẫu số.',
          'swimming;music;art;students|members',
          'bar',
        ),
      ),
    ],
  ),
  '8-3': unit(
    'Nối công đoạn cùng chủ thể',
    'After + S + be + V3 → After being + V3, S + be + V3',
    'Chỉ rút gọn khi hai hành động cùng chủ thể. Dùng once hoặc after cho các bước kế tiếp, while cho hai việc đồng thời hoặc hai ý tương phản. Chọn bị động khi vật nhận tác động.',
    'After being collected, the fruit is weighed.',
    [
      q(
        'Gộp hai bước phân loại và rửa bằng After và hai mệnh đề đầy đủ.',
        'After the bottles are sorted, they are washed.',
        'They thay cho bottles. Cả hai hành động ở bị động.',
        'after;are sorted;are washed',
        'process',
      ),
      hard(
        q(
          'Rút gọn “After the bottles are washed, they are shredded.” Đưa the bottles về mệnh đề chính.',
          'After being washed, the bottles are shredded.',
          'Chai vừa được rửa vừa được cắt nhỏ ở công đoạn kế tiếp.',
          'after being washed;bottles;shredded',
          'process',
        ),
      ),
    ],
    [
      q(
        'Dùng Once để nối hai công đoạn cuối của quy trình. Chủ ngữ là the plastic.',
        'Once the plastic is melted, it is moulded into new shapes.',
        'Plastic là danh từ không đếm được nên dùng is và it.',
        'once;melted;moulded|molded',
        'process',
      ),
      report(
        q(
          'Viết báo cáo ít nhất 150 từ về tái chế chai nhựa. Nêu tổng quan, mô tả đủ các công đoạn theo thứ tự và dùng ít nhất một mệnh đề thời gian.',
          'The diagram illustrates how used plastic bottles are recycled, showing the sequence of operations from the initial collection of the bottles to the final shaping of the plastic.\n\nOverall, this is a linear process consisting of six stages. The first half involves collecting, sorting and cleaning the bottles, while the second half changes the physical form of the plastic.\n\nAt the beginning of the process, used plastic bottles are collected. The collected items are then sorted before they undergo any washing. Once the sorting stage is complete, the bottles are washed. At this point, the material is still in the form of individual bottles.\n\nThe next step is shredding, during which the clean bottles are cut into smaller pieces. These pieces of plastic are subsequently melted. Whereas shredding reduces the size of the pieces, melting turns the solid material into a liquid. Finally, the melted plastic is moulded into new shapes, bringing the sequence shown in the diagram to an end.',
          'Nhóm ba bước chuẩn bị và ba bước biến đổi. Tránh tự thêm thiết bị, nhiệt độ hay thời gian.',
          'collection|collected;sorted|sorting;washing|washed;shredded|shredding;melting|melted;moulded|moulding|molded|molding',
          'process',
        ),
      ),
    ],
    true,
  ),
  '8-4': unit(
    'Liên kết hai đơn vị đo',
    'Số người trong nhóm = tổng cùng năm × tỷ lệ ÷ 100',
    'Đọc từng trục riêng. Chỉ tính số người khi phần trăm dùng đúng tổng làm mẫu số. Một tỷ lệ tăng có thể đi kèm số người thực tế giảm. Khi viết cả bài, dành một ý lớn cho mỗi hình.',
    'Of 50,000 visitors, 20% returned. This represents 10,000 people.',
    [
      q(
        'Tính lượng khách quay lại năm 2018. Chỉ viết kết quả và năm, dùng số đầy đủ.',
        'In 2018, 8,000 guests returned to the hotel.',
        '40.000 nhân 20% bằng 8.000.',
        'guests|visitors;returned|returning',
        'mixed',
      ),
      hard(
        q(
          'Nêu số khách quay lại năm 2019 và 2020 bằng số đầy đủ. Dùng although để đối chiếu với chiều thay đổi tỷ lệ.',
          'Although the share of repeat visitors rose, their number fell from 15,000 in 2019 to 12,000 in 2020.',
          '50.000 nhân 30% lớn hơn 30.000 nhân 40%.',
          'although;repeat|returning',
          'mixed',
        ),
      ),
    ],
    [
      q(
        'Tính số khách quay lại ở năm cuối. Nêu năm, tổng khách, tỷ lệ và kết quả bằng số đầy đủ.',
        'In 2021, 50% of the 60,000 guests returned, equivalent to 30,000 people.',
        'Một nửa của 60.000 là 30.000.',
        'guests|visitors;returned|returning',
        'mixed',
      ),
      report(
        q(
          'Viết báo cáo ít nhất 150 từ về hai biểu đồ khách sạn. Giải thích bằng số liệu vì sao xu hướng về số khách và tỷ lệ khách quay lại khác nhau trong năm 2020.',
          'The bar chart shows the total number of guests at a hotel each year from 2018 to 2021, while the line graph indicates what percentage of them were returning visitors.\n\nOverall, the proportion of repeat visitors increased steadily throughout the period. Total guest numbers followed a less consistent pattern, although both measures reached their highest levels in the final year.\n\nThe hotel received 40,000 guests in 2018 and a further increase of 10,000 brought the total to 50,000 in 2019. The figure then dropped to a low of 30,000 in 2020 before doubling to 60,000 in 2021.\n\nBy contrast, the percentage of guests who were returning visitors rose by ten percentage points each year, from 20% in 2018 to 50% in 2021. In 2020, the proportion climbed from 30% to 40%. Despite this increase, the smaller total meant that the actual number of returning guests fell from 15,000 to 12,000. It subsequently rose to 30,000 in the final year.',
          'Một đoạn theo dõi tổng khách, một đoạn theo dõi tỷ lệ. Nối hai hình bằng phép tính cho 2019 và 2020.',
          'hotel;guests|visitors;returning|repeat;2020',
          'mixed',
        ),
      ),
    ],
    true,
  ),
  '9-1': unit(
    'Dùng phân số có kiểm soát',
    '25% = a quarter · 33⅓% = a third · 50% = half',
    'Xác định tổng trước khi đổi tỷ lệ. Dùng just under cho mức ngay dưới mốc quen thuộc và just over cho mức ngay trên. Majority thường chỉ hơn một nửa.',
    'At 49%, the figure was just under half of the total.',
    [
      q(
        'Dùng phân số thay cho 25% trong “Food accounted for 25% of the budget.”',
        'Food accounted for a quarter of the budget.',
        '25 phần trăm đúng bằng một phần tư.',
        'food;quarter|fourth',
      ),
      q(
        '32% hành khách đi công tác. Dùng just under và phân số gần nhất, không ghi số.',
        'Just under a third of passengers travelled on business.',
        '32% nhỏ hơn một phần ba một chút.',
        'just under;third;passengers',
      ),
    ],
    [
      q(
        'Mô tả phần dành cho thực phẩm năm 2020 bằng phân số, ghi năm.',
        'In 2020, food accounted for a fifth of household spending.',
        '20% bằng một phần năm.',
        'food;fifth',
        'pie',
      ),
      hard(
        q(
          'Năm 2010, gộp nhóm cử nhân và thạc sĩ ở Canada. So sánh với ba phần năm bằng just over, bỏ tỷ lệ số.',
          'In 2010, just over three fifths of Canadians held a university degree.',
          'Tổng 39% và 22% là 61%, cao hơn 60% một điểm phần trăm.',
          'just over;three fifths;Canadians|Canada',
          'canadaEducation',
        ),
      ),
    ],
  ),
  '9-2': unit(
    'Kiểm tra nhận xét bằng dẫn chứng',
    'Nhận xét → số cùng kênh → đối chiếu cùng quốc gia',
    'Đọc đúng tên kênh và nước. Largest share là phần lớn nhất, còn majority phải vượt 50%. Khi đổi trục so sánh, nhắc lại đối tượng để câu rõ nghĩa.',
    'At 42%, radio was the largest single source, accounting for less than half of responses.',
    [
      q(
        'Dùng largest share để nêu nguồn tin dẫn đầu tại Anh, kèm tỷ lệ.',
        'In the UK, TV accounted for the largest share at 41%.',
        '41% đứng đầu nhưng chưa quá nửa.',
        'UK|Britain;TV|television;largest share',
        'news',
      ),
      q(
        'Nêu kênh đạt đa số ở Brazil, dùng majority và tỷ lệ.',
        'A majority of people in Brazil accessed news online, at 53%.',
        '53% vượt ngưỡng 50%.',
        'majority;Brazil;online',
        'news',
      ),
    ],
    [
      q(
        'So sánh tỷ lệ đọc báo in ở Anh và Brazil bằng compared with, kèm cả hai mức.',
        'Print accounted for 15% in the UK, compared with 6% in Brazil.',
        'Giữ nguyên kênh khi so sánh hai nước.',
        'print|printed;compared with;Brazil',
        'news',
      ),
      hard(
        q(
          'Viết hai câu chỉ ra sự đảo thứ hạng giữa TV và tin trực tuyến ở hai nước. Đưa bốn tỷ lệ làm dẫn chứng.',
          'In the UK, TV accounted for 41%, ahead of online news at 35%. In Brazil, the order was reversed, with online sources at 53% and TV at 38%.',
          'Câu sau đảo chủ thể và giữ cùng cặp kênh để đối chiếu.',
          'UK|Britain;Brazil;online;TV|television',
          'news',
        ),
      ),
    ],
  ),
  '9-3': unit(
    'Nhóm theo tỷ trọng thay đổi',
    'Cùng hạng mục → so từng tổng → chọn mức chênh nổi bật',
    'Với nhiều hình tròn, mỗi hình có tổng riêng. So cùng chất dinh dưỡng giữa các chế độ ăn. Nếu có hai năm, gộp hạng mục tăng vào một đoạn và hạng mục giảm vào đoạn khác.',
    'Protein made up a smaller share of the second diet than of the first.',
    [
      q(
        'So sánh tỷ lệ chất béo trong chế độ ăn trung bình và lành mạnh thông thường bằng the same, nêu tỷ lệ.',
        'Fat accounted for the same share in the average and healthy diets, at 20%.',
        'Hai lát chất béo đều bằng một phần năm.',
        'fat;same;average;healthy',
        'diet',
      ),
      q(
        'Nêu tỷ trọng carbohydrate trong chế độ trung bình và chế độ lành mạnh dành cho thể thao, dùng compared with.',
        'Carbohydrates made up 60% of the healthy diet for sport, compared with 40% of the average diet.',
        'Giữ cùng chất dinh dưỡng khi đổi chế độ ăn.',
        'carbohydrates|carbohydrate;compared with',
        'diet',
      ),
    ],
    [
      q(
        'Nêu hai khoản chi có cùng mức giảm giai đoạn 2010–2020. Chỉ ghi mức giảm theo điểm phần trăm và hai năm.',
        'Between 2010 and 2020, the shares of housing and food both fell by 5 percentage points.',
        'Hai phần giảm lần lượt từ 40 xuống 35 và 25 xuống 20.',
        'housing;food;percentage points',
        'pie',
      ),
      hard(
        q(
          'Viết hai câu về trình độ học vấn ở Canada. Gộp hai bậc phổ thông thành một nhóm và hai bậc đại học thành một nhóm. Ghi tổng tỷ trọng mỗi nhóm ở cả hai năm.',
          'In 1960, 78% of Canadians had completed middle or high school as their highest level of education, compared with 39% in 2010. Conversely, the combined share of those with a bachelor’s or master’s degree rose from 22% to 61%.',
          'Cộng theo nhóm trong từng năm. Kiểm tra mỗi cặp kết quả có tổng 100%.',
          'school;degree|degrees',
          'canadaEducation',
        ),
      ),
    ],
  ),
  '9-4': unit(
    'Chọn cách chia thân bài',
    'Bảng → nhóm xu hướng · Bản đồ → nhóm theo khu vực',
    'Chọn một cách chia xuyên suốt. Với bảng, đặt nhóm tăng cạnh ngoại lệ. Với bản đồ, dùng trục đường chia khu vực, mô tả thay thế, vị trí tương đối và công trình giữ nguyên.',
    'A and B grew at similar rates. By contrast, C recorded a decline.',
    [
      q(
        'Dùng to the west of để chỉ vị trí nhà ở so với trường vào năm 2020.',
        'In 2020, the housing area was located to the west of the school.',
        'To the west of so sánh hai địa điểm. In the west of chỉ một phần bên trong khu vực.',
        'to the west of;school;housing|houses',
        'map',
      ),
      hard(
        q(
          'Viết hai câu theo hai phía đường chính. Ở mỗi phía, nêu một thay đổi và một điểm giữ nguyên, không cần năm.',
          'North of the main road, housing replaced farmland while the school remained in place. To the south, a car park took the place of the market, but the park remained unchanged.',
          'Dùng đường chính làm mốc xuyên suốt hai câu.',
          'north;south;school;market;park',
          'map',
        ),
      ),
    ],
    [
      q(
        'Từ bảng, viết câu mở thân bài đối chiếu Hong Kong và Toronto năm 2000, dùng respectively và số triệu khách.',
        'In 2000, Hong Kong and Toronto handled 28.6 million and 28.9 million passengers respectively.',
        'Hai sân bay xuất phát gần bằng nhau, phù hợp để xếp vào cùng đoạn.',
        'Hong Kong;Toronto;respectively;million',
        'airports',
      ),
      report(
        q(
          'Viết báo cáo ít nhất 150 từ về bốn sân bay. So sánh hai nơi xuất phát gần nhau rồi đối chiếu sân bay dẫn đầu với ngoại lệ.',
          'The table compares annual passenger numbers at four international airports in Asia and North America. It gives figures in millions at five-year intervals from 2000 to 2015.\n\nOverall, Tokyo was the busiest airport throughout the period, while Detroit was the only one to record a net decline. Hong Kong experienced the largest absolute increase and finished in second place.\n\nHong Kong and Toronto started at almost identical levels, with 28.6 million and 28.9 million passengers respectively in 2000. By 2005, Hong Kong had moved ahead of Toronto, and the gap widened considerably over the next decade. In 2015, Hong Kong handled 55.4 million passengers, compared with 41 million in Toronto.\n\nTokyo began with 56.4 million passengers and reached 63.3 million in 2005. Its total rose only slightly over the next five years before climbing to 75.3 million in 2015. In contrast, Detroit peaked at 36.4 million in 2005 and then fell to 32.4 million in 2010. A modest recovery brought the final figure to 33.4 million.',
          'Hai sân bay gần bằng nhau ở đầu kỳ tạo một cặp. Đoạn sau đối chiếu Tokyo dẫn đầu với Detroit giảm nhẹ.',
          'Tokyo;Detroit;Hong Kong;Toronto;million',
          'airports',
        ),
      ),
    ],
    true,
  ),
}
