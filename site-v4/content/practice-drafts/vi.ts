import type { PracticeDraft } from "./types";

export const vietnamesePracticeDrafts: Record<string, PracticeDraft> = {
  "criminal-law": {
    title: "Luật hình sự tại Victoria | Cáo buộc và việc ra tòa",
    description: "Tìm hiểu giấy triệu tập, hồ sơ cáo buộc và điều kiện tại ngoại tại Victoria, cùng những thông tin nên chuẩn bị khi cần tư vấn.",
    introduction: "Khi cảnh sát đề nghị phỏng vấn hoặc đã đưa ra cáo buộc, hãy chú ý đến giấy tờ và các mốc thời gian. Giấy triệu tập hoặc hồ sơ cáo buộc giúp xác định vụ việc, tòa án và việc cần làm tiếp theo.",
    situations: ["Cảnh sát liên hệ để đề nghị phỏng vấn.", "Bạn nhận được giấy triệu tập hoặc hồ sơ cáo buộc.", "Bạn cần hiểu một điều kiện tại ngoại."],
    questions: [
      { question: "Các cáo buộc có được xét tại cùng một tòa không?", answer: "Loại cáo buộc và mức độ nghiêm trọng ảnh hưởng đến tòa có thẩm quyền và cách giải quyết. Hãy xem tên tòa trên giấy tờ đã nhận và giữ lại bản sao." },
      { question: "Nên chuẩn bị gì cho buổi trao đổi đầu tiên?", answer: "Chuẩn bị giấy triệu tập, hồ sơ cáo buộc hoặc giấy tờ tại ngoại, ngày ra tòa và tóm tắt diễn biến. Nêu rõ nếu ngày ra tòa đã gần hoặc có điều kiện tại ngoại cần làm rõ." },
    ],
  },
  "civil-law": {
    title: "Luật dân sự tại Victoria | Tranh chấp hợp đồng và công nợ",
    description: "Tìm hiểu các tranh chấp dân sự về thanh toán, thỏa thuận và thiệt hại tài sản tại Victoria, cùng những cách giải quyết có thể phù hợp.",
    introduction: "Tranh chấp dân sự có thể bắt đầu từ một khoản chưa thanh toán, thỏa thuận không được thực hiện hoặc thiệt hại tài sản. Thỏa thuận, bằng chứng và kết quả bạn muốn đạt được giúp định hướng cách giải quyết.",
    situations: ["Khách hàng không thanh toán hóa đơn đang tranh chấp.", "Một bên ngừng thực hiện thỏa thuận bằng văn bản.", "Bạn nhận được thư yêu cầu thanh toán hoặc hồ sơ khởi kiện."],
    questions: [
      { question: "Tranh chấp dân sự có nhất thiết phải ra tòa?", answer: "Thương lượng hoặc hòa giải có thể phù hợp. Tùy loại tranh chấp và biện pháp bạn yêu cầu, vụ việc có thể thuộc thẩm quyền của tòa án hoặc cơ quan tài phán." },
      { question: "Cần giữ giấy tờ nào khi tranh chấp thanh toán?", answer: "Giữ hợp đồng, hóa đơn, chứng từ thanh toán hoặc giao hàng và trao đổi về các thay đổi công việc. Ghi rõ khoản tiền và thời điểm đang tranh chấp." },
    ],
  },
  "property-law": {
    title: "Luật nhà đất và sở hữu trí tuệ | Giao dịch tại Victoria",
    description: "Tìm hiểu hợp đồng mua bán nhà đất và hồ sơ quyền sở hữu tại Victoria, cùng cách phân biệt những vấn đề cơ bản về sở hữu trí tuệ.",
    introduction: "Khi mua bán nhà đất tại Victoria, giá chỉ là một phần của giao dịch. Điều khoản hợp đồng, thông tin quyền sở hữu và thủ tục hoàn tất giao dịch cũng đáng lưu ý. Với tài sản trí tuệ, câu hỏi thường là ai sở hữu và ai được quyền sử dụng.",
    situations: ["Bạn cần đọc hợp đồng mua bán và bản công bố thông tin của bên bán trước khi ký.", "Một điều kiện hợp đồng hoặc vấn đề về quyền sở hữu phát sinh trước ngày hoàn tất giao dịch.", "Bạn cần xác định quyền sử dụng tên thương hiệu hoặc thiết kế."],
    questions: [
      { question: "Bản công bố thông tin theo Điều 32 là gì?", answer: "Đây là văn bản bên bán cung cấp thông tin về bất động sản. Nên đọc cùng hợp đồng mua bán, vì hợp đồng quy định các điều khoản giao dịch." },
      { question: "Đăng ký tên doanh nghiệp có đồng nghĩa với đăng ký nhãn hiệu?", answer: "Đây là hai việc riêng. Đăng ký nhãn hiệu có thể bảo hộ dấu hiệu dùng cho hàng hóa hoặc dịch vụ trong phạm vi đăng ký." },
    ],
  },
  "immigration-law": {
    title: "Luật di trú và quốc tịch Úc | Thị thực và xem xét quyết định",
    description: "Tìm hiểu hồ sơ thị thực, quốc tịch Úc, yêu cầu bổ sung giấy tờ và khả năng đề nghị xem xét quyết định di trú.",
    introduction: "Việc tìm hiểu thị thực hoặc quốc tịch Úc bắt đầu từ diện hồ sơ, hoàn cảnh của người nộp và giấy tờ đã có. Khi nhận thông báo từ Bộ Nội vụ Úc, nên chú ý nội dung yêu cầu và ngày phải phản hồi.",
    situations: ["Bạn đang tìm hiểu chứng từ cho một diện thị thực hoặc hồ sơ quốc tịch.", "Bộ Nội vụ yêu cầu bổ sung thông tin.", "Bạn nhận được quyết định từ chối hoặc hủy thị thực."],
    questions: [
      { question: "Có thể yêu cầu xem xét mọi quyết định từ chối thị thực không?", answer: "Administrative Review Tribunal (ART) là cơ quan xét lại một số quyết định hành chính của Úc. Hãy đọc thông báo quyết định để kiểm tra quyền yêu cầu xem xét và thời hạn áp dụng cho hồ sơ của bạn." },
      { question: "Nên giữ giấy tờ nào khi nhận được thông báo?", answer: "Giữ toàn bộ thông báo, hồ sơ đã nộp và tài liệu kèm theo, các quyết định trước đó và thông tin cho thấy thời điểm nhận thông báo." },
    ],
  },
  "family-law": {
    title: "Luật hôn nhân gia đình | Con cái và tài sản sau ly thân",
    description: "Tìm hiểu sự khác nhau giữa ly hôn, sắp xếp việc chăm sóc con và giải quyết tài sản hoặc tài chính sau ly thân tại Úc.",
    introduction: "Sau khi ly thân, nhiều câu hỏi có thể phát sinh cùng lúc. Con sẽ sống ở đâu, các khoản chi phí sẽ được thanh toán thế nào và tài sản chung sẽ được xử lý ra sao? Việc chăm sóc con, ly hôn và giải quyết tài chính có thể cần những bước riêng.",
    situations: ["Bạn đang bàn về nơi ở và thời gian con ở với mỗi bên.", "Bạn cần làm rõ tài sản, các khoản nợ hoặc quỹ hưu trí sau ly thân.", "Bạn muốn tìm hiểu thủ tục ly hôn hoặc cách chính thức hóa thỏa thuận."],
    questions: [
      { question: "Ly hôn có tự giải quyết việc chia tài sản và chăm sóc con không?", answer: "Ly hôn chấm dứt hôn nhân. Việc phân chia tài sản và sắp xếp chăm sóc con được giải quyết riêng." },
      { question: "Cần chuẩn bị gì để trao đổi về tài chính?", answer: "Liệt kê sơ bộ tài sản, các khoản nợ, thu nhập và quỹ hưu trí, kể cả khoản đứng tên riêng. Ghi lại thỏa thuận đã có và vấn đề cần xử lý sớm." },
    ],
  },
  "wills-and-estates": {
    title: "Di chúc và thừa kế tại Victoria | Quản lý di sản",
    description: "Tìm hiểu khi nào nên xem lại di chúc, vai trò của người thi hành di chúc và việc xin tòa xác nhận thẩm quyền quản lý di sản.",
    introduction: "Lập di chúc là ghi lại ý nguyện về di sản. Sau khi một người qua đời, người đứng ra quản lý di sản có thể cần chứng minh thẩm quyền trước khi xử lý tài sản.",
    situations: ["Gia đình, tài sản hoặc lựa chọn người thi hành di chúc đã thay đổi.", "Bạn được chỉ định thi hành di chúc và chưa biết bắt đầu từ đâu.", "Người thân qua đời và gia đình chưa tìm được di chúc."],
    questions: [
      { question: "Quyết định công nhận di chúc (grant of probate) là gì?", answer: "Đây là quyết định của tòa xác nhận di chúc và thẩm quyền của người thi hành di chúc. Việc có cần quyết định này hay không tùy vào di sản và loại tài sản." },
      { question: "Nếu người mất không để lại di chúc thì sao?", answer: "Có thể cần xin tòa bổ nhiệm người quản lý di sản (letters of administration). Quy định thừa kế khi không có di chúc của Victoria xác định cách phân chia nếu thuộc phạm vi áp dụng." },
    ],
  },
  "consumer-and-commercial-law": {
    title: "Luật thương mại và tiêu dùng | Mua bán và hợp đồng",
    description: "Tìm hiểu bảo đảm theo Luật Tiêu dùng Úc, tranh chấp hàng hóa hoặc dịch vụ và hồ sơ cần lưu khi có bất đồng thương mại.",
    introduction: "Một món hàng bị lỗi và một tranh chấp hợp đồng kinh doanh đều có thể liên quan đến nhà cung cấp, nhưng quy định áp dụng có thể khác. Hãy làm rõ đã mua gì, hai bên cam kết gì và giao dịch được ghi nhận ra sao.",
    situations: ["Nhà bán lẻ từ chối xử lý sau khi bạn báo hàng bị lỗi.", "Hàng hóa hoặc dịch vụ không đúng thỏa thuận.", "Nhà cung cấp hoặc khách hàng tranh chấp hóa đơn hoặc điều khoản hợp đồng."],
    questions: [
      { question: "Hàng bị lỗi có luôn được hoàn tiền không?", answer: "Cách xử lý phụ thuộc vào việc bảo đảm theo luật có áp dụng hay không và mức độ của lỗi. Các biện pháp có thể gồm sửa chữa, đổi hàng hoặc hoàn tiền." },
      { question: "Doanh nghiệp mua hàng có được hưởng bảo đảm theo Luật Tiêu dùng Úc không?", answer: "Một số giao dịch mua của doanh nghiệp vẫn có thể thuộc phạm vi bảo đảm. Cần xem loại hàng hóa hoặc dịch vụ, giá trị giao dịch và các trường hợp loại trừ." },
    ],
  },
  "company-law": {
    title: "Luật công ty tại Úc | Giám đốc và cổ đông",
    description: "Tìm hiểu các vấn đề quản trị liên quan đến giám đốc, cổ đông, sổ sách và thay đổi quyền sở hữu hoặc điều hành công ty.",
    introduction: "Quyết định của công ty có thể ảnh hưởng khác nhau đến công ty, giám đốc và cổ đông. Khi thay đổi cơ cấu sở hữu, người điều hành hoặc thực hiện giao dịch, cần làm rõ ai có thẩm quyền quyết định và quyết định được ghi nhận thế nào.",
    situations: ["Công ty có giám đốc mới hoặc một giám đốc sắp rời nhiệm sở.", "Cổ đông bất đồng về quyền kiểm soát hoặc một quyết định dự kiến.", "Bạn đang xem xét chuyển nhượng cổ phần hoặc kiểm tra hồ sơ công ty."],
    questions: [
      { question: "Vai trò của giám đốc và cổ đông khác nhau thế nào?", answer: "Giám đốc quản lý công ty, còn cổ đông nắm giữ cổ phần. Một người có thể giữ cả hai vai trò, với quyền và trách nhiệm khác nhau theo từng vai trò." },
      { question: "Hồ sơ nào hữu ích khi có bất đồng về quản trị?", answer: "Chuẩn bị điều lệ nếu có, thỏa thuận cổ đông, sổ đăng ký cổ đông, biên bản liên quan và thư từ về quyết định đang tranh chấp." },
    ],
  },
  "taxation-law": {
    title: "Luật thuế và quỹ hưu trí | Quyết định và phản đối tại Úc",
    description: "Tìm hiểu thông báo của Cơ quan Thuế vụ Úc, thủ tục phản đối quyết định và hồ sơ liên quan đến thuế hoặc khoản đóng quỹ hưu trí.",
    introduction: "Vướng mắc về thuế thường bắt đầu khi thông báo của Cơ quan Thuế vụ Úc (ATO) khác với hồ sơ của người nộp thuế. Với vấn đề quỹ hưu trí, nên phân biệt câu hỏi về cách tính thuế với vấn đề về tài khoản hoặc khoản đóng quỹ.",
    situations: ["Bạn cho rằng thông báo ấn định thuế có sai sót.", "ATO yêu cầu bổ sung hồ sơ hoặc giải trình.", "Bạn nhận được thông báo thuế liên quan đến khoản đóng quỹ hưu trí."],
    questions: [
      { question: "Có thể phản đối mọi quyết định của ATO không?", answer: "Thủ tục phản đối chính thức (objection) áp dụng cho một số quyết định. Cần kiểm tra loại quyết định và thời hạn cụ thể." },
      { question: "Nên tập hợp hồ sơ nào?", answer: "Giữ quyết định và phần giải thích, tờ khai hoặc hồ sơ đã nộp và chứng từ cho khoản tiền đang tranh chấp. Nếu vấn đề liên quan đến quỹ hưu trí, giữ thêm sao kê và hồ sơ khoản đóng quỹ." },
    ],
  },
  "human-rights-law": {
    title: "Luật nhân quyền tại Victoria | Phân biệt đối xử",
    description: "Phân biệt khiếu nại về phân biệt đối xử với vấn đề theo Hiến chương Nhân quyền Victoria và tìm hiểu hồ sơ cần chuẩn bị.",
    introduction: "Cách xử lý việc bị đối xử bất công phụ thuộc vào ai đã hành động, sự việc diễn ra ở đâu và vì sao. Vấn đề phân biệt đối xử tại nơi làm việc hoặc khi sử dụng dịch vụ có thể khác với vấn đề nhân quyền liên quan đến một cơ quan công quyền.",
    situations: ["Bạn cho rằng mình bị đối xử khác biệt do một đặc điểm được pháp luật bảo vệ.", "Bạn yêu cầu điều chỉnh vì khuyết tật và muốn hiểu phản hồi nhận được.", "Quyết định của cơ quan công quyền ảnh hưởng đến bạn."],
    questions: [
      { question: "Luật chống phân biệt đối xử và Hiến chương Victoria có cùng phạm vi không?", answer: "Luật về cơ hội bình đẳng điều chỉnh phân biệt đối xử trong các lĩnh vực được quy định. Hiến chương Nhân quyền Victoria liên quan đến khu vực công, trong đó có nghĩa vụ của cơ quan công quyền." },
      { question: "Nên ghi lại điều gì khi cân nhắc khiếu nại?", answer: "Ghi trình tự sự việc, những người có liên quan, nội dung trao đổi và phản hồi đã nhận. Lưu tin nhắn, thư từ và chính sách liên quan." },
    ],
  },
  "employment-law": {
    title: "Luật lao động tại Úc | Tiền lương và chấm dứt việc làm",
    description: "Tìm hiểu các vấn đề về tiền lương, điều kiện lao động, thỏa thuận tại nơi làm việc và chấm dứt việc làm tại Úc.",
    introduction: "Một vấn đề tại nơi làm việc có thể liên quan đến hợp đồng lao động, quy định ngành nghề (award), thỏa ước doanh nghiệp hoặc tiêu chuẩn tối thiểu theo luật. Công việc thực tế và điều kiện tuyển dụng giúp xác định văn bản cần xem.",
    situations: ["Tiền lương, giờ làm hoặc ngày nghỉ không khớp với hồ sơ của bạn.", "Nhiệm vụ hoặc điều kiện làm việc đã thay đổi.", "Bạn nhận được thư chấm dứt việc làm hoặc đề nghị thỏa thuận nghỉ việc."],
    questions: [
      { question: "Chỉ cần xem hợp đồng lao động là đủ?", answer: "Có thể còn cần xem award, thỏa ước doanh nghiệp và tiêu chuẩn tối thiểu theo luật. Bắt đầu bằng việc xác định công việc, bậc phân loại và văn bản áp dụng." },
      { question: "Cần chuẩn bị gì khi hỏi về tiền lương hoặc việc bị cho thôi việc?", answer: "Giữ hợp đồng, bảng phân ca, phiếu lương và trao đổi liên quan. Nếu việc làm đã chấm dứt, ghi ngày có hiệu lực và giữ thông báo vì một số thủ tục có thời hạn nộp đơn ngắn." },
    ],
  },
  "workcover-law": {
    title: "WorkCover Victoria | Bồi thường tai nạn lao động",
    description: "Tìm hiểu hồ sơ yêu cầu bồi thường WorkCover, giấy chứng nhận khả năng làm việc và quy trình hòa giải tranh chấp tại Victoria.",
    introduction: "Chấn thương hoặc bệnh liên quan đến công việc có thể kéo theo việc điều trị, nghỉ làm và trao đổi với người sử dụng lao động hoặc đại lý WorkSafe. Nên lưu cùng nhau báo cáo sự việc, giấy tờ y tế và mọi quyết định về hồ sơ yêu cầu bồi thường.",
    situations: ["Bạn đã báo cáo chấn thương hoặc bệnh liên quan đến công việc.", "Khả năng làm việc thay đổi trong thời gian hồi phục.", "Bạn muốn xem xét lại quyết định về hồ sơ hoặc khoản chi trả."],
    questions: [
      { question: "Báo cáo chấn thương có đồng nghĩa với nộp đơn WorkCover không?", answer: "Đây là hai bước riêng. WorkSafe Victoria hướng dẫn về mẫu yêu cầu bồi thường và trường hợp cần giấy chứng nhận khả năng làm việc (certificate of capacity)." },
      { question: "Nếu không đồng ý với quyết định thì sao?", answer: "Hòa giải qua Workplace Injury Commission có thể là một hướng giải quyết. Xác định quyết định nào đang tranh chấp, ngày ban hành và lý do trước khi kiểm tra thủ tục áp dụng." },
    ],
  },
  "transport-accident-law": {
    title: "Luật tai nạn giao thông tại Victoria",
    description: "Tìm hiểu vai trò của TAC, giấy tờ cần lưu và các hướng bồi thường sau tai nạn giao thông tại Victoria.",
    introduction: "Tai nạn giao thông có thể kéo theo việc điều trị, nghỉ làm và hồ sơ yêu cầu bồi thường qua Transport Accident Commission (TAC). Loại tai nạn và hoàn cảnh bị thương ảnh hưởng đến chương trình có thể áp dụng.",
    situations: ["Bạn bị thương khi lái xe, đi cùng xe, đi xe đạp hoặc đi bộ.", "Bạn cần chuẩn bị hồ sơ hỏi TAC.", "Bạn nhận được quyết định về điều trị hoặc khoản chi trả."],
    questions: [
      { question: "Ai xem xét hồ sơ TAC?", answer: "TAC đánh giá hồ sơ theo chương trình của Victoria. Việc xảy ra tai nạn chưa đủ để xác định đủ điều kiện." },
      { question: "Nếu tai nạn xảy ra khi đang làm việc?", answer: "Cả chương trình TAC và WorkCover đều có thể liên quan. Giữ hồ sơ sự việc và giấy tờ việc làm để xác định hướng phù hợp." },
    ],
  },
  "personal-injury-law": {
    title: "Luật về thương tích cá nhân tại Victoria",
    description: "Tìm hiểu vai trò của nguyên nhân thương tích, hồ sơ y tế và các cơ chế bồi thường tại Victoria.",
    introduction: "Sau một chấn thương, nguyên nhân và nơi xảy ra sự việc giúp xác định cơ chế pháp lý cần xem xét. Sự cố ở nơi công cộng, tại nơi làm việc và trong giao thông có thể dẫn đến các hướng xử lý khác nhau.",
    situations: ["Bạn bị té ngã tại nơi công cộng.", "Bạn nghi ngờ điều kiện không an toàn góp phần gây chấn thương.", "Bạn cần phân biệt yêu cầu theo chương trình luật định với yêu cầu do sơ suất."],
    questions: [
      { question: "Bị thương có đủ để xác định bên khác sơ suất không?", answer: "Cần xem xét nghĩa vụ cẩn trọng, việc vi phạm và quan hệ nhân quả giữa vi phạm và thương tích. Chương trình luật định có thể áp dụng điều kiện khác." },
      { question: "Nên giữ hồ sơ gì?", answer: "Giữ biên bản, ảnh hiện trường, thông tin nhân chứng, hồ sơ y tế và chứng từ chi phí hoặc thời gian nghỉ làm." },
    ],
  },
  "administrative-law": {
    title: "Luật hành chính tại Victoria",
    description: "Phân biệt khiếu nại, xem xét lại nội dung và xem xét tính hợp pháp của quyết định hành chính.",
    introduction: "Quyết định của cơ quan công quyền có thể ảnh hưởng đến giấy phép, quyền lợi hoặc việc tiếp cận một chương trình. Hướng xử lý phụ thuộc vào cơ quan ban hành, căn cứ pháp lý và nội dung giải thích trong quyết định.",
    situations: ["Giấy phép của bạn bị từ chối hoặc đình chỉ.", "Bạn muốn biết lý do quyền lợi bị ảnh hưởng.", "Bạn đang cân nhắc khiếu nại hoặc yêu cầu xem xét quyết định."],
    questions: [
      { question: "Xem xét lại nội dung khác với xem xét tư pháp thế nào?", answer: "Khi được phép, cơ quan xem xét nội dung có thể đánh giá lại thực chất quyết định. Xem xét tư pháp thường tập trung vào việc quyết định có được ban hành hợp pháp và theo đúng thủ tục hay không." },
      { question: "Khiếu nại Ombudsman có thay thế yêu cầu xem xét quyết định không?", answer: "Đây là hai hướng riêng. Ombudsman có thể tiếp nhận một số khiếu nại về cơ quan công quyền. Nên kiểm tra riêng quyền yêu cầu xem xét và các mốc thời gian ghi trên thông báo." },
    ],
  },
};
