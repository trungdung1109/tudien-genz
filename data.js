const currentDictionary = [
  {
    "word": "10 điểm không có nhưng",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Xuất sắc, hoàn hảo, không có điểm gì để chê.",
    "meaning": "Khen ngợi một hành động hoặc kết quả hoàn hảo, xuất sắc tuyệt đối.",
    "context": "Bộ phim chiếu rạp tối qua hay từ nội dung đến âm nhạc, đúng là 10 điểm không có nhưng.",
    "advice": "Khuyến khích dùng để tuyên dương, cổ vũ tinh thần học tập, vượt khó của bạn bè.",
    "status": "approved"
  },
  {
    "word": "A đuồi",
    "category": "Từ lóng địa phương",
    "warning_light": "🔴",
    "standard": "Tẻ nhạt / Kém cỏi",
    "meaning": "Biến tấu từ tiếng lóng vùng miền, chỉ người hoặc sự vật có biểu hiện ngốc nghếch, đuối sức, không ra trò trống gì.",
    "context": "Trêu bạn thân khi họ làm hỏng một việc đơn giản hoặc chơi game tệ.",
    "advice": "Mang tính suồng sã, tuyệt đối không dùng với người lớn hoặc cấp trên.",
    "status": "approved"
  },
  {
    "word": "Add",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Kết bạn / Thêm vào",
    "meaning": "Hành động gửi lời mời kết bạn hoặc thêm tài khoản của ai đó vào một nhóm trò chuyện.",
    "context": "Giao tiếp trên mạng xã hội (Facebook, Zalo) khi muốn kết nối với nhau.",
    "advice": "Từ ngữ phổ thông của thời đại số, ai cũng có thể hiểu và sử dụng.",
    "status": "approved"
  },
  {
    "word": "Admin",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Quản trị viên",
    "meaning": "Chỉ người điều hành, kiểm duyệt nội dung của một trang, một hội nhóm trên mạng xã hội.",
    "context": "Gọi tên người quản lý fanpage hoặc group khi cần hỗ trợ, giải đáp.",
    "advice": "Dùng trang trọng hoặc hài hước (gọi tắt là \"Ad\") đều được.",
    "status": "approved"
  },
  {
    "word": "Agree",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Đồng ý / Nhất trí",
    "meaning": "Thể hiện sự đồng tình tuyệt đối với quan điểm của người khác một cách nhanh gọn.",
    "context": "Nhắn tin trong nhóm khi chốt lịch đi chơi hoặc đồng ý với một ý kiến.",
    "advice": "Phù hợp trong văn hóa nhắn tin nhanh của người trẻ.",
    "status": "approved"
  },
  {
    "word": "All in",
    "category": "Thuật ngữ mượn",
    "warning_light": "🔴",
    "standard": "Chơi tất tay",
    "meaning": "Hành động dồn toàn bộ vốn liếng, công sức hoặc niềm tin vào một lựa chọn duy nhất.",
    "context": "Nói về việc ôn thi lệch tủ, hoặc dồn tiền mua một món đồ mình cực thích.",
    "advice": "Bản chất là thuật ngữ cờ bạc/đầu tư, nên dùng với nghĩa vui vẻ, hài hước.",
    "status": "approved"
  },
  {
    "word": "Ám ảnh tâm lý",
    "category": "Từ lóng thuần Việt",
    "warning_light": "🟡",
    "standard": "Ám ảnh / Sợ hãi",
    "meaning": "Cách nói quá lên về một trải nghiệm gây hoang mang, sợ hãi hoặc không thoải mái.",
    "context": "Nói vui về một món ăn dở, một bài kiểm tra khó hoặc một bộ phim kinh dị.",
    "advice": "Dùng để tạo điểm nhấn hài hước, tránh dùng cho các chấn thương tâm lý thật sự.",
    "status": "approved"
  },
  {
    "word": "An tâm",
    "category": "Từ lóng thuần Việt",
    "warning_light": "🟢",
    "standard": "Yên tâm",
    "meaning": "Được Gen Z dùng lại với ngữ điệu nhấn mạnh nhằm an ủi, trấn an đối phương một cách tuyệt đối.",
    "context": "Nhắn tin động viên bạn bè trước giờ đi thi hoặc đi phỏng vấn.",
    "advice": "Rất lành tính, có thể dùng với hầu hết mọi đối tượng.",
    "status": "approved"
  },
  {
    "word": "Anh cả / Chị cả",
    "category": "Từ lóng thuần Việt",
    "warning_light": "🟢",
    "standard": "Người gánh vác",
    "meaning": "Chỉ người có năng lực vượt trội, đứng ra bảo vệ hoặc gánh vác trách nhiệm cho cả nhóm.",
    "context": "Khen ngợi một thành viên chơi game giỏi hoặc người đứng mũi chịu sào.",
    "advice": "Mang sắc thái ngưỡng mộ, có thể dùng rộng rãi trong hội nhóm.",
    "status": "approved"
  },
  {
    "word": "Anh hùng bàn phím",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🔴",
    "standard": "Kẻ mạnh miệng trên mạng",
    "meaning": "Chỉ những người trên mạng cào phím chửi bới rất hung hăng nhưng ngoài đời lại rụt rè, nhút nhát.",
    "context": "Các tài khoản ẩn danh bình luận ác ý, tiêu cực dưới bài đăng của người khác trên mạng.",
    "advice": "Dùng để phê phán hành vi bạo lực mạng, định hướng lối sống ứng xử văn minh trực tuyến.",
    "status": "approved"
  },
  {
    "word": "Ánh sáng tri thức",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Tầm quan trọng của việc học.",
    "meaning": "Giá trị của việc học tập, giúp con người mở mang đầu óc và có tương lai tốt đẹp hơn.",
    "context": "Sách chính là nguồn cung cấp ánh sáng tri thức vô tận cho nhân loại.",
    "advice": "Khơi dậy lòng hiếu học và sự trân trọng đối với sách vở, kiến thức.",
    "status": "approved"
  },
  {
    "word": "Anti / Antifan",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Người tẩy chay",
    "meaning": "Chỉ những người ghét bỏ, luôn tìm cách bài xích, chỉ trích một nghệ sĩ hoặc một thương hiệu nào đó.",
    "context": "Thảo luận về showbiz, các cuộc tranh luận phe phái trên mạng xã hội.",
    "advice": "Cần dùng khách quan, tránh cổ xúy hành vi bôi nhọ, bắt nạt mạng.",
    "status": "approved"
  },
  {
    "word": "Ảo ma",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Khó hiểu / Kỳ lạ",
    "meaning": "Chỉ tình huống vô lý, kỳ quái đến mức không thể giải thích nổi.",
    "context": "Đang đi tự nhiên xe biến mất, đúng là ảo ma Canada.",
    "advice": "Mô tả sự ngạc nhiên trước hiện tượng lạ đời.",
    "status": "approved"
  },
  {
    "word": "Ảo ma",
    "category": "Từ lóng thuần Việt",
    "warning_light": "🔴",
    "standard": "Kỳ lạ / Khó tin",
    "meaning": "Chỉ những sự việc, tình huống diễn ra quá kỳ quặc, mơ hồ, không thể giải thích nổi.",
    "context": "Bình luận về một video có kỹ xảo lạ hoặc một tình huống bất ngờ ngoài đời.",
    "advice": "Thường đi kèm cụm từ \"ảo ma Canada\" để tăng tính hài hước.",
    "status": "approved"
  },
  {
    "word": "Áo mặc",
    "category": "Từ nói lái",
    "warning_light": "🟡",
    "standard": "Áo mạch / Đẹp đẽ",
    "meaning": "Cách nói lái trêu đùa về trang phục đẹp, lên đồ chỉnh chu để đi chơi.",
    "context": "Hôm nay lên đồ áo mặc nhìn bảnh bao thế bạn hiền.",
    "advice": "Khen ngợi gu thời trang diện mạo của bạn bè.",
    "status": "approved"
  },
  {
    "word": "Ảo thật đấy",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Quá vô lý, khó tin",
    "meaning": "Diễn tả sự kinh ngạc trước một hiện tượng kỳ lạ, phi thực tế hoặc một kỹ xảo chỉnh sửa ảnh.",
    "context": "Chứng kiến một pha lật ngược tình thế ghi bàn thắng ngoạn mục ở giây cuối cùng của trận đấu.",
    "advice": "Câu nói bộc lộ sự trầm trồ, tăng tính hài hước cho cuộc trò chuyện đời thường.",
    "status": "approved"
  },
  {
    "word": "Ao trình",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Vượt trội đẳng cấp",
    "meaning": "Đọc chệch từ 'Out trình', chỉ năng lực vượt trội hơn hẳn đối thủ.",
    "context": "Trận bóng này đội trường mình đá ao trình hoàn toàn.",
    "advice": "Ca ngợi năng lực xuất sắc của cá nhân hoặc tập thể.",
    "status": "approved"
  },
  {
    "word": "Ao trình luôn",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🟡",
    "standard": "Đẳng cấp vượt trội hoàn toàn",
    "meaning": "Khẳng định năng lực ở tầm cao hơn hẳn, không có đối thủ xứng tầm.",
    "context": "Bài toán khó thế mà cậu ấy giải trong 1 phút, ao trình luôn.",
    "advice": "Ca ngợi trí tuệ hoặc năng lực xuất sắc vượt bậc của cá nhân.",
    "status": "approved"
  },
  {
    "word": "Ảo tưởng",
    "category": "Từ lóng",
    "warning_light": "🔴",
    "standard": "Mơ mộng viển vông",
    "meaning": "Cách nói ngắn gọn phê phán người có suy nghĩ xa rời thực tế, tự tin thái quá.",
    "context": "Đòi đi thi không học mà muốn điểm 10 thì bớt ảo tưởng đi nhé.",
    "advice": "Dùng nhắc nhở bạn bè tập trung vào thực tế học tập.",
    "status": "approved"
  },
  {
    "word": "Ảo tưởng sức mạnh",
    "category": "Từ lóng nâng cao",
    "warning_light": "🔴",
    "standard": "Tự tin thái quá",
    "meaning": "Hiện tượng cá nhân tự đánh giá năng lực của mình cao hơn thực tế rất nhiều.",
    "context": "Mới học được một buổi mà đã đòi đi thi đấu, đúng là ảo tưởng sức mạnh.",
    "advice": "Nhắc nhở, cảnh báo đối phương cần biết lượng sức mình.",
    "status": "approved"
  },
  {
    "word": "Ảo tưởng sức mạnh pro max",
    "category": "Từ lóng nâng cao",
    "warning_light": "🔴",
    "standard": "Quá ngạo mạn ngông cuồng",
    "meaning": "Chỉ những cá nhân tự cho mình là giỏi nhất hệ mặt trời và coi thường tất cả.",
    "context": "Mới biết vài chữ đã đòi đi tranh luận với chuyên gia, ảo tưởng sức mạnh pro max.",
    "advice": "Cảnh báo đối phương cần khiêm tốn học hỏi để tránh thất bại.",
    "status": "approved"
  },
  {
    "word": "Áp lực",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟢",
    "standard": "Căng thẳng",
    "meaning": "Cường điệu hóa trạng thái lo âu trước một việc nhỏ nhặt.",
    "context": "Đi học muộn có 1 phút mà nhìn thầy áp lực ngang.",
    "advice": "Dùng giải tỏa căng thẳng bằng ngôn từ phóng đại vui.",
    "status": "approved"
  },
  {
    "word": "Áp lực ngang",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Căng thẳng đột ngột",
    "meaning": "Cảm giác căng thẳng ập đến bất ngờ ngay tại thời điểm đang nói hoặc chứng kiến sự việc.",
    "context": "Thầy gọi lên bảng kiểm tra bài cũ làm mình áp lực ngang.",
    "advice": "Diễn tả tâm trạng lo lắng một cách hóm hỉnh.",
    "status": "approved"
  },
  {
    "word": "Áp lực ngang xương",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🟡",
    "standard": "Căng thẳng ập đến bất ngờ",
    "meaning": "Cảm giác lo âu bủa vây đột ngột ngay tại thời điểm chứng kiến sự việc.",
    "context": "Nhìn thấy đề thi minh họa dài 4 trang làm mình áp lực ngang xương.",
    "advice": "Diễn tả tâm trạng lo lắng trước các áp lực học đường đột xuất.",
    "status": "approved"
  },
  {
    "word": "Áp lực tim",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Hồi hộp đau tim",
    "meaning": "Trạng thái lo lắng, hồi hộp đến mức nghe rõ tiếng tim đập mạnh trước giờ G.",
    "context": "Ngồi chờ gọi tên vào phòng thi mà áp lực tim kinh khủng.",
    "advice": "Mô tả trạng thái tâm lý lo âu trước các kỳ thi lớn.",
    "status": "approved"
  },
  {
    "word": "Áp lực tim luôn nha bạn",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Hồi hộp phát hoảng",
    "meaning": "Trạng thái lo lắng, tim đập nhanh dồn dập trước giờ công bố kết quả.",
    "context": "Đứng chờ đọc tên người đạt giải mà áp lực tim luôn nha bạn.",
    "advice": "Mô tả tâm trạng hồi hộp cực độ của thí sinh trong cuộc thi.",
    "status": "approved"
  },
  {
    "word": "Asap",
    "category": "Viết tắt tiếng Anh",
    "warning_light": "🟢",
    "standard": "Càng sớm càng tốt",
    "meaning": "Viết tắt của \"As Soon As Possible\", dùng để giục giã ai đó hoàn thành công việc nhanh chóng.",
    "context": "Nhắn tin công việc, thúc giục bạn thân chuẩn bị đồ để đi chơi.",
    "advice": "Thường dùng trong môi trường làm việc năng động hoặc giữa bạn bè thân.",
    "status": "approved"
  },
  {
    "word": "Aura",
    "category": "Từ mượn thuật ngữ game",
    "warning_light": "🟢",
    "standard": "Hào quang / Sức ảnh hưởng",
    "meaning": "Vùng năng lượng, hào quang tỏa ra từ một người giỏi, khiến người xung quanh muốn đến gần để xin vía.",
    "context": "Ngồi cạnh bạn ấy để hít xíu aura học giỏi đi thi cho đỗ.",
    "advice": "Tạo tâm lý tích cực, biến các tấm gương học tốt thành năng lượng để cả lớp cùng phấn đấu.",
    "status": "approved"
  },
  {
    "word": "Avatar",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Ảnh đại diện",
    "meaning": "Chỉ hình ảnh hiển thị hồ sơ cá nhân của một người trên các nền tảng mạng xã hội.",
    "context": "Nhận xét, khen ngợi ảnh đại diện mới đổi của bạn bè.",
    "advice": "Rất phổ biến, đã trở thành từ ngữ toàn dân trong đời sống số.",
    "status": "approved"
  },
  {
    "word": "Ăn cá",
    "category": "Từ lóng thuần Việt",
    "warning_light": "🔴",
    "standard": "Bị lừa",
    "meaning": "Nói lái từ \"ăn cú đánh\" hoặc ám chỉ việc dễ dàng sập bẫy lừa gạt, tin người mù quáng.",
    "context": "Trêu chọc bạn bè khi họ tin vào một tin đồn thất thiệt trên mạng.",
    "advice": "Chỉ dùng trong mối quan hệ thân thiết để tạo không khí vui vẻ.",
    "status": "approved"
  },
  {
    "word": "Ăn hành",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Bị hành hạ / Gặp khó khăn",
    "meaning": "Gặp phải thử thách quá nặng nề hoặc bị đối thủ áp đảo hoàn toàn.",
    "context": "Trận đấu chiều nay đội mình bị đội bạn cho ăn hành ngập mặt.",
    "advice": "Mô tả trải nghiệm thất bại một cách hài hước để rút kinh nghiệm.",
    "status": "approved"
  },
  {
    "word": "Ăn mì",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Bị mắng / Bị phạt",
    "meaning": "Cách nói vui khi bị thầy cô hoặc bố mẹ trách mắng vì làm sai.",
    "context": "Đi học muộn thế nào tí nữa cũng được ăn mì tôm cho xem.",
    "advice": "Giảm bớt sự căng thẳng khi đối mặt với hình phạt.",
    "status": "approved"
  },
  {
    "word": "Ăn nói xà lơ, rước họa vào thân",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🔴",
    "standard": "Nói năng sai trái, thiếu suy nghĩ.",
    "meaning": "Phê bình người phát ngôn sai lệch, thiếu căn cứ hoặc nói những điều vô lý.",
    "context": "Đừng có ăn nói xà lơ trên mạng xã hội kẻo có ngày rước họa vào thân đấy nhé!",
    "advice": "Giáo dục học sinh tính cẩn ngôn; cần tìm hiểu kỹ thông tin trước khi phát ngôn trên mạng.",
    "status": "approved"
  },
  {
    "word": "Bá đạo",
    "category": "Từ mượn phim ảnh",
    "warning_light": "🟢",
    "standard": "Cực ngầu / Vô đối",
    "meaning": "Chỉ những hành động độc lạ, xuất sắc đến mức không ai làm lại.",
    "context": "Pha xử lý ghi bàn đó đúng là bá đạo hạt gạo luôn.",
    "advice": "Khen ngợi ý tưởng độc đáo, sáng tạo của bạn bè.",
    "status": "approved"
  },
  {
    "word": "Bà có xá lợi kìa bà",
    "category": "Khẩu ngữ châm biếm",
    "warning_light": "🔴",
    "standard": "Nói đạo lý viển vông, giả tạo",
    "meaning": "Câu nói mượn hình ảnh tâm linh (xá lợi) để châm biếm những cá nhân thích tỏ ra thanh cao, hay nói đạo lý trên mạng nhưng hành vi thực tế lại ích kỷ, toxic.",
    "context": "Dùng để phản bác hoặc trêu chọc những màn \"thả đạo lý\" giả trân của bạn bè [2.2]. Ví dụ: \"Mới hôm qua còn combat bóc phốt mng mà nay đăng bài chữa lành, bà có xá lợi kìa bà.\"",
    "advice": "Mang sắc thái mỉa mai, công kích cá nhân nặng. Tuyệt đối nghiêm cấm sử dụng trong môi trường học đường, bài kiểm tra và khi nói chuyện lễ phép với người lớn tuổi.",
    "status": "approved"
  },
  {
    "word": "Bà nói thiệt hả bà thơ",
    "category": "Khẩu ngữ bắt trend",
    "warning_light": "🟢",
    "standard": "Bạn nói thật đấy à?",
    "meaning": "Câu cửa miệng dùng để bày tỏ sự kinh ngạc, vừa bất ngờ vừa có chút hài hước trước một thông tin khó tin từ bạn bè.",
    "context": "Dùng khi tán gẫu trên mạng hoặc nói chuyện trực tiếp với bạn bè. Ví dụ: \"Điểm thi KHKT đạt giải Nhất Quốc gia rồi á? Bà nói thiệt hả bà thơ?\"",
    "advice": "Từ ngữ mang tính giải trí, vui vẻ và an toàn. Học sinh tự do dùng với bạn bè thân thiết; hạn chế nói cụt ngủn như vậy với người lớn tuổi.",
    "status": "approved"
  },
  {
    "word": "Bá khí",
    "category": "Từ mượn phim ảnh",
    "warning_light": "🟡",
    "standard": "Thần thái, oai phong, khí chất",
    "meaning": "Trạng thái toát ra sự tự tin mạnh mẽ, cuốn hút, bản lĩnh và có phần lấn lướt, khiến người xung quanh phải kiêng nể, ngưỡng mộ.",
    "context": "Hôm nay cậu phối đồ đen nguyên cây nhìn bá khí dữ thần thiên địa luôn nha, nhìn như tổng tài ấy!",
    "advice": "Sử dụng khi khen ngợi thần thái, phong cách ăn mặc, biểu diễn hoặc bản lĩnh vượt qua thử thách của một cá nhân trong các cuộc trò chuyện vui vẻ với bạn bè hoặc trên mạng xã hội.",
    "status": "approved"
  },
  {
    "word": "Bác sĩ bảo cưới",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Tình thế bắt buộc phải thực hiện.",
    "meaning": "Câu nói đùa chỉ việc mang thai trước hôn nhân hoặc tình thế bắt buộc phải làm việc gì đó ngay lập tức.",
    "context": "Thấy hai đứa nó cưới gấp là biết bác sĩ bảo cưới rồi",
    "advice": "Nhắc nhở học sinh về lối sống có trách nhiệm và giữ gìn các giới hạn lành mạnh.",
    "status": "approved"
  },
  {
    "word": "Bạch liên hoa",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🔴",
    "standard": "Giả vờ thánh thiện",
    "meaning": "Từ mượn nghĩa văn học mạng chỉ người có vẻ ngoài thanh khiết như hoa sen trắng nhưng lòng dạ hiểm sâu.",
    "context": "Đừng đóng vai bạch liên hoa ở đây nữa.",
    "advice": "Chỉ dùng nhận diện tính cách nhân vật hư cấu, không lạm dụng bôi nhọ bạn bè hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Bái bai",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Tạm biệt",
    "meaning": "Phiên âm tiếng Việt vui vẻ của từ 'Bye bye' khi ra về.",
    "context": "Mình về trước đây, bái bai mọi người!",
    "advice": "Dùng chào tạm biệt thân mật cuối buổi giao tiếp.",
    "status": "approved"
  },
  {
    "word": "Bái bai luôn",
    "category": "Từ mượn nâng cao",
    "warning_light": "🟡",
    "standard": "Từ bỏ hoàn toàn",
    "meaning": "Tuyên bố chấm dứt, từ bỏ không tham gia hoặc không dây dưa vào một việc gì đó nữa.",
    "context": "Bài tập khó quá, mình bái bai luôn cho đỡ đau đầu.",
    "advice": "Cách nói vui vẻ thể hiện sự đầu hàng trước thử thách quá tầm.",
    "status": "approved"
  },
  {
    "word": "Bái bai luôn cho lành",
    "category": "Từ mượn nâng cao",
    "warning_light": "🟡",
    "standard": "Rút lui dứt khoát để an toàn",
    "meaning": "Quyết định từ bỏ một công việc quá độc hại hoặc một thói quen xấu để bảo vệ mình.",
    "context": "Môi trường làm việc suốt ngày soi mói thì mình bái bai luôn cho lành.",
    "advice": "Lời khuyên thông minh về việc chọn lựa không gian sống lành mạnh.",
    "status": "approved"
  },
  {
    "word": "Bái bai luôn nhé",
    "category": "Từ mượn nâng cao",
    "warning_light": "🟡",
    "standard": "Chào tạm biệt dứt khoát",
    "meaning": "Lời tuyên bố tránh xa, từ bỏ một thói quen xấu hoặc một người bạn độc hại.",
    "context": "Tính hay nói xấu sau lưng thì mình xin bái bai luôn nhé.",
    "advice": "Thể hiện hành động bảo vệ bản thân khỏi các mối quan hệ tiêu cực.",
    "status": "approved"
  },
  {
    "word": "Bái bai luôn nhé bạn",
    "category": "Từ mượn nâng cao",
    "warning_light": "🟡",
    "standard": "Chấm dứt mối quan hệ",
    "meaning": "Lời tuyên bố dứt khoát tránh xa một người có tầm ảnh hưởng độc hại.",
    "context": "Mượn đồ không trả thì mình xin bái bai luôn nhé bạn.",
    "advice": "Thể hiện hành động dứt khoát bảo vệ lợi ích cá nhân.",
    "status": "approved"
  },
  {
    "word": "Bait",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Thả thính / Dụ dỗ",
    "meaning": "Cố tình tạo nội dung gây tranh cãi hoặc hấp dẫn để thu hút tương tác, lừa người khác sập bẫy.",
    "context": "Thảo luận về các bài đăng trên Facebook, TikTok.",
    "advice": "Dùng để nhắc nhở nhau tỉnh táo trước các thông tin kích động trên mạng.",
    "status": "approved"
  },
  {
    "word": "Bản lĩnh ngôi sao",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Phong thái tự tin, bản lĩnh vững vàng.",
    "meaning": "Chỉ sự tự tin, tỏa sáng và làm chủ hoàn toàn sân khấu hoặc buổi thuyết trình trước đám đông.",
    "context": "Hãy tự tin chứng minh bản lĩnh ngôi sao của bạn.",
    "advice": "Khuyến khích học sinh rèn luyện sự tự tin khi trình bày dự án, phát biểu trước lớp.",
    "status": "approved"
  },
  {
    "word": "Bánh cuốn",
    "category": "Từ thuần Việt",
    "warning_light": "🟡",
    "standard": "Cuốn hút / Hấp dẫn",
    "meaning": "Cách nói lái của từ \"cuốn hút\", chỉ cái gì đó quá hấp dẫn, khiến người xem không dừng lại được.",
    "context": "Khen ngợi một bộ phim, bài hát, món ăn hoặc trò chơi điện tử.",
    "advice": "Dùng thoải mái với bạn bè, đồng lứa.",
    "status": "approved"
  },
  {
    "word": "Bào",
    "category": "Từ thuần Việt",
    "warning_light": "🟡",
    "standard": "Khai thác quá mức",
    "meaning": "Hành động tận dụng, khai thác triệt để một cái gì đó đến mức cạn kiệt.",
    "context": "Nói về công việc (bị sếp bào), săn khuyến mãi (bào deal).",
    "advice": "Mang sắc thái hơi than vãn, nên cân nhắc khi nói trước mặt cấp trên.",
    "status": "approved"
  },
  {
    "word": "Báo",
    "category": "Từ thuần Việt",
    "warning_light": "🔴",
    "standard": "Gây họa / Phá hoại",
    "meaning": "Chỉ hành vi quậy phá, làm báo hại hoặc gây rắc rối cho bố mẹ, bạn bè.",
    "context": "Giao tiếp hằng ngày, trêu chọc bạn bè hoặc người thân.",
    "advice": "Tránh dùng trong văn bản trang trọng hoặc nói với người lớn tuổi nghiêm túc.",
    "status": "approved"
  },
  {
    "word": "Bão lòng",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Hoang mang",
    "meaning": "Trạng thái nội tâm xáo trộn mãnh liệt trước tin bất ngờ.",
    "context": "Nghe tin idol sắp lấy vợ mà bão lòng luôn á.",
    "advice": "Diễn tả cảm xúc phóng đại cá nhân trên mạng xã hội.",
    "status": "approved"
  },
  {
    "word": "Bão lòng học đường",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Sốc chuyện trường lớp",
    "meaning": "Nỗi hoang mang, lo sợ của học sinh trước các kỳ kiểm tra đột xuất hoặc họp phụ huynh.",
    "context": "Tin nhà trường đổi lịch thi học kỳ đang gây bão lòng học đường.",
    "advice": "Mô tả không khí căng thẳng của học sinh trước các biến động ở trường.",
    "status": "approved"
  },
  {
    "word": "Bão lòng học đường vip pro",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🟡",
    "standard": "Đại khủng hoảng trường lớp",
    "meaning": "Chuỗi sự kiện căng thẳng lớn nhất đời học sinh như kỳ thi tốt nghiệp, xét tuyển đại học.",
    "context": "Kỳ thi tuyển sinh sắp tới đúng là một trận bão lòng học đường vip pro.",
    "advice": "Mô tả không khí học tập và áp lực thi cử mang tính bước ngoặt.",
    "status": "approved"
  },
  {
    "word": "Bão lòng mạng",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Dậy sóng mạng xã hội",
    "meaning": "Trạng thái cộng đồng mạng hoang mang, tranh cãi dữ dội trước một thông tin giật gân.",
    "context": "Tin đồn hai ca sĩ chia tay đang gây bão lòng mạng suốt từ đêm qua.",
    "advice": "Thảo luận về các tin tức thịnh hành trên internet.",
    "status": "approved"
  },
  {
    "word": "Bão lòng thi cử",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Áp lực kiểm tra",
    "meaning": "Nỗi lo lắng, căng thẳng tột độ của học sinh trước mỗi mùa thi lớn.",
    "context": "Lịch thi dày đặc tuần tới đúng là một trận bão lòng thi cử.",
    "advice": "Mô tả áp lực học đường một cách đồng cảm, hóm hỉnh.",
    "status": "approved"
  },
  {
    "word": "Basic",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Đơn giản / Tối giản",
    "meaning": "Chỉ những người hoặc sự vật có phong cách đơn giản, đại trà, không có gì nổi bật.",
    "context": "Nhận xét về thời trang, lối sống hoặc gu thẩm mỹ.",
    "advice": "Có thể mang nghĩa trung lập (tối giản) hoặc hơi chê (tẻ nhạt) tùy ngữ điệu.",
    "status": "approved"
  },
  {
    "word": "Bạch nguyệt quang",
    "category": "Từ mượn ẩn dụ ngữ nghĩa",
    "warning_light": "🟢",
    "standard": "Người thương trong mộng, người yêu cũ khó quên",
    "meaning": "Mượn hình ảnh \"ánh trăng sáng\" để chỉ một người hoàn hảo, đẹp đẽ trong quá khứ mà bản thân từng yêu thầm hoặc có duyên không phận, luôn day dứt nhớ về nhưng không thể có được.",
    "context": "Dùng để tâm sự về tình cảm tuổi học trò hoặc hoài niệm quá khứ. Ví dụ: \"Hộp ký ức mở ra thấy bóng dáng bạn lớp trưởng năm ấy, đúng là bạch nguyệt quang của tớ.\"",
    "advice": "Mang sắc thái lãng mạn, nhẹ nhàng và lành tính. Học sinh thoải mái dùng chia sẻ với bạn bè; tránh đưa vào bài làm văn nghị luận chính quy để giữ chuẩn mực học thuật.",
    "status": "approved"
  },
  {
    "word": "Baby three",
    "category": "Từ lóng nói lái châm biếm",
    "warning_light": "🔴",
    "standard": "Người thứ ba, kẻ chen chân vào tình cảm",
    "meaning": "Cách dịch nghĩa từng từ sang tiếng Anh (Baby = Bé/Tiểu, Three = Ba/Tam) để gọi lái từ \"Tiểu tam\" một cách mỉa mai, hài hước bộc lộ sự bài xích hành vi không chung thủy.",
    "context": "Dùng khi bàn tán về các drama tình cảm hoặc phim ảnh trên mạng. Ví dụ: \"Xem phim thấy nhân vật đó làm baby three mà ra dẻ lý lẽ, cringe hết nước chấm.\"",
    "advice": "Mang sắc thái châm biếm, dán nhãn tiêu cực liên quan đến chuẩn mực đạo đức. Tuyệt đối nghiêm cấm dùng trong giao tiếp sư phạm, với người lớn và nên hạn chế để giữ không gian mạng văn minh.",
    "status": "approved"
  },
  {
    "word": "Bay màu",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Biến mất / Bị xóa",
    "meaning": "Chỉ việc một tài khoản bị khóa hoặc một món đồ bị mất tích đột ngột.",
    "context": "Để xe hớ hênh là bay màu chiếc mũ bảo hiểm liền.",
    "advice": "Cảnh báo bảo vệ tài sản cá nhân nơi công cộng.",
    "status": "approved"
  },
  {
    "word": "Bắt bài",
    "category": "Từ lóng nâng cao",
    "warning_light": "🟡",
    "standard": "Thấu hiểu ý đồ",
    "meaning": "Nhận ra ngay ý định ngầm hoặc chiêu trò của đối phương trước khi họ làm.",
    "context": "Định giấu điểm kém mà bị mẹ nhìn mắt là bắt bài luôn.",
    "advice": "Mô tả sự nhạy bén của người lớn trong gia đình.",
    "status": "approved"
  },
  {
    "word": "Bắt trend",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Đuổi theo xu hướng",
    "meaning": "Hành vi nhanh nhạy làm theo, áp dụng các trào lưu đang thịnh hành vào sản phẩm của mình.",
    "context": "Giới trẻ rủ nhau bắt trend chụp ảnh kiểu mới.",
    "advice": "Biểu hiện của sự thích ứng nhạy bén, nên chọn lọc các xu hướng văn minh, giáo dục.",
    "status": "approved"
  },
  {
    "word": "Bắt vô",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Bắt quả tang",
    "meaning": "Hành động bắt gặp ai đó đang làm việc lén lút hoặc làm sai.",
    "context": "Đang ăn vụng trong lớp thì bị lớp trưởng bắt vô luôn.",
    "advice": "Diễn tả các sự cố hóm hỉnh thời học sinh.",
    "status": "approved"
  },
  {
    "word": "Bật công tắc tập trung",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Tập trung cao độ, chú ý hoàn toàn.",
    "meaning": "Trạng thái gạt bỏ mọi sự xao nhãng xung quanh để dồn 100% năng lượng vào việc học.",
    "context": "Khi ngồi vào bàn học, cậu ấy lập tức bật công tắc tập trung.",
    "advice": "Nhắc nhở học sinh giữ trật tự, tập trung nghe giảng ngay khi giáo viên bắt đầu bài học.",
    "status": "approved"
  },
  {
    "word": "Bất lực",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Không thể làm gì hơn",
    "meaning": "Trạng thái mệt mỏi khi mọi nỗ lực thay đổi hoàn cảnh thực tế đều không đem lại kết quả.",
    "context": "Học bài suốt đêm nhưng vào phòng thi gặp đúng phần mình lỡ bỏ qua.",
    "advice": "Miêu tả trạng thái tâm lý mệt mỏi tạm thời để tìm kiếm sự đồng cảm, an ủi của bạn bè.",
    "status": "approved"
  },
  {
    "word": "Bất lực",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Không thể thay đổi hoàn cảnh",
    "meaning": "Trạng thái mệt mỏi khi mọi cố gắng xoay chuyển tình thế thực tế đều không đem lại kết quả.",
    "context": "Ôn bài thi rất kỹ nhưng khi vào phòng thi lại gặp đúng phần mình lỡ bỏ sót không xem.",
    "advice": "Miêu tả tâm lý mệt mỏi tạm thời hóm hỉnh để tìm kiếm sự an ủi, chia sẻ từ bạn bè thân.",
    "status": "approved"
  },
  {
    "word": "Bestie",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Bạn thân",
    "meaning": "Cách gọi thân mật, đáng yêu dành cho người bạn thân thiết nhất của mình.",
    "context": "Nhắn tin, viết caption đăng ảnh chụp chung với bạn thân.",
    "advice": "Thích hợp cho các mối quan hệ bạn bè thân thiết, gần gũi.",
    "status": "approved"
  },
  {
    "word": "BFF",
    "category": "Viết tắt tiếng Anh",
    "warning_light": "🟢",
    "standard": "Mãi là bạn thân",
    "meaning": "Viết tắt của \"Best Friends Forever\", dùng để khẳng định mối quan hệ bạn bè gắn bó dài lâu.",
    "context": "Gắn thẻ bạn bè, viết tiểu sử mạng xã hội, chúc mừng sinh nhật bạn.",
    "advice": "Từ viết tắt kinh điển, rất phổ biến và lành tính khi sử dụng.",
    "status": "approved"
  },
  {
    "word": "Biết thế",
    "category": "Từ thuần Việt",
    "warning_light": "🟡",
    "standard": "Hối hận / Tiếc nuối",
    "meaning": "Biểu thị cảm xúc tiếc nuối về một lựa chọn hoặc một hành động trong quá khứ.",
    "context": "Tâm sự, chia sẻ sai lầm cá nhân với bạn bè.",
    "advice": "Thường đi kèm với một giải pháp hài hước hoặc bài học rút ra.",
    "status": "approved"
  },
  {
    "word": "Block",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Chặn liên lạc",
    "meaning": "Hành động ngắt kết nối mạng xã hội hoàn toàn với một tài khoản khác bằng tính năng chặn.",
    "context": "Cô ấy giận dỗi liền block luôn số điện thoại của tôi",
    "advice": "Thuật ngữ công nghệ số phổ biến, văn viết hành chính nên đổi thành từ \"chặn\".",
    "status": "approved"
  },
  {
    "word": "Bó tay",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟢",
    "standard": "Bất lực, không có cách giải quyết",
    "meaning": "Ví hành động bị trói tay (bó tay) để chỉ việc không thể tìm ra phương án xử lý một sự cố.",
    "context": "Đứng trước một bài toán hình học hóc búa, tất cả đều bó tay",
    "advice": "Thành ngữ đời thường quen thuộc, dùng bộc lộ giới hạn kiến thức để chủ động hỏi bài bạn bè.",
    "status": "approved"
  },
  {
    "word": "Bóc phốt",
    "category": "Từ lóng mạng xã hội",
    "warning_light": "🔴",
    "standard": "Vạch trần sự thật",
    "meaning": "Hành động công khai vạch trần thói xấu hoặc sự thật của ai đó.",
    "context": "Kẻ chuyên đi mượn tiền không trả đã bị bóc phốt trên mạng.",
    "advice": "Cảnh báo mọi người đề phòng các hành vi xấu.",
    "status": "approved"
  },
  {
    "word": "Bóc phốt",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Vạch trần sự thật tiêu cực",
    "meaning": "Hành vi đưa các bằng chứng, sai phạm hoặc đời tư xấu của một cá nhân lên không gian mạng.",
    "context": "Phản ánh các hành vi gian lận thương mại hoặc lừa đảo trực tuyến trên các hội nhóm.",
    "advice": "Cần tỉnh táo khi tiếp nhận thông tin, không tự ý chia sẻ khi chưa rõ thực hư.",
    "status": "approved"
  },
  {
    "word": "Boomer",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Người bảo thủ",
    "meaning": "Từ dùng để chỉ những người thuộc thế hệ trước có tư duy cũ kỹ, thích phán xét người trẻ.",
    "context": "Tranh luận về khoảng cách thế hệ hoặc tư duy sống.",
    "advice": "Dễ gây cảm giác xúc phạm hoặc thiếu tôn trọng người lớn tuổi, cần hạn chế dùng trực diện.",
    "status": "approved"
  },
  {
    "word": "Bóp team",
    "category": "Từ mượn thuật ngữ game",
    "warning_light": "🔴",
    "standard": "Phá hoại tập thể",
    "meaning": "Hành động vô ý làm sai gây ảnh hưởng xấu đến kết quả cả nhóm.",
    "context": "Nó quên mang tài liệu làm cả nhóm bị trừ điểm, đúng bóp team.",
    "advice": "Góp ý thẳng thắn, vui vẻ để rút kinh nghiệm làm việc nhóm.",
    "status": "approved"
  },
  {
    "word": "Boy phố",
    "category": "Từ lóng kết hợp",
    "warning_light": "🔴",
    "standard": "Trai phố (châm biếm)",
    "meaning": "Cụm từ hài hước chỉ các thanh niên thích mặc đồ hiệu giả, đi xe độ, hay lượn lờ phố xá tạo nét.",
    "context": "Trêu chọc, làm video hài hước hoặc bình luận vui trên mạng.",
    "advice": "Mang tính châm biếm, tránh dùng để công kích cá nhân thật sự.",
    "status": "approved"
  },
  {
    "word": "Bốc lửa",
    "category": "Từ ngữ mạng xã hội",
    "warning_light": "🟢",
    "standard": "Cực kỳ sôi động",
    "meaning": "Mô tả một tiết mục văn nghệ hoặc bầu không khí vô cùng náo nhiệt, cháy hết mình.",
    "context": "Màn nhảy hiện đại của lớp 11A hôm nay bốc lửa thực sự.",
    "advice": "Ca ngợi tinh thần năng động, nhiệt huyết tuổi trẻ trường học.",
    "status": "approved"
  },
  {
    "word": "Bốc trúng sít rịt",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Lựa chọn chuẩn xác, khít khao",
    "meaning": "Diễn tả việc chọn được thứ phù hợp hoàn toàn với nhu cầu, không có một vết lệch.",
    "context": "Chọn được người làm bài tập nhóm ăn ý, chọn được bộ quần áo vừa vặn.",
    "advice": "Dùng khen ngợi sự may mắn, khéo léo trong các quyết định đời sống thường ngày.",
    "status": "approved"
  },
  {
    "word": "Bơ",
    "category": "Từ thuần Việt",
    "warning_light": "🟡",
    "standard": "Ngó lơ / Tảng lờ",
    "meaning": "Hành động cố tình không chú ý, giả vờ không thấy hoặc không quan tâm đến ai đó.",
    "context": "Trò chuyện bạn bè, kể khổ khi bị người khác phớt lờ.",
    "advice": "Từ lóng rất quen thuộc, có thể dùng rộng rãi trong giao tiếp hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Bruh",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Cạn lời / Bất lực",
    "meaning": "Tiếng lóng mạng thể hiện sự bất lực, chán nản trước một hành động ngốc nghếch của ai đó.",
    "context": "Bình luận trên mạng xã hội, nhắn tin bằng hình ảnh (meme).",
    "advice": "Chỉ dùng trên không gian mạng hoặc với bạn bè hiểu văn hóa internet.",
    "status": "approved"
  },
  {
    "word": "Bùng binh",
    "category": "Từ thuần Việt",
    "warning_light": "🔴",
    "standard": "Phức tạp / Vòng vo",
    "meaning": "Chỉ mối quan hệ tình cảm nhập nhằng, phức tạp, rắc rối qua lại giữa nhiều người.",
    "context": "Buôn chuyện với bạn bè, bàn luận về phim ảnh, drama tình cảm.",
    "advice": "Cần giải thích rõ nếu người nghe không dùng mạng xã hội thường xuyên.",
    "status": "approved"
  },
  {
    "word": "Buồn nhẹ",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Thoáng chút hụt hẫng, buồn man mác",
    "meaning": "Trạng thái tiếc nuối hoặc buồn bã ở mức độ nhẹ, không quá nặng nề.",
    "context": "Bài kiểm tra bị hụt mất 0.5 điểm để đạt điểm tối đa, trời mưa làm hủy lịch đi chơi.",
    "advice": "Dùng chia sẻ tâm trạng nhẹ nhàng, giúp giải tỏa nỗi buồn nhanh chóng.",
    "status": "approved"
  },
  {
    "word": "Bữa tiệc ngôn từ",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Bài văn/bài nói xuất sắc, giàu cảm xúc.",
    "meaning": "Lời khen ngợi dành cho một bài viết, bài phát biểu có cách dùng từ quá hay, hoa mỹ và sâu sắc.",
    "context": "Khán giả say mê tận hưởng bữa tiệc ngôn từ của diễn giả",
    "advice": "Khuyến khích học sinh trau dồi vốn từ để tạo nên những bài làm văn hay, cuốn hút.",
    "status": "approved"
  },
  {
    "word": "Bức tranh toàn cảnh",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Cái nhìn toàn diện, tổng thể.",
    "meaning": "Góc nhìn rộng lớn, thấu đáo về mọi mặt của một vấn đề thay vì chỉ nhìn vào một chi tiết nhỏ.",
    "context": "Biểu đồ này giúp người xem hình dung được bức tranh toàn cảnh.",
    "advice": "Dạy học sinh cách phân tích một sự việc từ nhiều góc độ khác nhau trước khi đánh giá.",
    "status": "approved"
  },
  {
    "word": "Cà khịa",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🔴",
    "standard": "Trêu chọc / Mỉa mai",
    "meaning": "Cố ý xen vào chuyện người khác để trêu chọc hoặc gây sự vui.",
    "context": "Tính nó hay đi cà khịa bạn bè để tạo tiếng cười.",
    "advice": "Mô tả tính cách nghịch ngợm hóm hỉnh của học sinh.",
    "status": "approved"
  },
  {
    "word": "Cá rỉ",
    "category": "Từ lóng mạng",
    "warning_light": "🔴",
    "standard": "Khoe mẽ",
    "meaning": "Biến tấu từ từ \"Charisma\", chỉ những người cố tình tỏ ra có sức hút, thần thái quyến rũ một cách gượng ép.",
    "context": "Nhận xét vui về một clip thả thính vuốt tóc trên TikTok.",
    "advice": "Nên dùng với sắc thái trêu đùa, tránh công kích cá nhân.",
    "status": "approved"
  },
  {
    "word": "Cà siêu cà vẹo",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🟡",
    "standard": "Đi đứng siêu vẹo",
    "meaning": "Mô tả trạng thái mệt mỏi, đi đứng không vững sau giờ học.",
    "context": "Học xong 5 tiết toán bước ra hành lang cà siêu cà vẹo.",
    "advice": "Dùng phóng đại sự mệt mỏi học đường một cách hóm hỉnh.",
    "status": "approved"
  },
  {
    "word": "Cameo",
    "category": "Từ mượn điện ảnh",
    "warning_light": "🟢",
    "standard": "Sự xuất hiện thoáng qua, vai trò làm nền",
    "meaning": "Diễn đạt vui vẻ về việc một người xuất hiện trong một sự kiện, dự án hoặc nhóm chat chỉ trong tích tắc, làm nhân vật phụ làm nền chứ không đóng vai trò chính.",
    "context": "Dùng khi nói về sự tham gia ít ỏi của mình trong các hoạt động. Ví dụ: \"Dự án KHKT này tớ chỉ làm cameo đi quay clip thực nghiệm phụ thôi hà bbi.\"",
    "advice": "Thuật ngữ gốc điện ảnh lành tính, mang năng lượng vui vẻ. Học sinh thoải mái dùng với bạn bè; hạn chế đưa vào các văn bản hành chính sư phạm trang trọng.",
    "status": "approved"
  },
  {
    "word": "Cà số",
    "category": "Từ lóng đời sống",
    "warning_light": "🟡",
    "standard": "Chờ đợi lâu",
    "meaning": "Hành động ngồi lì một chỗ, câu giờ hoặc chờ đợi ai đó mòn mỏi như đang \"cà số khung số máy\".",
    "context": "Nhắn tin giục bạn thân khi nó trang điểm quá lâu trước giờ đi chơi.",
    "advice": "Mang tính suồng sã, chỉ nên dùng với bạn bè đồng lứa.",
    "status": "approved"
  },
  {
    "word": "Cá thối",
    "category": "Từ lóng công kích",
    "warning_light": "🔴",
    "standard": "Nói xấu sau lưng, bôi nhọ, lan truyền tin đồn độc hại",
    "meaning": "Hành vi cố tình lan truyền những thông tin sai sự thật, hạ nhục nhân phẩm hoặc nói xấu một cá nhân sau lưng nhằm hủy hoại uy tín của họ trong tập thể.",
    "context": "Sơ hở là đi thả 'cá thối' khắp trường, ăn nói xà lơ vừa thôi bạn ơi.",
    "advice": "Tránh dùng trong các cuộc tranh luận nghiêm túc hoặc học thuật.",
    "status": "approved"
  },
  {
    "word": "Cái bang",
    "category": "Từ mượn phim ảnh",
    "warning_light": "🟡",
    "standard": "Ăn mặc lôi thôi",
    "meaning": "Chỉ phong cách ăn mặc rách rưới, lôi thôi hoặc trạng thái hết tiền vào cuối tháng.",
    "context": "Hết tiền tiêu vặt nhìn cả nhóm không khác gì cái bang.",
    "advice": "Tự trào phúng vui vẻ về hoàn cảnh tài chính học sinh.",
    "status": "approved"
  },
  {
    "word": "Cảm lạnh",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Cạn lời / Đứng hình",
    "meaning": "Biến điệu từ 'Cảm động', chỉ tình huống oái oăm gây đứng hình.",
    "context": "Một pha xử lý đi vào lòng đất, thật cảm lạnh.",
    "advice": "Dùng tạo tiếng cười châm biếm nhẹ trước sự cố hóm hỉnh.",
    "status": "approved"
  },
  {
    "word": "Cảm lạnh lội",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Cạn lời kéo dài",
    "meaning": "Tình huống éo le, oái oăm lặp đi lặp lại khiến người trong cuộc bất lực toàn tập.",
    "context": "Tuần này bị điểm kém ba lần liên tiếp, thật cảm lạnh lội.",
    "advice": "Diễn tả chuỗi vận đen học đường bằng giọng điệu hóm hỉnh.",
    "status": "approved"
  },
  {
    "word": "Cảm lạnh ngang",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Sốc / Sửng sốt",
    "meaning": "Trạng thái đứng hình bất ngờ trước một hành động vô lý.",
    "context": "Đang tỏ tình tự nhiên rủ đi chia tiền làm cảm lạnh ngang.",
    "advice": "Diễn tả tình huống hài hước trớ trêu trong đời sống.",
    "status": "approved"
  },
  {
    "word": "Cảm lạnh ngang xương",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🟡",
    "standard": "Đứng hình cạn lời đột ngột",
    "meaning": "Tình huống éo le xảy ra bất ngờ khiến người trong cuộc không biết nói gì.",
    "context": "Đang đi chơi tự nhiên gặp thầy chủ nhiệm làm cảm lạnh ngang xương.",
    "advice": "Mô tả phản ứng đứng hình hóm hỉnh trước các sự cố bất ngờ.",
    "status": "approved"
  },
  {
    "word": "Cảm lạnh tim",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Nhói lòng / Đau lòng",
    "meaning": "Nâng cấp của 'Cảm lạnh', chỉ cảm giác hụt hẫng đến đau lòng trước hành động phũ phàng.",
    "context": "Nhìn điểm thi môn tiếng Anh xong thấy cảm lạnh tim luôn.",
    "advice": "Diễn tả cảm xúc đau lòng phóng đại trước các sự cố học đường.",
    "status": "approved"
  },
  {
    "word": "Cảm lạnh tim luôn",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Đau lòng thấu xương",
    "meaning": "Mức độ nặng nhất của cảm xúc đau lòng, đứng hình trước một sự cố phũ phàng.",
    "context": "Nghe tin hủy thi đấu giải thể thao mà mình cảm lạnh tim luôn.",
    "advice": "Diễn tả tâm trạng thất vọng, buồn bã cực độ trước tin dữ bất ngờ.",
    "status": "approved"
  },
  {
    "word": "Cạn lời",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Cứng họng / Bất lực",
    "meaning": "Không còn từ ngữ nào để diễn tả sự ngạc nhiên hoặc ngán ngẩm.",
    "context": "Nhìn căn phòng bừa bộn của nó mà mình cạn lời luôn.",
    "advice": "Diễn tả tâm trạng bất lực trước thực tế trớ trêu.",
    "status": "approved"
  },
  {
    "word": "Cạn phước lắm mới thấy",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Xui xẻo lắm mới bắt gặp",
    "meaning": "Cách nói cường điệu thể hiện sự ngán ngẩm khi vô tình chứng kiến một việc lố lăng.",
    "context": "Gặp phải một bài đăng nhảm nhí, tiêu cực độc hại trên mạng xã hội.",
    "advice": "Dùng bày tỏ thái độ từ chối tiếp nhận nội dung xấu trên mạng, giữ văn minh mạng.",
    "status": "approved"
  },
  {
    "word": "Caps Lock",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Nói to / Quát tháo",
    "meaning": "Hành động nhắn tin viết hoa toàn bộ chữ cái để thể hiện sự phấn khích tột độ hoặc đang tức giận.",
    "context": "Kể chuyện vừa trúng vé concert hoặc đang bất bình về một drama.",
    "advice": "Tránh dùng liên tục vì sẽ gây cảm giác nặng nề cho người đọc.",
    "status": "approved"
  },
  {
    "word": "Cay cú",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🟡",
    "standard": "Bực tức / Uất ức",
    "meaning": "Trạng thái bực bội, không chấp nhận được việc mình bị thua cuộc hoặc bị trêu chọc.",
    "context": "Thua có một ván cờ mà nhìn nó cay cú thấy thương.",
    "advice": "Trêu đùa vui vẻ để giải tỏa không khí căng thẳng khi chơi game.",
    "status": "approved"
  },
  {
    "word": "Cày view",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Tăng lượt xem liên tục",
    "meaning": "Hành vi xem đi xem lại một video nhiều lần nhằm mục đích tăng thành tích cho thần tượng.",
    "context": "Đón chờ và ủng hộ MV ca nhạc mới của ca sĩ, nhóm nhạc mình yêu thích.",
    "advice": "Hoạt động giải trí lành mạnh của giới trẻ, lưu ý không làm ảnh hưởng thời gian học tập.",
    "status": "approved"
  },
  {
    "word": "Căng đét",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Gay cấn / Kịch tính",
    "meaning": "Mô tả tình huống vô cùng căng thẳng, quyết liệt hoặc xuất sắc.",
    "context": "Trận chung kết bóng đá chiều nay coi bộ căng đét à nha.",
    "advice": "Tăng tính kịch tính khi kể lại một sự kiện.",
    "status": "approved"
  },
  {
    "word": "Căng đét",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Rất căng thẳng, kịch tính",
    "meaning": "Chỉ tình huống đạt đến mức độ cao trào, vô cùng gay cấn và nghiêm trọng.",
    "context": "Nhận xét về một trận chung kết thể thao kịch tính hoặc mùa thi cử áp lực.",
    "advice": "Dùng miêu tả tính kịch tính, hấp dẫn của một sự kiện, tránh dùng nói về mâu thuẫn lớn.",
    "status": "approved"
  },
  {
    "word": "Căng đét luôn",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Cực kỳ áp lực, gay cấn",
    "meaning": "Chỉ tình huống đạt đến đỉnh điểm của sự kịch tính, vô cùng gay gắt, không thể lơ là.",
    "context": "Không khí tranh luận phân chia công việc làm bài tập lớn đạt cao trào kịch tính.",
    "advice": "Dùng nhấn mạnh tính chất gay cấn của sự kiện đời thường, văn viết nên đổi thành từ \"gay cấn\".",
    "status": "approved"
  },
  {
    "word": "Căng như dây đàn",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Vô cùng áp lực, kịch tính",
    "meaning": "Chỉ trạng thái tâm lý hoặc tình huống đạt đến đỉnh điểm của sự căng thẳng, nghiêm trọng.",
    "context": "Không khí tập trung cao độ trong phòng thi đại học, hoặc mâu thuẫn tranh luận chưa giải quyết.",
    "advice": "Thành ngữ có tính biểu cảm cao, hoàn toàn có thể đưa vào bài văn miêu tả tâm lý.",
    "status": "approved"
  },
  {
    "word": "Chạn vương",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🔴",
    "standard": "Người dựa dẫm nhà vợ",
    "meaning": "Mượn câu tục ngữ \"Chui gầm chạn\" để chỉ người đàn ông đổi đời, có của cải nhờ kết hôn với vợ giàu.",
    "context": "Bàn luận hài hước về các câu chuyện tình cảm, đám cưới của những người nổi tiếng.",
    "advice": "Từ ngữ mang tính định kiến xã hội, hạn chế lạm dụng trong giao tiếp ứng xử chuẩn mực.",
    "status": "approved"
  },
  {
    "word": "Chạy bo",
    "category": "Từ mượn thuật ngữ game",
    "warning_light": "🟡",
    "standard": "Chạy đua với thời gian",
    "meaning": "Mượn thuật ngữ từ game sinh tồn, chỉ việc vắt chân lên cổ chạy đua hoàn thành hạn chót (deadline).",
    "context": "Còn 10 phút khóa cổng trường, gét gô chạy bo thôi mọi người ơi!",
    "advice": "Tạo năng lượng vui nhộn, thúc giục hành động trong nhóm học sinh.",
    "status": "approved"
  },
  {
    "word": "Chạy CDL",
    "category": "Từ viết tắt thuật ngữ",
    "warning_light": "🟡",
    "standard": "Chạy đua lên cấp",
    "meaning": "Viết tắt của 'Chạy cô đơn lắm' hoặc nghĩa vui trong game là chạy đua hoàn thành cấp độ, nhiệm vụ dồn dập.",
    "context": "Cuối kỳ rồi, cả phòng đang cắm đầu chạy CDL cho kịp tiến độ.",
    "advice": "Mô tả trạng thái ôn thi bận rộn hóm hỉnh trong học đường.",
    "status": "approved"
  },
  {
    "word": "Chạy dead",
    "category": "Từ viết tắt thuật ngữ",
    "warning_light": "🟡",
    "standard": "Chạy đua hạn chót",
    "meaning": "Viết tắt của chạy deadline, vắt chân lên cổ hoàn thành bài tập.",
    "context": "Còn 1 tiếng nữa khóa link nộp bài, đang cắm đầu chạy dead.",
    "advice": "Mô tả cuộc sống học tập bận rộn của học sinh.",
    "status": "approved"
  },
  {
    "word": "Chảy nước miếng luôn",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Trông hấp dẫn quá, rất thèm muốn.",
    "meaning": "Thể hiện sự thèm muồng, khao khát có được một món ăn ngon hoặc một món đồ đẹp.",
    "context": "Nhìn cái menu đồ nướng mà chảy nước miếng luôn á bbi.\"",
    "advice": "Diễn tả cảm xúc đời thường vui vẻ; tránh dùng khi đánh giá tài sản của bạn học.",
    "status": "approved"
  },
  {
    "word": "Cháy phố",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🟡",
    "standard": "Lượn phố / Đi dạo",
    "meaning": "Hoạt động chạy xe máy thong dong quanh đường phố để thư giãn.",
    "context": "Cuối tuần rồi, lên đồ đi chạy phố xả stress đi.",
    "advice": "Thích hợp văn nói đời thường khi rủ bạn bè đi chơi.",
    "status": "approved"
  },
  {
    "word": "Chạy phố chiều tà",
    "category": "Từ ngữ địa phương nâng cao",
    "warning_light": "🟡",
    "standard": "Lượn phố ngắm hoàng hôn",
    "meaning": "Hoạt động đi xe máy thong dong quanh đường phố lúc chiều muộn để thư giãn.",
    "context": "Chiều mát rủ nhau đi chạy phố chiều tà xả stress thì tuyệt nhất.",
    "advice": "Mô tả sở thích lãng mạn, giải tỏa áp lực đời thường của giới trẻ.",
    "status": "approved"
  },
  {
    "word": "Chạy phố đêm",
    "category": "Từ ngữ địa phương nâng cao",
    "warning_light": "🟡",
    "standard": "Hóng gió đêm",
    "meaning": "Trải nghiệm đi xe máy dạo quanh phố phường lúc nửa đêm để tìm kiếm sự bình yên.",
    "context": "Mấy đứa thất tình hay rủ nhau đi chạy phố đêm để tâm sự.",
    "advice": "Mô tả lối sống và thói quen thư giãn của giới trẻ thành thị.",
    "status": "approved"
  },
  {
    "word": "Cháy quá",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟡",
    "standard": "Quá nhiệt huyết, bùng nổ",
    "meaning": "Ví sự cuồng nhiệt như ngọn lửa bùng cháy, khen ngợi sự hết mình, phong cách hoặc tài năng.",
    "context": "Khen ngợi một tiết mục văn nghệ sôi động, một trận bóng đá hay, kịch tính.",
    "advice": "Dùng truyền năng lượng tích cực, cổ vũ tinh thần tập thể rất tốt trong học đường.",
    "status": "approved"
  },
  {
    "word": "Chạy trốn",
    "category": "Từ lóng học đường",
    "warning_light": "🟡",
    "standard": "Trốn tránh áp lực",
    "meaning": "Hành động muốn bỏ hết mọi việc để đi ngủ hoặc đi chơi giải tỏa stress.",
    "context": "Bài tập nhiều quá, chỉ muốn chạy trốn thế giới đi ngủ thôi.",
    "advice": "Than thở vui vẻ nhằm giải tỏa áp lực học tập hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Chạy trời",
    "category": "Từ dùng sai nghĩa cố ý",
    "warning_light": "🟡",
    "standard": "Không thoát được",
    "meaning": "Tình huống trớ trêu dù có trốn tránh thế nào cũng phải đối mặt.",
    "context": "Trốn học đi chơi mà gặp đúng cô chủ nhiệm thì chạy trời không khỏi nắng.",
    "advice": "Nhắc nhở tuân thủ quy chế trường học một cách hóm hỉnh.",
    "status": "approved"
  },
  {
    "word": "Chằm kẽm",
    "category": "Từ nói lái",
    "warning_light": "🟡",
    "standard": "Mệt mỏi / Căng thẳng",
    "meaning": "Nói lái từ chữ 'Trầm cảm', thể hiện trạng thái mệt mỏi trước áp lực.",
    "context": "Nhìn đống đề cương ôn thi này mà muốn chằm kẽm.",
    "advice": "Chỉ dùng nói vui đời thường, không dùng trong y khoa.",
    "status": "approved"
  },
  {
    "word": "Chằm Zn",
    "category": "Từ lóng hóa học",
    "warning_light": "🟡",
    "standard": "Trầm cảm",
    "meaning": "Cách chơi chữ kết hợp giữa từ \"Chằm\" (Trầm) và ký hiệu hóa học \"Zn\" (Kẽm), chỉ sự mệt mỏi, bất lực.",
    "context": "Than vãn khi bài tập quá nhiều hoặc deadline dồn dập vào cuối tuần.",
    "advice": "Là từ lóng đời đầu của Gen Z, rất lành tính và hài hước.",
    "status": "approved"
  },
  {
    "word": "Check var",
    "category": "Từ mượn thuật ngữ",
    "warning_light": "🟢",
    "standard": "Kiểm tra / Xác thực",
    "meaning": "Mượn thuật ngữ bóng đá, nghĩa là đối chiếu lại sự thật lời nói.",
    "context": "Nó nói nó là thủ khoa, để mình lên trang trường check var.",
    "advice": "Dùng vui trong việc kiểm chứng thông tin lời nói.",
    "status": "approved"
  },
  {
    "word": "Check var phụ huynh",
    "category": "Từ mượn nâng cao",
    "warning_light": "🟡",
    "standard": "Bố mẹ kiểm tra",
    "meaning": "Hành động bố mẹ đột xuất kiểm tra thực tế xem con cái có nói thật hay không.",
    "context": "Đang bảo ngồi học ở nhà bạn thì mẹ gọi video check var phụ huynh liền.",
    "advice": "Mô tả hài hước sự quản lý của gia đình đối với học sinh.",
    "status": "approved"
  },
  {
    "word": "Check var thông tin",
    "category": "Từ mượn nâng cao",
    "warning_light": "🟡",
    "standard": "Kiểm tra xác thực",
    "meaning": "Hành động kiểm tra kỹ lưỡng, đối chiếu lại sự thật xem lời nói có đúng thực tế không.",
    "context": "Nó nói nó đi du lịch, để mình lên trang cá nhân check var thông tin xem sao.",
    "advice": "Dùng vui trong việc kiểm chứng thông tin lời nói trên mạng xã hội.",
    "status": "approved"
  },
  {
    "word": "Check var xịn",
    "category": "Từ mượn nâng cao",
    "warning_light": "🟡",
    "standard": "Kiểm chứng chính xác",
    "meaning": "Hành động xác thực thông tin lời nói một cách chính xác 100%.",
    "context": "Để tớ lên trang chủ của bộ check var xịn thông tin này xem.",
    "advice": "Sử dụng trong việc kiểm chứng nguồn tin uy tín.",
    "status": "approved"
  },
  {
    "word": "Chém gió",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Nói khoác / Tán gẫu",
    "meaning": "Hành động nói chuyện phóng đại, huyên thuyên không có căn cứ để vui đùa.",
    "context": "Mấy đứa ngồi trà chanh chém gió suốt từ chiều đến giờ.",
    "advice": "Mô tả hoạt động tụ tập nói chuyện phiếm của học sinh.",
    "status": "approved"
  },
  {
    "word": "Chê",
    "category": "Từ lóng tối giản",
    "warning_light": "🔴",
    "standard": "Không thích",
    "meaning": "Từ cảm thán ngắn gọn nhất để bày tỏ sự từ chối, không hài lòng với một sự vật, sự việc nào đó.",
    "context": "Khi bạn thân rủ đi ăn món mình ghét hoặc cho xem một bộ đồ xấu.",
    "advice": "Rất thời thượng trên TikTok, dùng để troll nhau là chính.",
    "status": "approved"
  },
  {
    "word": "Chê đẹp",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Từ chối thẳng thừng",
    "meaning": "Bày tỏ thái độ từ chối một lời mời hoặc một món đồ một cách dứt khoát nhưng có phần hài hước.",
    "context": "Rủ đi chơi mà bắt tự trả tiền nước là mình chê đẹp nha.",
    "advice": "Bày tỏ quan điểm cá nhân một cách vui vẻ, thẳng thắn.",
    "status": "approved"
  },
  {
    "word": "Chê đẹp luôn",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🔴",
    "standard": "Từ chối thẳng thừng dứt khoát",
    "meaning": "Thái độ quay xe, không thèm chấp nhận một lời đề nghị thiếu thiện chí.",
    "context": "Rủ đi làm khảo sát mà không phụ giúp là mình chê đẹp luôn.",
    "advice": "Khẳng định quan điểm làm việc nhóm công bằng, trách nhiệm.",
    "status": "approved"
  },
  {
    "word": "Chê nha",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Không thích / Từ chối",
    "meaning": "Cách bày tỏ thái độ từ chối, không hài lòng nhẹ nhàng.",
    "context": "Phối màu quần áo kiểu lòe loẹt đó là chê nha.",
    "advice": "Dùng vui vẻ mang tính xây dựng, tránh miệt thị nặng nề.",
    "status": "approved"
  },
  {
    "word": "Chê nha button",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Nút bấm từ chối",
    "meaning": "Cách nói ví von việc mình liên tục từ chối hoặc không tán thành một hành động nào đó.",
    "context": "Thấy đứa nào có tính nói xấu sau lưng là mình bật nút chê nha button.",
    "advice": "Bày tỏ quan điểm cá nhân thẳng thắn trong giao tiếp nhóm.",
    "status": "approved"
  },
  {
    "word": "Chê nha button on",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Kích hoạt chế độ từ chối",
    "meaning": "Tuyên bố chính thức bắt đầu bật trạng thái từ chối, tẩy chay một hành vi xấu.",
    "context": "Thấy thái độ lồi lõm là mình bật chế độ chê nha button on liền.",
    "advice": "Khẳng định quan điểm cá nhân dứt khoát trước hành vi thiếu tôn trọng.",
    "status": "approved"
  },
  {
    "word": "Chết trong lòng",
    "category": "Từ lóng mạng xã hội",
    "warning_light": "🟡",
    "standard": "Tuyệt vọng hài hước",
    "meaning": "Trạng thái đau buồn, bất lực phóng đại trước một sự cố nhỏ.",
    "context": "Nghe tin crush có người yêu mà muốn chết trong lòng một ít.",
    "advice": "Mô tả cảm xúc đau khổ hóm hỉnh tuổi học trò.",
    "status": "approved"
  },
  {
    "word": "Chill",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Thư giãn, bình yên",
    "meaning": "Trạng thái thả lỏng tinh thần, tận hưởng không gian thoải mái và không lo nghĩ áp lực.",
    "context": "Nghe một bản nhạc nhẹ nhàng hoặc ngồi không gian quán cà phê yên tĩnh sau giờ học.",
    "advice": "Thích hợp làm từ miêu tả trạng thái giải tỏa căng thẳng lành mạnh của học sinh.",
    "status": "approved"
  },
  {
    "word": "Chill chill",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Thư giãn / Thoải mái",
    "meaning": "Trạng thái thư thái, tận hưởng không gian yên bình, dễ chịu.",
    "context": "Chiều ra bờ hồ ngồi uống cà phê chill chill hết sảy.",
    "advice": "Dùng chia sẻ khoảnh khắc giải tỏa áp lực học tập.",
    "status": "approved"
  },
  {
    "word": "Chill phết",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟡",
    "standard": "Rất thư giãn, bình yên",
    "meaning": "Đánh giá một không gian, một bài hát mang lại cảm giác thoải mái, dễ chịu và nhẹ nhàng.",
    "context": "Ngồi nghe một bản nhạc nhẹ nhàng sau một ngày ôn thi căng thẳng, áp lực bài vở.",
    "advice": "Tính từ tích cực miêu tả trạng thái giải tỏa áp lực tinh thần lành mạnh của giới trẻ.",
    "status": "approved"
  },
  {
    "word": "Chịu luôn",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🔴",
    "standard": "Bó tay, bất lực hoàn toàn",
    "meaning": "Thể hiện sự đầu hàng, không thể thay đổi hoặc không thể hiểu được suy nghĩ của đối phương.",
    "context": "Bạn học dù được khuyên bảo nhiều lần nhưng vẫn chứng nào tật nấy, bảo thủ.",
    "advice": "Thể hiện thái độ tôn trọng sự khác biệt nhưng chủ động buông bỏ tranh cãi tiêu cực.",
    "status": "approved"
  },
  {
    "word": "Chống đèn",
    "category": "Từ dùng sai nghĩa cố ý",
    "warning_light": "🟡",
    "standard": "Thức đêm",
    "meaning": "Hành động thức khuya để cày phim, cày game hoặc học bài.",
    "context": "Tối nay quyết định chống đèn để làm cho xong báo cáo.",
    "advice": "Mô tả thói quen sinh hoạt ban đêm của học sinh.",
    "status": "approved"
  },
  {
    "word": "Chốt đơn",
    "category": "Từ lóng mua sắm",
    "warning_light": "🟡",
    "standard": "Quyết định mua / Đồng ý",
    "meaning": "Mượn từ bán hàng online, chỉ việc quyết định đồng ý một phương án.",
    "context": "Thống nhất chủ nhật này đi dã ngoại nhé, chốt đơn!",
    "advice": "Thể hiện sự đồng thuận nhanh chóng trong nhóm.",
    "status": "approved"
  },
  {
    "word": "Chúa hề",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟡",
    "standard": "Người khôi hài, hay làm trò vui",
    "meaning": "Danh hiệu vui vẻ dành cho người luôn chọc cười, diễn hài cho đám đông.",
    "context": "Gọi bạn thân chuyên kể chuyện tiếu lâm, làm mặt xấu gây cười cho lớp.",
    "advice": "Dùng ca ngợi tính cách khôi hài, mang lại năng lượng tích cực cho tập thể.",
    "status": "approved"
  },
  {
    "word": "Chúa tể",
    "category": "Từ lóng phóng đại",
    "warning_light": "🟡",
    "standard": "Kẻ cuồng làm gì đó",
    "meaning": "Cụm từ đi kèm với một hành động để mỉa mai hoặc trêu chọc ai đó nghiện làm việc đó (Ví dụ: Chúa tể muộn giờ, Chúa tể văn vở).",
    "context": "Trêu chọc tật xấu của đứa bạn thân trong nhóm.",
    "advice": "Tạo tiếng cười rất tốt, nhưng tránh dùng với người hay tự ái.",
    "status": "approved"
  },
  {
    "word": "Chuẩn mực",
    "category": "Từ mượn nâng cao",
    "warning_light": "🟢",
    "standard": "Đúng quy trình",
    "meaning": "Làm việc một cách chỉn chu, đúng quy định chuẩn khoa học.",
    "context": "Bài báo cáo viết theo phong cách này nhìn rất standard.",
    "advice": "Khen ngợi tư duy làm việc nghiêm túc, chuyên nghiệp.",
    "status": "approved"
  },
  {
    "word": "Chuyện gì vậy",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Câu hỏi thăm khi có biến cố",
    "meaning": "Câu cảm thán mở đầu dùng để tìm hiểu thông tin khi thấy một đám đông đang xôn xao, bàn tán.",
    "context": "Bước vào lớp thấy các bạn đang tụm năm tụm ba xôn xao bàn tán về đề thi thử.",
    "advice": "Dùng bắt chuyện nhanh để cập nhật thông tin tập thể, tránh hùa theo các tin đồn thất thiệt.",
    "status": "approved"
  },
  {
    "word": "Chuyến xe bão táp",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Chuyến đi/thử thách gian nan.",
    "meaning": "Chỉ một hành trình đi lại gặp nhiều trục trặc, khó khăn hoặc một trải nghiệm thi cử đầy gian nan.",
    "context": "Gồng gánh cái deadline bài tập lớn này trầy trật suốt một tuần qua, tụi mình đúng là vừa đi qua một chuyến xe bão táp luôn á bbi!",
    "advice": "Rèn luyện tinh thần kiên cường, sẵn sàng vượt qua các giai đoạn học tập áp lực.",
    "status": "approved"
  },
  {
    "word": "Chưa đủ wow",
    "category": "Khẩu ngữ mạng bộc lộ cảm xúc",
    "warning_light": "🟡",
    "standard": "Chưa đủ ấn tượng, chưa đạt kỳ vọng",
    "meaning": "Cách diễn đạt chèn từ mượn tiếng Anh nhằm nhận xét một sản phẩm, hành động hoặc kết quả nào đó mới ở mức trung bình, chưa tạo được sự bất ngờ hay trầm trồ như mong đợi.",
    "context": "Sử dụng khi góp ý bài tập nhóm, nhận xét các tiết mục văn nghệ hoặc đánh giá một xu hướng mới trong các cuộc trò chuyện hằng ngày. Ví dụ: \"Bản phác thảo slide này nhìn cũng ổn nma chưa có đủ wow đâu cậu ơi.\"",
    "advice": "Thuật ngữ mang sắc thái nhận xét, đòi hỏi tiêu chuẩn cao. Học sinh nên cẩn trọng, hạn chế dùng suồng sã làm câu nói cụt ngủn khi đưa ra phản hồi với thầy cô hoặc bố mẹ; nên sử dụng kèm lời khuyên xây dựng để tránh gây cảm giác tiêu cực cho người nghe.",
    "status": "approved"
  },
  {
    "word": "Có đỏ mà không có thơm...",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🔴",
    "standard": "Hữu danh vô thực, tốt gỗ hơn tốt nước sơn.",
    "meaning": "Chê trách những người chỉ chăm chút vẻ ngoài bóng bẩy nhưng thiếu năng lực thực chất.",
    "context": "Làm bài tập lớn mà chỉ lo chụp ảnh check-in chứ không chịu gõ chữ là có đỏ mà không có thơm rồi.",
    "advice": "Nhắc nhở học sinh chú trọng rèn luyện đạo đức, tri thức bên trong thay vì chỉ chạy theo hình thức.",
    "status": "approved"
  },
  {
    "word": "Cọ xát",
    "category": "Từ lóng biến tấu",
    "warning_light": "🟡",
    "standard": "Tranh luận / Va chạm",
    "meaning": "Ý chỉ việc lao vào các cuộc tranh biện, đối đầu trực tiếp trên mạng để phân định thắng thua.",
    "context": "Nói về việc hai cộng đồng người hâm mộ đang cãi nhau trên Facebook.",
    "advice": "Mang tính trung lập, phản ánh đúng văn hóa tranh luận mạng.",
    "status": "approved"
  },
  {
    "word": "Combat",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Tranh luận nảy lửa, đối đầu",
    "meaning": "Cuộc đấu khẩu gay gắt, phân định đúng sai bằng lý lẽ trên không gian mạng xã hội.",
    "context": "Theo dõi các cuộc tranh luận biện hộ quan điểm hoặc tranh tài trong trò chơi điện tử.",
    "advice": "Dùng vui khi chơi game, tuyệt đối không áp dụng lối đôi co gắt gao vào tranh luận lớp học.",
    "status": "approved"
  },
  {
    "word": "Comeback",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟡",
    "standard": "Tái xuất, trở lại",
    "meaning": "Sự quay trở lại hoạt động nghệ thuật hoặc mạng xã hội sau một thời gian dài vắng bóng.",
    "context": "Chờ đón sản phẩm âm nhạc mới của ca sĩ thần tượng hoặc sự trở lại của một fanpage hay.",
    "advice": "Thuật ngữ chuẩn mực, được dùng rộng rãi trong đời sống nghệ thuật và giải trí số.",
    "status": "approved"
  },
  {
    "word": "Content",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Nội dung sáng tạo",
    "meaning": "Ý tưởng, kịch bản hoặc bài viết được dàn dựng nhằm mục đích truyền tải thông điệp.",
    "context": "Thảo luận kế hoạch làm video thuyết trình bài học hoặc xây dựng trang web dự thi.",
    "advice": "Thuật ngữ chuẩn mực, được khuyến khích sử dụng trong lĩnh vực truyền thông số.",
    "status": "approved"
  },
  {
    "word": "Cọp pi",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Sao chép / Copy",
    "meaning": "Cách đọc thuần Việt hài hước của từ Copy (sao chép tài liệu).",
    "context": "Cho tớ cọp pi bài tập văn của cậu một chút nhé.",
    "advice": "Dùng vui vẻ trong học đường khi mượn bài vở.",
    "status": "approved"
  },
  {
    "word": "Cọp tỷ",
    "category": "Từ mượn tiếng Trung",
    "warning_light": "🟡",
    "standard": "Chị đại / Giàu có",
    "meaning": "Chỉ những cô gái có phong cách quyền lực, giàu sang, chịu chi.",
    "context": "Chị ấy đúng kiểu cọp tỷ, bao cả nhóm ăn kem luôn.",
    "advice": "Khen ngợi sự hào phóng, phong thái tự tin của bạn nữ.",
    "status": "approved"
  },
  {
    "word": "Cọp tỷ phú",
    "category": "Từ mượn biến điệu",
    "warning_light": "🟡",
    "standard": "Đại gia nữ / Chị đại",
    "meaning": "Nâng cấp của từ Cọp tỷ, chỉ các bạn nữ cực kỳ giàu có, phóng khoáng và sang chảnh.",
    "context": "Cọp tỷ phú hôm nay lại bao cả nhóm đi ăn lẩu, mãi mận nha!",
    "advice": "Khen tặng sự hào phóng và thần thái tự tin của bạn nữ.",
    "status": "approved"
  },
  {
    "word": "Cốt chết",
    "category": "Từ ngữ mạng xã hội",
    "warning_light": "🟡",
    "standard": "Kịch bản bất ngờ",
    "meaning": "Bắt nguồn từ 'Plot twist', chỉ những cú bẻ lái nội dung không lường trước.",
    "context": "Cái kết của bộ phim này đúng là một cú cốt chết kinh điển.",
    "advice": "Thảo luận về nội dung phim ảnh, truyện tranh xu hướng.",
    "status": "approved"
  },
  {
    "word": "Cột điện",
    "category": "Từ lóng châm biếm",
    "warning_light": "🟡",
    "standard": "Người quá cao",
    "meaning": "Cách ví von hài hước dành cho những người có chiều cao vượt trội nhưng cơ thể hơi gầy hoặc đứng đơ một chỗ.",
    "context": "Trêu đùa đứa bạn thân cao nhất hội khi chụp ảnh chung.",
    "advice": "Chỉ dùng khi mối quan hệ cực kỳ thân thiết để tránh body shaming.",
    "status": "approved"
  },
  {
    "word": "Cột sống thấu chăng, lòng người nông sâu",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Cuộc sống thật mệt mỏi và áp lực.",
    "meaning": "Than thở một cách hài hước về áp lực học tập hoặc sự mệt mỏi thể chất (đau lưng).",
    "context": "Tuần này chạy hỏa tốc 5 cái deadline, đúng là cột sống thấu chăng, lòng người nông sâu luôn á trời",
    "advice": "",
    "status": ""
  },
  {
    "word": "",
    "category": "Giúp giải tỏa áp lực học đường; nhắc nhở học sinh chú ý tư thế ngồi học để bảo vệ sức khỏe.",
    "warning_light": "approved",
    "standard": "",
    "meaning": "",
    "context": "",
    "advice": "",
    "status": ""
  },
  {
    "word": "Cơ hội chỉ đến một lần",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Hãy biết nắm bắt thời cơ.",
    "meaning": "Lời nhắc nhở phải nhanh chóng nắm bắt thời cơ tốt trước khi nó trôi qua mất.",
    "context": "Hội đồng cuộc thi KHKT đang đợi phía trước, cơ hội chỉ đến một lần, chiến hết mình thôi cậu ơi.\"",
    "advice": "Khuyên học sinh chủ động đăng ký các cuộc thi, hoạt động Đoàn Đội để phát triển bản thân.",
    "status": "approved"
  },
  {
    "word": "Cơm nước gì chưa người đẹp?",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Câu hỏi thăm xã giao hài hước",
    "meaning": "Cách mở đầu cuộc trò chuyện thân mật, mang tính trêu đùa vui vẻ, gần gũi.",
    "context": "Nhắn tin bắt chuyện với bạn bè hoặc người mình đang thầm mến (crush).",
    "advice": "Dùng tạo không khí vui vẻ, thân thiện lúc bắt đầu nói chuyện đời thường.",
    "status": "approved"
  },
  {
    "word": "Cơm tró",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Cẩu lương / Phát cẩu lương",
    "meaning": "Chỉ việc các cặp đôi thể hiện tình cảm thân mật trước mặt người độc thân.",
    "context": "Hai đứa nó suốt ngày phát cơm tró cho cả lớp xem.",
    "advice": "Trêu đùa vui vẻ về hành động tình cảm của bạn bè.",
    "status": "approved"
  },
  {
    "word": "Còn cái nịt",
    "category": "Từ lóng phóng đại",
    "warning_light": "🔴",
    "standard": "Mất sạch, không còn lại gì, trắng tay",
    "meaning": "Xuất phát từ một video lan truyền mạng (viral clip) về việc rơi tiền chỉ còn lại chiếc chun buộc (nịt); dùng để diễn tả trạng thái mất mát hoàn toàn, không còn lại bất cứ thứ gì quý giá.",
    "context": "Dùng để tự trào vui vẻ khi hết tiền hoặc thất bại trong việc gì đó. Ví dụ: \"Đóng tiền quỹ lớp xong là ví tớ còn đúng cái nịt luôn á bbi.\"",
    "advice": "Sắc thái suồng sã, mang tính khẩu ngữ mạng tự phát cao. Tuyệt đối nghiêm cấm dùng trong bài thi, bài kiểm tra Ngữ văn hoặc giao tiếp sư phạm lịch sự với thầy cô",
    "status": "approved"
  },
  {
    "word": "Cringe",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🔴",
    "standard": "Sượng sùng, nổi da gà",
    "meaning": "Cảm giác rùng mình, gượng trân khi chứng kiến hành động quá lố, sến súa của người khác.",
    "context": "Xem các video diễn xuất gượng gạo hoặc các lời thoại quá sến trên mạng.",
    "advice": "Chỉ dùng trò chuyện đời thường giữa giới trẻ, không đưa vào văn bản học thuật.",
    "status": "approved"
  },
  {
    "word": "Crush",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟡",
    "standard": "Người mình thầm thương trộm nhớ",
    "meaning": "Đối tượng đang làm mình cảm thấy rung động, yêu mến đơn phương mà chưa dám thổ lộ.",
    "context": "Giao tiếp bạn bè, chia sẻ chuyện tình cảm cá nhân tuổi học trò.",
    "advice": "Dùng hóm hỉnh với bạn bè cùng trang lứa, tránh dùng trong các đơn từ trang trọng.",
    "status": "approved"
  },
  {
    "word": "Cục súc",
    "category": "Từ lóng thuần Việt",
    "warning_light": "🔴",
    "standard": "Thô lỗ / Cọc cằn",
    "meaning": "Trạng thái phản ứng gay gắt, thiếu kiên nhẫn hoặc ăn nói cộc lốc với người khác.",
    "context": "Tự nhận xét về tính cách của mình lúc đói, hoặc nói về một đứa bạn đang quạu.",
    "advice": "Dùng để giải tỏa cảm xúc vui vẻ, không nên dùng để mắng người khác.",
    "status": "approved"
  },
  {
    "word": "Cùng tần số",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Hợp rơ, chung suy nghĩ",
    "meaning": "Mượn thuật ngữ vật lý (Tần số sóng) để chỉ hai người vô cùng thấu hiểu và chung sở thích với nhau.",
    "context": "Tìm được một người bạn thân có cùng chí hướng học tập hoặc cùng gu nghe nhạc nhẹ.",
    "advice": "Từ ngữ mang năng lượng tích cực, ca ngợi sự hòa hợp gắn kết trong tình bạn học đường.",
    "status": "approved"
  },
  {
    "word": "Cười muốn xỉu",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Buồn cười tột độ",
    "meaning": "Cách nói quá bộc lộ sự thích thú, sảng khoái tối đa trước một tình huống tấu hài hước.",
    "context": "Xem một video clip ngắn trào phúng thông minh hoặc nghe bạn thân kể chuyện tiếu lâm.",
    "advice": "Chỉ nên dùng làm từ cảm thán trong trò chuyện thân mật giữa bạn bè, không dùng trước mặt bề trên.",
    "status": "approved"
  },
  {
    "word": "Cười xỉu",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Buồn cười đến mức ngất",
    "meaning": "Cách nói quá thể hiện sự sảng khoái, vui sướng tột độ không thể nhịn được cười.",
    "context": "Đọc một bài viết trào phúng, xem một tình huống tấu hài thông minh trên mạng.",
    "advice": "Chỉ dùng làm từ cảm thán trong giao tiếp bạn bè thân mật cùng trang lứa.",
    "status": "approved"
  },
  {
    "word": "Cứu",
    "category": "Biến đổi ngữ nghĩa",
    "warning_light": "🟡",
    "standard": "Bất lực quá / Khó đỡ",
    "meaning": "Từ cảm thán dùng khi chứng kiến một tình huống éo le, ngớ ngẩn của bạn bè đến mức chính mình cũng bất lực.",
    "context": "Nhìn nó mặc áo trái đi học kìa, cứu!",
    "advice": "Sử dụng tạo tiếng cười giải trí nhẹ nhàng, kết nối bạn bè. Tránh dùng trong các trường hợp nguy cấp cần cứu hộ y tế thực sự.",
    "status": "approved"
  },
  {
    "word": "Cứu cánh",
    "category": "Từ dùng sai nghĩa cố ý",
    "warning_light": "🟡",
    "standard": "Vật cứu tinh",
    "meaning": "Dùng sai nghĩa gốc để chỉ vật giúp đỡ đắc lực lúc nguy cấp.",
    "context": "Ly nước đá này đúng là cứu cánh cho ngày nắng nóng.",
    "advice": "Chỉ dùng trong văn nói đời thường, không dùng nghị luận.",
    "status": "approved"
  },
  {
    "word": "Cứu cánh cuối",
    "category": "Từ dùng sai nghĩa nâng cao",
    "warning_light": "🟡",
    "standard": "Hy vọng cuối cùng",
    "meaning": "Phao cứu sinh, niềm hy vọng duy nhất còn sót lại để giải quyết tình huống hiểm nghèo.",
    "context": "Đống tài liệu ôn tập này chính là cứu cánh cuối của mình rồi.",
    "advice": "Dùng mô tả tầm quan trọng của vật trợ giúp trong lúc nguy cấp.",
    "status": "approved"
  },
  {
    "word": "Cứu cánh dính",
    "category": "Từ dùng sai nâng cao",
    "warning_light": "🟡",
    "standard": "Vật trợ giúp đắc lực",
    "meaning": "Món đồ hoặc người xuất hiện đúng lúc, giải cứu chủ nhân khỏi bàn thua trông thấy.",
    "context": "Chiếc phao cứu sinh này đúng là cứu cánh dính cho mình.",
    "advice": "Mô tả sự may mắn khi nhận được sự trợ giúp đúng thời điểm nguy cấp.",
    "status": "approved"
  },
  {
    "word": "Cứu cánh xịn",
    "category": "Từ dùng sai nâng cao",
    "warning_light": "🟡",
    "standard": "Vật cứu tinh tuyệt vời",
    "meaning": "Món đồ xuất hiện cực kỳ đúng lúc giải thoát chủ nhân khỏi hoàn cảnh hiểm nghèo.",
    "context": "Hộp bút dự phòng này đúng là một cứu cánh xịn cho buổi thi.",
    "advice": "Mô tả sự may mắn khi nhận được trợ giúp đúng thời điểm nguy cấp.",
    "status": "approved"
  },
  {
    "word": "Dả trân",
    "category": "Từ lóng nói lái",
    "warning_light": "🔴",
    "standard": "Quá giả tạo",
    "meaning": "Biến tấu từ \"giả trân\", chỉ hành động, nét mặt hoặc lời nói giả dối một cách lộ liễu, không hề tự nhiên.",
    "context": "Bóc phốt một lời nói dối, nhận xét một biểu cảm sượng sùng trên mạng.",
    "advice": "Mang sắc thái châm biếm hài hước, rất thịnh hành trên Facebook/TikTok.",
    "status": "approved"
  },
  {
    "word": "Dân fb tới",
    "category": "Từ lóng dán nhãn bối cảnh",
    "warning_light": "🔴",
    "standard": "Sự phân biệt đối xử, châm biếm người dùng từ nền tảng khác",
    "meaning": "Cụm từ mang sắc thái mỉa mai, dùng để dán nhãn và chê bai những người dùng từ Facebook sang các nền tảng mới (như Threads, TikTok) là lỗi thời, có hành vi kém văn minh hoặc hay bình luận tranh cãi tiêu cực.",
    "context": "Sử dụng chủ yếu trên không gian mạng xã hội video ngắn hoặc Threads khi xảy ra các cuộc tranh luận, đối đầu phe phái giữa người dùng các nền tảng. Ví dụ: \"Thấy có mùi tranh cãi toxic là biết dân fb tới rồi đó.\"",
    "advice": "Thuật ngữ mang tính chia rẽ, công kích và dán nhãn định kiến độc hại. Học sinh tuyệt đối không sử dụng trong học đường, nhà trường; cần loại bỏ ngay cả khi giao tiếp bạn bè để xây dựng không gian mạng công bằng, an toàn",
    "status": "approved"
  },
  {
    "word": "Dậy thì thành công",
    "category": "Cụm từ trào lưu",
    "warning_light": "🟢",
    "standard": "Thay đổi ngoại hình",
    "meaning": "Chỉ sự lột xác ngoạn mục về nhan sắc, phong cách từ lúc nhỏ cho đến khi trưởng thành.",
    "context": "Đăng ảnh so sánh ngày ấy - bây giờ, khen ngợi sự thay đổi của bạn bè.",
    "advice": "Rất ý nghĩa và tích cực, thường dùng làm chủ đề thử thách trên mạng.",
    "status": "approved"
  },
  {
    "word": "Deep",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟡",
    "standard": "Sâu sắc, diễn sâu",
    "meaning": "Chỉ việc cố tỏ ra trầm tư, triết lý hoặc buồn bã để thu hút sự chú ý của người khác.",
    "context": "Chụp ảnh nhìn xa xăm kèm dòng trạng thái nói về triết lý cuộc sống sâu sắc.",
    "advice": "Dùng trêu đùa vui vẻ về phong cách tạo dáng, chụp ảnh nghệ thuật của bạn bè.",
    "status": "approved"
  },
  {
    "word": "Deep quá",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟡",
    "standard": "Diễn sâu quá, tâm trạng quá",
    "meaning": "Nhận xét một người đang cố tình tỏ ra trầm tư, triết lý hoặc buồn bã để gây sự chú ý.",
    "context": "Bạn thân đăng ảnh chụp góc nghiêng đen trắng kèm dòng thơ buồn triết lý cuộc sống.",
    "advice": "Dùng trêu đùa nhẹ nhàng về phong cách chụp ảnh nghệ thuật của bạn bè cùng lớp học.",
    "status": "approved"
  },
  {
    "word": "Delulu",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Mơ mộng / Ảo tưởng",
    "meaning": "Bắt nguồn từ 'Delusional', chỉ việc huyễn hoặc quá mức về tình cảm.",
    "context": "Bớt delulu lại đi, người ta có người yêu rồi kìa.",
    "advice": "Dùng trêu đùa vui vẻ tỉnh mộng, tránh miệt thị ác ý.",
    "status": "approved"
  },
  {
    "word": "Delulu chúa",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Kẻ ảo tưởng tối cao",
    "meaning": "Danh hiệu trêu chọc người có mức độ ảo tưởng, mơ mộng cao nhất trong nhóm bạn.",
    "context": "Suốt ngày nghĩ mình là công chúa, đúng là đồ delulu chúa.",
    "advice": "Dùng trêu đùa vui vẻ giữa những người bạn cực kỳ thân thiết.",
    "status": "approved"
  },
  {
    "word": "Delulu chúa pro",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Bậc thầy ảo tưởng",
    "meaning": "Danh hiệu hài hước dành cho người mơ mộng xa rời thực tế ở mức độ nặng.",
    "context": "Nghĩ mình sẽ được điểm 10 mà không học thì đúng là delulu chúa pro.",
    "advice": "Dùng trêu đùa vui vẻ giữa những người bạn thân thiết.",
    "status": "approved"
  },
  {
    "word": "Delulu chúa vip",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Kẻ siêu ảo tưởng",
    "meaning": "Danh hiệu hài hước dành cho người mơ mộng xa rời thực tế ở mức độ nặng.",
    "context": "Suốt ngày nghĩ mình là siêu anh hùng, đúng là delulu chúa vip.",
    "advice": "Dùng trêu đùa vui vẻ giữa những người bạn cực kỳ thân mật.",
    "status": "approved"
  },
  {
    "word": "Dưỡng thê",
    "category": "Từ mượn văn học mạng",
    "warning_light": "🟡",
    "standard": "Chăm sóc người yêu chu đáo, chiều chuộng",
    "meaning": "Thuật ngữ gốc Hán-Việt (Dưỡng = chăm sóc, Thê = vợ). Chỉ hành động chăm bẵm, quan tâm và nuông chiều đối phương từng li từng tí như chăm sóc bạn đời tương lai.",
    "context": "Dùng khi trêu chọc các cặp đôi hoặc kể về sự quan tâm của người yêu. Ví dụ: \"Đi học về có trà sữa chờ sẵn, bff tớ đang bật chế độ dưỡng thê à?\"",
    "advice": "Sắc thái mang tính cá nhân, riêng tư và mượn từ văn học mạng. Học sinh nên hạn chế dùng suồng sã suông trước mặt người lớn tuổi để tránh gây mờ nghĩa; cấm dùng trong bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "Dép",
    "category": "Từ lóng phát âm",
    "warning_light": "🟡",
    "standard": "Đẹp",
    "meaning": "Cách phát âm chệch đi của từ \"đẹp\", dùng để khen ngợi một món đồ hoặc vẻ ngoài một cách đáng yêu.",
    "context": "Đi mua sắm với bạn bè, bình luận ảnh chụp trang phục của đối phương.",
    "advice": "Mang tính chất vui đùa tinh nghịch, chỉ dùng trong văn nói hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Dính",
    "category": "Từ lóng tối giản",
    "warning_light": "🟡",
    "standard": "Rất hợp / Nghiện",
    "meaning": "Chỉ cảm giác cực kỳ yêu thích, bị thu hút mạnh mẽ bởi một bài hát, bộ phim hoặc một người nào đó.",
    "context": "Nghe một giai điệu bắt tai (\"bài này dính quá\"), khen phong cách của ai đó.",
    "advice": "Từ lóng vô cùng thông dụng, mang năng lượng tích cực, thoải mái sử dụng.",
    "status": "approved"
  },
  {
    "word": "Dính chưởng",
    "category": "Từ lóng nâng cao",
    "warning_light": "🔴",
    "standard": "Gặp tai nạn / Bị phạt",
    "meaning": "Gặp phải xui xẻo hoặc bị thầy cô phạt vì vi phạm quy chế.",
    "context": "Đi học muộn đúng ngày trường kiểm tra thế là dính chưởng.",
    "advice": "Than thở vui vẻ về vận đen học đường.",
    "status": "approved"
  },
  {
    "word": "Dính thính",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🔴",
    "standard": "Bị thu hút tình cảm, phải lòng",
    "meaning": "Trạng thái bản thân bị xiêu lòng, nảy sinh tình cảm trước những lời ẩn ý của đối phương.",
    "context": "Bị rung động sau khi nhận được tin nhắn hỏi thăm, quan tâm ngọt ngào từ bạn học.",
    "advice": "Thể hiện cảm xúc rung động tự nhiên, dùng trò chuyện vui vẻ với hội bạn thân.",
    "status": "approved"
  },
  {
    "word": "Dizz / Diss",
    "category": "Thuật ngữ Rap",
    "warning_light": "🔴",
    "standard": "Công kích / Chỉ trích",
    "meaning": "Sử dụng ngôn từ, lời rap hoặc bài viết để công kích, hạ bệ hoặc chế giễu đối thủ trực diện.",
    "context": "Thảo luận về các trận rap chiến (rap battle) hoặc các vụ tranh cãi trên mạng.",
    "advice": "Từ ngữ có tính sát thương cao, cần hạn chế dùng ngoài đời để tránh xung đột.",
    "status": "approved"
  },
  {
    "word": "Do dự",
    "category": "Từ lóng sắc thái",
    "warning_light": "🟡",
    "standard": "Chần chừ quá lâu",
    "meaning": "Được Gen Z biến tấu như một câu cảm thán dùng để giục giã hoặc trêu chọc sự thiếu dứt khoát của đối phương.",
    "context": "Khi rủ bạn đi ăn mà nó cứ phân vân chọn món mãi không xong.",
    "advice": "Dùng để tạo nhịp điệu hài hước cho cuộc hội thoại.",
    "status": "approved"
  },
  {
    "word": "Drama",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🔴",
    "standard": "Phốt, vụ tai tiếng",
    "meaning": "Những vụ tranh cãi, mâu thuẫn ầm ĩ thu hút sự hiếu kỳ của cư dân mạng trực tuyến.",
    "context": "Theo dõi tin tức giải trí hoặc bàn tán về một cuộc tranh luận của ai đó trên mạng.",
    "advice": "Hạn chế lạm dụng từ này để sa đà vào các cuộc bàn tán tiêu cực, ảnh hưởng tâm lý học đường.",
    "status": "approved"
  },
  {
    "word": "Drama level max",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🔴",
    "standard": "Vụ bê bối đạt đỉnh điểm",
    "meaning": "Diễn tả một vụ tranh cãi mâu thuẫn ầm ĩ đạt đến mức độ gay cấn, kịch tính và thu hút nhiều người nhất.",
    "context": "Cuộc tranh luận nảy lửa phân chia quyền lợi làm bài tập lớn giữa hai nhóm trong lớp học.",
    "advice": "Cần giữ cái đầu lạnh tỉnh táo để hòa giải mâu thuẫn, tuyệt đối không kích động làm lớn chuyện.",
    "status": "approved"
  },
  {
    "word": "Đã mắt chưa hả bưởi",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Đã thấy vừa lòng/mãn nhãn chưa.",
    "meaning": "Câu nói đùa khi cho ai đó chứng kiến một thành quả mỹ mãn hoặc một sự việc thỏa đáng.",
    "context": "Màn lội ngược dòng giật giải Nhất của trường mình, xem đã mắt chưa hả bưởi.",
    "advice": "Tạo không khí vui đùa tinh nghịch giữa bạn bè; cần dùng với thái độ thiện chí.",
    "status": "approved"
  },
  {
    "word": "Đại đại đi",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🔴",
    "standard": "Làm qua loa cho xong chuyện",
    "meaning": "Thái độ buông xuôi, làm đại khái cho có, không cần quá cầu kỳ hoặc kỹ lưỡng.",
    "context": "Chọn món ăn khi quá lười suy nghĩ, làm bài tập một cách đối phó.",
    "advice": "Lời nhắc nhở về thói quen lười biếng, không nên lạm dụng trong học tập.",
    "status": "approved"
  },
  {
    "word": "Đánh mất chính mình",
    "category": "",
    "warning_light": "🔴",
    "standard": "Thay đổi theo hướng tiêu cực.",
    "meaning": "Trạng thái chạy theo các xu hướng độc hại trên mạng mà quên đi những giá trị tốt đẹp vốn có.",
    "context": "Đừng vì vài cái tương tác ảo trên mạng mà toxic, đánh mất chính mình nhen bạn",
    "advice": "Cảnh báo học sinh giữ gìn tác phong, đạo đức chuẩn mực trước các trào lưu mạng mạng xã hội.",
    "status": "approved"
  },
  {
    "word": "Đánh sập phòng thủ",
    "category": "",
    "warning_light": "🟡",
    "standard": "Thuyết phục hoàn toàn, làm lung lay ý chí.",
    "meaning": "Hành động hoặc lời nói quá thuyết phục làm đối phương hoàn toàn bị khuất phục, không thể chối cãi.",
    "context": "Tớ tính không chịu đi ăn đồ nướng nma cái menu giảm giá kịch trần đã đánh sập phòng thủ của tớ luôn.",
    "advice": "Ứng dụng trong văn nghị luận: xây dựng lập luận sắc bén để thuyết phục người đọc.",
    "status": "approved"
  },
  {
    "word": "Đạo lý",
    "category": "Từ ngữ mạng xã hội",
    "warning_light": "🔴",
    "standard": "Nói văn vẻ / Giảng giải",
    "meaning": "Chỉ những người thích nói lời giáo điều, hay khuyên bảo nhưng sống ngược lại.",
    "context": "Chưa làm được gì mà suốt ngày lên mạng nói đạo lý.",
    "advice": "Phê phán lối sống đạo đức giả, thích thể hiện trên mạng.",
    "status": "approved"
  },
  {
    "word": "Đắp chiếu",
    "category": "Từ lóng đời sống",
    "warning_light": "🔴",
    "standard": "Bỏ hoang / Trì trệ",
    "meaning": "Chỉ một dự án, một kế hoạch hoặc một món đồ bị bỏ xó, không được đụng tới trong thời gian dài.",
    "context": "Than thở về kế hoạch giảm cân, dự án làm video bị hoãn vô thời hạn.",
    "advice": "Cách ví von trực quan, tạo tiếng cười đồng cảm.",
    "status": "approved"
  },
  {
    "word": "Đi guốc trong bụng",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟡",
    "standard": "Đi guốc trong bụng",
    "meaning": "Cụm từ quen thuộc được Gen Z dùng nhiều trong chuyện tình cảm để chỉ việc nắm thóp mọi suy nghĩ của đối phương.",
    "context": "Nói chuyện với hội bạn thân khi bắt bài được hành động của crush.",
    "advice": "Rất gần gũi, vừa giữ nét truyền thống vừa mang tính hiện đại.",
    "status": "approved"
  },
  {
    "word": "Đi tìm chân lý",
    "category": "",
    "warning_light": "🟡",
    "standard": "Nghiên cứu khoa học, tìm kiếm sự thật.",
    "meaning": "Hành trình nghiên cứu, tìm tòi để chứng minh một sự thật khoa học hoặc một kiến thức đúng đắn.",
    "context": "Hôm nay cả nhóm thức đêm gõ code dự án là đang đi tìm chân lý đó bạn à",
    "advice": "Thúc đẩy niềm đam mê nghiên cứu khoa học kỹ thuật và tự học ở học sinh.",
    "status": "approved"
  },
  {
    "word": "Đi vào lòng đất",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Thất bại thảm hại",
    "meaning": "Chỉ một hành động, quyết định sai lầm gây hậu quả nực cười.",
    "context": "Pha kiến tạo của hậu vệ đội mình đúng là đi vào lòng đất.",
    "advice": "Châm biếm nhẹ nhàng lỗi lầm ngớ ngẩn của bạn bè.",
    "status": "approved"
  },
  {
    "word": "Địa lý",
    "category": "Từ lóng đồng âm",
    "warning_light": "🟡",
    "standard": "Đạo lý",
    "meaning": "Xuất phát từ trào lưu nói lái tên các môn học vi.wikipedia.org, \"bớt địa lý\" nghĩa là \"bớt đạo lý\" vi.wikipedia.org (chê ai đó hay nói lời giáo điều).",
    "context": "Bình luận dạo trên mạng xã hội khi gặp các bài viết dạy đời.",
    "advice": "Mang tính châm biếm hot trend, người lớn tuổi nghe sẽ không hiểu ý nghĩa.",
    "status": "approved"
  },
  {
    "word": "Điểm số không nói lên tất cả",
    "category": "",
    "warning_light": "🟢",
    "standard": "Kết quả thi cử chỉ phản ánh một phần.",
    "meaning": "Lời động viên khi kết quả thi cử chưa tốt, nhắc nhở rằng giá trị con người nằm ở sự nỗ lực.",
    "context": "Trượt mục tiêu thi học kỳ đạt điểm kịch trần làm tớ sụm nụ ngang, nma bff bảo điểm số không nói lên tất cả nên lại thấy được chữa lành luôn á.",
    "advice": "An ủi học sinh sau các kỳ thi, hướng các bạn đến việc học thực chất và rèn luyện đạo đức.",
    "status": "approved"
  },
  {
    "word": "Điểm tựa tinh thần",
    "category": "",
    "warning_light": "🟢",
    "standard": "Chỗ dựa tinh thần, người đồng hành.",
    "meaning": "Chỉ người luôn ở bên cạnh động viên, giúp đỡ mỗi khi mình gặp áp lực hoặc buồn bã.",
    "context": "Gặp lịch thi dồn dập áp lực quá nma gia đình luôn là điểm tựa tinh thần vững chắc giúp tớ hồi phục năng lượng cực nhanh",
    "advice": "Đề cao tình bạn chân thành, sự hỗ trợ lẫn nhau giữa các thành viên trong tập thể lớp.",
    "status": "approved"
  },
  {
    "word": "Đỉnh của chóp",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Đỉnh cao tối thượng",
    "meaning": "Ví von vị trí cao nhất trên đỉnh chóp, khen ngợi một thành tích hoặc sản phẩm đạt điểm tối đa.",
    "context": "Khen ngợi một bức tranh vẽ quá đẹp, một bài thuyết trình xuất sắc của bạn học trước lớp.",
    "advice": "Từ ca ngợi mang năng lượng tích cực, dùng cổ vũ tinh thần học tập sáng tạo rất tốt.",
    "status": "approved"
  },
  {
    "word": "Đỉnh nóc",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Đỉnh cao tối thượng",
    "meaning": "Nằm ở vị trí cao nhất trên mái nhà, chỉ sự thành công xuất sắc vượt trội, bậc nhất.",
    "context": "Đạt điểm tối đa trong kỳ thi học sinh giỏi, lập kỷ lục mới cho bản thân.",
    "advice": "Từ ca ngợi thành tích xuất sắc, dùng cổ vũ tạo động lực bứt phá trong học tập.",
    "status": "approved"
  },
  {
    "word": "Đỉnh nóc, kịch trần, bay phấp phới",
    "category": "",
    "warning_light": "🟢",
    "standard": "Tuyệt vời nhất, vui mừng khôn xiết.",
    "meaning": "Trạng thái vui sướng, phấn khích tột độ hoặc khen ngợi điều gì đó quá tuyệt vời [1, 2].",
    "context": "",
    "advice": "Dùng trong không khí lễ hội, văn nghệ trường học; tránh dùng trong giờ học chính khóa [1].",
    "status": "approved"
  },
  {
    "word": "Đỏ mắt",
    "category": "Từ dùng sai nghĩa cố ý",
    "warning_light": "🟡",
    "standard": "Tìm kiếm vất vả",
    "meaning": "Tìm kiếm một món đồ hoặc một thông tin vô cùng khó khăn và tốn sức.",
    "context": "Tìm khắp các hiệu sách đỏ mắt mới thấy cuốn tài liệu này.",
    "advice": "Mô tả sự kiên trì khi thực hiện công việc nghiên cứu.",
    "status": "approved"
  },
  {
    "word": "Đổ vỡ niềm tin",
    "category": "",
    "warning_light": "🟢",
    "standard": "Mất đi sự tin tưởng.",
    "meaning": "Cảm giác hụt hẫng khi một người bạn không giữ đúng lời hứa hoặc có hành vi gian dối.",
    "context": "Né thành phần thảo mai đó ra đi bbi ơi, tin tưởng cho cố rồi nhận lại sự đổ vỡ niềm tin áp lực lắm",
    "advice": "Giáo dục về chữ tín; nhắc nhở học sinh luôn thành thật trong lời nói và hành động.",
    "status": "approved"
  },
  {
    "word": "Độc lạ Bình Dương",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Hiện tượng vô cùng kỳ lạ, độc đáo.",
    "meaning": "Diễn tả những hiện tượng kỳ lạ, quái dị, hiếm thấy xảy ra trong đời sống thường ngày.",
    "context": "",
    "advice": "Khuyến khích cái nhìn hài hước về cuộc sống, nhưng tránh dùng để kỳ thị vùng miền.",
    "status": "approved"
  },
  {
    "word": "Độc thân vui tính",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Chưa có người yêu",
    "meaning": "Trạng thái một mình nhưng luôn lạc quan, yêu đời và tự do.",
    "context": "Hội độc thân vui tính hôm nay rủ nhau đi ăn kem.",
    "advice": "Khẳng định tinh thần vui vẻ dù chưa có cặp đôi.",
    "status": "approved"
  },
  {
    "word": "Đổi giọng hát lấy đôi chân hả",
    "category": "Ẩn dụ châm biếm vui",
    "warning_light": "🟡",
    "standard": "Sao đột nhiên im lặng thế?",
    "meaning": "Câu hỏi trêu chọc một người vốn dĩ hoạt ngôn, nói nhiều nhưng hôm nay bỗng dưng im lặng, không nói lời nào hoặc lười phát biểu trong nhóm.",
    "context": "Dùng khi trêu đùa sự im lặng bất thường của bạn bè. Ví dụ: \"Vào group chat bff mà im re vậy bbi, đổi giọng hát lấy đôi chân hả?\"",
    "advice": "Sắc thái trêu chọc nhẹ nhàng, lành tính với bạn bè. Tuyệt đối không dùng khi trả lời thầy cô hoặc bố mẹ vì sẽ vi phạm quy tắc kính ngữ và gây hoang mang.",
    "status": "approved"
  },
  {
    "word": "Đồng lòng tát biển Đông",
    "category": "",
    "warning_light": "🟢",
    "standard": "Thuận vợ thuận chồng tát biển Đông cũng cạn.",
    "meaning": "Sức mạnh của sự đoàn kết, khi cả tập thể cùng hướng về một mục tiêu thì việc gì cũng làm được.",
    "context": "Chỉ còn 1 ngày gõ báo cáo nma cả nhóm đồng lòng tát biển Đông là giật giải Nhất liền.",
    "advice": "",
    "status": ""
  },
  {
    "word": "",
    "category": "Kêu gọi sự chung tay, đoàn kết của tất cả học sinh để xây dựng tập thể lớp vững mạnh.",
    "warning_light": "approved",
    "standard": "",
    "meaning": "",
    "context": "",
    "advice": "",
    "status": ""
  },
  {
    "word": "Đơ luôn",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟡",
    "standard": "Sững sờ, đứng hình",
    "meaning": "Mượn hình ảnh máy tính bị treo máy (đơ) để chỉ sự ngỡ ngàng, đứng hình của con người.",
    "context": "Bị gọi tên lên bảng kiểm tra bài cũ bất ngờ khi chưa kịp chuẩn bị bài.",
    "advice": "Từ miêu tả phản ứng tâm lý đứng hình tạm thời trước tình huống đột xuất.",
    "status": "approved"
  },
  {
    "word": "Đời không như mơ",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Thực tế phũ phàng, hụt hẫng",
    "meaning": "Lời tự thán khi thực tế diễn ra trái ngược và phũ phàng hơn so với kỳ vọng, kế hoạch ban đầu.",
    "context": "Dự định dậy sớm học bài nhưng thực tế ngủ quên đến tận giờ vào lớp học.",
    "advice": "Câu nói tự trào hóm hỉnh giúp giảm bớt sự hụt hẫng trước các sự cố nhỏ hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Đu / Đu idol",
    "category": "Từ lóng hành động",
    "warning_light": "🔴",
    "standard": "Hâm mộ cuồng nhiệt",
    "meaning": "Hành động theo dõi, ủng hộ, mua album hoặc đi xem concert của thần tượng một cách hết mình.",
    "context": "Kể chuyện săn vé ca nhạc, mua đồ dùng giống với người nổi tiếng.",
    "advice": "Thuộc văn hóa fandom, rất quen thuộc với những người yêu âm nhạc, phim ảnh.",
    "status": "approved"
  },
  {
    "word": "Đùa à",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Không thể tin nổi",
    "meaning": "Câu hỏi bộc lộ sự bất ngờ pha chút nghi ngờ, cho rằng thông tin đối phương nói chỉ là một trò đùa.",
    "context": "Bạn học thông báo hôm nay lớp được nghỉ tiết thể dục nhưng thực tế thời tiết rất đẹp.",
    "advice": "Dùng kiểm chứng thông tin vui vẻ giữa bạn bè, tránh dùng với thái độ gắt gao gây mất lòng.",
    "status": "approved"
  },
  {
    "word": "Đua xe",
    "category": "Từ lóng mạng xã hội",
    "warning_light": "🔴",
    "standard": "Bình luận nhanh",
    "meaning": "Hành động nhanh chóng vào bình luận đầu tiên dưới bài đăng của người nổi tiếng.",
    "context": "Idol vừa đăng bài là cả nhóm vào đua xe lấy top liền.",
    "advice": "Mô tả lối sống và thói quen giải trí trên không gian mạng.",
    "status": "approved"
  },
  {
    "word": "Đúng là cái đồ vô tri",
    "category": "",
    "warning_light": "🟡",
    "standard": "Bạn thật ngây ngô, vô tư.",
    "meaning": "Câu mắng yêu hoặc nhận xét về hành động ngây ngô, ngốc nghếch một cách dễ thương của ai đó.",
    "context": "sáng nay đi học đem nhầm thời khóa biểu hôm qua, đúng là cái đồ vô tri.",
    "advice": "Tạo không khí vui vẻ, giảm áp lực khi bạn bè lỡ làm sai những việc nhỏ nhặt.",
    "status": "approved"
  },
  {
    "word": "Đừng có mà đánh tráo",
    "category": "",
    "warning_light": "🟡",
    "standard": "Đừng có ngụy biện, lấp liếm lỗi sai.",
    "meaning": "Lời nhắc nhở khi phát hiện đối phương đang cố tình làm lệch lạc bản chất vấn đề để bao biện.",
    "context": "Cậu lười không làm xong bảo do bận đi pickleball giải tỏa áp lực, đừng có mà đánh tráo khái niệm để ngụy biện nhen",
    "advice": "Giáo dục tính trung thực, dũng cảm nhận lỗi và sửa sai thay vì tìm lý do trốn tránh.",
    "status": "approved"
  },
  {
    "word": "Đừng có mà mơ mộng",
    "category": "",
    "warning_light": "🟡",
    "standard": "Hãy thực tế lên, đừng ảo tưởng.",
    "meaning": "Lời nhắc nhở ai đó cần tỉnh táo, nhìn nhận thực tế thay vì suy nghĩ viển vông, hão huyền.",
    "context": "Sơ hở là đòi anh nhà bên rước về dinh giống phim ngôn tình, tỉnh táo lại đi, đừng có mà mơ mộng thế",
    "advice": "Định hướng học sinh đặt mục tiêu học tập phù hợp với năng lực thực tế của bản thân.",
    "status": "approved"
  },
  {
    "word": "Đừng đùa",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Hãy nghiêm túc, không thể xem thường",
    "meaning": "Khẳng định tính chất nghiêm túc, quan trọng của một sự việc, không được phép lơ là.",
    "context": "Nhắc nhở bạn học rằng kỳ thi học kỳ sắp tới cực kỳ khó, đừng đùa giỡn chủ quan.",
    "advice": "Lời nhắc nhở có trọng lượng, giúp thúc đẩy tinh thần nghiêm túc, tập trung của đồng đội.",
    "status": "approved"
  },
  {
    "word": "Đứng mũi chịu sào",
    "category": "",
    "warning_light": "🟢",
    "standard": "Chịu trách nhiệm chính, làm thủ lĩnh.",
    "meaning": "Tinh thần dũng cảm, sẵn sàng đứng ra nhận trách nhiệm và dẫn dắt tập thể khi gặp khó khăn.",
    "context": "Đi học muộn cả đám nma sơ hở là đẩy tớ lên đứng mũi chịu sào giải trình với cô, đúng là hội bạn thân cảm lạnh",
    "advice": "Rèn luyện năng lực lãnh đạo, tinh thần trách nhiệm cho ban cán sự lớp.",
    "status": "approved"
  },
  {
    "word": "Edit",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Chỉnh sửa video/hình ảnh",
    "meaning": "Hành vi hậu kỳ cắt ghép, thêm hiệu ứng âm thanh cho sản phẩm truyền thông bằng máy tính.",
    "context": "Thảo luận nhóm thực hiện bài tập clip, chỉnh sửa hình ảnh hoạt động Đoàn trường.",
    "advice": "Từ ngữ chuẩn công nghệ, được sử dụng bình thường trong đời sống học đường và công việc.",
    "status": "approved"
  },
  {
    "word": "Em gái mưa",
    "category": "Từ lóng trào lưu",
    "warning_light": "🔴",
    "standard": "Người em hờ",
    "meaning": "Xuất phát từ tên một bài hát, chỉ mối quan hệ mập mờ dưới danh nghĩa \"anh trai - em gái\" nhưng thực chất là né tránh tỏ tình.",
    "context": "Buôn chuyện drama tình cảm, nhận xét về mối quan hệ của một cặp đôi.",
    "advice": "Sắc thái mang tính mỉa mai nhẹ, cần cẩn trọng khi dùng cho người thật ngoài đời.",
    "status": "approved"
  },
  {
    "word": "Ét ô ét",
    "category": "Từ phát âm biến điệu",
    "warning_light": "🔴",
    "standard": "Cứu tôi với / Khẩn cấp",
    "meaning": "Cách đọc thuần Việt của ký hiệu cứu hộ SOS, dùng kêu cứu hài hước.",
    "context": "Phát hiện thầy giám thị đang đi tới hướng này, ét ô ét!",
    "advice": "Tuyệt đối không lạm dụng trong tình huống nguy cấp thực tế.",
    "status": "approved"
  },
  {
    "word": "Ew",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Eo ơi / Kinh quá / Chê",
    "meaning": "Biểu cảm thể hiện sự chê bai, rùng mình hoặc không thích một hành động, món ăn hóm hỉnh.",
    "context": "Đi ăn mà nhìn thấy quán mất vệ sinh là thốt lên ew liền.",
    "advice": "Dùng bày tỏ cảm xúc cá nhân đời thường. Tránh lạm dụng để miệt thị ngoại hình (body shaming) hoặc xúc phạm người khác trên mạng.",
    "status": "approved"
  },
  {
    "word": "Ê nha",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🔴",
    "standard": "Này nhé, cảnh báo nhé",
    "meaning": "Từ cảm thán dùng để ngắt lời hoặc cảnh báo đối phương không được đùa quá trớn.",
    "context": "Nhắc nhở bạn bè khi họ bắt đầu trêu chọc quá đà, đụng chạm cá nhân.",
    "advice": "Dòng từ cảm thán giúp đặt giới hạn vui vẻ, văn minh trong giao tiếp bạn bè.",
    "status": "approved"
  },
  {
    "word": "Ê-kíp cây nhà lá vườn",
    "category": "Từ lóng đời sống",
    "warning_light": "🟡",
    "standard": "Nhóm tự phát",
    "meaning": "Chỉ một nhóm bạn bè tự rủ nhau làm phim, chụp ảnh hoặc tổ chức sự kiện bằng thiết bị có sẵn, không chuyên nghiệp.",
    "context": "Nói về các dự án bài tập trên trường hoặc video TikTok tự làm với bạn bè.",
    "advice": "Mang tính chất vui vẻ, tự hào về tinh thần tự lực cánh sinh.",
    "status": "approved"
  },
  {
    "word": "Fact check",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Xác minh sự thật",
    "meaning": "Hành động kiểm tra lại tính chính xác của một thông tin, một lời đồn hoặc một phát ngôn trước khi tin tưởng.",
    "context": "Đọc tin tức trên mạng xã hội, khi nghi ngờ một vụ bóc phốt là giả mạo.",
    "advice": "Thể hiện tư duy tỉnh táo và văn minh của người trẻ trên không gian số.",
    "status": "approved"
  },
  {
    "word": "Fail toàn tập",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🔴",
    "standard": "Thất bại hoàn toàn",
    "meaning": "Kế hoạch hoặc hành động bị hỏng bét hoàn toàn từ đầu đến cuối, không vớt vát được gì.",
    "context": "Nói về một buổi thi hỏng hoặc một món ăn tự nấu thử nghiệm bị cháy.",
    "advice": "Dùng hóm hỉnh khi tự trào phúng bản thân, không dùng làm văn chính luận.",
    "status": "approved"
  },
  {
    "word": "Fake / Fake lòi",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Quá giả tạo",
    "meaning": "Chỉ những món đồ hàng nhái, hoặc những lời nói, hành động giả dối một cách lộ liễu, không thể tin nổi.",
    "context": "Nhận xét về một món đồ thời trang hoặc bóc trần một câu chuyện bịa đặt trên mạng.",
    "advice": "Rất phổ biến, mang tính khẳng định mạnh mẽ để cảnh báo người khác.",
    "status": "approved"
  },
  {
    "word": "Fangirl / Fanboy",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Người hâm mộ",
    "meaning": "Chỉ những bạn trẻ (nam hoặc nữ) say mê, cuồng nhiệt theo dõi và ủng hộ một nghệ sĩ, nhóm nhạc hoặc bộ phim.",
    "context": "Nói về sở thích cá nhân, văn hóa thần tượng (đu idol).",
    "advice": "Từ ngữ văn minh, rất phổ biến trong giới yêu thích âm nhạc và phim ảnh.",
    "status": "approved"
  },
  {
    "word": "Feedback",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Đánh giá / Phản hồi",
    "meaning": "Ý kiến nhận xét, phản hồi của khách hàng về sản phẩm hoặc của sếp/thầy cô về bài tập của mình.",
    "context": "Mua hàng online, nhận xét sau một buổi thuyết trình hoặc làm việc nhóm.",
    "advice": "Đã trở thành thuật ngữ quen thuộc trong cả công việc lẫn đời sống hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Flappy",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Hụt hẫng",
    "meaning": "Cảm giác tụt cảm xúc, thất vọng bất ngờ khi kỳ vọng sụp đổ.",
    "context": "Nghe tin hủy buổi biểu diễn mà thấy flappy ngang.",
    "advice": "Dùng trong không gian tán gẫu tâm trạng đời thường.",
    "status": "approved"
  },
  {
    "word": "Flex",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Khoe khoang",
    "meaning": "Hành động khoe khoang thành tích, sự giàu có một cách cố ý.",
    "context": "Nó lại bắt đầu flex cái học bổng toàn phần rồi kìa.",
    "advice": "Nên dùng hài hước với bạn bè, tránh dùng khi trang trọng.",
    "status": "approved"
  },
  {
    "word": "Flex gia thế",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Khoe khoang gia đình khủng",
    "meaning": "Hành động khéo léo để lộ hoàn cảnh gia đình giàu có hoặc có địa vị lớn.",
    "context": "Nó chụp góc phòng nhưng lộ gia phả toàn người làm lớn để flex gia thế.",
    "advice": "Nhận xét vui về các màn khoe hoàn cảnh gia đình trên mạng.",
    "status": "approved"
  },
  {
    "word": "Flex hoa hậu",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Khoe khoang đẳng cấp cao",
    "meaning": "Hành động khoe thành tích ở quy mô lớn, hoành tráng khiến ai cũng phải trầm trồ.",
    "context": "Đạt giải nhất quốc gia xong nó lên mạng flex hoa hậu suốt một tuần.",
    "advice": "Nhận xét vui vẻ về những màn khoe thành tích cực khủng của bạn bè.",
    "status": "approved"
  },
  {
    "word": "Flex học bá",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Khoe thành tích học tập",
    "meaning": "Hành động khoe điểm số, bằng khen hoặc học bổng để thể hiện năng lực.",
    "context": "Nó lại đăng ảnh bảng điểm toàn 10 để flex học bá kìa.",
    "advice": "Dùng nhận xét vui về các màn khoe thành tích học tập khủng.",
    "status": "approved"
  },
  {
    "word": "Flex ngầm",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Khoe khoang kín đáo",
    "meaning": "Hành động cố tình để lộ thành tích khủng một cách tự nhiên như vô ý.",
    "context": "Chụp ảnh bàn học nhưng cố tình để lộ chiếc điện thoại đời mới là flex ngầm.",
    "advice": "Nhận xét vui vẻ về chiêu trò khoe khẽo trên mạng xã hội.",
    "status": "approved"
  },
  {
    "word": "Flex tinh tế",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Khoe khéo léo",
    "meaning": "Khoe khoang ưu điểm ẩn giấu dưới vỏ bọc khiêm tốn vô tình.",
    "context": "Khoe ảnh đồ ăn nhưng lộ chìa khóa xe sang là flex tinh tế.",
    "advice": "Dùng nhận xét vui vẻ, tránh lạm dụng gây ác cảm.",
    "status": "approved"
  },
  {
    "word": "Flexing",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Đang khoe khoang",
    "meaning": "Dạng động từ thêm -ing của từ Flex, chỉ trạng thái một người đang liên tục thể hiện ưu thế cá nhân.",
    "context": "Nhìn nó ngồi flexing chiếc xe máy mới mua kìa.",
    "advice": "Tránh dùng phê phán gay gắt, dùng nhận xét vui vẻ mối quan hệ thân thiết.",
    "status": "approved"
  },
  {
    "word": "Flop",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🔴",
    "standard": "Thất bại, chìm nghỉm",
    "meaning": "Sự việc hoặc sản phẩm bị người xem ngó lơ, không đạt được lượng tương tác như mong đợi.",
    "context": "Đánh giá một sản phẩm nghệ thuật mới hoặc bài đăng bị ít lượt yêu thích trên mạng.",
    "advice": "Dùng hóm hỉnh khi nói chuyện phiếm, tránh dùng trong các bài phát biểu trang trọng.",
    "status": "approved"
  },
  {
    "word": "Fomo",
    "category": "Từ mượn tâm lý số",
    "warning_light": "🟡",
    "standard": "Hội chứng sợ bỏ lỡ, sợ tụt hậu",
    "meaning": "Viết tắt của \"Fear Of Missing Out\". Trạng thái tâm lý lo lắng, bất an rằng bản thân sẽ bỏ lỡ các xu hướng, thông tin hot hoặc những trải nghiệm thú vị mà bạn bè xung quanh đang tham gi",
    "context": "Hộp ký ức mở ra thấy đợt thi học kỳ ai cũng mua tài liệu này làm tớ bị fomo theo",
    "advice": "Thuật ngữ mang sắc thái tâm lý bối cảnh mạng xã hội. Học sinh nên hạn chế dùng suồng sã với người lớn để tránh gây mờ nghĩa đứt gãy thông tin; cần tự nhận diện để điều tiết hành vi, tránh bị cuốn theo trào lưu tiêu cực.",
    "status": "approved"
  },
  {
    "word": "Flop nặng",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Thất bại thảm hại",
    "meaning": "Trạng thái mất tương tác, sụt giảm danh tiếng hoặc doanh số một cách nghiêm trọng.",
    "context": "Bài đăng cả ngày được có hai lượt thích, đúng là flop nặng.",
    "advice": "Dùng than thở vui về tương tác mạng xã hội cá nhân.",
    "status": "approved"
  },
  {
    "word": "Flop tim",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Đau lòng hụt hẫng",
    "meaning": "Cảm giác hụt hẫng khi người mình thích không phản hồi tình cảm.",
    "context": "Nhắn tin mà người ta chỉ xem không rep, thấy flop tim ghê.",
    "advice": "Tâm sự chuyện tình cảm lứa tuổi học trò hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Flop tình",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🔴",
    "standard": "Thất bại trong tình yêu",
    "meaning": "Chuyện tình cảm đơn phương bị từ chối hoặc mối tình bị đổ vỡ, không thành công.",
    "context": "Tâm sự buồn với bạn bè khi lời tỏ tình không được đối phương chấp nhận.",
    "advice": "Dùng an ủi, động viên bạn bè vượt qua nỗi buồn để tập trung học tập.",
    "status": "approved"
  },
  {
    "word": "Free size",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Kích cỡ tự do",
    "meaning": "Chỉ loại quần áo rộng rãi, không phân chia size, ai mặc cũng vừa (được Gen Z rất chuộng vì phong cách thoải mái).",
    "context": "Đi mua sắm quần áo, tư vấn trang phục cho bạn bè.",
    "advice": "Từ ngữ phổ thông trong ngành thời trang giới trẻ.",
    "status": "approved"
  },
  {
    "word": "G r",
    "category": "Từ viết tắt",
    "warning_light": "🟢",
    "standard": "Bảo trọng",
    "meaning": "Viết tắt của từ 'G giữ r gìn' (Giữ gìn sức khỏe, bảo trọng).",
    "context": "Chúc cậu lên đường may mắn, g r nhé!",
    "advice": "Lời chúc ngắn gọn, tình cảm trên tin nhắn mạng xã hội.",
    "status": "approved"
  },
  {
    "word": "Gà công nghiệp",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Thiếu kỹ năng sống",
    "meaning": "Chỉ những học sinh chỉ biết học, ngơ ngác và thiếu kinh nghiệm thực tế đời sống.",
    "context": "Đi cắm trại mà không biết dựng lều đúng là gà công nghiệp.",
    "advice": "Nhắc nhở bạn bè cần rèn luyện thêm kỹ năng tự lập.",
    "status": "approved"
  },
  {
    "word": "Gà mờ",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Người chưa có kinh nghiệm",
    "meaning": "Ví như con gà ban đêm mắt bị mờ, chỉ người mới bắt đầu tập tành làm một lĩnh vực nào đó.",
    "context": "Học sinh mới ngày đầu làm quen với các câu lệnh lập trình giao diện website trực tuyến.",
    "advice": "Dùng thể hiện sự khiêm tốn của bản thân để chủ động học hỏi thêm kiến thức từ người đi trước.",
    "status": "approved"
  },
  {
    "word": "Gác kiếm",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟡",
    "standard": "Giải nghệ / Từ bỏ",
    "meaning": "Hành động quyết định dừng chơi một tựa game, rút lui khỏi một hội nhóm hoặc ngừng làm một việc gì đó.",
    "context": "Khi quyết định tập trung học thi (gác kiếm trò chơi), nghỉ làm một công việc cũ.",
    "advice": "Cách ví von hài hước, tạo cảm giác như một hiệp sĩ quy ẩn giang hồ.",
    "status": "approved"
  },
  {
    "word": "Game over",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟡",
    "standard": "Trò chơi kết thúc, thất bại",
    "meaning": "Diễn tả trạng thái mọi chuyện đã hạ màn, không còn cơ hội để thay đổi hoặc cứu vãn.",
    "context": "Nói vui về việc làm hỏng một kế hoạch đi chơi hoặc một bài kiểm tra không như ý.",
    "advice": "Dùng hóm hỉnh khi tự trào vui vẻ, không đưa vào văn bản viết chính luận, đơn từ.",
    "status": "approved"
  },
  {
    "word": "Gánh team",
    "category": "Từ mượn thuật ngữ game",
    "warning_light": "🟢",
    "standard": "Nỗ lực cứu tập thể",
    "meaning": "Một mình gánh vác toàn bộ công việc nặng nhất để cứu cả nhóm.",
    "context": "Bài thuyết trình này nhờ có cậu làm chính gánh team cứu cả đội.",
    "advice": "Ca ngợi tinh thần trách nhiệm cao của thành viên trong nhóm.",
    "status": "approved"
  },
  {
    "word": "Gánh team/Gánh tim",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Trụ cột gánh vác cả đội",
    "meaning": "Hành vi một thành viên xuất sắc nỗ lực hết mình để giúp cả nhóm đạt kết quả cao trong công việc.",
    "context": "Bạn nhóm trưởng hoàn thành xuất sắc phần nội dung khó nhất để cứu điểm cho bài tập lớn.",
    "advice": "Tuyên dương tinh thần trách nhiệm cá nhân, năng lực gánh vác tập thể học đường.",
    "status": "approved"
  },
  {
    "word": "Gạo cội",
    "category": "Từ lóng sắc thái",
    "warning_light": "🟡",
    "standard": "Người có kinh nghiệm",
    "meaning": "Được Gen Z dùng lại với nghĩa hài hước để chỉ những đứa bạn có \"thâm niên\" trong một việc vô tri nào đó (Ví dụ: gạo cội trong làng đi muộn).",
    "context": "Trêu chọc hoặc phong danh hiệu vui cho bạn thân trong nhóm.",
    "advice": "Mang tính chất trêu đùa đem lại tiếng cười, không dùng để hạ thấp người khác.",
    "status": "approved"
  },
  {
    "word": "Gào thét trong vô vọng",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Bất lực, không thể cứu vãn.",
    "meaning": "Diễn tả sự bất lực tột cùng trước một hoàn cảnh khó khăn mà không ai có thể giúp đỡ.",
    "context": "Đang gõ hỏa tốc bài thuyết trình thì máy tính sập nguồn chưa kịp lưu, tớ chỉ biết gào thét trong vô vọng thôi hà.",
    "advice": "Nhắc nhở học sinh cần lên tiếng tìm sự trợ giúp từ thầy cô sớm, tránh để dồn ứ áp lực.",
    "status": "approved"
  },
  {
    "word": "Gạt phăng mọi thứ",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Bỏ qua mọi trở ngại, kiên định.",
    "meaning": "Quyết tâm loại bỏ mọi rào cản, khó khăn hoặc những ý kiến tiêu cực để tập trung làm việc.",
    "context": "Đến tuần thi học kỳ rồi là tớ gạt phăng mọi thứ cám dỗ trên mạng xã hội để bật chế độ cày bài kịch trần luôn á bbi",
    "advice": "Giáo dục tinh thần vượt khó, tập trung cao độ vào mục tiêu học tập đã đề ra.",
    "status": "approved"
  },
  {
    "word": "GATO",
    "category": "Từ viết tắt",
    "warning_light": "🟢",
    "standard": "Ghen tị / Đố kỵ",
    "meaning": "Viết tắt của 'Ghen ăn tức ở', chỉ tâm lý đố kỵ thành công khác.",
    "context": "Thấy người ta được giải lại nói xấu, đồ GATO.",
    "advice": "Tránh dùng với giọng xúc phạm, chỉ dùng trêu đùa.",
    "status": "approved"
  },
  {
    "word": "Gato nặng",
    "category": "Từ viết tắt nâng cao",
    "warning_light": "🟡",
    "standard": "Ghen tị trầm trọng",
    "meaning": "Trạng thái đố kỵ, khó chịu ở mức độ cao trước sự may mắn của người khác.",
    "context": "Thấy người ta có đồ mới là quay sang hậm hực, đúng là dính gato nặng.",
    "advice": "Nhắc nhở đối phương cần bao dung và tập trung vào bản thân hơn.",
    "status": "approved"
  },
  {
    "word": "Gắt",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🔴",
    "standard": "Quyết liệt, không khoan nhượng",
    "meaning": "Chỉ thái độ làm việc quyết đoán hoặc lập luận vô cùng mạnh mẽ, triệt để, sắc bén.",
    "context": "Lối chơi bóng áp sát quyết liệt để giành chiến thắng kịch tính trong trận đấu thể thao.",
    "advice": "Dùng ca ngợi tinh thần chiến đấu nhiệt huyết hoặc tư duy sắc sảo trong tranh luận.",
    "status": "approved"
  },
  {
    "word": "Gắt gao",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🔴",
    "standard": "Vô cùng quyết liệt, dữ dội",
    "meaning": "Mức độ xử lý vấn đề hoặc đối đáp đạt tới độ mạnh mẽ, nghiêm khắc tối đa, không khoan nhượng.",
    "context": "Sự kiểm tra nghiêm ngặt của thầy cô giám thị trong phòng thi học sinh giỏi cấp tỉnh.",
    "advice": "Từ ngữ chuẩn mực, miêu tả tính chất nghiêm khắc của quy trình quản lý học đường.",
    "status": "approved"
  },
  {
    "word": "Gắt quá",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🔴",
    "standard": "Quá dữ dội, nghiêm khắc",
    "meaning": "Chỉ hành vi đối đáp hoặc xử lý vấn đề vô cùng mạnh mẽ, triệt để và không nhượng bộ.",
    "context": "Một câu trả lời phản biện sắc bén, hoặc lối chơi thể thao áp sát quyết liệt.",
    "advice": "Dùng ca ngợi sự cá tính, sắc sảo trong tranh luận, tránh dùng làm tăng mâu thuẫn.",
    "status": "approved"
  },
  {
    "word": "Gật gù",
    "category": "Từ dùng sai nghĩa cố ý",
    "warning_light": "🟡",
    "standard": "Đồng ý hoàn toàn",
    "meaning": "Hành động tán thành, đồng tình tuyệt đối với ý kiến của bạn.",
    "context": "Nghe kế hoạch đi chơi xong cả lớp đứa nào cũng gật gù.",
    "advice": "Thể hiện sự đồng thuận nhanh chóng trong tập thể.",
    "status": "approved"
  },
  {
    "word": "Gen Z chuẩn bài",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟢",
    "standard": "Phong cách thế hệ trẻ mẫu mực",
    "meaning": "Khen ngợi một bạn trẻ có lối sống, tư duy nhạy bén công nghệ và ứng xử vô cùng thông minh, hiện đại.",
    "context": "Một bạn học vừa học giỏi, vừa tự tay thiết kế được website từ điển trực tuyến xịn mịn.",
    "advice": "Lời khen ngợi có tính cổ vũ lớn, ca ngợi năng lực sáng tạo đổi mới của thế hệ trẻ học đường.",
    "status": "approved"
  },
  {
    "word": "Gét gô",
    "category": "Từ phát âm biến điệu",
    "warning_light": "🟡",
    "standard": "Đi nào / Làm thôi",
    "meaning": "Cách đọc sai cố ý của 'Let's go', thể hiện quyết tâm làm việc khó.",
    "context": "Thức đêm ôn bài quyết tâm đạt điểm 10, gét gô!",
    "advice": "Tạo không khí vui tươi, kích thích tinh thần đồng đội.",
    "status": "approved"
  },
  {
    "word": "Ghé giùm",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🔴",
    "standard": "Hãy tránh xa",
    "meaning": "Cách nói mỉa mai, yêu cầu ai đó bớt làm màu hoặc tránh ra.",
    "context": "Tính tình ích kỷ như vậy thì xin ghé giùm cho nước trong.",
    "advice": "Bày tỏ thái độ từ chối khéo léo mối quan hệ độc hại.",
    "status": "approved"
  },
  {
    "word": "Ghost / Ghosting",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Biến mất đột ngột",
    "meaning": "Hành động đột ngột cắt đứt mọi liên lạc, không trả lời tin nhắn, biến mất như một \"bóng ma\" mà không có lý do.",
    "context": "Tâm sự chuyện tình cảm bị đối phương ngó lơ, hoặc bạn làm việc nhóm đột ngột biến mất.",
    "advice": "Mang sắc thái tiêu cực, dùng để phê phán hành vi ứng xử thiếu trách nhiệm.",
    "status": "approved"
  },
  {
    "word": "Gia vị cuộc sống",
    "category": "Cụm từ xu hướng",
    "warning_light": "🟡",
    "standard": "Điều thú vị",
    "meaning": "Chỉ những tình huống bất ngờ, những drama nhỏ hoặc những trò đùa giúp ngày trôi qua bớt tẻ nhạt.",
    "context": "Kể về một sự cố hài hước xảy ra trong ngày đi học hoặc đi làm.",
    "advice": "Rất tích cực, thể hiện góc nhìn lạc quan trước các rắc rối nhỏ.",
    "status": "approved"
  },
  {
    "word": "Giảm sức mạnh con tướng này giúp em",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🔴",
    "standard": "Bạn ấy quá tài năng và giỏi giang.",
    "meaning": "Khen ngợi một người quá toàn diện, xuất chúng trong học tập hoặc đời sống.",
    "context": "Bạn tớ kiểm tra môn nào 10 điểm, ai đó giải cứu bối cảnh, giảm sức mạnh con tướng này với chứ áp lực đồng trang lứa quá!",
    "advice": "Thừa nhận năng lực cá nhân, thúc đẩy tinh thần thi đua học tốt trong lớp.",
    "status": "approved"
  },
  {
    "word": "Gieo hạt mầm tốt",
    "category": "",
    "warning_light": "🟡",
    "standard": "Làm nhiều việc thiện, việc tốt.",
    "meaning": "Thực hiện những hành động nhỏ tử tế mỗi ngày để xây dựng một môi trường sống đẹp hơn.",
    "context": "Xây dựng web từ điển giải mã bối cảnh sư phạm này chính là cách nhóm mình gieo hạt mầm tốt để định hướng mng giao tiếp văn minh.",
    "advice": "Phong trào \"Nói lời hay, làm việc tốt\" trong nhà trường để lan tỏa sự nhân văn.",
    "status": "approved"
  },
  {
    "word": "Gieo quẻ đầu năm",
    "category": "",
    "warning_light": "🟡",
    "standard": "Dự đoán tương lai, cầu may mắn.",
    "meaning": "Hành động dự đoán vui về tương lai, kết quả thi cử hoặc may mắn trong cuộc sống.",
    "context": "Bốc thăm chủ đề bài tập lớn môn Sử mà trúng ngay phần lịch sử cổ, quả gieo quẻ đầu năm này của nhóm mình tâm linh quá mng ơi.",
    "advice": "Là hoạt động giải trí vui vẻ; cần tránh sa đà vào mê tín dị đoan làm ảnh hưởng học tập.",
    "status": "approved"
  },
  {
    "word": "Giữ vững phong độ",
    "category": "",
    "warning_light": "🟢",
    "standard": "Duy trì thành tích xuất sắc ổn định.",
    "meaning": "Lời khen và động viên một cá nhân duy trì kết quả học tập tốt một cách ổn định, lâu dài.",
    "context": "Giai đoạn gõ code làm web từ điển này cả nhóm làm mướt rượt luôn, tụi mình ráng giữ vững phong độ gánh deadline này ra hội đồng thi nhen mng.",
    "advice": "Khích lệ học sinh không chủ quan sau khi đạt điểm cao, tiếp tục phấn đấu ở kỳ sau.",
    "status": "approved"
  },
  {
    "word": "Glow up",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Lột xác / Đẹp lên",
    "meaning": "Sự thay đổi ngoại hình, phong cách theo hướng tích cực, đẹp lên.",
    "context": "Cú glow up sau khi niềng răng của bạn ấy thật đỉnh.",
    "advice": "Dùng khen ngợi động viên nỗ lực của người khác.",
    "status": "approved"
  },
  {
    "word": "Gọi (ai đó) bằng số điện thoại",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Coi người khác là tổng đài",
    "meaning": "Chỉ hành vi liên tục làm phiền, réo gọi đối phương giải quyết mọi việc cho mình.",
    "context": "Than vãn về việc bị bạn học nhắn tin hỏi bài liên tục suốt đêm.",
    "advice": "Dùng trêu đùa vui vẻ về sự phiền toái hóm hỉnh giữa bạn bè thân thiết.",
    "status": "approved"
  },
  {
    "word": "Google dịch",
    "category": "Từ lóng ví von",
    "warning_light": "🟡",
    "standard": "Nói chuyện ngô nghê",
    "meaning": "Mỉa mai cách nói chuyện hoặc dịch thuật thô cứng, ngớ ngẩn, đọc lên nghe không tự nhiên như văn bản dịch máy.",
    "context": "Nhận xét một bài thuyết trình tiếng Anh đọc vẹt, hoặc một bộ phim dịch phụ đề lỗi.",
    "advice": "Tránh dùng để chê bai trực diện năng lực của người khác khi họ đang cố gắng.",
    "status": "approved"
  },
  {
    "word": "Green flag",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Tính cách tốt",
    "meaning": "Dấu hiệu cho thấy một người có tính cách lành mạnh, đáng tin cậy.",
    "context": "Biết lắng nghe và tôn trọng là green flag lớn.",
    "advice": "Dùng đánh giá tích cực về một đối tượng giao tiếp.",
    "status": "approved"
  },
  {
    "word": "Hài vãi",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🔴",
    "standard": "Cực kỳ buồn cười",
    "meaning": "Từ cảm thán thể hiện sự thích thú tột độ trước một trò đùa hoặc một câu chuyện vui nhộn.",
    "context": "Xem một tiểu phẩm hài đặc sắc hoặc nghe bạn bè kể chuyện tiếu lâm.",
    "advice": "Từ bộc lộ cảm xúc bình dân đời thường, trong văn viết nên đổi thành từ \"hài hước\".",
    "status": "approved"
  },
  {
    "word": "Hảo / Hảo hán",
    "category": "Từ lóng thuần Việt",
    "warning_light": "🟡",
    "standard": "Rất tốt / Hay lắm",
    "meaning": "Xuất phát từ phim cổ trang Trung Quốc, dùng để cảm thán, khen ngợi (hoặc mỉa mai) một hành động quá gan dạ, liều lĩnh.",
    "context": "Bình luận về một hành động dám nói thẳng của bạn bè, hoặc một clip troll trên mạng.",
    "advice": "Thường dùng với nghĩa hài hước, trêu đùa là chính.",
    "status": "approved"
  },
  {
    "word": "Hào khí học đường",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Không khí thi đua sôi nổi của học sinh.",
    "meaning": "Tinh thần năng động, nhiệt huyết và tràn đầy sức trẻ trong các hoạt động phong trào trường lớp.",
    "context": "Nhìn các gian hàng triển lãm sản phẩm Stem trường mình toàn siêu phẩm công nghệ tích hợp AI, hào khí học đường đợt này bùng nổ đỉnh chóp luôn",
    "advice": "Khích lệ học sinh tích cực tham gia hội khỏe phù đổng, văn nghệ, cắm trại của trường.",
    "status": "approved"
  },
  {
    "word": "Hào quang rực rỡ",
    "category": "",
    "warning_light": "🟡",
    "standard": "Khoảnh khắc tỏa sáng, thành công lớn.",
    "meaning": "Chỉ khoảnh khắc một người đạt đến đỉnh cao thành công, thu hút mọi sự chú ý và ngưỡng mộ.",
    "context": "Đằng sau cái hào quang rực rỡ của điểm mười hay giải thưởng lớn luôn là hành trình tự học kiên trì, gạt phăng mọi sự lười biếng đó nhen",
    "advice": "Tôn vinh và lấy làm động lực phấn đấu từ những tấm gương học sinh giỏi, xuất sắc.",
    "status": "approved"
  },
  {
    "word": "Hạt nhài",
    "category": "Từ lóng nói lái",
    "warning_light": "🟡",
    "standard": "Nhạt nhẽo",
    "meaning": "Cách nói lái vui vẻ của từ \"nhạt nhẽo\", chỉ một trò đùa không vui, một câu chuyện thiếu muối hoặc một bộ phim chán ngắt.",
    "context": "Khi đứa bạn kể một câu chuyện đùa mà cả nhóm không ai cười nổi.",
    "advice": "Dùng để troll nhau nhẹ nhàng, giảm bớt sự sượng sùng.",
    "status": "approved"
  },
  {
    "word": "Heo thì",
    "category": "Từ lóng phát âm",
    "warning_light": "🟡",
    "standard": "Lành mạnh",
    "meaning": "Cách phát âm tiếng Việt hóa của từ \"Healthy\" trong tiếng Anh, chỉ lối sống, chế độ ăn uống lành mạnh, tốt cho sức khỏe.",
    "context": "Nói về việc đi ngủ sớm, ăn nhiều rau xanh, chăm tập thể dục thể thao.",
    "advice": "Từ ngữ mang tính tích cực, vui vẻ và rất dễ thương.",
    "status": "approved"
  },
  {
    "word": "Hên lắm mới xui như vậy",
    "category": "Từ lóng nghịch lý tự trào",
    "warning_light": "🟡",
    "standard": "Xui xẻo tột độ, tình huống oái oăm",
    "meaning": "Cách nói ngược mang tính châm biếm nhằm nhấn mạnh một chuỗi sự kiện không may mắn xảy ra liên tiếp một cách hy hữu, khiến bản thân bất lực.",
    "context": "Dùng để tự than vãn về vận xui của mình một cách hài hước với bạn bè. Ví dụ: \"Học tủ 9 bài bỏ đúng 1 bài nma đề thi ra ngay bài đó, hên lắm mới xui như vậy.\"",
    "advice": "Sắc thái than vãn, mỉa mai bối cảnh mạng xã hội. Học sinh hạn chế dùng trong bài thi; tránh nói kiểu cụt ngủn, đảo nghĩa này với người lớn tuổi để không gây hiểu lầm.",
    "status": "approved"
  },
  {
    "word": "Hết cứu",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🔴",
    "standard": "Không thể cứu vãn, vô phương",
    "meaning": "Trạng thái một sự việc hoặc tính cách đã quá tệ, không còn cách nào để sửa chữa.",
    "context": "Nói vui về việc máy tính bị hỏng nặng hoặc trêu đùa về thói lười biếng của bạn thân.",
    "advice": "Dùng phê bình hóm hỉnh giữa bạn bè, tránh lạm dụng làm người khác bị tổn thương.",
    "status": "approved"
  },
  {
    "word": "Hết cứu luôn",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🔴",
    "standard": "Hoàn toàn vô phương cứu vãn",
    "meaning": "Cấp độ cao nhất của sự bất lực trước một tình huống hoặc tính cách đã quá tệ, không thể sửa.",
    "context": "Quyển vở ghi chép bài học bị đổ mực đen nhòe nhoẹt khắp các trang không đọc được nữa.",
    "advice": "Dùng phê bình hóm hỉnh sự cố đồ vật đời thường, tránh dùng làm tổn thương tinh thần bạn bè.",
    "status": "approved"
  },
  {
    "word": "Hết duyên",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Không còn hợp nhau, xa cách",
    "meaning": "Diễn tả việc một mối quan hệ tình cảm hoặc bạn bè kết thúc một cách tự nhiên, không oán trách.",
    "context": "Hai người bạn thân thiết lúc trước nay dần ít nói chuyện và có hướng đi riêng.",
    "advice": "Thái độ ứng xử văn minh trước sự thay đổi của các mối quan hệ xã hội.",
    "status": "approved"
  },
  {
    "word": "Hết nước chấm",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Xuất sắc miễn bàn",
    "meaning": "Tuyệt vời đến mức hoàn hảo, không còn điểm nào để chê bai hay góp ý thêm.",
    "context": "Layout trang điểm hôm nay của bà đúng là hết nước chấm.",
    "advice": "Lời ca ngợi nồng nhiệt nhất dành cho một sản phẩm hoặc ngoại hình.",
    "status": "approved"
  },
  {
    "word": "Hết nước chấm",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Quá xuất sắc, hoàn hảo",
    "meaning": "Ví món ăn ngon đến mức ăn sạch cả nước chấm, chỉ sự hoàn mỹ không có điểm chê.",
    "context": "Trầm trồ trước một hành động ga lăng, lịch sự hoặc một thành tích xuất sắc của bạn mình.",
    "advice": "Dùng làm từ cảm thán khen ngợi đời thường, văn viết nên thay thế bằng từ \"hoàn hảo\".",
    "status": "approved"
  },
  {
    "word": "Hết nước chấm luôn",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Tuyệt đỉnh miễn bàn",
    "meaning": "Cụm từ nhấn mạnh tối đa của 'Hết nước chấm', chỉ sự hoàn hảo tuyệt đối.",
    "context": "Món ăn mẹ nấu hôm nay đúng là hết nước chấm luôn.",
    "advice": "Bày tỏ sự hài lòng và khen ngợi tuyệt đối về một sản phẩm.",
    "status": "approved"
  },
  {
    "word": "Học bá",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟢",
    "standard": "Học sinh giỏi toàn diện",
    "meaning": "Từ mượn cấu trúc Hán-Việt để khen ngợi những học sinh học siêu xuất sắc, thủ khoa của trường.",
    "context": "Ca ngợi gương sáng bạn học đứng đầu khối về thành tích điểm số các môn tự nhiên.",
    "advice": "Có thể sử dụng làm từ ngữ tuyên dương, tạo động lực phấn đấu thi đua học tập tốt.",
    "status": "approved"
  },
  {
    "word": "Học bá chính hiệu",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Học sinh ưu tú, thủ khoa.",
    "meaning": "Chỉ những bạn học sinh xuất sắc, đứng đầu lớp về thành tích học tập nhưng vẫn rất khiêm tốn.",
    "context": "Môn nào cậu ấy cũng cày cuốc đạt điểm kịch trần 10/10, đúng chuẩn học bá chính hiệu của lớp mình luôn nhen bbi!",
    "advice": "Tuyên dương các tấm gương học tốt để cả lớp cùng noi theo và học hỏi kinh nghiệm.",
    "status": "approved"
  },
  {
    "word": "Học tài thi phận",
    "category": "",
    "warning_light": "🟢",
    "standard": "Học giỏi nhưng thi cử kém may mắn.",
    "meaning": "Câu nói an ủi khi một người học rất giỏi nhưng kết quả thi cử lại không như mong đợi do thiếu may mắn.",
    "context": "Cậu học siêu giỏi nma hôm nay làm bài không tốt, do tâm lý thôi hà, học tài thi phận mà, đừng buồn quá nhen",
    "advice": "Động viên học sinh giữ vững tinh thần, không nản chí sau thất bại vì hành trình còn dài.",
    "status": "approved"
  },
  {
    "word": "Hot boy",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Chàng trai nổi bật",
    "meaning": "Chỉ những bạn nam đẹp trai, có tài năng nổi bật trong trường học.",
    "context": "Anh khóa trên đúng là hot boy của trường mình.",
    "advice": "Khen ngợi ngoại hình, tài năng của một cá nhân nam.",
    "status": "approved"
  },
  {
    "word": "Hot girl",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Cô gái nổi bật",
    "meaning": "Chỉ những bạn nữ xinh đẹp, nổi tiếng và được nhiều người theo dõi.",
    "context": "Bạn nữ mới chuyển trường nhìn đúng phong cách hot girl.",
    "advice": "Ngưỡng mộ ngoại hình, sự tự tin của các bạn nữ.",
    "status": "approved"
  },
  {
    "word": "Hộp ký ức mở ra",
    "category": "",
    "warning_light": "🟡",
    "standard": "Gợi nhớ kỷ niệm xưa.",
    "meaning": "Cảm xúc bồi hồi khi bất ngờ nhớ lại những kỷ niệm đẹp đẽ, đáng nhớ trong quá khứ.",
    "context": "Nhìn lại mấy tấm ảnh chế sụm nụ từ hồi lớp 10, tự dưng hộp ký ức mở ra làm cả đám cười muốn nội thương luôn á.",
    "advice": "Nuôi dưỡng tâm hồn trong sáng, trân trọng khoảng thời gian gắn bó dưới mái trường.",
    "status": "approved"
  },
  {
    "word": "Hơn cả khu tự trị",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Sống biệt lập, bảo thủ",
    "meaning": "Cách ví von một người sống quá khép kín, độc đoán, không chịu lắng nghe ai.",
    "context": "Nhận xét hóm hỉnh về một bạn có tính cách quá bướng bỉnh, cô độc.",
    "advice": "Dùng nói vui bình dân giữa bạn bè, không đưa vào văn bản nghị luận.",
    "status": "approved"
  },
  {
    "word": "Hợp gu/ Hợp cạ",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟢",
    "standard": "Hợp sở thích, ăn ý",
    "meaning": "Trạng thái hai người có chung sở thích, tính cách hoặc phong cách sống tương đồng.",
    "context": "Tìm được người bạn cùng sở thích đọc sách, chơi thể thao hoặc làm bài tập nhóm.",
    "advice": "Cụm từ tích cực thể hiện sự kết nối tình bạn văn minh, lành mạnh trong trường học.",
    "status": "approved"
  },
  {
    "word": "Hợp vibe",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟡",
    "standard": "Chung tần số, hợp phong cách",
    "meaning": "Trạng thái hai người có cùng sở thích, quan điểm sống hoặc năng lượng ăn khớp với nhau.",
    "context": "Tìm được người bạn cùng thích nghe một dòng nhạc hoặc cùng gu thời trang tối giản.",
    "advice": "Ca ngợi tình bạn tri kỷ, sự hòa hợp trong không gian giao tiếp hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Hủy kèo/Bùng kèo",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Hủy lịch hẹn phút chót",
    "meaning": "Hành động đơn phương hủy bỏ một cuộc hẹn hoặc kế hoạch đã thống nhất trước đó với tập thể.",
    "context": "Hẹn bạn bè đi đá bóng giải trí nhưng đến giờ bóng lăn lại báo bận ở nhà ngủ.",
    "advice": "Phản ánh một hành vi thiếu uy tín cá nhân, nhắc nhở học sinh cần giữ lời hứa và đúng giờ.",
    "status": "approved"
  },
  {
    "word": "Hướng nội hết phần đời còn",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Sống quá khép kín, ngại ngùng",
    "meaning": "Cách nói cường điệu hài hước về một người cực kỳ rụt rè, sợ đám đông.",
    "context": "Trêu đùa vui vẻ một bạn học không dám lên bảng thuyết trình trước lớp.",
    "advice": "Dùng chia sẻ tâm lý hóm hỉnh, tránh lạm dụng làm bạn mình tự ti.",
    "status": "approved"
  },
  {
    "word": "Hướng nội toàn phần",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Người có tính cách rất hướng nội.",
    "meaning": "Chỉ những người cực kỳ khép kín, ngại đám đông và chỉ cảm thấy thoải mái khi ở một mình.",
    "context": "Hễ bắt chuyện với người lạ là tớ bị đóng băng ngôn từ liền, dạo này bật chế độ hướng nội toàn phần rồi hay sao á.",
    "advice": "Giúp thầy cô, bạn bè hiểu và tôn trọng không gian riêng của các bạn học sinh khép kín.",
    "status": "approved"
  },
  {
    "word": "Idol giới trẻ",
    "category": "Cụm từ lóng",
    "warning_light": "🟡",
    "standard": "Người nổi tiếng (vui)",
    "meaning": "Chỉ những người bỗng dưng nổi tiếng trên mạng nhờ những câu nói hoặc hành động mang tính tấu hài, vô tri.",
    "context": "Gọi tên một TikToker mới nổi hoặc phong danh hiệu vui cho đứa bạn hay pha trò.",
    "advice": "Mang tính giải trí cao, đôi khi có chút châm biếm nhẹ.",
    "status": "approved"
  },
  {
    "word": "In tư",
    "category": "Từ nói lái",
    "warning_light": "🔴",
    "standard": "Thông tin cá nhân",
    "meaning": "Nói lái từ 'Information', dùng khi muốn làm quen xin liên lạc.",
    "context": "Cho mình xin in tư của bạn nam áo trắng với.",
    "advice": "Dùng tìm kiếm thông tin giao lưu kết bạn vui vẻ.",
    "status": "approved"
  },
  {
    "word": "In tư fake",
    "category": "Từ nói lái nâng cao",
    "warning_light": "🔴",
    "standard": "Thông tin giả mạo",
    "meaning": "Tài khoản mạng xã hội hoặc số điện thoại giả do ai đó tự tạo ra.",
    "context": "Xin được tài khoản mà nhắn tin không ai trả lời, đúng in tư fake.",
    "advice": "Cảnh báo bạn bè tránh bị lừa đảo thông tin trên mạng xã hội.",
    "status": "approved"
  },
  {
    "word": "In tư mật",
    "category": "Từ nói lái nâng cao",
    "warning_light": "🔴",
    "standard": "Thông tin bí mật",
    "meaning": "Thông tin liên lạc hoặc tài khoản cá nhân được giấu kín, chỉ người thân thiết mới biết.",
    "context": "Phải vất vả lắm mới xin được in tư mật của bạn ấy đấy.",
    "advice": "Dùng khi sở hữu được phương thức liên lạc hiếm của người nổi tiếng.",
    "status": "approved"
  },
  {
    "word": "In tư mật xịn",
    "category": "Từ nói lái nâng cao",
    "warning_light": "🔴",
    "standard": "Thông tin liên lạc chính chủ",
    "meaning": "Thông tin tài khoản cá nhân chính xác, bảo mật của người nổi tiếng.",
    "context": "Săn được in tư mật xịn của anh đội trưởng đội bóng rổ rồi.",
    "advice": "Dùng khi tìm kiếm được phương thức liên lạc uy tín để kết bạn.",
    "status": "approved"
  },
  {
    "word": "In tư xịn",
    "category": "Từ nói lái nâng cao",
    "warning_light": "🔴",
    "standard": "Thông tin chính chủ",
    "meaning": "Thông tin cá nhân, tài khoản mạng xã hội chính xác, uy tín của một người đẹp.",
    "context": "Săn được in tư xịn của bạn hot boy khóa trên rồi nhé.",
    "advice": "Dùng khi tìm kiếm được phương thức liên lạc chính xác để kết bạn.",
    "status": "approved"
  },
  {
    "word": "In tư xịn mịn",
    "category": "Từ nói lái nâng cao",
    "warning_light": "🔴",
    "standard": "Thông tin liên lạc chuẩn",
    "meaning": "Thông tin tài khoản mạng xã hội chính chủ, rất uy tín của một người đẹp.",
    "context": "Đã tìm được in tư xịn mịn của bạn nữ lớp bên rồi nha.",
    "advice": "Dùng khi tìm kiếm được phương thức liên lạc chính xác để kết bạn.",
    "status": "approved"
  },
  {
    "word": "Infor / Info",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Thông tin cá nhân",
    "meaning": "Nguyên bản của từ \"In tư\" (bạn đã liệt kê), dùng để xin thông tin, tài khoản mạng xã hội của một ai đó.",
    "context": "Khi thấy một người quá thu hút trên mạng và muốn xin link Facebook/Instagram.",
    "advice": "Rất phổ biến trong văn hóa giao tiếp và tìm kiếm bạn bè trực tuyến.",
    "status": "approved"
  },
  {
    "word": "Karma",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Nghiệp quả / Quả báo",
    "meaning": "Chỉ quy luật nhân quả, làm điều xấu sẽ gặp quả báo (Gen Z thường dùng khi thấy ai đó bị gậy ông đập lưng ông).",
    "context": "Nói về một kẻ chuyên đi nói xấu người khác rồi chính mình bị bóc phốt.",
    "advice": "Dùng phản ánh đúng quy luật đời sống trên không gian mạng.",
    "status": "approved"
  },
  {
    "word": "Keo kiệt",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🟡",
    "standard": "Bủn xỉn / Chi li",
    "meaning": "Chỉ những người quá tính toán chuyện tiền bạc, không phóng khoáng với bạn bè.",
    "context": "Có mấy nghìn lẻ cũng đòi bằng được, thật keo kiệt.",
    "advice": "Nhắc nhở bạn bè sống thoáng hơn, chia sẻ trong tập thể.",
    "status": "approved"
  },
  {
    "word": "Keo lì",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Đẹp đẽ / Cuốn hút",
    "meaning": "Đẹp xuất sắc, keo kết gắn chặt ánh nhìn không thể rời mắt.",
    "context": "Layout trang điểm hôm nay nhìn keo lì quá.",
    "advice": "Lời khen tặng về thần thái thời trang của giới trẻ.",
    "status": "approved"
  },
  {
    "word": "Keo lì tái châu xịn",
    "category": "Từ nói lái nâng cao",
    "warning_light": "🔴",
    "standard": "Đẹp xuất sắc đỉnh cao",
    "meaning": "Cụm từ dài nhất dùng để ca tụng vẻ đẹp ngoại hình và thần thái ở mức hoàn hảo.",
    "context": "Bộ đồ hôm nay cậu mặc nhìn keo lì tái châu xịn luôn.",
    "advice": "Lời khen ngợi tuyệt đối về gu thời trang và nhan sắc của bạn bè.",
    "status": "approved"
  },
  {
    "word": "Keo lì tái châu xịn mịn",
    "category": "Từ nói lái nâng cao",
    "warning_light": "🔴",
    "standard": "Tuyệt mỹ hoàn hảo",
    "meaning": "Cụm từ dài nhất phong cách GenZ dùng để khen ngợi làn da hoặc nhan sắc không tì vết.",
    "context": "Da mặt sau khi chăm sóc nhìn đúng kiểu keo lì tái châu xịn mịn.",
    "advice": "Sử dụng phổ biến trong giới làm đẹp và chăm sóc sắc đẹp tuổi teen.",
    "status": "approved"
  },
  {
    "word": "Keo lì tái châu xịn mịn khét lẹt luôn",
    "category": "Từ nói lái nâng cao",
    "warning_light": "🔴",
    "standard": "Đẹp không góc chết",
    "meaning": "Cụm từ dài nhất dùng để ca tụng vẻ đẹp ngoại hình đạt độ hoàn hảo tối đa.",
    "context": "Nhan sắc của chị ấy hôm nay nhìn keo lì tái châu xịn mịn khét lẹt luôn.",
    "advice": "Sử dụng phổ biến trong giới làm đẹp và thời trang trẻ.",
    "status": "approved"
  },
  {
    "word": "Khó đỡ",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Không thể hiểu nổi, kỳ quặc",
    "meaning": "Tình huống trớ trêu hoặc hành động kỳ lạ đến mức không biết phải xử lý hay phản ứng sao.",
    "context": "Một pha xử lý vụng về làm hỏng việc của đồng đội khi chơi thể thao giải trí.",
    "advice": "Dùng nhận xét vui vẻ về các sự cố nhỏ để cùng nhau cười trừ và rút kinh nghiệm.",
    "status": "approved"
  },
  {
    "word": "Không lối thoát",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Bế tắc / Bí bách",
    "meaning": "Tình huống éo le không có cách nào giải quyết thỏa đáng.",
    "context": "Bài toán hình học này làm mình rơi vào vòng lặp không lối thoát.",
    "advice": "Mô tả sự bất lực trước bài tập khó.",
    "status": "approved"
  },
  {
    "word": "Không nói nổi",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Cạn lời, nghẹn ngào",
    "meaning": "Diễn tả trạng thái bất lực hoặc ngao ngán đến mức không muốn lên tiếng hay giải thích thêm gì nữa.",
    "context": "Chứng kiến hành động đổ rác bừa bãi của bạn học ngay dưới ngăn bàn dù thùng rác ở rất gần.",
    "advice": "Thể hiện thái độ phê phán nhẹ nhàng nhưng dứt khoát trước những hành vi thiếu văn minh học đường.",
    "status": "approved"
  },
  {
    "word": "Không thể rời mắt",
    "category": "",
    "warning_light": "🟡",
    "standard": "Rất hấp dẫn, lôi cuốn tuyệt đối.",
    "meaning": "Lời khen ngợi dành cho một tác phẩm, một tiết mục văn nghệ hoặc một bài thuyết trình quá cuốn hút.",
    "context": "Bức tranh phục hồi đa dạng sinh học, nơi các loài động vật hoang dã quý hiếm tự do sinh trưởng bất chấp khí hậu, là một siêu phẩm bối cảnh khiến nhân loại không thể rời mắt",
    "advice": "Cổ vũ các ý tưởng sáng tạo, cách trình bày bài học độc đáo, sinh động của học sinh.",
    "status": "approved"
  },
  {
    "word": "Không vibe",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🔴",
    "standard": "Lệch pha, không hợp",
    "meaning": "Cảm giác đối phương có tính cách và lối sống hoàn toàn trái ngược, khó nói chuyện.",
    "context": "Thử trò chuyện với một người bạn mới nhưng thấy không có chủ đề chung để nói.",
    "advice": "Nhận diện để giữ khoảng cách xã giao lịch sự, tránh gây mâu thuẫn không đáng có.",
    "status": "approved"
  },
  {
    "word": "Kiếm chuyện",
    "category": "Từ lóng đời sống",
    "warning_light": "🟡",
    "standard": "Gây sự",
    "meaning": "Cách nói hài hước chỉ việc cố tình tạo ra các rắc rối nhỏ, tranh luận vui vẻ để trêu chọc đối phương cho đỡ chán.",
    "context": "Hai người yêu nhau trêu nhau, hoặc bạn thân nhắn tin làm phiền lúc rảnh.",
    "advice": "Tạo sự gắn kết thân thiết, không dùng để gây sự đánh nhau thật.",
    "status": "approved"
  },
  {
    "word": "Kiến tha lâu đầy tổ",
    "category": "",
    "warning_light": "🟡",
    "standard": "Tích tiểu thành đại.",
    "meaning": "Sự tích lũy kiến thức nhỏ nhặt, kiên trì mỗi ngày sẽ tạo nên một kho tàng tri thức lớn.",
    "context": "Mỗi ngày các cộng đồng thu gom vài tấn rác thải nhựa đại dương, cứ kiên trì theo triết lý kiến tha lâu đầy tổ,  thế giới sẽ bớt ô nhiễm, trả lại hành tinh xanh",
    "advice": "Khuyên học sinh học bài và làm bài tập đều đặn, không để dồn ứ đến sát ngày thi.",
    "status": "approved"
  },
  {
    "word": "Kiếp nạn thứ 82",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🔴",
    "standard": "Thử thách quá lớn, rắc rối phát sinh.",
    "meaning": "Than thở về một khó khăn, rắc rối bất ngờ ập đến trong công việc hoặc học tập.",
    "context": "vừa ra khỏi cổng lại gặp ngay combo trời mưa kèm xịt lốp xe, đúng là cái kiếp nạn thứ 82 bắt tớ phải bật chế độ đi bộ tìm chân lý luôn á",
    "advice": "Rèn luyện tinh thần lạc quan, bình tĩnh đối mặt và tìm cách tháo gỡ các sự cố.",
    "status": "approved"
  },
  {
    "word": "Kiw kiw",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟢",
    "standard": "Ngon miệng / Đỉnh",
    "meaning": "Từ tượng thanh mô tả món ăn ngon, hấp dẫn, xuất sắc.",
    "context": "Trà sữa quán này làm đúng kiểu kiw kiw luôn á.",
    "advice": "Dùng khen ngợi ẩm thực, đồ ăn thức uống của giới trẻ.",
    "status": "approved"
  },
  {
    "word": "KOL",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Người có sức ảnh hưởng",
    "meaning": "Chỉ những cá nhân nổi tiếng, có kiến thức chuyên môn và tiếng nói trong một lĩnh vực.",
    "context": "Đánh giá một chiến dịch truyền thông giáo dục, nhắc về hình mẫu thanh niên tiêu biểu.",
    "advice": "Từ ngữ được sử dụng chuẩn xác trong ngành kinh tế, marketing và xã hội hiện đại.",
    "status": "approved"
  },
  {
    "word": "Kout",
    "category": "Từ viết tắt sáng tạo",
    "warning_light": "🟢",
    "standard": "Đỉnh cao / Xuất sắc",
    "meaning": "Cách viết cách điệu từ chữ 'Out' trong 'Out trình' kết hợp chữ K thành 'Kout' (Đỉnh kout).",
    "context": "Bài vẽ hôm nay của cậu nhìn đúng là đỉnh kout.",
    "advice": "Dùng khen ngợi nhiệt tình phong cách thời trang, nghệ thuật của bạn bè.",
    "status": "approved"
  },
  {
    "word": "Lạ vibe",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🔴",
    "standard": "Không hợp phong cách, lạc lõng",
    "meaning": "Cảm giác một người hoặc một đồ vật có năng lượng, phong thái không ăn khớp với bản thân.",
    "context": "Bước vào một quán ăn có âm nhạc và cách trang trí nhìn hơi kỳ cục, không quen.",
    "advice": "Nhận diện cảm xúc cá nhân để lựa chọn môi trường, hội nhóm phù hợp với mình.",
    "status": "approved"
  },
  {
    "word": "Lạc lối giữa rừng hoa",
    "category": "",
    "warning_light": "🟡",
    "standard": "Đứng trước quá nhiều sự lựa chọn tốt.",
    "meaning": "Trạng thái bối rối, không biết phải lựa chọn thế nào khi đứng trước quá nhiều điều tốt đẹp, hấp dẫn.",
    "context": "Lên mạng tìm đề cương ôn thi mà các page rải cả nghìn file tài liệu mướt rượt, tớ kiểu bị lạc lối giữa rừng hoa không biết bắt đầu từ đâu luôn",
    "advice": "Định hướng học sinh kỹ năng chọn lọc, xác định rõ mục tiêu cốt lõi của bản thân.",
    "status": "approved"
  },
  {
    "word": "Lạy luôn",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🔴",
    "standard": "Nghiêng mình bái phục, bó tay",
    "meaning": "Hành động chắp tay bái lạy (ẩn dụ) để thể hiện sự chịu thua trước một hành vi quá lố hoặc ngớ ngẩn.",
    "context": "Bạn thân ngủ gật ngay trong tiết học dù ngồi ở bàn đầu tiên đối diện giáo viên.",
    "advice": "Dùng tạo tiếng cười vui vẻ hóm hỉnh, tránh dùng với thái độ gắt gao làm bạn mình xấu hổ.",
    "status": "approved"
  },
  {
    "word": "Lật ngược thế cờ",
    "category": "",
    "warning_light": "🟢",
    "standard": "Lội ngược dòng thành công.",
    "meaning": "Thay đổi kết quả một cách ngoạn mục ở những phút cuối cùng nhờ sự nỗ lực không ngừng nghỉ.",
    "context": "Cái nút bấm Chatbot bị lỗi văng trang chủ làm cả nhóm sụm nụ ngang, nma tụi mình đổi sang link công khai lật ngược thế cờ mướt rượt luôn",
    "advice": "Động viên các bạn học sinh có học lực trung bình bứt phá điểm số trong kỳ thi cuối kỳ.",
    "status": "approved"
  },
  {
    "word": "Lemỏn",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Chảnh chọe",
    "meaning": "Từ chữ Lemon (Chanh) trong tiếng Anh, thêm dấu huyền thành Chảnh, chỉ sự kiêu kỳ.",
    "context": "Trêu đùa một bạn nữ đang làm ngơ, giữ khoảng cách khi được bắt chuyện.",
    "advice": "Chỉ dùng đùa giỡn vui vẻ giữa bạn bè thân thiết, không dùng với người lớn tuổi.",
    "status": "approved"
  },
  {
    "word": "Lệch pha",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🔴",
    "standard": "Bất đồng, không hiểu nhau",
    "meaning": "Mượn hiện tượng dòng điện lệch pha trong vật lý để chỉ hai người có suy nghĩ, quan điểm trái ngược.",
    "context": "Con cái và cha mẹ gặp bất đồng ý kiến trong việc lựa chọn khối thi, ngành học tương lai.",
    "advice": "Nhận diện xung đột tâm lý thế hệ để chủ động tìm giải pháp đối thoại hòa hợp, lắng nghe.",
    "status": "approved"
  },
  {
    "word": "Low-key",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Kín tiếng / Khiêm tốn",
    "meaning": "Chỉ những người sống khép kín, ít chia sẻ đời tư hay đăng ảnh lên mạng xã hội nhưng có sức hút ngầm.",
    "context": "Nhận xét về gu người yêu lý tưởng hoặc phong cách sống của một người bạn.",
    "advice": "Mang sắc thái tích cực, thể hiện sự ngưỡng mộ đối với lối sống tinh tế.",
    "status": "approved"
  },
  {
    "word": "Lốp trưởng",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🔴",
    "standard": "Lớp trưởng",
    "meaning": "Cách nói chệch âm hóm hỉnh để gọi người đứng đầu quản lý, điều hành lớp học.",
    "context": "Gọi lớp trưởng khi cần nộp bài hoặc thông báo việc chung của lớp.",
    "advice": "Chỉ dùng đùa vui trong nội bộ học sinh, không dùng khi có giáo viên, bề trên.",
    "status": "approved"
  },
  {
    "word": "Lời nói gió bay",
    "category": "",
    "warning_light": "🟡",
    "standard": "Lời hứa cần đi đôi với việc làm.",
    "meaning": "Nhắc nhở rằng những lời hứa suông nếu không đi đôi với hành động thì sẽ không có giá trị.",
    "context": "Đã thề thốt gạt phăng mọi cám dỗ để ăn kiêng nma nay thấy menu đồ nướng là quên sạch ký ức, đúng là lời nói gió bay hà",
    "advice": "Giáo dục tính chịu trách nhiệm; đã hứa thực hiện nội quy thì phải làm cho bằng được.",
    "status": "approved"
  },
  {
    "word": "Lú lú",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🟡",
    "standard": "Mơ hồ / Nhầm lẫn",
    "meaning": "Trạng thái đầu óc bị quay cuồng, nhầm lẫn thông tin sau khi học quá nhiều.",
    "context": "Học xong 3 tiết toán lý hóa liền nhau nhìn đề bài thấy lú lú.",
    "advice": "Phóng đại sự mệt mỏi đầu óc học đường một cách vui vẻ.",
    "status": "approved"
  },
  {
    "word": "Lùa",
    "category": "Từ lóng hành động",
    "warning_light": "🔴",
    "standard": "Dẫn dụ / Thao túng",
    "meaning": "Hành động dùng lời nói ngon ngọt để dụ dỗ, đưa người khác vào thế bí hoặc lừa họ tin theo một điều gì đó.",
    "context": "Khi bạn thân cố tình rủ rê đi ăn chơi tiêu tiền, hoặc cảnh báo chiêu trò đa cấp.",
    "advice": "Cần tỉnh táo khi sử dụng để nhận biết các tình huống lừa đảo thật.",
    "status": "approved"
  },
  {
    "word": "Lúa",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🔴",
    "standard": "Quá giản đơn, chưa cập nhật",
    "meaning": "Ví von như cây lúa đồng quê, chỉ người chưa biết đến các công nghệ hay xu hướng hiện đại.",
    "context": "Bạn học chưa biết cách sử dụng các phím tắt cơ bản trên máy tính phòng thực hành.",
    "advice": "Nên dùng nhắc nhở vui vẻ để cùng nhau tiến bộ, tránh dùng chê bai vùng miền gây chia rẽ.",
    "status": "approved"
  },
  {
    "word": "Luỵ",
    "category": "Tiếng lóng rút gọn",
    "warning_light": "🟡",
    "standard": "Sâu đậm / Khó quên",
    "meaning": "Rút gọn của luỵ tình, chỉ việc không thể quên được người yêu cũ hoặc idol.",
    "context": "Chia tay nửa năm rồi mà nó vẫn còn luỵ người yêu cũ.",
    "advice": "Chia sẻ, tâm sự chuyện tình cảm bạn bè lứa tuổi học trò.",
    "status": "approved"
  },
  {
    "word": "Luỵ đông",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Thích mùa đông",
    "meaning": "Trạng thái cuồng thời tiết lạnh, mong ngóng mùa đông để mặc đồ đẹp.",
    "context": "Mới tháng 8 mà đã lên đồ luỵ đông chụp ảnh rồi.",
    "advice": "Thảo luận vui về sở thích thời tiết, thời trang.",
    "status": "approved"
  },
  {
    "word": "Luỵ tình chúa",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Vua si tình",
    "meaning": "Bậc thầy về mức độ si tình, nuông chiều người yêu bất chấp.",
    "context": "Bị lừa dối nhiều lần vẫn tha thứ thì đúng là lụy tình chúa.",
    "advice": "Phê phán hành vi lụy tình mù quáng thiếu lý trí.",
    "status": "approved"
  },
  {
    "word": "Lừa gà",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Dụ dỗ / Chiêu trò",
    "meaning": "Chỉ những chiêu trò dụ dỗ, lừa phỉnh những người ngây thơ, chưa có kinh nghiệm bước vào bẫy.",
    "context": "Mấy cái trò thử thách trúng thưởng trên mạng toàn là lừa gà thôi.",
    "advice": "Cảnh báo bạn bè tỉnh táo trước các thông tin lừa đảo trực tuyến.",
    "status": "approved"
  },
  {
    "word": "Lừa tình",
    "category": "Tiếng lóng cổ làm mới",
    "warning_light": "🔴",
    "standard": "Sống ảo",
    "meaning": "Chỉ những bức ảnh chụp qua app quá đẹp, khác xa ngoài đời.",
    "context": "Nhìn ảnh trên mạng đúng lừa tình, ngoài đời khác hẳn.",
    "advice": "Trêu đùa vui vẻ về ảnh chụp mạng xã hội.",
    "status": "approved"
  },
  {
    "word": "Lươn lẹo",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Không thành thật / Dối trá",
    "meaning": "Chỉ những hành vi nói dối, lấp liếm hoặc lật lọng tình huống một cách nhanh chóng.",
    "context": "Tính nó lươn lẹo lắm, đừng tin lời nó nói.",
    "advice": "Nhắc nhở bạn bè sống chân thành, tránh giọng điệu chỉ trích nặng nề.",
    "status": "approved"
  },
  {
    "word": "Lướng láng",
    "category": "Từ nói lái",
    "warning_light": "🔴",
    "standard": "Trơn tru / Mượt mà",
    "meaning": "Nói lái từ 'Láng lướt', chỉ việc làm bài thi vô cùng trơn tru.",
    "context": "Bài thi hôm nay mình làm lướng láng luôn.",
    "advice": "Dùng nói chuyện hoan hỉ sau khi hoàn thành tốt bài.",
    "status": "approved"
  },
  {
    "word": "Lướt qua đời nhau",
    "category": "Cụm từ biến tấu",
    "warning_light": "🟡",
    "standard": "Vô tình gặp gỡ",
    "meaning": "Cách nói lãng mạn hóa về việc hai người chạm mặt nhau một vài giây trên phố hoặc trên mạng rồi không bao giờ gặp lại.",
    "context": "Kể về việc nhìn thấy một bạn rất xinh trên xe buýt nhưng không kịp xin \"in tư\".",
    "advice": "Mang tâm trạng tiếc nuối nhẹ nhàng nhưng đầy tính giải trí.",
    "status": "approved"
  },
  {
    "word": "Lựu đạn",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🔴",
    "standard": "Phiền phức / Chơi xấu",
    "meaning": "Tiếng lóng cổ được làm mới, chỉ người hay gây rắc rối.",
    "context": "Cái đứa lựu đạn đó lại bày trò trêu mình rồi.",
    "advice": "Tránh dùng xúc phạm thô lỗ, chỉ dùng đùa giỡn thân thiết.",
    "status": "approved"
  },
  {
    "word": "Lựu đạn ghen tuông",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🔴",
    "standard": "Hay ghen tuông phiền phức",
    "meaning": "Hành động ghen vớ ghen vẩn, gây căng thẳng mệt mỏi cho người yêu.",
    "context": "Mới đi ăn với nhóm lớp mà đã lựu đạn ghen tuông lên rồi.",
    "advice": "Lời khuyên nhẹ nhàng về sự tôn trọng tự do cá nhân trong tình cảm.",
    "status": "approved"
  },
  {
    "word": "Mai đẹt-ti-ni",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Định mệnh của đời tôi",
    "meaning": "Phiên âm từ câu tiếng Anh \"My destiny\" trong phim, chỉ người là chân ái của đời mình.",
    "context": "Chỉ người yêu lý tưởng hoặc người bạn tri kỷ gắn bó, hợp cạ.",
    "advice": "Dùng thể hiện tình cảm hóm hỉnh, đáng yêu trên không gian mạng xã hội.",
    "status": "approved"
  },
  {
    "word": "Mãi mận",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Mãi đỉnh, quá xuất sắc",
    "meaning": "Sự kết hợp giữa Mãi mặn mà và Mận (quả mận) để khen ngợi sự đỉnh cao.",
    "context": "Khen ngợi một bộ trang phục đẹp hoặc một bài biểu diễn nghệ thuật xuất sắc.",
    "advice": "Chỉ dùng làm từ lóng khen ngợi trên mạng, tránh dùng trước mặt bề trên.",
    "status": "approved"
  },
  {
    "word": "Mãi mận luôn nha",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🟡",
    "standard": "Xuất sắc trường tồn",
    "meaning": "Lời khen ngợi phong độ đỉnh cao luôn được giữ vững vững vàng theo thời gian.",
    "context": "Nhan sắc và thần thái của chị ấy qua bao năm nhìn vẫn mãi mận luôn nha.",
    "advice": "Bày tỏ sự ngưỡng mộ nhiệt tình đối với phong độ của đối phương.",
    "status": "approved"
  },
  {
    "word": "Mang tiền về cho mẹ",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Báo hiếu, hoàn thành nghĩa vụ gia đình.",
    "meaning": "Lời nhắc nhở về trách nhiệm của bản thân đối với gia đình khi trưởng thành và đi làm.",
    "context": "Kỳ này tớ bật chế độ học bá chính hiệu, mục tiêu tối thượng là giật học bổng xuất sắc để mang tiền về cho mẹ",
    "advice": "Bồi dưỡng lòng biết ơn đối với công lao sinh thành, nuôi dưỡng của cha mẹ.",
    "status": "approved"
  },
  {
    "word": "Màu mè",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🔴",
    "standard": "Cố tình gây chú trình diễn",
    "meaning": "Chỉ hành vi quá chú trọng vào vẻ bề ngoài hoặc các hình thức rườm rà nhằm mục đích gây chú ý.",
    "context": "Thiết kế một bài slide thuyết trình quá nhiều hiệu ứng bay nhảy rối mắt, khó đọc chữ.",
    "advice": "Góp ý thẳng thắn để tập trung vào giá trị nội dung cốt lõi của công việc học tập.",
    "status": "approved"
  },
  {
    "word": "Mắc cỡ quá ai ơi...",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🔴",
    "standard": "Thật ngại ngùng, đáng xấu hổ.",
    "meaning": "Dùng để châm biếm, tỏ ý ngượng ngùng thay cho một hành vi lố lăng của người khác.",
    "context": "Đang thuyết trình hăng say thì slide bị lỗi font chữ nhảy loằng ngoằng, cả nhóm đứng hình trên bục giảng mà mắc cỡ quá ai ơi... luôn",
    "advice": "Nhắc nhở khéo léo về tác phong chuẩn mực; tránh dùng để xúc phạm, chế giễu bạn bè.",
    "status": "approved"
  },
  {
    "word": "Mắc cười",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🔴",
    "standard": "Nực cười / Lạ lùng",
    "meaning": "Biểu đạt ý châm biếm, mỉa mai nhẹ nhàng trước một sự việc.",
    "context": "Làm sai xong đổ tại thời tiết nghe mắc cười ghê.",
    "advice": "Bày tỏ thái độ châm biếm hài hước một cách khéo léo.",
    "status": "approved"
  },
  {
    "word": "Mắc cười ngang",
    "category": "Từ ngữ địa phương nâng cao",
    "warning_light": "🔴",
    "standard": "Nực cười bất ngờ",
    "meaning": "Sự việc vô lý đến mức nực cười xảy ra đột ngột khiến người chứng kiến cạn lời.",
    "context": "Nói dối bị phát hiện xong quay sang dỗi ngược, nghe mắc cười ngang.",
    "advice": "Bày tỏ thái độ châm biếm khéo léo trước hành vi hoang đường.",
    "status": "approved"
  },
  {
    "word": "Mắc cười run người",
    "category": "Từ ngữ địa phương nâng cao",
    "warning_light": "🔴",
    "standard": "Buồn cười phát run",
    "meaning": "Tình huống khôi hài cực độ khiến người chứng kiến phải nén cười đến run rẩy.",
    "context": "Thấy nó nhảy vụng về trên sân khấu mà mình mắc cười run người.",
    "advice": "Diễn tả cảm xúc vui nhộn, hài hước cực độ trong môi trường học đường.",
    "status": "approved"
  },
  {
    "word": "Mắc cười xỉu",
    "category": "Từ ngữ địa phương nâng cao",
    "warning_light": "🔴",
    "standard": "Buồn cười ngất ngưởng",
    "meaning": "Tình huống khôi hài đến mức khiến người ta cười muốn ngất đi.",
    "context": "Nhìn biểu cảm của con mèo lúc bị ngã mà mắc cười xỉu.",
    "advice": "Diễn tả cảm xúc vui nhộn cực độ trong đời sống hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Mặn",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🟢",
    "standard": "Hóm hỉnh, duyên dáng",
    "meaning": "Cách nói ví von (ngược với \"nhạt\"), chỉ người nói chuyện rất có duyên, hài hước và cuốn hút.",
    "context": "Khen ngợi một bạn luôn có những câu phát biểu thông minh làm cả lớp cười òa.",
    "advice": "Từ khen ngợi khiếu hài hước, tạo năng lượng tích cực trong giao tiếp học đường.",
    "status": "approved"
  },
  {
    "word": "Mặn như biển",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟢",
    "standard": "Cực kỳ hóm hỉnh, duyên dáng",
    "meaning": "Cách nói quá ví von sự hài hước như lượng muối của biển, ca ngợi người nói chuyện siêu mặn mà.",
    "context": "Khen ngợi một bạn luôn là tâm điểm tạo tiếng cười vui vẻ, lành mạnh cho cả lớp học.",
    "advice": "Ca ngợi khiếu hài hước tinh tế, mang lại năng lượng tích cực cho giao tiếp học đường.",
    "status": "approved"
  },
  {
    "word": "Mâm nào cũng có mặt",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🔴",
    "standard": "Hay hóng hớt",
    "meaning": "Chỉ những người luôn xuất hiện ở mọi ổ drama, mọi cuộc tranh luận hoặc mọi sự kiện dù không liên quan đến mình.",
    "context": "Nói vui về một đứa bạn chuyên đi hóng chuyện trên mạng xã hội.",
    "advice": "Mang tính châm biếm nhẹ nhàng, trêu đùa nhau là chính.",
    "status": "approved"
  },
  {
    "word": "Mất kết nối",
    "category": "Từ lóng đời sống",
    "warning_light": "🟡",
    "standard": "Không hiểu nhau",
    "meaning": "Trạng thái hai người không thể trò chuyện, không hiểu ý nhau hoặc đột ngột không còn chủ đề chung để nói.",
    "context": "Khi nói chuyện với crush mà bị sượng, hoặc bất đồng ý kiến với bạn thân.",
    "advice": "Thường dùng để diễn tả sự hụt hẫng một cách hài hước.",
    "status": "approved"
  },
  {
    "word": "Mất nick",
    "category": "Từ lóng mạng xã hội",
    "warning_light": "🟡",
    "standard": "Biến mất / Trốn chạy",
    "meaning": "Cách nói vui khi ai đó làm chuyện xấu hổ và muốn trốn biệt tích.",
    "context": "Lỡ tỏ tình nhầm người chắc phải khóa tài khoản mất nick luôn.",
    "advice": "Mô tả trạng thái ngượng ngùng một cách hài hước.",
    "status": "approved"
  },
  {
    "word": "Mlem mlem",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Thèm thuồng, hấp dẫn",
    "meaning": "Từ mô phỏng tiếng liếm môi, dùng để khen ngợi một món ăn ngon hoặc ngoại hình thu hút.",
    "context": "Bình luận dưới ảnh chụp đồ ăn ngon hoặc ca ngợi thần thái của một người.",
    "advice": "Chỉ dùng giải trí thuần túy trên không gian mạng, tránh dùng trước mặt người lớn tuổi.",
    "status": "approved"
  },
  {
    "word": "Mọi thứ hóa điên ngày hôm nay",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Một ngày quá bận rộn và áp lực.",
    "meaning": "Diễn tả trạng thái quá tải, rối rắm vì có quá nhiều việc xảy ra cùng lúc.",
    "context": "Vừa xong bài kiểm tra môn Toán lại tới lịch trả bài thuyết trình môn Văn, cái lớp mình đúng kiểu mọi thứ hóa điên ngày hôm nay rồi á, sập nguồn hết trơn",
    "advice": "Giúp chia sẻ áp lực; định hướng học sinh kỹ năng quản lý thời gian để tránh bị quá tải.",
    "status": "approved"
  },
  {
    "word": "Mong tôn Hoa Sen thấy được cảnh này",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟡",
    "standard": "Đỉnh cao của sự tôn lợp, nhún nhường",
    "meaning": "Mượn thương hiệu tôn để ví von hành động nhường nhịn, tôn kính đối phương hết mực.",
    "context": "Khi mình chịu thua, nhường bạn mình thắng hoàn toàn trong một cuộc tranh luận.",
    "advice": "Dùng tạo tiếng cười hòa giải hóm hỉnh khi gặp bất đồng ý kiến giữa bạn bè.",
    "status": "approved"
  },
  {
    "word": "Móp đầu",
    "category": "Từ dùng sai nghĩa cố ý",
    "warning_light": "🔴",
    "standard": "Đau đầu / Suy nghĩ nhiều",
    "meaning": "Trạng thái phải suy nghĩ quá mức trước một bài toán hoặc vấn đề khó.",
    "context": "Giải bài hình học này muốn móp đầu luôn mà chưa ra.",
    "advice": "Phóng đại sự khó khăn của bài tập học đường vui vẻ.",
    "status": "approved"
  },
  {
    "word": "Mở bát thành công",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Khởi đầu thuận lợi, suôn sẻ.",
    "meaning": "Đạt được kết quả tốt đẹp ngay từ hành động, bài kiểm tra hoặc dự án đầu tiên để lấy may.",
    "context": "Vừa bước vào kỳ thi đã giật ngay điểm 10 môn Toán, màn mở bát thành công này làm tớ thấy tràn đầy năng lượng",
    "advice": "Tạo tâm lý tự tin, hứng khởi cho cả lớp ngay từ tuần học hoặc học kỳ đầu tiên.",
    "status": "approved"
  },
  {
    "word": "Mở khóa tư duy",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Đổi mới cách suy nghĩ, sáng tạo.",
    "meaning": "Tìm ra một phương pháp học mới, một góc nhìn mới giúp giải quyết vấn đề dễ dàng hơn.",
    "context": "Nhìn bố mẹ quét mã QR ngồi đọc van vách đống từ GenZ rồi gật gù, tớ thấy hệ sinh thái số của tụi mình đã giúp phụ huynh mở khóa tư duy thấu hiểu con cái đỉnh chóp luôn.",
    "advice": "Khuyến khích tư duy phản biện, không rập khuôn máy móc khi giải các bài toán khó.",
    "status": "approved"
  },
  {
    "word": "Mụt lẹo",
    "category": "Từ nói lái",
    "warning_light": "🔴",
    "standard": "Một mạch / Liền",
    "meaning": "Nói lái từ 'Một lèo', nghĩa là làm liền một mạch không nghỉ.",
    "context": "Để mình làm mụt lẹo hết đống bài tập này rồi đi chơi.",
    "advice": "Thích hợp nhắn tin tán gẫu, trò chuyện thân mật.",
    "status": "approved"
  },
  {
    "word": "Năng lượng chữa lành",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Sự an ủi, lan tỏa điều tích cực.",
    "meaning": "Những lời nói, cử chỉ ấm áp giúp người khác vơi đi nỗi buồn và cảm thấy nhẹ lòng hơn.",
    "context": "Đi học về mệt rã rời nma nghe bố mẹ nói lời khuyên tinh tế là thấy ngập tràn năng lượng chữa lành luôn.",
    "advice": "Khuyến khích xây dựng môi trường học đường nhân văn, nơi bạn bè biết quan tâm nhau.",
    "status": "approved"
  },
  {
    "word": "Ném đá",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🔴",
    "standard": "Chỉ trích, công kích đám đông",
    "meaning": "Hành vi đồng loạt để lại bình luận chê bai, chửi bới gắt gao nhằm hạ nhục một cá nhân trên mạng.",
    "context": "Đám đông cư dân mạng kéo vào tổng tấn công trang cá nhân của một người vì một câu nói lỗi.",
    "advice": "Phê phán hành vi bạo lực ngôn từ trên không gian mạng, định hướng lối sống bao dung.",
    "status": "approved"
  },
  {
    "word": "Nhét chữ vào mồm",
    "category": "Khẩu ngữ phản kháng",
    "warning_light": "🔴 Đèn Đỏ",
    "standard": "Vu khống, áp đặt lời nói, bịa đặt",
    "meaning": "Hành vi cố tình tự suy diễn, bịa đặt ra một phát ngôn sai sự thật rồi khẳng định do người khác nói nhằm đổ oan hoặc bôi nhọ họ.",
    "context": "Dùng khi tranh luận gay gắt để bảo vệ bản thân khi bị vu oan. Ví dụ: \"Tớ bảo bài thi khó chứ có bảo thầy cô chấm đắt đâu, đừng có nhét chữ vào mồm tớ.\"",
    "advice": "Sắc thái thô bạo, suồng sã và mang tính quy chụp cao. Tuyệt đối nghiêm cấm dùng trong giao tiếp sư phạm, nói chuyện với người lớn; cần chuyển sang từ ngữ lịch sự khi tranh biện văn minh",
    "status": "approved"
  },
  {
    "word": "Nepo baby",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Đặc quyền gia thế",
    "meaning": "Chỉ con cái người nổi tiếng được thừa hưởng cơ hội từ dòng dõi.",
    "context": "Rich kid đó thăng tiến nhanh đúng kiểu nepo baby.",
    "advice": "Dùng thảo luận khách quan về hiện tượng xã hội.",
    "status": "approved"
  },
  {
    "word": "Nepo baby xịn",
    "category": "Từ mượn tiếng Anh nâng cao",
    "warning_light": "🔴",
    "standard": "Con nhà nòi chính hiệu",
    "meaning": "Chỉ con cái nghệ sĩ lớn được thừa hưởng tài năng và bệ phóng uy tín từ nhỏ.",
    "context": "Thần thái diễn xuất đỉnh cao đúng kiểu nepo baby xịn của gia đình.",
    "advice": "Đánh giá tích cực về sự kế thừa tài năng nghệ thuật dòng dõi.",
    "status": "approved"
  },
  {
    "word": "Nepo baby xịn mịn",
    "category": "Từ mượn tiếng Anh nâng cao",
    "warning_light": "🔴",
    "standard": "Con nhà nòi chính hiệu",
    "meaning": "Chỉ con cái nghệ sĩ lớn được thừa hưởng cả tài năng và bệ phóng uy tín từ gia đình.",
    "context": "Thần thái diễn xuất đỉnh cao đúng kiểu nepo baby xịn mịn của gia đình.",
    "advice": "Đánh giá tích cực về sự kế thừa tài năng nghệ thuật dòng dõi.",
    "status": "approved"
  },
  {
    "word": "Nepo boy",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Quý tử ngậm thìa vàng",
    "meaning": "Chỉ các bạn nam có gia thế khủng, được hưởng nhiều đặc quyền từ bố mẹ.",
    "context": "Cậu ấy là nepo boy, vừa ra trường đã được làm quản lý.",
    "advice": "Thảo luận khách quan về gia thế xã hội trong đời sống trẻ.",
    "status": "approved"
  },
  {
    "word": "Nepo girl",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Ái nữ nhà tài phiệt",
    "meaning": "Chỉ các bạn nữ có gia thế khủng, được dọn sẵn đường để thành công nhờ danh tiếng bố mẹ.",
    "context": "Cô ái nữ nhà chủ tịch đúng là một nepo girl chính hiệu.",
    "advice": "Thảo luận khách quan về gia thế cá nhân trong đời sống.",
    "status": "approved"
  },
  {
    "word": "Nepo girl vip",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Ái nữ quyền lực",
    "meaning": "Chỉ những bạn nữ có gia thế siêu khủng, được xã hội đặc biệt chú ý.",
    "context": "Cô ấy là nepo girl vip, bố làm chủ tịch tập đoàn lớn.",
    "advice": "Thảo luận khách quan về gia thế xã hội của các cá nhân.",
    "status": "approved"
  },
  {
    "word": "Nepo kid",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Đứa trẻ ngậm thìa vàng",
    "meaning": "Từ mượn tương tự nepo baby, chỉ những học sinh có bố mẹ làm lớn, được chiều chuộng từ bé.",
    "context": "Bạn ấy là nepo kid, đi học có xe đưa đón tận cổng trường.",
    "advice": "Nhận xét khách quan về hoàn cảnh gia đình, tránh giọng điệu mỉa mai.",
    "status": "approved"
  },
  {
    "word": "Ngã ở đâu, gấp đôi ở đó",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Càng thất bại càng liều lĩnh hơn.",
    "meaning": "Câu nói đùa về việc tiếp tục phạm sai lầm nặng hơn sau khi đã thất bại một lần.",
    "context": "Bài kiểm tra môn Anh tớ bị thấp, kỳ này tớ quyết tâm ngã ở đâu, gấp đôi ở đó cày thật chắc để giật điểm mười luôn",
    "advice": "Cần định hướng: Nhắc nhở tinh thần \"ngã ở đâu đứng lên ở đó\", rút kinh nghiệm nghiêm túc để tiến bộ.",
    "status": "approved"
  },
  {
    "word": "Ngại ghê",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Xấu hổ, e thẹn",
    "meaning": "Bộc lộ sự ngượng ngùng hóm hỉnh khi được khen ngợi hoặc khi làm điều gì đó lúng túng.",
    "context": "Được bạn bè bất ngờ khen ngợi trước đám đông hoặc vô tình đi nhầm lớp.",
    "advice": "Từ ngữ thể hiện sự duyên dáng, hóm hỉnh để chữa ngượng trong giao tiếp.",
    "status": "approved"
  },
  {
    "word": "Ngáo",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🔴",
    "standard": "Ngơ ngác, mất tập trung",
    "meaning": "Trạng thái đầu óc lơ mơ, làm những việc kỳ lạ do thiếu ngủ hoặc thiếu sự tập trung tinh thần.",
    "context": "Đi vào lớp học nhầm phòng do đầu óc đang suy nghĩ vẩn vơ trên mây.",
    "advice": "Dùng nhắc nhở nhau vui vẻ để tập trung, tránh lạm dụng làm từ ngữ nhục mạ bạn bè.",
    "status": "approved"
  },
  {
    "word": "Ngáo ngơ",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🟡",
    "standard": "Ngơ ngác, lóng ngóng",
    "meaning": "Trạng thái vụng về, lóng ngóng do chưa quen việc hoặc đang bị mất tập trung tạm thời.",
    "context": "Bạn học mới ngày đầu làm trực nhật lớp còn lúng túng chưa biết để chổi ở đâu.",
    "advice": "Dùng miêu tả sự lúng túng vô hại tuổi học trò, cần chủ động đến hỗ trợ bạn mình hướng dẫn.",
    "status": "approved"
  },
  {
    "word": "Ngầu",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🟢",
    "standard": "Phong cách, cá tính",
    "meaning": "Từ lóng chỉ một người có vẻ ngoài, phong cách hoặc hành động cực kỳ chất và ấn tượng.",
    "context": "Khen ngợi một bạn học vừa đàn giỏi vừa hát hay, hoặc có hành động giúp đỡ mọi người.",
    "advice": "Từ ngữ ca ngợi cá tính tích cực, được sử dụng rất phổ biến trong giao tiếp giới trẻ.",
    "status": "approved"
  },
  {
    "word": "Ngoan oai",
    "category": "Từ lóng mạng",
    "warning_light": "🔴",
    "standard": "Ngoan (châm biếm)",
    "meaning": "Biến tấu từ \"ngoan ngoãn\", dùng để chỉ những người ngoài mặt thì tỏ ra nghe lời nhưng bên trong lại ngầm nổi loạn hoặc làm theo ý mình.",
    "context": "Kể câu chuyện giả vờ vâng lời bố mẹ nhưng tối vẫn đi chơi với bạn.",
    "advice": "Thuộc nhóm từ lóng mang tính giải trí cao trên TikTok.",
    "status": "approved"
  },
  {
    "word": "Ngoan xinh yêu",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟢",
    "standard": "Đáng yêu, dễ mến",
    "meaning": "Cụm từ ghép dùng để cưng nựng, khen ngợi một người có tính cách vô cùng dễ thương, dễ mến.",
    "context": "Dùng để khen ngợi người yêu, thú cưng hoặc nói vui với đứa bạn thân ngoan ngoãn.",
    "advice": "Thể hiện cảm xúc ngọt ngào, hóm hỉnh đời thường, giúp gắn kết mối quan hệ thân thiết.",
    "status": "approved"
  },
  {
    "word": "Ngọn hải đăng dẫn đường",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Người dẫn đường tận tụy.",
    "meaning": "Chỉ vai trò định hướng, dìu dắt quan trọng của thầy cô giáo đối với cuộc đời học sinh.",
    "context": "Giám khảo nhận xét cái web từ điển tích hợp này sẽ là ngọn hải đăng dẫn đường giúp học sinh THPT giao tiếp văn minh trên mạng xã hội đó mng.",
    "advice": "Bày tỏ lòng tri ân sâu sắc của học sinh đối với công ơn dạy dỗ của thầy cô.",
    "status": "approved"
  },
  {
    "word": "Ngủ đông",
    "category": "Từ lóng đời sống",
    "warning_light": "🔴",
    "standard": "Ở ẩn / Lười biếng",
    "meaning": "Trạng thái lười biếng, chỉ muốn nằm ở nhà, không muốn đi chơi, đi làm hay tương tác với thế giới bên ngoài.",
    "context": "Than vãn vào những ngày thời tiết lạnh hoặc những lúc áp lực, kiệt sức.",
    "advice": "Thường đi kèm các meme gấu ngủ để thể hiện sự bất lực dễ thương.",
    "status": "approved"
  },
  {
    "word": "Nhìn thấu tâm can",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Thấu hiểu hoàn toàn suy nghĩ của đối phương.",
    "meaning": "Khả năng hiểu rõ suy nghĩ, cảm xúc thực sự của người khác dù họ cố tình che giấu.",
    "context": "Mỗi lần tớ gặp chuyện buồn, bạn ấy chỉ cần liếc mắt phát là nhìn thấu tâm can để rải năng lượng chữa lành cho tớ liền luôn",
    "advice": "Giúp tăng sự tinh tế trong giao tiếp, biết lắng nghe và đồng cảm với bạn bè xung quanh.",
    "status": "approved"
  },
  {
    "word": "Nhọ",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🔴",
    "standard": "Xui xẻo, đen đủi",
    "meaning": "Mượn hình ảnh nhọ nồi đen thui để chỉ việc bản thân liên tục gặp những sự cố không may mắn.",
    "context": "Vừa dắt xe ra khỏi cửa thì trời mưa to lại còn dính thêm thủng săm xe giữa đường.",
    "advice": "Từ cảm thán than vãn hóm hỉnh về sự kém may mắn tạm thời, giúp giải tỏa tâm lý ức chế.",
    "status": "approved"
  },
  {
    "word": "Như một trò đùa",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Thật trớ trêu, khó tin.",
    "meaning": "Diễn tả một tình huống trớ trêu, bất ngờ xảy ra khiến bản thân ngỡ ngàng, không thể tin nổi.",
    "context": "Đời học sinh đôi khi sẽ có những nghịch cảnh đến dồn dập như một trò đùa, nma cậu cứ gạt phăng sự nản chí để kiên trì lật ngược thế cờ nhen.",
    "advice": "Học cách bình tĩnh chấp nhận những biến cố bất ngờ và tìm phương án dự phòng.",
    "status": "approved"
  },
  {
    "word": "No star where",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Không sao đâu",
    "meaning": "Cách dịch hài hước, ngô nghê từng chữ một từ cụm từ \"Không (No) sao (star) đâu (where)\" để tạo tiếng cười.",
    "context": "An ủi nhẹ nhàng bạn bè khi họ lỡ làm đổ nước hoặc đến muộn.",
    "advice": "Chỉ dùng viết tin nhắn vui vẻ với bạn bè, tuyệt đối không dùng trong văn viết chính thống.",
    "status": "approved"
  },
  {
    "word": "Nói chung là cũng ra gì đấy",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Kết quả khá ấn tượng, rất ổn.",
    "meaning": "Lời khen ngợi ở mức độ khá, công nhận thành quả ở mức tốt.",
    "context": "Tinh thần tự học kiên trì giúp cậu giữ vững phong độ và đạt điểm cao, nói chung là cũng ra gì đấy, cố gắng mở khóa tư duy phát triển thêm nhen bạn.",
    "advice": "Dùng để động viên các bạn có sự tiến bộ trong học tập dù chưa đạt mức xuất sắc nhất.",
    "status": "approved"
  },
  {
    "word": "Nói lời đường mật",
    "category": "",
    "warning_light": "🟡",
    "standard": "Lời nói ngọt ngào, khen ngợi khéo.",
    "meaning": "Những câu tán tỉnh khéo léo, ngọt ngào nhưng cần cảnh giác vì có thể thiếu sự chân thành.",
    "context": "Tự dưng nay bạn rải năng lượng chữa lành rồi nói lời đường mật với tớ, quả này chắc chắn là đang tính nhờ vả gì đây rồi.",
    "advice": "Nhắc nhở học sinh tỉnh táo trước những lời hứa hẹn, dụ dỗ không thực tế trên mạng.",
    "status": "approved"
  },
  {
    "word": "Non nớt",
    "category": "Từ lóng rút gọn",
    "warning_light": "🟡",
    "standard": "Thiếu kinh nghiệm",
    "meaning": "Chỉ những người mới làm, còn ngây thơ và dễ bị lừa trong một lĩnh vực.",
    "context": "Mới vào nghề mà đòi đấu với chuyên gia thì còn non nớt lắm.",
    "advice": "Dùng nhắc nhở đối phương cần học hỏi thêm, tránh kiêu ngạo.",
    "status": "approved"
  },
  {
    "word": "Nốt chu sa",
    "category": "Từ mượn ẩn dụ ngữ nghĩa",
    "warning_light": "🟢",
    "standard": "Vết dấu tình cảm khó quên, người cũ khắc cốt ghi tâm",
    "meaning": "Mượn hình ảnh vết chấm đỏ (chu sa) trên ngực hoặc trán để chỉ một người để lại vết dấu tình cảm sâu đậm trong quá khứ, vĩnh viễn không thể xóa nhòa cho dù thời gian trôi qua.",
    "context": "Dùng để hoài niệm về những kỷ niệm đẹp đẽ hoặc tình cảm thời học trò. Ví dụ: \"Hình bóng bff năm ấy chính là nốt chu sa trong cuộc đời tớ.\"",
    "advice": "Mang sắc thái lãng mạn, thanh lịch và lành tính. Học sinh thoải mái dùng chia sẻ với bạn bè; tránh đưa vào các bài làm văn nghị luận chính quy để giữ chuẩn mực.",
    "status": "approved"
  },
  {
    "word": "Nuôi dưỡng đam mê",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Kiên trì theo đuổi sở thích tốt.",
    "meaning": "Quá trình kiên trì theo đuổi và phát triển sở thích, năng khiếu lành mạnh của bản thân.",
    "context": "Cậu vẽ tuyệt đẹp thế này thì ráng nuôi dưỡng đam mê hội họa đi nha, đừng để lịch học dồn dập làm kìm hãm tài năng nha.",
    "advice": "Định hướng học sinh cân bằng giữa việc học văn hóa và phát triển năng khiếu cá nhân.",
    "status": "approved"
  },
  {
    "word": "Nửa mùa",
    "category": "Từ lóng thuần Việt",
    "warning_light": "🟡",
    "standard": "Không tới nơi",
    "meaning": "Chỉ những hành động, phong cách học đòi theo xu hướng nhưng làm chưa tới, trông quê mùa hoặc kệch cỡm.",
    "context": "Nhận xét một outfit phối đồ lỗi hoặc một bài hát mix nhạc chưa chuẩn.",
    "advice": "Mang tính chê bai trực diện, nên cân nhắc khi dùng ngoài đời.",
    "status": "approved"
  },
  {
    "word": "Nước chảy đá mòn",
    "category": "",
    "warning_light": "🟢",
    "standard": "Có công mài sắt có ngày nên kim.",
    "meaning": "Sự kiên trì, bền bỉ làm một việc nhỏ mỗi ngày cuối cùng sẽ đạt được kết quả lớn.",
    "context": "Mấy bài toán hình học ban đầu làm tớ khốn khổ, nma cứ kiên trì mỗi ngày thì nước chảy đá mòn nay đã đạt điểm mười luôn rồi nè",
    "advice": "Động viên học sinh kiên trì ôn tập, tích lũy kiến thức hằng ngày để đạt điểm cao.",
    "status": "approved"
  },
  {
    "word": "Off fan",
    "category": "Từ lóng kết hợp",
    "warning_light": "🟢",
    "standard": "Buổi họp mặt",
    "meaning": "Cách nói ngắn gọn của buổi \"Offline fan club\", nơi người hâm mộ tụ tập để giao lưu, chia sẻ tình cảm với thần tượng.",
    "context": "Lên kế hoạch đi gặp gỡ cộng đồng những người có chung sở thích hâm mộ một nghệ sĩ.",
    "advice": "Từ ngữ phổ thông, lành tính và mang năng lượng kết nối cao.",
    "status": "approved"
  },
  {
    "word": "On mic",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Mở micro nói chuyện",
    "meaning": "Hành động bật mic lên để trò chuyện trực tiếp khi đang chơi game đồng đội hoặc tham gia các cuộc họp trực tuyến.",
    "context": "Rủ bạn bè vào phòng game hoặc phòng chat voice (\"on mic lên đi anh em\").",
    "advice": "Thuộc văn hóa gaming và làm việc từ xa của giới trẻ.",
    "status": "approved"
  },
  {
    "word": "On top",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Dẫn đầu / Đỉnh nhất",
    "meaning": "Chỉ vị trí dẫn đầu, đứng đầu về thành tích, phong độ hoặc sức hút trong một tập thể.",
    "context": "Bài hát mới của idol đang on top các bảng xếp hạng âm nhạc.",
    "advice": "Dùng chúc mừng, ca ngợi thành công của cá nhân hoặc tập thể.",
    "status": "approved"
  },
  {
    "word": "OTP",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Cặp đôi lý tưởng",
    "meaning": "Cặp đôi được người hâm mộ yêu thích và mong muốn họ thành một đôi thực sự ngoài đời.",
    "context": "Bình luận về các diễn viên phim ảnh, ca sĩ thần tượng hoặc truyện tranh.",
    "advice": "Chỉ dùng trong cộng đồng người hâm mộ giải trí, không dùng nơi trang trọng.",
    "status": "approved"
  },
  {
    "word": "Out trend",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟡",
    "standard": "Lỗi thời, lạc hậu",
    "meaning": "Bị tụt lại phía sau, không còn giữ được sức hút so với các trào lưu mới ở hiện tại.",
    "context": "Nhận xét hóm hỉnh về một phong cách quần áo cũ hoặc một câu nói đã bớt hot mạng.",
    "advice": "Dùng vui vẻ khi giao tiếp đời thường để nhắc nhở nhau luôn đổi mới, sáng tạo.",
    "status": "approved"
  },
  {
    "word": "Over hợp",
    "category": "Từ mượn nâng cao",
    "warning_light": "🟡",
    "standard": "Rất xứng đôi",
    "meaning": "Kết hợp 'Over' (quá) và 'Hợp', chỉ sự hòa hợp tuyệt đối trong tình bạn/tình yêu.",
    "context": "Hai đứa đó nói chuyện với nhau đúng kiểu over hợp.",
    "advice": "Lời khen ngợi mối quan hệ khăng khít, ăn ý.",
    "status": "approved"
  },
  {
    "word": "Overthinking",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Suy nghĩ quá nhiều, lo âu",
    "meaning": "Hành vi tự diễn dịch, phức tạp hóa vấn đề quá mức dẫn đến tâm lý lo âu, mệt mỏi.",
    "context": "Chia sẻ tâm sự đêm khuya, nói về tâm lý nhạy cảm, lo lắng cá nhân.",
    "advice": "Có thể dùng làm dẫn chứng tâm lý học học đường khi có định nghĩa rõ ràng.",
    "status": "approved"
  },
  {
    "word": "Ô dề",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Lố lăng / Quá đà",
    "meaning": "Chỉ hành vi, trang phục làm quá lên, gây mất tự nhiên.",
    "context": "Đi học thôi mà làm tóc cầu kỳ nhìn ô dề quá.",
    "advice": "Dùng góp ý khéo léo khi bạn bè có biểu hiện hơi lố.",
    "status": "approved"
  },
  {
    "word": "Ô dề chúa",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🔴",
    "standard": "Kẻ siêu làm màu",
    "meaning": "Chỉ những người chuyên có hành vi, trang phục lố lăng, làm quá ở mọi nơi.",
    "context": "Đi cắm trại mà đi giày cao gót mặc váy dạ hội nhìn đúng ô dề chúa.",
    "advice": "Trêu đùa vui vẻ về phong cách thời trang không phù hợp ngữ cảnh.",
    "status": "approved"
  },
  {
    "word": "Ô dề chúa vip",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🔴",
    "standard": "Kẻ siêu làm màu",
    "meaning": "Chỉ những người chuyên có hành vi, trang phục lố lăng, làm quá ở mọi lúc mọi nơi.",
    "context": "Đi cắm trại trong rừng mà mặc váy dạ hội quét đất nhìn đúng ô dề chúa vip.",
    "advice": "Trêu đùa vui vẻ về phong cách thời trang không phù hợp ngữ cảnh.",
    "status": "approved"
  },
  {
    "word": "Ối dồi ôi luôn",
    "category": "",
    "warning_light": "🔴",
    "standard": "Thật tồi tệ, thật khủng khiếp.",
    "meaning": "Tiếng kêu cảm thán khi chứng kiến một sự việc quá lố lăng, thảm hại hoặc vượt ngoài tầm kiểm soát.",
    "context": "cái lịch học tuần kín mít thế này đúng kiểu ối dồi ôi luôn mng ạ.",
    "advice": "Nhắc nhở học sinh tự soi chiếu hành vi cá nhân để không gây ảnh hưởng đến tập thể.",
    "status": "approved"
  },
  {
    "word": "Ôkela",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Đồng ý, nhất trí",
    "meaning": "Biến tấu từ chữ OK để câu trả lời đồng thuận trở nên vui vẻ, nhẹ nhàng và đáng yêu hơn.",
    "context": "Xác nhận lịch hẹn đi chơi hoặc đồng ý làm bài tập nhóm cùng bạn bè.",
    "advice": "Dùng trong giao tiếp thân mật, tránh lạm dụng trong email, văn bản công việc.",
    "status": "approved"
  },
  {
    "word": "Ổn áp",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Khá tốt / Được đấy",
    "meaning": "Cách nói biến điệu ví von từ máy ổn áp, chỉ mọi việc đang diễn ra tốt đẹp.",
    "context": "Tình hình ôn tập thế này là thấy ổn áp rồi đó.",
    "advice": "Khích lệ tinh thần, tạo sự an tâm trước các thử thách.",
    "status": "approved"
  },
  {
    "word": "Ổn áp",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Khá tốt, ổn định",
    "meaning": "Mượn tên thiết bị điện (Ổn áp) để chỉ một sự việc, tình trạng đang diễn ra tốt đẹp, bình ổn.",
    "context": "Hỏi thăm tình hình học tập, sức khỏe hoặc công việc hằng ngày của nhau.",
    "advice": "Dùng rất phổ biến, tự nhiên trong giao tiếp đời sống của mọi lứa tuổi.",
    "status": "approved"
  },
  {
    "word": "Ổn không",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Câu hỏi thăm tình hình tâm lý",
    "meaning": "Lời hỏi thăm ngắn gọn nhưng thể hiện sự quan tâm sâu sắc đến trạng thái tinh thần của bạn mình.",
    "context": "Hỏi thăm bạn khi thấy họ ngồi buồn một mình hoặc vừa gặp kết quả bài thi không tốt.",
    "advice": "Câu nói xây dựng tinh thần đồng cảm, gắn kết tình bạn lành mạnh trong học đường.",
    "status": "approved"
  },
  {
    "word": "Ông trùm",
    "category": "Từ mượn phim ảnh",
    "warning_light": "🟢",
    "standard": "Bậc thầy / Người giỏi nhất",
    "meaning": "Danh hiệu ca ngợi người đứng đầu, có năng lực xuất sắc nhất trong một việc.",
    "context": "Cậu ấy đúng là ông trùm giải toán nhanh của lớp mình.",
    "advice": "Tôn vinh tài năng, khích lệ tinh thần học tập của cá nhân.",
    "status": "approved"
  },
  {
    "word": "Phá đảo",
    "category": "Thuật ngữ game",
    "warning_light": "🟢",
    "standard": "Hoàn thành xuất sắc",
    "meaning": "Nghĩa gốc là chơi thắng một trò chơi, Gen Z dùng với nghĩa đạt được thành tích cực khủng hoặc ăn sập một quán ăn nào đó.",
    "context": "Kể chuyện đi ăn buffet ăn hết cả menu, hoặc làm bài kiểm tra được điểm tối đa.",
    "advice": "Mang năng lượng bùng nổ, vui vẻ và rất tích cực.",
    "status": "approved"
  },
  {
    "word": "Phanh xích lô",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🔴",
    "standard": "Bóp phanh, dừng lại ngay",
    "meaning": "Mô phỏng tiếng kêu \"Kíttt\" khi bóp phanh xe xích lô, ý bảo dừng ngay một hành động lại.",
    "context": "Ngăn bạn mình lại khi họ sắp nói ra một bí mật hoặc chuẩn bị làm liều.",
    "advice": "Dùng làm tín hiệu dừng lại vui vẻ giữa bạn bè, tránh dùng trong giao tiếp trang trọng.",
    "status": "approved"
  },
  {
    "word": "Phao cứu sinh",
    "category": "Từ lóng học đường",
    "warning_light": "🟡",
    "standard": "Tài liệu trợ giúp",
    "meaning": "Món đồ hoặc người xuất hiện đúng lúc cứu nguy trong kiểm tra.",
    "context": "Đống công thức tóm tắt này chính là phao cứu sinh của tớ.",
    "advice": "Mô tả tầm quan trọng của vật trợ giúp lúc nguy cấp.",
    "status": "approved"
  },
  {
    "word": "Phát cuồng",
    "category": "Từ lóng nâng cao",
    "warning_light": "🟡",
    "standard": "Quá phấn khích",
    "meaning": "Trạng thái sung sướng, hào hứng tột độ trước một sự việc may mắn.",
    "context": "Nhận được vé đi xem ca nhạc làm cả phòng phát cuồng lên.",
    "advice": "Diễn tả niềm vui sướng phóng đại của giới trẻ.",
    "status": "approved"
  },
  {
    "word": "Phèn",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🟡",
    "standard": "Quê mùa, chưa đẹp",
    "meaning": "Mượn hình ảnh phèn chua bám ở ruộng đất để chỉ gu thẩm mỹ, vẻ ngoài chưa được sang trọng.",
    "context": "Nhận xét vui vẻ về một cách phối đồ quần áo nhìn hơi buồn cười, lỗi thời.",
    "advice": "Nên dùng trêu đùa nhẹ nhàng với bạn thân, tránh miệt thị hoàn cảnh của người khác.",
    "status": "approved"
  },
  {
    "word": "Phèn nhưng duyên",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Giản dị nhưng có duyên",
    "meaning": "Khen ngợi một người tuy vẻ ngoài không lộng lẫy, sang trọng nhưng tính cách lại cực kỳ đáng yêu.",
    "context": "Một bạn học ăn mặc rất giản dị nhưng luôn nhiệt tình, hòa đồng giúp đỡ mọi người.",
    "advice": "Lời khen ngợi văn minh, trân trọng nét đẹp tính cách nội tâm hơn vẻ bề ngoài hào nhoáng.",
    "status": "approved"
  },
  {
    "word": "Phép thuật",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟢",
    "standard": "Sự thay đổi diệu kỳ",
    "meaning": "Chỉ tác dụng thần kỳ của các app chỉnh ảnh hoặc việc trang điểm giúp biến đổi nhan sắc.",
    "context": "Đúng là phép thuật của công nghệ, lên hình nhìn khác hẳn.",
    "advice": "Trêu đùa vui vẻ về sự khác biệt giữa ảnh mạng và ngoài đời.",
    "status": "approved"
  },
  {
    "word": "Phép thuật công nghệ",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Sức mạnh của trí tuệ nhân tạo",
    "meaning": "Ca ngợi các phần mềm AI giúp thay đổi hình ảnh, giọng nói thần kỳ.",
    "context": "Bức ảnh này đúng là phép thuật công nghệ, nhìn không ra đời thực.",
    "advice": "Thảo luận về sự phát triển của công nghệ số hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Phép thuật makeup",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Sức mạnh trang điểm",
    "meaning": "Ca ngợi khả năng thay đổi diện mạo thần kỳ nhờ vào tay nghề trang điểm xuất sắc.",
    "context": "Layout trang điểm hôm nay đúng là phép thuật makeup, nhìn không ra luôn.",
    "advice": "Khen ngợi kỹ năng làm đẹp và thay đổi thần thái của các bạn nữ.",
    "status": "approved"
  },
  {
    "word": "Phép thuật makeup xịn",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Trang điểm đỉnh cao",
    "meaning": "Ca ngợi kỹ năng trang điểm xuất sắc giúp thay đổi hoàn toàn diện mạo.",
    "context": "Diện mạo hôm nay đúng là phép thuật makeup xịn, nhìn xinh hẳn.",
    "advice": "Khen ngợi kỹ năng làm đẹp, thay đổi thần thái của các bạn nữ.",
    "status": "approved"
  },
  {
    "word": "Phê lòi",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🔴",
    "standard": "Cực kỳ sung sướng, thích thú",
    "meaning": "Trạng thái phấn khích, thích thú tột độ khi được trải nghiệm một điều tuyệt vời.",
    "context": "Cảm giác khi nghe một bài hát quá hay hoặc ăn một món ăn hợp khẩu vị.",
    "advice": "Chỉ dùng trong trò chuyện phiếm thân mật giữa bạn bè, không dùng trước mặt bề trên.",
    "status": "approved"
  },
  {
    "word": "Phong sát",
    "category": "Từ mượn tiếng Trung",
    "warning_light": "🟡",
    "standard": "Tẩy chay triệt để",
    "meaning": "Từ mượn 'Phong sát', nghĩa là đồng loạt tẩy chay không cho xuất hiện.",
    "context": "Hành vi gian lận thi cử đáng bị cả lớp phóng sát.",
    "advice": "Khẳng định thái độ nghiêm túc chống lại cái xấu.",
    "status": "approved"
  },
  {
    "word": "Phong vị cuộc sống",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Các sắc thái của cuộc đời.",
    "meaning": "Cảm nhận về những trải nghiệm vui, buồn, khó khăn như những gia vị làm cuộc sống thú vị hơn.",
    "context": "Những cuộc combat toxic trên mạng chỉ là thứ phong vị cuộc sống vô tri dễ làm cậu đánh mất chính mình",
    "advice": "Giáo dục thế giới quan tích cực, biết đón nhận thử thách như một cơ hội để trưởng thành.",
    "status": "approved"
  },
  {
    "word": "Phông bạt",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Làm màu / Giả tạo",
    "meaning": "Tạo dựng vẻ ngoài hào nhoáng, sang chảnh để che đậy thực tế nghèo nàn.",
    "context": "Suốt ngày check in xe sang chụp ảnh phông bạt quá.",
    "advice": "Nhận xét phê phán lối sống ảo, làm màu quá mức.",
    "status": "approved"
  },
  {
    "word": "Phờ lốp (Flop)",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Thất bại / Tụt dốc",
    "meaning": "Từ mượn 'Flop', chỉ sự mất tương tác, tụt dốc sức hút.",
    "context": "Kênh mạng xã hội dạo này bị bóp nhìn phờ lốp hẳn.",
    "advice": "Dùng phổ biến trong cộng đồng sáng tạo nội dung số.",
    "status": "approved"
  },
  {
    "word": "Phờ lốp hẳn",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Tụt dốc không phanh",
    "meaning": "Trạng thái sụt giảm nghiêm trọng về mặt tương tác hoặc phong độ thi đấu.",
    "context": "Trận này đội mình đá thiếu gắn kết nhìn phong độ phờ lốp hẳn.",
    "advice": "Dùng đánh giá khách quan về sự đi xuống của một tập thể.",
    "status": "approved"
  },
  {
    "word": "Phờ lốp hẳn luôn",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Tụt dốc không phanh",
    "meaning": "Trạng thái sụt giảm nghiêm trọng về mặt tương tác hoặc phong độ thi đấu của tập thể.",
    "context": "Trận này đội mình đá thiếu gắn kết nên nhìn phong độ phờ lốp hẳn luôn.",
    "advice": "Dùng đánh giá khách quan về sự đi xuống của một tập thể.",
    "status": "approved"
  },
  {
    "word": "Phụt keo",
    "category": "Từ lóng mạng",
    "warning_light": "🔴",
    "standard": "Sững sờ / Đứng hình",
    "meaning": "Diễn tả trạng thái bất ngờ, hoang mang đến mức đơ người, cạn lời, không thể phản ứng trước một tình huống quá vô tri.",
    "context": "Khi bất ngờ bị gọi lên bảng kiểm tra bài cũ mà không thuộc bài.",
    "advice": "Thường đi kèm các video meme hài hước trên TikTok.",
    "status": "approved"
  },
  {
    "word": "Pick-me girl / boy",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Kẻ cố tỏ ra khác biệt",
    "meaning": "Chỉ những người luôn cố tình tỏ ra mình khác biệt, ngây thơ hoặc chịu thiệt thòi để thu hút sự chú ý và lấy lòng người khác giới.",
    "context": "Bàn luận về các nhân vật trong phim hoặc các tình huống drama trên mạng.",
    "advice": "Mang tính định kiến và mỉa mai cao, nên hạn chế dùng để dán nhãn người khác.",
    "status": "approved"
  },
  {
    "word": "Quá đã",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Thỏa mãn, tuyệt vời",
    "meaning": "Cảm giác cực kỳ sảng khoái và hài lòng khi đạt được điều mình mong muốn.",
    "context": "Được uống một cốc nước mát khi trời nóng, hoàn thành xong bài thi khó.",
    "advice": "Từ bộc lộ cảm xúc tích cực, được dùng rộng rãi trong giao tiếp hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Quá hợp lý",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Hoàn toàn chính xác, nhất trí",
    "meaning": "Đồng tình tuyệt đối với một ý kiến hoặc giải pháp được đưa ra, không có điểm phản bác.",
    "context": "Đồng ý với kế hoạch chia nhỏ công việc làm bài tập nhóm của bạn nhóm trưởng.",
    "advice": "Thể hiện sự nhất trí, tinh thần đồng đội cao trong các hoạt động tập thể học đường.",
    "status": "approved"
  },
  {
    "word": "Quá tải hệ thống",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Kiệt sức, bị quá tải kiến thức.",
    "meaning": "Trạng thái đầu óc mệt mỏi, không thể tiếp thu thêm thông tin do học tập hoặc làm việc quá mức.",
    "context": "Khi lịch học dày đặc khiến cậu bị quá tải hệ thống, cứ gạt phăng áp lực để tìm kiếm một chút năng lượng chữa lành từ gia đình nhen",
    "advice": "Nhắc nhở học sinh cần có chế độ nghỉ ngơi, ngủ đủ giấc, đặc biệt là trong mùa thi cử.",
    "status": "approved"
  },
  {
    "word": "Quá trời",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🟡",
    "standard": "Rất nhiều, vượt mức",
    "meaning": "Từ định lượng chỉ số lượng đồ vật hoặc mức độ cảm xúc đạt đến mức tối đa, cường điệu.",
    "context": "Bài tập về nhà được giao quá trời, hoặc hôm nay cả nhóm đi chơi vui quá trời.",
    "advice": "Từ dùng phổ biến hằng ngày đời thường để nhấn mạnh quy mô hoặc cảm xúc của sự việc.",
    "status": "approved"
  },
  {
    "word": "Quá trời quá đất",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🟡",
    "standard": "Quá mức tưởng tượng",
    "meaning": "Cụm từ định lượng cường điệu, chỉ một sự việc hoặc cảm xúc vượt qua giới hạn thông thường.",
    "context": "Bài tập được giao nhiều quá trời quá đất, hoặc hôm nay cả lớp đi cổ vũ văn nghệ vui quá trời quá đất.",
    "advice": "Dùng nhấn mạnh cảm xúc mạnh mẽ đời thường, văn viết nên đổi thành từ \"vô cùng\" hoặc \"rất nhiều\".",
    "status": "approved"
  },
  {
    "word": "Quan trọng là thần thái",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Sự tự tin là cốt lõi.",
    "meaning": "Nhấn mạnh rằng sự tự tin và phong cách của một người mới là yếu tố quyết định sự thành bại.",
    "context": "Hôm nay đi thi vội mang nhầm hai chiếc tất khác màu, nhìn độc lạ Bình Dương xỉu nma nó bảo quan trọng là thần thái để đứng trước hội đồng đánh sập phòng thủ của BGK mng ạ.",
    "advice": "Khích lệ học sinh tự tin thể hiện năng lực cá nhân khi thuyết trình hoặc đứng trước đám đông.",
    "status": "approved"
  },
  {
    "word": "Quay xe",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟡",
    "standard": "Thay đổi ý định phút chót",
    "meaning": "Hành động lật ngược tình thế, thay đổi quyết định hoặc đổi phe một cách đột ngột.",
    "context": "Ban đầu định tham gia câu lạc bộ nhưng phút cuối lại hủy kế hoạch ở nhà.",
    "advice": "Dùng miêu tả sự thay đổi kế hoạch linh hoạt, hóm hỉnh đời thường giữa bạn bè.",
    "status": "approved"
  },
  {
    "word": "Quay xe gấp",
    "category": "Từ lóng mạng xã hội",
    "warning_light": "🟡",
    "standard": "Thay đổi ý định ngay",
    "meaning": "Hành động hủy bỏ quyết định cũ ngay lập tức vì có biến cố.",
    "context": "Nghe tin trời sắp bão là cả nhóm quyết định quay xe gấp.",
    "advice": "Thể hiện phản ứng nhanh nhạy trước tình huống thực tế.",
    "status": "approved"
  },
  {
    "word": "Quần chúng ăn dưa",
    "category": "Thuật ngữ mạng",
    "warning_light": "🟡",
    "standard": "Người ngoài cuộc",
    "meaning": "Chỉ những người không liên quan đến sự việc, chỉ đứng ngoài hóng hớt drama, xem kịch hay.",
    "context": "Khi một vụ bóc phốt nổ ra và mọi người tràn vào bình luận xem tình hình.",
    "advice": "Xuất phát từ mạng xã hội Trung Quốc, mang tính giải trí, vô thưởng vô phạt.",
    "status": "approved"
  },
  {
    "word": "Quẩy",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🟡",
    "standard": "Vui chơi hết mình",
    "meaning": "Hành vi nhảy múa, vui chơi vô cùng cuồng nhiệt và hết mình trong các buổi tiệc, liên hoan tập thể.",
    "context": "Tham gia buổi giao lưu liên hoan văn nghệ cuối năm học cùng với các bạn trong lớp.",
    "advice": "Sử dụng trong không gian giải trí, lễ hội lành mạnh của học sinh nhằm xả stress học đường.",
    "status": "approved"
  },
  {
    "word": "Ra dẻ",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🔴",
    "standard": "Thích thể hiện",
    "meaning": "Cách phát âm 'Ra vẻ', phê phán người cố tỏ ra giỏi giang.",
    "context": "Biết gì đâu mà cứ hay ra dẻ quá bạn ơi.",
    "advice": "Dùng trêu chọc điều chỉnh hành vi kiêu ngạo của bạn bè.",
    "status": "approved"
  },
  {
    "word": "Ra dẻ thôi",
    "category": "Từ ngữ địa phương nâng cao",
    "warning_light": "🔴",
    "standard": "Chỉ được cái bốc phét",
    "meaning": "Lời nhận xét mỉa mai những người chỉ thích thể hiện vẻ bề ngoài chứ bên trong không có gì.",
    "context": "Hát thì phô mà cứ thích cầm mic ra dẻ thôi.",
    "advice": "Dùng trêu đọc, hạ bớt sự kiêu ngạo của đối phương một cách vui vẻ.",
    "status": "approved"
  },
  {
    "word": "Ra dẻ tí thôi",
    "category": "Từ ngữ địa phương nâng cao",
    "warning_light": "🔴",
    "standard": "Khoe khoang một chút",
    "meaning": "Cách nói tự giảm nhẹ hành vi thích thể hiện của bản thân để giảm sự săm soi.",
    "context": "Mình chỉ lên đồ ra dẻ tí thôi chứ không có ý gì đâu.",
    "advice": "Dùng tự phân trần một cách hài hước khi bị bạn bè trêu chọc là làm màu.",
    "status": "approved"
  },
  {
    "word": "Ra dẻ tí thôi mà bạn",
    "category": "Từ ngữ địa phương nâng cao",
    "warning_light": "🔴",
    "standard": "Khoe khoang chút thôi mà bạn",
    "meaning": "Lời tự bào chữa hóm hỉnh khi bị bạn bè bóc phốt hành vi thích thể hiện.",
    "context": "Mình chỉ lên đồ chụp kiểu ảnh ra dẻ tí thôi mà bạn.",
    "advice": "Dùng giảm bớt sự săm soi, giữ không khí vui vẻ trong nhóm.",
    "status": "approved"
  },
  {
    "word": "Ra đảo",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟡",
    "standard": "Khóa tài khoản, cấm truy cập",
    "meaning": "Ví việc bị trục xuất khỏi nhóm mạng xã hội như bị đày ra đảo hoang, không thể tương tác.",
    "context": "Tài khoản mạng xã hội bị vi phạm tiêu chuẩn cộng đồng nên bị admin xóa tên khỏi hội nhóm.",
    "advice": "Thuật ngữ phổ biến trong công nghệ quản trị nội dung mạng xã hội trực tuyến hiện nay.",
    "status": "approved"
  },
  {
    "word": "Ra đi",
    "category": "Từ dùng sai nghĩa cố ý",
    "warning_light": "🔴",
    "standard": "Bị hỏng / Bị mất",
    "meaning": "Chỉ việc một món đồ công nghệ hoặc đồ dùng cá nhân bị hỏng hoàn toàn không sửa được.",
    "context": "Rơi một phát là chiếc tai nghe của mình ra đi luôn rồi.",
    "advice": "Dùng hóm hỉnh mô tả sự cố mất mát đồ đạc đời sống.",
    "status": "approved"
  },
  {
    "word": "Ra đường em nể mình anh",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Tôn trọng duy nhất một người",
    "meaning": "Khẳng định lòng trung thành, sự ngưỡng mộ hoặc tình cảm độc tôn dành cho đối phương.",
    "context": "Thể hiện tình cảm với người yêu hoặc tôn vinh người đàn anh có uy tín.",
    "advice": "Dùng tạo sự tin cậy, hóm hỉnh trong mối quan hệ thân thiết đời thường.",
    "status": "approved"
  },
  {
    "word": "Ra ngô ra khoai",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Giải quyết làm cho rõ lẽ",
    "meaning": "Biến tấu câu thành ngữ dân gian để chỉ việc làm sáng tỏ một vụ mâu thuẫn, tranh chấp đến cùng.",
    "context": "Tổ chức họp lớp phân định rõ ràng trách nhiệm làm hỏng dụng cụ lao động của tập thể.",
    "advice": "Hướng tới hành vi giải quyết mâu thuẫn minh bạch, công bằng và tôn trọng luật lệ học đường.",
    "status": "approved"
  },
  {
    "word": "Rai-gút / Ray-gút",
    "category": "Từ mượn phát âm",
    "warning_light": "🔴",
    "standard": "Rất tốt / Rất hay",
    "meaning": "Cách phát âm tiếng Việt hóa một cách hài hước của cụm từ tiếng Anh \"Very good\".",
    "context": "Khen ngợi một ý tưởng đi chơi của bạn thân, hoặc khen một món ăn ngon.",
    "advice": "Mang tính chất tấu hài, tạo bầu không khí vui vẻ, suồng sã giữa bạn bè.",
    "status": "approved"
  },
  {
    "word": "Ranh giới mong manh",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Khoảng cách giữa cái đúng và cái sai rất nhỏ.",
    "meaning": "Cảnh báo về một hành vi suýt chút nữa là vượt qua chuẩn mực đạo đức hoặc nội quy học đường.",
    "context": "Sử dụng từ lóng mạng để tạo niềm vui và biến nó thành bạo lực ngôn từ xúc phạm nhau có một cái ranh giới mong manh lắm nhen, tụi mình phải tỉnh táo làm chủ hành vi để giữ gìn sự trong sáng của tiếng Việt học đường.",
    "advice": "Nhắc nhở học sinh luôn tỉnh táo để không vi phạm quy chế thi cử hoặc kỷ luật trường.",
    "status": "approved"
  },
  {
    "word": "Real",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Chân thực, hàng chính hãng",
    "meaning": "Đánh giá một người sống thật lòng, không giả tạo hoặc dùng để kiểm tra chất lượng đồ vật.",
    "context": "Nhận xét tính cách thẳng thắn của một người bạn hoặc kiểm tra quần áo chính hãng.",
    "advice": "Dùng ở không gian đời thường thân mật, trong văn viết nên đổi thành từ \"chân thực\".",
    "status": "approved"
  },
  {
    "word": "Real life",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Cuộc sống thực tế, ngoài đời thực",
    "meaning": "Đối chiếu không gian đời thực ngoài đời với không gian ảo trực tuyến trên màn hình máy tính.",
    "context": "Chia sẻ về những hoạt động tình nguyện, thể thao thực tế sau khi tắt máy tính rời mạng.",
    "advice": "Có thể dùng làm thuật ngữ đối chiếu khoa học xã hội khi viết báo cáo nghiên cứu dự thi.",
    "status": "approved"
  },
  {
    "word": "Red flag",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Độc hại / Nguy cơ",
    "meaning": "Dấu hiệu cảnh báo một mối quan hệ không an toàn, kiểm soát.",
    "context": "Mới quen mà đã đòi xem tin nhắn là red flag rồi.",
    "advice": "Dùng nhắc nhở cẩn trọng trong các mối quan hệ.",
    "status": "approved"
  },
  {
    "word": "Rén",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🔴",
    "standard": "Sợ hãi, rụt rè",
    "meaning": "Trạng thái lo sợ, e dè không dám thực hiện một hành động nào đó vì e ngại hậu quả.",
    "context": "Không dám đi qua nhà có chó dữ hoặc ngại ngùng không dám thổ lộ tình cảm.",
    "advice": "Từ miêu tả phản ứng tâm lý lo sợ tự nhiên, dùng vui vẻ đời thường giữa bạn bè.",
    "status": "approved"
  },
  {
    "word": "Rén ngang",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🔴",
    "standard": "Bất ngờ hoảng sợ",
    "meaning": "Đang tự tin bỗng dưng gặp một yếu tố xuất hiện bất thình lình làm cho hoảng sợ ngay lập tức.",
    "context": "Đang nghịch ngợm vui vẻ thì quay lưng lại thấy thầy cô/cha mẹ đang đứng nhìn.",
    "advice": "Miêu tả tình huống giật mình, hoảng hốt đột xuất một cách hóm hỉnh.",
    "status": "approved"
  },
  {
    "word": "Rich kid",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Con nhà giàu",
    "meaning": "Chỉ những đứa trẻ sinh ra trong gia đình có điều kiện kinh tế khủng.",
    "context": "Bạn ấy là rich kid, toàn dùng đồ hiệu đắt tiền.",
    "advice": "Thảo luận khách quan về hoàn cảnh, tránh giọng đố kỵ.",
    "status": "approved"
  },
  {
    "word": "Rớt nết",
    "category": "Từ lóng thuần Việt",
    "warning_light": "🔴",
    "standard": "Vô duyên / Mất hình tượng",
    "meaning": "Chỉ hành động hoặc lời nói tự nhiên quá đà dẫn đến việc đánh mất sự duyên dáng, thanh lịch vốn có.",
    "context": "Khi một hot boy/hot girl có hành động lóng ngóng hoặc phát ngôn cười thả ga mất hình tượng.",
    "advice": "Dùng để trêu đùa nhau là chính, tránh dùng để miệt thị hay xúc phạm nặng nề.",
    "status": "approved"
  },
  {
    "word": "Rung động",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Xao xuyến, nảy sinh tình cảm",
    "meaning": "Cảm giác trái tim bị lỗi nhịp, xao xuyến trước ngoại hình hoặc tính cách của người khác.",
    "context": "Cảm thấy hồi hộp, ngượng ngùng mỗi khi vô tình đi ngang qua người mình thích.",
    "advice": "Từ ngữ văn minh, hoàn toàn có thể đưa vào bài viết phân tích tâm lý lứa tuổi.",
    "status": "approved"
  },
  {
    "word": "Sản xuất theo lô",
    "category": "Từ lóng bối cảnh học đường",
    "warning_light": "🟡",
    "standard": "Hành vi chép phạt, làm bài tập một cách đối phó",
    "meaning": "Cách nói ẩn dụ mượn thuật ngữ kinh tế (Batch Production) để chỉ hành vi học sinh làm bài tập, chép phạt hoặc hoàn thành deadline học đường một cách hàng loạt, rập khuôn, cốt để đối phó cho đủ số lượng chứ không chú trọng chất lượng.",
    "context": "Sử dụng khi than vãn về áp lực bài tập dồn dập hoặc rủ nhau hoàn thành chép phạt cùng lúc. Ví dụ: \"Còn 3 bản cam kết nữa, tối nay phải bật công tắc tập trung để sản xuất theo lô cho kịp nộp cô thôi bbi.\"",
    "advice": "Thuật ngữ mang sắc thái than vãn, đối phó trong học tập. Học sinh nên hạn chế dùng cụm từ này trước mặt giáo viên vì dễ tạo ấn tượng thiếu nghiêm túc; cần chủ động cải thiện phương pháp học tập để phát triển tư duy bền vững, tránh lối học vẹt rập khuôn.",
    "status": "approved"
  },
  {
    "word": "Say nắng",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟢",
    "standard": "Cảm mến nhất thời",
    "meaning": "Tình cảm yêu mến, thích thú một ai đó một cách đột ngột và nhất thời trong thời gian ngắn.",
    "context": "Bất ngờ cảm thấy mến một bạn học mới chuyển trường vì nụ cười duyên dáng.",
    "advice": "Trạng thái cảm xúc học đường quen thuộc, giúp lưu giữ những kỷ niệm đẹp tuổi học trò.",
    "status": "approved"
  },
  {
    "word": "Sập nguồn",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟢",
    "standard": "Kiệt sức, ngủ thiếp đi",
    "meaning": "Mượn hình ảnh thiết bị điện tử hết pin sập nguồn để chỉ sự mệt mỏi tột độ của con người.",
    "context": "Trạng thái ngủ gục ngay sau một ngày học tập, thi cử hoặc lao động vất vả.",
    "advice": "Dùng miêu tả thể trạng kiệt sức hóm hỉnh để nhắc nhở nhau cần nghỉ ngơi, điều độ.",
    "status": "approved"
  },
  {
    "word": "Ship",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟡",
    "standard": "Gán ghép đôi, đẩy thuyền",
    "meaning": "Hành vi ủng hộ, mong muốn và tác động tích cực để hai người nào đó thành một cặp.",
    "context": "Bình luận về nhân vật phim ảnh, truyện tranh hoặc trêu đùa các cặp đôi trong lớp.",
    "advice": "Dùng giải trí trên mạng xã hội, không đưa vào văn bản hành chính hoặc chính luận.",
    "status": "approved"
  },
  {
    "word": "Sĩ vô tri",
    "category": "Từ lóng kết hợp",
    "warning_light": "🔴",
    "standard": "Tự cao ngớ ngẩn",
    "meaning": "Chỉ những người có lòng tự trọng, sĩ diện rất cao nhưng lại hành xử một cách ngốc nghếch, vô lý làm trò cười.",
    "context": "Trêu đứa bạn thân dù không biết đường nhưng vẫn sĩ diện đòi dẫn đường rồi bị lạc.",
    "advice": "Mang sắc thái châm biếm nhẹ nhàng, hài hước để trêu chọc thói quen của bạn bè.",
    "status": "approved"
  },
  {
    "word": "Simp",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Mê muội / Luỵ tình",
    "meaning": "Sự nuông chiều, mê muội người khác một cách mù quáng.",
    "context": "Nó xem phim xong là simp anh nam chính chìm đắm.",
    "advice": "Trêu đùa vui về độ cuồng nhiệt hâm mộ, tránh miệt thị.",
    "status": "approved"
  },
  {
    "word": "Simp chúa",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Kẻ luỵ tình tối cao",
    "meaning": "Người đứng đầu về mức độ nuông chiều, lụy tình và mê muội người yêu một cách mù quáng.",
    "context": "Học bài không học, suốt ngày ngồi nhắn tin cho người yêu đúng là simp chúa.",
    "advice": "Dùng trêu chọc vui vẻ về sự cuồng nhiệt trong tình yêu.",
    "status": "approved"
  },
  {
    "word": "Simp luỵ",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Mê muội đau khổ",
    "meaning": "Sự kết hợp giữa mê muội (Simp) và đau khổ vì tình (Luỵ) tạo thành trạng thái thất tình thảm hại.",
    "context": "Nó simp luỵ đứa con gái khóa dưới đến gầy rộc cả người.",
    "advice": "Tâm sự, chia sẻ và cảnh báo bạn bè tránh sa đà vào tình cảm độc hại.",
    "status": "approved"
  },
  {
    "word": "Simp luỵ chúa",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Vua luỵ tình",
    "meaning": "Bậc thầy về mức độ mê muội, lụy tình nuông chiều người yêu bất chấp đúng sai.",
    "context": "Bị cắm sừng vẫn quay lại xin lỗi thì đúng là simp luỵ chúa rồi.",
    "advice": "Dùng trêu chọc phê phán hành vi lụy tình mù quáng thiếu lý trí.",
    "status": "approved"
  },
  {
    "word": "Simp luỵ chúa vip",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Vua luỵ tình",
    "meaning": "Bậc thầy về mức độ mê muội, lụy tình nuông chiều người yêu bất chấp đúng sai, lý trí.",
    "context": "Bị lừa dối nhiều lần vẫn quay lại nhận lỗi thì đúng là simp luỵ chúa vip rồi.",
    "advice": "Dùng trêu chọc phê phán hành vi lụy tình mù quáng thiếu lý trí.",
    "status": "approved"
  },
  {
    "word": "Simp luỵ nặng",
    "category": "Từ mượn nâng cao",
    "warning_light": "🔴",
    "standard": "Mê muội đau khổ tột cùng",
    "meaning": "Trạng thái si tình đến mức bỏ bê bản thân, luôn chịu thiệt thòi vì người yêu.",
    "context": "Nó suốt ngày đứng chờ dưới mưa đúng là dính simp luỵ nặng.",
    "advice": "Cảnh báo bạn bè tỉnh táo trong tình cảm để bảo vệ bản thân.",
    "status": "approved"
  },
  {
    "word": "Sụm nụ",
    "category": "Khẩu ngữ biểu cảm",
    "warning_light": "🟡",
    "standard": "Bất lực, suy sụp, cạn kiệt năng lượng",
    "meaning": "Trạng thái đột ngột bị \"đứng hình\", mệt mỏi, bất lực tột độ hoặc tắt nụ cười trước một tình huống oái oăm, một biến cố dở khóc dở cười.",
    "context": "Dùng để than vãn vui vẻ về những áp lực hoặc tình huống trớ trêu hằng ngày. Ví dụ: \"Vừa mở đề thi ra thấy trúng tủ đơ, tớ sụm nụ luôn á bbi.\"",
    "advice": "Sắc thái phóng đại, mang tính hài hước bối cảnh mạng xã hội. Học sinh hạn chế dùng suồng sã trước mặt người lớn tuổi để tránh gây mờ nghĩa đứt gãy thông tin; cấm dùng trong bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "Slay",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Xuất sắc / Đỉnh",
    "meaning": "Thể hiện thần thái xuất sắc, làm vô cùng tốt một việc gì đó.",
    "context": "Hôm nay đi diễn nhìn bà mặc bộ váy này slay thực sự!",
    "advice": "Dùng cổ vũ bày tỏ sự ngưỡng mộ trong nhóm bạn.",
    "status": "approved"
  },
  {
    "word": "SOS / Ét-ô-ét",
    "category": "Từ mượn biến tấu",
    "warning_light": "🟡",
    "standard": "Cứu tôi với / Khẩn cấp",
    "meaning": "Mã hiệu cứu trợ quốc tế được Gen Z dùng làm câu cửa miệng trong các tình huống bất lực, trớ trêu.",
    "context": "Khi đối mặt với đống bài tập quá khó, hoặc khi rơi vào tình huống sượng sùng.",
    "advice": "Rất thịnh hành, dùng để tăng tính kịch tính và hài hước cho hoàn cảnh.",
    "status": "approved"
  },
  {
    "word": "Sốc",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🟡",
    "standard": "Kinh ngạc, bàng hoàng",
    "meaning": "Trạng thái tâm lý bị chấn động, bất ngờ tột độ trước một thông tin hoặc sự việc đột ngột.",
    "context": "Nghe tin bạn cùng bàn đạt giải nhất cuộc thi nghiên cứu khoa học cấp quốc gia.",
    "advice": "Từ ngữ bộc lộ cảm xúc mạnh, được chấp nhận dùng phổ biến trong đời sống giao tiếp.",
    "status": "approved"
  },
  {
    "word": "Sốc lọ",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Kinh ngạc / Sửng sốt",
    "meaning": "Bắt nguồn từ chữ 'Sốc', thể hiện sự bất ngờ tột độ trước một tin tức.",
    "context": "Nghe điểm thi xong cả phòng muốn sốc lọ luôn vì quá cao.",
    "advice": "Diễn tả cảm xúc ngỡ ngàng trước kết quả bất ngờ.",
    "status": "approved"
  },
  {
    "word": "Sốc ngang",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Kinh ngạc tột độ, bất ngờ",
    "meaning": "Trạng thái bất thình lình nghe một tin tức quá bất ngờ khiến bản thân ngỡ ngàng.",
    "context": "Nghe tin một bộ phim yêu thích bị hủy chiếu hoặc lịch kiểm tra bị dời đột ngột.",
    "advice": "Dùng bộc lộ cảm xúc mạnh đời thường, văn viết nên đổi thành từ \"kinh ngạc\".",
    "status": "approved"
  },
  {
    "word": "Sốc toàn tập",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Bàng hoàng hoàn toàn",
    "meaning": "Trạng thái tâm lý bị chấn động mạnh, ngỡ ngàng toàn bộ từ đầu đến cuối trước một thông tin bất ngờ.",
    "context": "Nghe tin nhà trường thay đổi đột ngột toàn bộ lịch thi học kỳ sớm hơn một tuần.",
    "advice": "Bộc lộ phản ứng kinh ngạc đời thường, giúp giải tỏa tâm lý bất ngờ trước khi tìm giải pháp xử lý.",
    "status": "approved"
  },
  {
    "word": "Sống ảo",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟢",
    "standard": "Chăm chút hình ảnh trên mạng",
    "meaning": "Hành vi quá chú trọng vào việc đăng ảnh, câu tương tác trên mạng xã hội mà xa rời cuộc sống thực tế.",
    "context": "Dành hàng giờ đồng hồ để chỉnh sửa một bức ảnh đăng Facebook chỉ để đếm lượt yêu thích.",
    "advice": "Lời nhắc nhở ý nghĩa về việc cân bằng giữa cuộc sống thực tế với thế giới ảo trực tuyến.",
    "status": "approved"
  },
  {
    "word": "Sốp / Shop",
    "category": "Từ mượn phát âm",
    "warning_light": "🟢",
    "standard": "Người bán hàng / Bạn",
    "meaning": "Cách gọi chệch đi của từ \"Shop\" (cửa hàng), được Gen Z dùng như một đại từ nhân xưng thân mật để gọi đối phương.",
    "context": "Nhắn tin hỏi mua đồ, hoặc nói chuyện vui vẻ với bạn bè (\"Nghe tôi bảo này sốp ơi\").",
    "advice": "Tạo cảm giác gần gũi, dễ thương và rất phổ biến trong văn hóa mua sắm online.",
    "status": "approved"
  },
  {
    "word": "Spam",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Gửi tin nhắn rác bừa bãi",
    "meaning": "Hành vi rải tin nhắn hoặc bình luận trùng lặp liên tục gây phiền toái, nghẽn mạng.",
    "context": "Nhắc nhở thành viên trong nhóm lớp không gửi sticker liên tục gây trôi tin nhắn thông báo.",
    "advice": "Được dùng rộng rãi trong thuật ngữ tin học đời sống và công nghệ thông tin.",
    "status": "approved"
  },
  {
    "word": "Stress nhẹ",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟡",
    "standard": "Áp lực vừa phải",
    "meaning": "Trạng thái mệt mỏi, áp lực ở mức độ vừa phải do bài vở hoặc công việc gây ra.",
    "context": "Tâm sự về mùa thi cử căng thẳng, áp lực điểm số với bạn bè.",
    "advice": "Có thể dùng làm trạng thái chia sẻ hóm hỉnh để cùng bạn bè giảm áp lực học đường.",
    "status": "approved"
  },
  {
    "word": "Sự im lặng đáng sợ",
    "category": "",
    "warning_light": "🟡",
    "standard": "Bầu không khí căng thẳng, im lặng.",
    "meaning": "Bầu không khí căng thẳng, im lặng đột ngột khi cả lớp không ai làm được bài hoặc khi thầy cô nghiêm khắc.",
    "context": "Cô giáo bước vào lớp rồi bảo lấy giấy ra làm bài kiểm tra hỏa tốc, cả căn phòng lập tức bao trùm bởi sự im lặng đáng sợ",
    "advice": "Nhắc nhở học sinh cần có sự chuẩn bị bài bài bản trước khi đến lớp để tự tin phát biểu.",
    "status": "approved"
  },
  {
    "word": "Sự trỗi dậy của thực dân Zalo",
    "category": "Biến thể ẩn dụ ngữ nghĩa",
    "warning_light": "🟡",
    "standard": "Hiện trạng quá tải thông tin từ các nhóm chat học tập/công việc",
    "meaning": "Cách nói hài hước, phóng đại về việc ứng dụng Zalo đang \"xâm chiếm\" toàn bộ thời gian riêng tư của cá nhân khi liên tục xuất hiện các nhóm chat thông báo từ nhà trường, lớp học, thầy cô hoặc công việc.",
    "context": "Sử dụng khi than phiền về áp lực tin nhắn, deadline hoặc tiếng chuông thông báo nhóm dồn dập vào giờ nghỉ ngơi. Ví dụ: \"Tối chủ nhật rồi nma app cứ nổ tin nhắn liên tục, đúng là sự trỗi dậy của thực dân Zalo.\"",
    "advice": "Thuật ngữ mang sắc thái than vãn, châm biếm nhẹ. Học sinh nên hạn chế dùng trực tiếp trước mặt thầy cô giáo để tránh gây cảm giác bất kính; cần học cách quản lý thời gian số và tắt thông báo khi cần thiết để bảo vệ sức khỏe tinh thần.",
    "status": "approved"
  },
  {
    "word": "Sugar baby",
    "category": "Từ lóng lối sống",
    "warning_light": "🔴",
    "standard": "Mối quan hệ bao nuôi, đổi chác vật chất",
    "meaning": "Thuật ngữ chỉ những người trẻ (thường là học sinh, sinh viên) nhận sự hỗ trợ về tài chính, quà cáp từ những người lớn tuổi (sugar daddy/mommy) để đổi lại sự đồng hành hoặc các mối quan hệ tình cảm.",
    "context": "Xuất hiện chủ yếu trong các bài viết cảnh báo tệ nạn xã hội, các cuộc thảo luận về lối sống thực dụng trên mạng hoặc lời trêu chọc tiêu cực. Ví dụ: \"Học không lo học suốt ngày mơ mộng làm sugar baby ăn nói xà lơ quá bạn.\"",
    "advice": "Thuật ngữ thuộc nhóm nhạy cảm, vi phạm nghiêm trọng chuẩn mực đạo đức học đường. Nghiêm cấm tuyệt đối sử dụng trong giao tiếp sư phạm, ở nhà với bố mẹ và cần loại bỏ khỏi ngôn ngữ hằng ngày để xây dựng lối sống bền vững [2.2].",
    "status": "approved"
  },
  {
    "word": "Sương sương thôi",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🔴",
    "standard": "Một chút, mức độ vừa phải.",
    "meaning": "Diễn tả mức độ nhẹ nhàng, vừa phải, một chút ít (thường dùng cho trang điểm, ăn uống, làm bài).",
    "context": "Dùng từ lóng mạng để trêu đùa vui vẻ với bạn bè sương sương thôi thì hoàn toàn lành tính",
    "advice": "Giáo dục tính chừng mực, biết đủ trong tiêu dùng và sinh hoạt thường ngày.",
    "status": "approved"
  },
  {
    "word": "Tạch rồi",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🟡",
    "standard": "Thi trượt, thất bại",
    "meaning": "Diễn tả trạng thái một bài kiểm tra hoặc một kế hoạch đã bị thất bại, không đạt điểm qua.",
    "context": "Nói về việc làm bài thi không tốt hoặc bị trượt một mục tiêu nào đó.",
    "advice": "Dùng giải tỏa tâm lý hóm hỉnh với bạn bè, tránh dùng trong đơn từ chính thống.",
    "status": "approved"
  },
  {
    "word": "Tái châu",
    "category": "Từ nói lái",
    "warning_light": "🔴",
    "standard": "Xuất sắc",
    "meaning": "Nói lái từ 'Tái chanh', bổ trợ cho keo lì tạo thành cụm từ khen.",
    "context": "Visual hôm nay đúng là keo lì tái châu.",
    "advice": "Dùng linh hoạt trong cộng đồng xu hướng làm đẹp.",
    "status": "approved"
  },
  {
    "word": "Tấm chiếu mới",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Chưa có trải nghiệm",
    "meaning": "Mượn hình ảnh chiếc chiếu mới mua chưa từng trải ra đất để chỉ người còn ngây thơ, chưa có kinh nghiệm sự đời.",
    "context": "Học sinh mới bước vào trường chưa nắm rõ các quy định khắt khe của thầy cô giám thị.",
    "advice": "Dùng trêu đùa vui vẻ giúp nhắc nhở nhau tích lũy kinh nghiệm sống, tránh sơ suất.",
    "status": "approved"
  },
  {
    "word": "Tâm linh không đùa được",
    "category": "Cụm từ xu hướng",
    "warning_light": "🟡",
    "standard": "Sự trùng hợp kỳ lạ",
    "meaning": "Câu cửa miệng khi gặp phải những sự việc trùng hợp đến mức khó tin, tưởng như có thế lực siêu nhiên sắp đặt.",
    "context": "Đoán bừa đáp án bài thi mà đúng, hoặc vừa nhắc đến ai đó thì người đó xuất hiện.",
    "advice": "Mang tính chất vui đùa, giải thích cho những sự trùng hợp ngẫu nhiên trong đời sống.",
    "status": "approved"
  },
  {
    "word": "Tẻn tẻn, mát mát",
    "category": "Khẩu ngữ biểu cảm",
    "warning_light": "🟡",
    "standard": "Thong dong, lén lút, từ từ",
    "meaning": "Trạng thái di chuyển hoặc làm một việc gì đó một cách chậm rãi, lầm lũi, có chút lén lút nhằm né tránh sự chú ý của người xung quanh.",
    "context": "Dùng khi trêu chọc hành vi đi lại hoặc làm việc của bạn bè. Ví dụ: \"Trống đánh vào lớp rồi mà còn đi tẻn tẻn ngoài sân trường kìa bbi.\"",
    "advice": "Sắc thái suồng sã, vui vẻ đời thường. Học sinh thoải mái dùng với bạn bè; tránh nói cụt ngủn như vậy khi thưa gửi với thầy cô, cha mẹ.",
    "status": "approved"
  },
  {
    "word": "Thả thính",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟡",
    "standard": "Cố ý thu hút tình cảm",
    "meaning": "Hành vi cố tình dùng lời nói, hình ảnh ẩn ý nhằm lôi cuốn, tạo sự chú ý tình cảm từ người khác.",
    "context": "Đăng một dòng trạng thái tâm trạng bâng quơ lên mạng để gây chú ý với ai đó.",
    "advice": "Thể hiện tâm lý tuổi mới lớn hóm hỉnh, tránh dùng bừa bãi tạo sự hiểu lầm.",
    "status": "approved"
  },
  {
    "word": "Thả tim",
    "category": "Từ lóng mạng xã hội",
    "warning_light": "🟡",
    "standard": "Bày tỏ yêu thích",
    "meaning": "Bấm nút biểu tượng trái tim để thể hiện sự đồng tình, yêu mến bài đăng.",
    "context": "Nhớ vào thả tim cho bức ảnh mới của tớ nhé bạn hiền.",
    "advice": "Tương tác, kết nối tình bạn trên không gian số.",
    "status": "approved"
  },
  {
    "word": "Thả trôi cảm xúc",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Giải tỏa căng thẳng, thư giãn tâm trí.",
    "meaning": "Để cho bản thân được thư giãn, giải tỏa mọi căng thẳng sau một thời gian dài áp lực.",
    "context": "Vừa cày xong cái đề cương học kỳ hack não, chủ nhật này tớ quyết tâm thả trôi cảm xúc đi ăn uống mướt rượt với bạn bè thôi",
    "advice": "Khuyến khích các hoạt động giải trí lành mạnh như thể thao, âm nhạc sau giờ học.",
    "status": "approved"
  },
  {
    "word": "Thao túng tâm lý",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Điều khiển suy nghĩ",
    "meaning": "Hành vi dùng lời nói ẩn ý để khiến đối phương nghi ngờ bản thân và phải làm theo ý mình.",
    "context": "Thầy cô phân tích thấu đáo giúp học sinh tự nhận ra lỗi sai của hành vi lệch lạc.",
    "advice": "Thuật ngữ tâm lý học xã hội cực kỳ giá trị để phân tích nhận thức hành vi giới trẻ.",
    "status": "approved"
  },
  {
    "word": "Thao túng thị trường",
    "category": "Từ lóng phóng đại",
    "warning_light": "🟡",
    "standard": "Gây bão mua sắm",
    "meaning": "Cách nói quá lên khi một cá nhân hoặc một món đồ ăn/thức uống đột ngột trở nên cực hot, khiến ai ai cũng đổ xô đi mua.",
    "context": "Nói về các món trend như bánh đồng xu, trà chanh giã tay, hoặc gỏi gà măng cụt.",
    "advice": "Phản ánh đúng tính chất thay đổi nhanh chóng của các trào lưu ẩm thực, thời trang.",
    "status": "approved"
  },
  {
    "word": "Thảo mai",
    "category": "Từ lóng dán nhãn thái độ",
    "warning_light": "🔴",
    "standard": "Giả tạo, hai mặt, không thật lòng",
    "meaning": "Kiểu ứng xử bề ngoài thì tỏ ra ngọt ngào, hiền lành, tử tế nhưng bên trong lại có ý đồ khác hoặc nói xấu sau lưng, không xuất phát từ sự chân thành.",
    "context": "Dùng khi phê phán hoặc cảnh báo về lối sống giả tạo, hai mặt của một cá nhân [2.2]. Ví dụ: \"Trước mặt thì bff ngọt ngào nma sau lưng đi rải cá thối, đúng là thảo mai.\"",
    "advice": "Mang sắc thái công kích, dán nhãn định kiến tiêu cực. Tuyệt đối nghiêm cấm sử dụng trong môi trường học đường, bài kiểm tra và giao tiếp sư phạm hành chính.",
    "status": "approved"
  },
  {
    "word": "Thắng đời 1:0",
    "category": "Từ lóng phóng đại",
    "warning_light": "🟢",
    "standard": "Vượt qua nghịch cảnh, đạt thành công lớn",
    "meaning": "Cách nói đầy tự hào và vui sướng khi bản thân lật ngược thế cờ, vượt qua một thử thách khó khăn hoặc đạt được mục tiêu lớn mang lại cảm giác mãn nguyện.",
    "context": "Dùng khi ăn mừng thành tích học tập hoặc vượt qua áp lực. Ví dụ: \"Nhận kết quả thi học kỳ điểm kịch trần, cảm giác như thắng đời 1:0 vậy mng.\"",
    "advice": "Mang năng lượng tích cực, khích lệ bản lĩnh tự tin. Học sinh thoải mái dùng với bạn bè; tránh đưa vào bài làm văn nghị luận nghiêm túc.",
    "status": "approved"
  },
  {
    "word": "Thân chưa mà giỡn",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Giữ khoảng cách / Thiếu lịch sự",
    "meaning": "Câu nói dùng để thiết lập ranh giới giao tiếp khi một người chưa quen biết thân thiết nhưng đã có những lời nói hoặc hành động đùa cợt quá đà, thiếu chừng mực.",
    "context": "Cậu ta mới vào nhóm được một ngày mà đã buông lời châm biếm, toxic bài viết của mng, tớ muốn bật chế độ thân chưa mà giỡn để nhắc nhở phân định ranh giới luôn",
    "advice": "Rất có giá trị giáo dục. Giúp học sinh ý thức về kỹ năng thiết lập ranh giới cá nhân, đồng thời nhắc nhở tôn trọng không gian và sự riêng tư của người khác trong giao tiếp ứng xử văn minh.",
    "status": "approved"
  },
  {
    "word": "Thật luôn hả",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Câu hỏi xác minh kinh ngạc",
    "meaning": "Câu hỏi bộc lộ sự ngỡ ngàng, hoài nghi, bắt buộc đối phương phải khẳng định lại tính xác thực.",
    "context": "Nghe bạn thân thông báo mình vừa đạt điểm tối đa môn toán trong kỳ thi thử của trường.",
    "advice": "Dùng bộc lộ cảm xúc trầm trồ vui vẻ đời thường, giúp tăng tính tương tác khi trò chuyện.",
    "status": "approved"
  },
  {
    "word": "Thấy sang bắt quàng làm họ",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Thấy người giàu thì nịnh bợ.",
    "meaning": "Châm biếm những người thấy ai đó giàu có, nổi tiếng thì lập tức tìm cách nhận người quen.",
    "context": "Thấy tớ có bộ tài liệu ôn thi học kỳ đạt điểm kịch trần của học bá liền nói lời đường mật rồi thấy sang bắt quàng làm họ kêu thân thiết đồ á",
    "advice": "Giáo dục lòng tự trọng, sự chân thành trong các mối quan hệ bè bạn.",
    "status": "approved"
  },
  {
    "word": "Thoi thóp",
    "category": "Từ dùng sai nghĩa cố ý",
    "warning_light": "🔴",
    "standard": "Sắp hết pin",
    "meaning": "Dùng chỉ tình trạng điện thoại hoặc cơ thể sắp cạn năng lượng.",
    "context": "Điện thoại còn 1% đang thoi thóp chờ cục sạc.",
    "advice": "Ngôn ngữ hình ảnh hóm hỉnh đời sống công nghệ.",
    "status": "approved"
  },
  {
    "word": "Thong dông",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🔴",
    "standard": "Thư thả / Chậm rãi",
    "meaning": "Trạng thái đi lại, làm việc một cách bình tĩnh, không vội vã.",
    "context": "Cứ thong dông đi bộ ngắm cảnh, việc gì mà phải vội.",
    "advice": "Khuyên bạn bè sống chậm lại, tận hưởng cuộc sống.",
    "status": "approved"
  },
  {
    "word": "Thế hệ cợt nhả",
    "category": "Từ lóng dán nhãn xã hội",
    "warning_light": "🟡",
    "standard": "Xu hướng dùng sự hài hước để đối diện áp lực",
    "meaning": "Khái niệm chỉ bộ phận người trẻ (GenZ) có thói quen biến các áp lực, thử thách lớn trong cuộc sống, học tập thành những câu chuyện đùa, lời nói châm biếm nhằm giải tỏa căng thẳng.",
    "context": "Dùng khi nói về phong cách sống hoặc cách vượt qua áp lực của lứa tuổi. Ví dụ: \"Deadline dí vượt mức pickleball nma tụi tớ vẫn làm meme cười, đúng là thế hệ cợt nhả.\"",
    "advice": "Sắc thái tự trào mang tính tâm lý số. Học sinh không dùng cụm từ này trong bài kiểm tra, nghị luận chính quy; cần biết điểm dừng để tránh biến thành thái độ cợt nhả, thiếu nghiêm túc thực sự.",
    "status": "approved"
  },
  {
    "word": "Thua Gia Cát Lượng đúng cây quạt",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Thông minh / Khôn khéo",
    "meaning": "Khẩu ngữ khẳng định một người có tư duy cực kỳ sắc sảo, thông minh và mưu lược. Cách nói phóng đại hài hước rằng họ giỏi ngang ngửa nhà quân sư Gia Cát Lượng, chỉ thiếu mỗi chiếc quạt lông vũ.",
    "context": "Đề thi môn Văn trúng tủ in hệt cái đề cương tớ cày cuốc đêm qua, phen này tớ thua Gia Cát Lượng đúng cây quạt thôi á",
    "advice": "Khuyến khích dùng để khen ngợi, cổ vũ trí tuệ, khả năng sáng tạo và tư duy logic của bạn bè trong học tập",
    "status": "approved"
  },
  {
    "word": "Thuyền trưởng chèo lái",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Người thủ lĩnh, người dẫn đường.",
    "meaning": "Chỉ người đứng đầu, người dẫn dắt tập thể vượt qua khó khăn để đi đến đích thành công.",
    "context": "Được tin tưởng bầu làm thuyền trưởng chèo lái bài tập nhóm, tớ đã cùng đồng đội đồng lòng tát biển Đông đạt kết quả cao nhất",
    "advice": "Tôn vinh vai trò của Lớp trưởng, Bí thư hoặc Thầy cô chủ nhiệm trong việc xây dựng lớp học.",
    "status": "approved"
  },
  {
    "word": "Thử thách lòng kiên nhẫn",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Tình huống thử thách sự nhẫn nại.",
    "meaning": "Gặp phải một tình huống rắc rối, lặp đi lặp lại khiến bản thân dễ bị mất bình tĩnh.",
    "context": "Lịch học dày đặc hay những bài toán hình học phức tạp thực chất chỉ là một thử thách lòng kiên nhẫn của tớ mà thôi",
    "advice": "Giáo dục tính kiên nhẫn, khả năng kiềm chế cảm xúc tiêu cực khi làm việc nhóm.",
    "status": "approved"
  },
  {
    "word": "Tí nị / Teeny",
    "category": "Từ lóng phát âm",
    "warning_light": "🔴",
    "standard": "Nhỏ bé / Đáng yêu",
    "meaning": "Chỉ những món đồ hoặc những người có kích thước nhỏ nhắn, dễ thương, khiến người khác muốn che chở.",
    "context": "Khen một bé thú cưng mới nuôi, hoặc nhận xét về một món phụ kiện nhỏ xinh.",
    "advice": "Rất lành tính, mang năng lượng tích cực và đáng yêu.",
    "status": "approved"
  },
  {
    "word": "Tia sáng cuối đường hầm",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Hy vọng mới xuất hiện khi bế tắc.",
    "meaning": "Một hy vọng hoặc giải pháp xuất hiện vào bối cảnh bế tắc, khó khăn nhất.",
    "context": "Hệ thống đứng hình vì cái web từ điển lỗi kết nối dữ liệu JSON, tự dưng phát hiện ra do đặt lệch tên biến đầu não đúng là tia sáng cuối đường hầm cứu nguy cho đề tài luôn",
    "advice": "Động viên tinh thần lạc quan, kiên trì tìm kiếm giải pháp cho các bài toán/tình huống khó.",
    "status": "approved"
  },
  {
    "word": "Tiền nhiều để làm gì?",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Giá trị thực sự của cuộc sống.",
    "meaning": "Câu hỏi triết lý châm biếm về mục đích sống, nhắc nhở rằng vật chất không phải là tất cả.",
    "context": "Nếu cậu chỉ lo cày cuốc kiếm tiền nma lại để rơi vào ranh giới mong manh đánh mất chính mình, thì tiền nhiều để làm gì?",
    "advice": "Định hướng học sinh cân bằng giữa việc tìm kiếm vật chất và bồi đắp giá trị tinh thần.",
    "status": "approved"
  },
  {
    "word": "Tiếng gọi con tim",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Theo đuổi đam mê chân chính.",
    "meaning": "Làm việc dựa trên đam mê, sở thích thực sự và lý tưởng sống lành mạnh của chính mình.",
    "context": "Khi đứng trước ngã rẽ chọn ngành học áp lực, cậu cứ tỉnh táo lắng nghe tiếng gọi con tim kết hợp với năng lực thực tế để mở khóa tư duy đi tìm chân lý",
    "advice": "Định hướng học sinh trong việc lựa chọn khối học, ngành nghề phù hợp với sở thích bản thân.",
    "status": "approved"
  },
  {
    "word": "Tình bạn diệu kỳ",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Tình bạn chân thành, cao đẹp.",
    "meaning": "Mối quan hệ gắn bó, trong sáng và luôn giúp đỡ nhau tiến bộ trong suốt những năm tháng học trò.",
    "context": "Thay vì sống thảo mai giả trân gây đổ vỡ niềm tin, tụi mình hãy luôn giữ vững một tình bạn diệu kỳ nơi học đường nhen.",
    "advice": "Ca ngợi và lan tỏa tinh thần đoàn kết, xây dựng những tình bạn đẹp dưới mái trường.",
    "status": "approved"
  },
  {
    "word": "Tỉnh lại đi",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Hãy thực tế lên, đừng ảo tưởng",
    "meaning": "Lời nhắc nhở đối phương ngừng mơ mộng hão huyền hoặc dừng suy nghĩ phi thực tế lại.",
    "context": "Bạn thân mơ ước trúng số độc đắc để mua siêu xe trong khi không chịu học bài làm bài.",
    "advice": "Lời khuyên thẳng thắn, hóm hỉnh kéo bạn mình quay trở lại với mục tiêu học tập thực tế.",
    "status": "approved"
  },
  {
    "word": "Tỉnh táo",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Sáng suốt, tỉnh ngộ",
    "meaning": "Lời nhắc nhở bản thân hoặc người khác phải giữ cái đầu lạnh, không bị lừa gạt bởi bẫy tâm lý.",
    "context": "Nhận diện được các chiêu trò lừa đảo trúng thưởng hoặc tin tức giả trên mạng xã hội.",
    "advice": "Lời khuyên giáo dục hành vi ứng xử cực kỳ cần thiết cho học sinh trên không gian mạng.",
    "status": "approved"
  },
  {
    "word": "Tỉnh táo lên",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Hãy sáng suốt, ngừng mơ mộng",
    "meaning": "Lời cảnh tỉnh mạnh mẽ giúp đối phương thoát khỏi suy nghĩ viển vông hoặc bẫy tâm lý sai lầm.",
    "context": "Nhắc nhở bạn thân ngừng thức đêm cày game và tập trung ôn thi vì kỳ thi đã cận kề.",
    "advice": "Lời khuyên thẳng thắn, có tính xây dựng cao giúp định hướng hành vi học tập lành mạnh.",
    "status": "approved"
  },
  {
    "word": "Tình yêu sét đánh",
    "category": "Từ dùng sai nghĩa cố ý",
    "warning_light": "🟡",
    "standard": "Say nắng tức thì",
    "meaning": "Cách GenZ dùng để chỉ việc mê mẩn một món đồ ăn hoặc quần áo.",
    "context": "Nhìn thấy chiếc túi này là dính tình yêu sét đánh luôn.",
    "advice": "Dùng trong mua sắm thời trang mạng xã hội.",
    "status": "approved"
  },
  {
    "word": "Tỏ tình",
    "category": "Từ lóng rút gọn",
    "warning_light": "🟢",
    "standard": "Bộc lộ tình cảm",
    "meaning": "Hành động nói lời yêu thích với đối phương một cách trực tiếp.",
    "context": "Nó gom hết dũng cảm để tỏ tình với cô bạn thân.",
    "advice": "Chia sẻ tâm sự chuyện tình cảm lứa tuổi học đường.",
    "status": "approved"
  },
  {
    "word": "Toang",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Hỏng việc / Đổ vỡ",
    "meaning": "Chỉ một kế hoạch hoặc một tình huống bị thất bại hoàn toàn.",
    "context": "Quên mang tài liệu thuyết trình là xác định toang rồi.",
    "advice": "Than thở vui vẻ trước các sự cố ngoài ý muốn.",
    "status": "approved"
  },
  {
    "word": "Toang rồi",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟡",
    "standard": "Hỏng bét rồi, đổ vỡ rồi",
    "meaning": "Tiếng đổ vỡ của đồ sứ, chỉ một kế hoạch hoặc một sự việc đã bị thất bại hoàn toàn.",
    "context": "Phát hiện ra mình quên mang tài liệu đi thi hoặc lỡ làm hỏng một kế hoạch.",
    "advice": "Từ cảm thán nhận diện sự cố đời thường, dùng trò chuyện vui để cùng tìm hướng xử lý.",
    "status": "approved"
  },
  {
    "word": "Top trend",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟡",
    "standard": "Xu hướng hàng đầu",
    "meaning": "Đứng ở vị trí dẫn đầu trong danh sách các trào lưu được quan tâm, tìm kiếm nhiều nhất.",
    "context": "Theo dõi bảng xếp hạng video, bài hát đang thu hút giới trẻ trực tuyến trên internet.",
    "advice": "Thích hợp sử dụng trong các chủ đề thảo luận về công nghệ truyền thông số.",
    "status": "approved"
  },
  {
    "word": "Toxic",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Độc hại, tiêu cực",
    "meaning": "Chỉ những người hoặc môi trường luôn gieo rắc sự đố kỵ, tiêu cực và xấu xa cho người khác.",
    "context": "Đánh giá một mối quan hệ, một môi trường làm việc nhóm hoặc một hội nhóm mạng xã hội.",
    "advice": "Có thể dùng làm dẫn chứng nghị luận xã hội học đường khi có định nghĩa rõ ràng.",
    "status": "approved"
  },
  {
    "word": "Tôi là nạn nhân của...",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Bị cuốn theo một trào lưu",
    "meaning": "Cách nói vui vẻ, trào phúng về việc mình bị mê mệt, nghiện một món ăn hoặc bài hát nào đó.",
    "context": "Mua trà sữa liên tục vì quá thèm, nghe đi nghe lại một giai điệu hot mạng.",
    "advice": "Dùng trào phúng bản thân hóm hỉnh trên mạng xã hội, không dùng trong văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Tới công chuyện",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Có biến lớn, gặp rắc rối",
    "meaning": "Diễn tả tình huống một sự việc bất ngờ xảy ra đòi hỏi phải lao vào giải quyết ngay lập tức.",
    "context": "Thấy mẹ chuẩn bị kiểm tra sổ liên lạc điện tử, hoặc nhóm trưởng réo gọi làm bài tập.",
    "advice": "Câu nói cảm thán hóm hỉnh, tạo không khí vui vẻ trước áp lực công việc đời thường.",
    "status": "approved"
  },
  {
    "word": "Tới công chuyện luôn",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Sắp có việc lớn cần làm rồi.",
    "meaning": "Dự báo về một rắc rối lớn sắp xảy ra hoặc có một việc hệ trọng bắt buộc phải giải quyết ngay.",
    "context": "Đang nằm thả trôi cảm xúc lười chảy thây mà thấy mẹ nó đứng ngay sau lưng gạt phăng nụ cười, nhìn cái cục diện tới công chuyện luôn đó mà tớ cười muốn nội thương luôn",
    "advice": "Nâng cao tinh thần trách nhiệm, sẵn sàng đương đầu và giải quyết công việc chung của lớp.",
    "status": "approved"
  },
  {
    "word": "Tra nam",
    "category": "Từ mượn dán nhãn bối cảnh",
    "warning_light": "🔴",
    "standard": "Kẻ phụ bạc, người đàn ông tồi tệ, không chung thủy",
    "meaning": "Chỉ những người đàn ông có nhân cách tồi tệ, ích kỷ, chuyên lừa dối tình cảm, bắt cá nhiều tay hoặc vô trách nhiệm trong các mối quan hệ yêu đương.",
    "context": "Dùng khi phê phán hoặc bàn tán về hành vi phụ bạc của một cá nhân trên mạng xã hội. Ví dụ: \"Bắt cá hai tay bị bff bắt quả tang luôn, đúng chuẩn tra nam.\"",
    "advice": "Mang sắc thái công kích, dán nhãn định kiến tiêu cực nặng liên quan đến đạo đức. Tuyệt đối nghiêm cấm dùng trong giao tiếp sư phạm, bài kiểm tra và nói chuyện với người lớn tuổi.",
    "status": "approved"
  },
  {
    "word": "Trà chanh",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🟡",
    "standard": "Tụ tập tán gẫu",
    "meaning": "Hoạt động ngồi uống nước vỉa hè để buôn chuyện, xả stress.",
    "context": "Tối nay ra quán cũ trà chanh đê mọi người ơi.",
    "advice": "Rủ rê bạn bè tụ tập giải trí sau giờ học.",
    "status": "approved"
  },
  {
    "word": "Trà đào cam sả",
    "category": "Từ lóng nói lái",
    "warning_light": "🟡",
    "standard": "Tự đào cam xả",
    "meaning": "Xuất phát từ tên một loại đồ uống, Gen Z nói lái thành hành động \"tự đào (quá khứ) rồi cam sả (chịu đựng/xả ra)\" để tự cười bản thân.",
    "context": "Than vãn khi lỡ lướt lại nhật ký cũ hoặc xem lại ảnh ngày xưa trông quá quê độ.",
    "advice": "Thuộc nhóm từ lóng chơi chữ mang tính tự giễu hài hước, tạo sự đồng cảm cao.",
    "status": "approved"
  },
  {
    "word": "Trà xanh",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟡",
    "standard": "Kẻ thứ ba giả tạo",
    "meaning": "Chỉ những cá nhân bên ngoài biểu hiện ngây thơ, thánh thiện nhưng bên trong chuyên phá hoại tình cảm.",
    "context": "Bàn luận vui vẻ về các tình tiết câu chuyện phim ảnh hoặc tiểu thuyết tâm lý xã hội.",
    "advice": "Hạn chế lạm dụng từ này để dán nhãn, nhục mạ cá nhân khi chưa rõ thực hư câu chuyện.",
    "status": "approved"
  },
  {
    "word": "Trap boy",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Kẻ lừa tình",
    "meaning": "Chỉ những chàng trai dùng lời mật ngọt dụ dỗ rồi bỏ rơi tình cảm.",
    "context": "Né cái anh khóa trên đó ra, trap boy chính hiệu đấy.",
    "advice": "Cảnh báo cẩn trọng trong các mối quan hệ tình cảm tuổi trẻ.",
    "status": "approved"
  },
  {
    "word": "Trap boy",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🔴",
    "standard": "Kẻ lừa tình, thợ săn tình ái",
    "meaning": "Nam giới chuyên dùng lời ngon tiếng ngọt, ngoại hình để bẫy tình cảm của người khác.",
    "context": "Cảnh báo bạn bè, thảo luận về các mối quan hệ tình cảm phức tạp giới trẻ.",
    "advice": "Chỉ dùng trên mạng hoặc đời thường, không dùng làm từ ngữ chính thống trong văn viết.",
    "status": "approved"
  },
  {
    "word": "Trap girl",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Nữ quái lừa tình",
    "meaning": "Chỉ những cô gái thích trêu đùa, lừa gạt tình cảm người khác.",
    "context": "Coi chừng dính bẫy tình yêu của trap girl trường bên.",
    "advice": "Nhắc nhở tỉnh táo trong giao tiếp tình cảm học đường.",
    "status": "approved"
  },
  {
    "word": "Trap girl",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🔴",
    "standard": "Nữ quái lừa tình",
    "meaning": "Nữ giới chuyên dùng ngoại hình và mật ngọt để đùa giỡn, bẫy tình cảm đối phương.",
    "context": "Thảo luận xã hội, tâm sự chuyện tình yêu của giới trẻ trên các diễn đàn.",
    "advice": "Dùng ở không gian đời sống, không đưa vào văn bản hành chính hoặc bài tập làm văn.",
    "status": "approved"
  },
  {
    "word": "Trend",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Xu hướng, trào lưu",
    "meaning": "Xu thế thịnh hành được nhiều người bắt chước, làm theo trong một thời điểm cụ thể.",
    "context": "Trò chuyện về đời sống mạng, phong cách thời trang hoặc giai điệu hot hằng ngày.",
    "advice": "Có thể đưa vào bài phân tích xã hội học đường dưới nghĩa \"xu hướng\".",
    "status": "approved"
  },
  {
    "word": "Trí thông minh giản dị",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Nhận thức có phần ngây ngô",
    "meaning": "Cách nói giảm nói tránh hóm hỉnh về một hành động có phần ngốc nghếch, ngây ngô.",
    "context": "Trêu đùa bạn bè khi họ làm sai một việc hiển nhiên cực kỳ ngớ ngẩn.",
    "advice": "Dùng tạo tiếng cười vô hại đời thường, tránh lạm dụng làm tổn thương người khác.",
    "status": "approved"
  },
  {
    "word": "Troll",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Trêu chọc, chơi khăm",
    "meaning": "Hành vi chơi khăm nhẹ nhàng hoặc nói đùa nhằm mục đích trêu ghẹo, gây cười cho tập thể.",
    "context": "Kể lại một trò đùa nghịch ngợm vô hại nhưng hài hước giữa các bạn thân với nhau.",
    "advice": "Dùng giải trí đời thường tạo tiếng cười, tránh đùa cợt vào khuyết điểm làm tổn thương bạn.",
    "status": "approved"
  },
  {
    "word": "Trộm vía",
    "category": "Từ ngữ mạng xã hội",
    "warning_light": "🟢",
    "standard": "May mắn thay / Mong suôn sẻ",
    "meaning": "Cụm từ tâm linh dân gian được giới trẻ dùng làm từ cửa miệng trước khi khoe thành tích để tránh điềm gở.",
    "context": "Trộm vía kỳ này mình được học sinh xuất sắc cả nhà ạ.",
    "advice": "Khuyến khích sử dụng. Thể hiện sự khiêm tốn, cầu may mắn hóm hỉnh của học sinh trên không gian số.",
    "status": "approved"
  },
  {
    "word": "Trùm trường xuất hiện",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Thủ lĩnh học đường.",
    "meaning": "Cách gọi vui dành cho người có tầm ảnh hưởng lớn, hoặc người cầm đầu một nhóm học sinh.",
    "context": "",
    "advice": "Định hướng các \"thủ lĩnh\" học sinh trở thành tấm gương tốt trong học tập và phong trào.",
    "status": "approved"
  },
  {
    "word": "Trùng sinh chắc luôn",
    "category": "Từ lóng phóng đại",
    "warning_light": "🟢",
    "standard": "Chắc chắn đã thay đổi ngoạn mục",
    "meaning": "Cách nói vui vẻ khi thấy một người đột ngột thay đổi 180 độ về ngoại hình, tính cách hoặc học lực theo hướng tốt hơn hẳn trước đây.",
    "context": "Dùng khi khen ngợi sự tiến bộ vượt bậc của bạn bè. Ví dụ: \"Học kỳ này nó đứng nhất lớp luôn, trùng sinh chắc luôn rồi bbi.\"",
    "advice": "Mang năng lượng tích cực, lành tính. Học sinh thoải mái dùng với bạn bè; hạn chế nói suồng sã với thầy cô hoặc người lớn tuổi để tránh gây mờ nghĩa.",
    "status": "approved"
  },
  {
    "word": "Tụi bây",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🔴",
    "standard": "Các bạn / Các cậu",
    "meaning": "Cách gọi thân mật nhóm bạn thân thiết trong trường lớp.",
    "context": "Tụi bây tí nữa học xong nhớ đợi tao đi ăn kem nhé.",
    "advice": "Tạo sự gần gũi, gắn kết trong giao tiếp bạn bè.",
    "status": "approved"
  },
  {
    "word": "Tiêu chuẩn kép",
    "category": "Từ mượn khẩu ngữ hóa",
    "warning_light": "🟡",
    "standard": "Áp đặt mâu thuẫn, thiên vị, bất công",
    "meaning": "Hành vi áp dụng các nguyên tắc, quy định một cách bất bình đẳng: cùng một sự việc nhưng lại vị tha cho người này (hoặc bản thân) mà lại khắt khe, chỉ trích người khác.",
    "context": "Dùng khi tranh luận, phản bác sự bất công trong học tập hoặc đời sống. Ví dụ: \"Bạn muộn thì bảo do xe hỏng, tớ muộn thì bạn bảo lười, đúng là tiêu chuẩn kép.\"",
    "advice": "Sắc thái tranh luận, dễ đẩy cao xung đột nếu dùng suồng sã. Học sinh hạn chế dùng để bắt bẻ người lớn tuổi (bố mẹ, thầy cô) nhằm tránh gây cảm giác bất kính; cần học cách góp ý nhã nhặn.",
    "status": "approved"
  },
  {
    "word": "Tuyệt đối điện ảnh",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Đẹp như phim, hoàn mỹ",
    "meaning": "Diễn tả một khoảnh khắc, phong cảnh hoặc ngoại hình đẹp, nghệ thuật đến mức vô thực.",
    "context": "Khen ngợi một cảnh hoàng hôn trên biển hoặc một góc chụp ảnh nghệ thuật.",
    "advice": "Dùng làm tính từ ca ngợi cái đẹp duy mỹ trong đời sống thường ngày.",
    "status": "approved"
  },
  {
    "word": "Từ chối hiểu",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Không thể thông cảm",
    "meaning": "Bày tỏ sự bất lực trước một hành động quá ngớ ngẩn hoặc vô lý.",
    "context": "Làm bài sai xong đổ tại thời tiết là mình từ chối hiểu.",
    "advice": "Phản ứng hài hước trước các lập luận cùn, thiếu logic.",
    "status": "approved"
  },
  {
    "word": "Tự vả",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Mâu thuẫn lời nói",
    "meaning": "Hành động làm ngược lại hoàn toàn với lời mình vừa tuyên bố trước đó.",
    "context": "Hôm qua bảo chê đồ ngọt, hôm nay lại ngồi ăn mụt lẹo hết hộp bánh, đúng tự vả.",
    "advice": "Trêu chọc hóm hỉnh sự thay đổi ý định của bạn bè.",
    "status": "approved"
  },
  {
    "word": "U là chần ai",
    "category": "Chơi chữ / Biến tấu",
    "warning_light": "🔴",
    "standard": "Trời đất ơi",
    "meaning": "Cách nói trại âm hài hước của cụm \"U là trời\", dùng để thể hiện sự kinh ngạc, sửng sốt hoặc trầm trồ tột độ.",
    "context": "Phản hồi trước một tin tức gây sốc, một plot twist trong phim hoặc outfit quá đỉnh của bạn bè.",
    "advice": "Rất thịnh hành trên mạng xã hội; thích hợp nhất cho các cuộc trò chuyện tán gẫu vui vẻ.",
    "status": "approved"
  },
  {
    "word": "U là trời",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🔴",
    "standard": "Ơi là trời",
    "meaning": "Cách thốt lên kinh ngạc bằng cách chèn chữ U vào trước cụm \"Ơi là trời\".",
    "context": "Chứng kiến một sự việc quá bất ngờ, kỳ lạ hoặc một thành tích quá đỉnh.",
    "advice": "Từ cảm thán bình dân, dùng tạo sự sinh động khi trò chuyện vui đời thường.",
    "status": "approved"
  },
  {
    "word": "U mê",
    "category": "Từ lóng rút gọn",
    "warning_light": "🟡",
    "standard": "Mê muội / Thần tượng",
    "meaning": "Trạng thái quá say mê ngoại hình hoặc tài năng của một idol, nhân vật.",
    "context": "Nhìn nụ cười của bạn ấy là mình u mê không lối thoát luôn.",
    "advice": "Bày tỏ sự cuồng nhiệt hâm mộ một cách dễ thương.",
    "status": "approved"
  },
  {
    "word": "Ú òa",
    "category": "Từ lóng trào lưu",
    "warning_light": "🔴",
    "standard": "Bất ngờ xuất hiện",
    "meaning": "Xuất phát từ trò chơi dân gian và một bài hát hot, dùng làm câu cửa miệng khi xuất hiện đột ngột hoặc tạo bất ngờ cho ai đó.",
    "context": "Đi chơi bắt gặp bạn thân, hoặc mở đầu một video clip TikTok hài hước.",
    "advice": "Mang năng lượng rất vui vẻ, trẻ trung và tạo tiếng cười nhanh chóng.",
    "status": "approved"
  },
  {
    "word": "Ủa, chứ không phải hả?",
    "category": "",
    "warning_light": "🟡",
    "standard": "Tôi sai rồi sao?",
    "meaning": "Câu nói cửa miệng dùng khi bị người khác bắt bài, phát hiện mình vừa làm một điều ngớ ngẩn.",
    "context": "Trước khi bình luận hay phản bác ý kiến của mng trên group lớp, cậu nhớ rà soát thông tin chứ đừng nói theo quán tính rồi ngơ ngác bảo ủa, chứ không phải hả? nha",
    "advice": "Tạo không khí vui vẻ khi thừa nhận sai sót nhỏ, giúp giảm căng thẳng khi tranh luận.",
    "status": "approved"
  },
  {
    "word": "Vạch trần sự thật",
    "category": "",
    "warning_light": "🟡",
    "standard": "Làm sáng tỏ sự thật, chứng minh cái sai.",
    "meaning": "Hành động đưa ra những bằng chứng xác thực để chứng minh một thông tin sai lệch là sai sự thật.",
    "context": "Cậu cứ lên mạng xã hội rải văn mẫu đạo lý chữa lành, nhưng làm bài tập nhóm thì lười chảy thây, để tớ tung file dữ liệu vạch trần sự thật giả trân này trước nhóm",
    "advice": "Phát triển tư duy phản biện, kỹ năng kiểm chứng thông tin để chống lại tin giả trên mạng.",
    "status": "approved"
  },
  {
    "word": "Vạch xuất phát mới",
    "category": "",
    "warning_light": "🟡",
    "standard": "Khởi đầu một chặng đường mới.",
    "meaning": "Tâm thế sẵn sàng bắt đầu một hành trình mới, một học kỳ mới với năng lượng tích cực hơn.",
    "context": "Gặp kiếp nạn thứ 82 hay đổ vỡ niềm tin trong học đường thì đừng buông thả cảm xúc tiêu cực, cứ coi mỗi thử thách là một vạch xuất phát mới để cố gắng nha",
    "advice": "Khích lệ tinh thần học sinh chuẩn bị bước vào năm học mới hoặc cấp học mới.",
    "status": "approved"
  },
  {
    "word": "Vào form rồi đấy",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Đang tiến triển rất thuận lợi, đúng hướng.",
    "meaning": "Khen ngợi một tiến trình, một dự án hoặc một cá nhân bắt đầu đi vào quỹ đạo hoạt động tốt.",
    "context": "Tinh thần học tập bắt đầu vào form rồi đấy, ráng giữ vững phong độ này lâu dài nhen bạn.",
    "advice": "Ghi nhận sự cố gắng của các tổ, nhóm khi hoàn thành bài tập nhóm đúng thời hạn.",
    "status": "approved"
  },
  {
    "word": "Vấp ngã là trải nghiệm",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Thất bại là mẹ thành công.",
    "meaning": "Nhìn nhận những thất bại, điểm kém như một bài học kinh nghiệm quý giá để trưởng thành hơn.",
    "context": "Khi thế giới rơi vào khủng hoảng kinh tế, các công ty đa quốc gia cần khắc cốt ghi tâm câu vấp ngã là trải nghiệm để giữ vững phong độ, tìm kiếm tia sáng cuối đường hầm",
    "advice": "Giáo dục tinh thần lạc quan, không nản chí, sẵn sàng làm lại sau những sai sót.",
    "status": "approved"
  },
  {
    "word": "Vibe lạ",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟡",
    "standard": "Cảm giác kỳ lạ, phong thái lạ",
    "meaning": "Nhận diện một người hoặc một không gian mang lại năng lượng, phong cách khác biệt, khó gần.",
    "context": "Bước vào một lớp học mới và cảm thấy không khí ở đây có vẻ hơi nghiêm nghị, trầm lắng.",
    "advice": "Nhận thức trực giác cá nhân, giúp bản thân điều chỉnh hành vi ứng xử cho phù hợp môi trường.",
    "status": "approved"
  },
  {
    "word": "View khủng",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Lượt xem khổng lồ",
    "meaning": "Diễn tả một bài đăng hoặc một video đạt số lượng người xem cực kỳ lớn, mang tính đột phá.",
    "context": "Một video chia sẻ kiến thức ôn thi đạt hàng triệu lượt xem trên nền tảng trực tuyến.",
    "advice": "Từ ngữ thể hiện sự trầm trồ, ca ngợi một sản phẩm có sức lan tỏa cộng đồng cao.",
    "status": "approved"
  },
  {
    "word": "Viral",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🟢",
    "standard": "Lan truyền chóng mặt",
    "meaning": "Hiện tượng một video, hình ảnh hoặc câu nói phổ biến khắp internet trong thời gian ngắn.",
    "context": "Thảo luận về một trào lưu âm nhạc hoặc một bài đăng ý nghĩa trên mạng xã hội.",
    "advice": "Được phép sử dụng bình thường trong các báo cáo công việc, truyền thông học đường.",
    "status": "approved"
  },
  {
    "word": "Võ mồm",
    "category": "Từ thuần Việt",
    "warning_light": "🟡",
    "standard": "Chỉ nói không làm",
    "meaning": "Châm biếm những người chỉ giỏi dùng lời nói to tát, đe dọa hoặc khoe khoe mẽ nhưng thực tế lại nhút nhát, không dám hành động.",
    "context": "Nhận xét về các \"anh hùng bàn phím\" trên mạng hoặc những người hay hứa lèo.",
    "advice": "Mang sắc thái mỉa mai khá sắc sảo; tránh dùng trong các cuộc tranh luận căng thẳng ngoài đời.",
    "status": "approved"
  },
  {
    "word": "Vô chùa không biết lạy ai luôn",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Bạn thật tốt bụng và bao dung.",
    "meaning": "Cách khen ngợi hài hước dành cho một người có tấm lòng quá thánh thiện, tốt bụng.",
    "context": "Khi thế giới bị bủa vây bởi tin giả xuyên quốc gia và bạo lực ngôn từ làm mờ nghĩa bối cảnh sống, người dùng mạng rất dễ rơi vào trạng thái hoang mang vô chùa không biết lạy ai luôn",
    "advice": "Tôn vinh các hành động đẹp, việc tử tế và tinh thần nhân ái trong môi trường học đường.",
    "status": "approved"
  },
  {
    "word": "Vô tri chúa",
    "category": "Từ lóng kết hợp",
    "warning_light": "🟡",
    "standard": "Quá ngớ ngẩn",
    "meaning": "Cấp độ cao nhất của sự \"vô tri\"; chỉ những người chuyên làm những hành động ngốc nghếch, cười cợt những điều vô lý một cách đáng yêu.",
    "context": "Trêu chọc một đứa bạn thân hay cười một mình hoặc có những phát ngôn ngớ ngẩn.",
    "advice": "Hoàn toàn mang tính chất tấu hài giữa bạn bè thân thiết, không có ý xúc phạm.",
    "status": "approved"
  },
  {
    "word": "Vua chúa ngày xưa cũng chỉ đến thế",
    "category": "",
    "warning_light": "🟡",
    "standard": "Rất thoải mái, sung sướng.",
    "meaning": "Diễn tả cảm giác sung sướng, thỏa mãn tột độ từ một trải nghiệm bình thường.",
    "context": "Nhà kính thông minh điều khiển khí hậu tự động kết hợp năng lượng xanh giúp thu hoạch nông sản tươi quanh năm, người tiêu dùng thời nay được tận hưởng nguồn thực phẩm sạch mà vua chúa ngày xưa cũng chỉ đến thế.",
    "advice": "Thể hiện sự lạc quan, biết tìm kiếm niềm vui từ những điều giản dị trong cuộc sống.",
    "status": "approved"
  },
  {
    "word": "Vua lì",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Cứng đầu / Bướng bỉnh",
    "meaning": "Chỉ những người có tinh thần kiên trì quá mức hoặc cố chấp không chịu nghe.",
    "context": "Khuyên mãi không chịu sửa đúng là ông vua lì đòn.",
    "advice": "Nhắc nhở bạn bè bớt bảo thủ, biết lắng nghe ý kiến.",
    "status": "approved"
  },
  {
    "word": "Vui xỉu",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Vui mừng khôn xiết",
    "meaning": "Cách nói quá thể hiện niềm vui cực kỳ lớn đến mức cường điệu là muốn ngất đi.",
    "context": "Nhận được món quà bất ngờ từ người thân hoặc được điểm cao môn học khó.",
    "advice": "Thể hiện cảm xúc hạnh phúc hóm hỉnh, dùng giao tiếp hằng ngày rất tốt.",
    "status": "approved"
  },
  {
    "word": "Vừa lòng hả dạ",
    "category": "Cụm từ xu hướng",
    "warning_light": "🟡",
    "standard": "Đáng đời / Thỏa mãn",
    "meaning": "Cách nói mỉa mai dùng để hỏi hoặc cảm thán khi một người gieo gió gặt bão, nhận lấy kết cục xứng đáng.",
    "context": "Khi đứa bạn chuyên đi troll người khác cuối cùng lại bị sập bẫy ngược lại.",
    "advice": "Mang tính châm biếm cao, chỉ nên dùng trong các mối quan hệ rất thân.",
    "status": "approved"
  },
  {
    "word": "Vượt mức Pickleball",
    "category": "Từ lóng bắt trend",
    "warning_light": "🟡",
    "standard": "Quá tải, phủ sóng dày đặc khắp nơi",
    "meaning": "Cách nói phóng đại về một sự việc, hiện tượng xuất hiện liên tục với tần suất quá nhiều, gây cảm giác choáng ngợp hoặc mệt mỏi cho người xung quanh.",
    "context": "Dùng khi than phiền về tần suất dày đặc của deadline, bài tập hoặc các trào lưu mạng. Ví dụ: \"Mở mắt ra thấy thêm 5 cái deadline, áp lực vượt mức pickleball luôn á.\"",
    "advice": "Sắc thái phóng đại, hài hước bối cảnh mạng xã hội. Học sinh tránh dùng từ này trong bài kiểm tra hoặc văn bản chính quy; dùng với bạn bè để giải tỏa áp lực.",
    "status": "approved"
  },
  {
    "word": "What the heck",
    "category": "Từ mượn Tiếng Anh",
    "warning_light": "🔴",
    "standard": "Cái quái gì thế",
    "meaning": "Câu cảm thán bộc lộ sự kinh ngạc, khó hiểu trước một sự việc quá kỳ lạ, vô lý trên mạng.",
    "context": "Bất ngờ bắt gặp một thuật toán máy tính quá phức tạp chưa từng được học qua.",
    "advice": "Chỉ dùng làm từ ngữ cảm thán khi nhắn tin phiếm, tuyệt đối không đưa vào bài kiểm tra văn.",
    "status": "approved"
  },
  {
    "word": "Xanh chín",
    "category": "Từ lóng đời sống",
    "warning_light": "🔴",
    "standard": "Sòng phẳng / Chơi đẹp",
    "meaning": "Chỉ thái độ rõ ràng, minh bạch, dám chơi dám chịu hoặc chơi hết mình không tính toán trong các mối quan hệ.",
    "context": "Khi chia tiền hóa đơn ăn uống, hoặc cùng bạn bè quyết tâm làm một việc lớn.",
    "advice": "Mang tinh thần quân tử, phóng khoáng, rất được giới trẻ coi trọng.",
    "status": "approved"
  },
  {
    "word": "Xê dịch",
    "category": "Chuyển đổi nghĩa",
    "warning_light": "🟢",
    "standard": "Đi du lịch / Đi phượt",
    "meaning": "Được Gen Z sử dụng lại để diễn tả niềm đam mê mãnh liệt với việc đi đây đi đó, khám phá vùng đất mới để giải tỏa áp lực.",
    "context": "Viết caption hình ảnh đi du lịch trên Instagram, rủ rê bạn bè lên kế hoạch đi phượt.",
    "advice": "Một từ ngữ mang tính nghệ thuật, văn minh và rất tích cực.",
    "status": "approved"
  },
  {
    "word": "Xịn xò",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟢",
    "standard": "Đẳng cấp, chất lượng tốt",
    "meaning": "Từ lóng chỉ một đồ vật có giá trị cao, xịn mịn hoặc khen ngợi một người có năng lực rất ngầu.",
    "context": "Khen ngợi chiếc máy tính xách tay mới mua của bạn học đạt cấu hình rất cao.",
    "advice": "Được chấp nhận sử dụng rộng rãi, tự nhiên trong giao tiếp đời sống hằng ngày của giới trẻ.",
    "status": "approved"
  },
  {
    "word": "Xịt keo",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Đơ người / Cạn lời",
    "meaning": "Trạng thái bất ngờ, ngỡ ngàng đến mức cứng họng, không nói nên lời.",
    "context": "Bị mẹ bắt quả tang đi chơi điện tử là xịt keo luôn.",
    "advice": "Mô tả phản ứng hài hước trước các tình huống bất ngờ.",
    "status": "approved"
  },
  {
    "word": "Xịt keo luôn",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🔴",
    "standard": "Đứng hình cứng họng",
    "meaning": "Trạng thái bất ngờ, ngỡ ngàng đến mức cứng họng không biết phải nói gì tiếp theo.",
    "context": "Bị thầy giáo bắt quả tang đang ăn vụng trong lớp là xịt keo luôn.",
    "advice": "Mô tả phản ứng hài hước trước các tình huống bất ngờ bị phát hiện.kiw kiw xịn",
    "status": "approved"
  },
  {
    "word": "Xỉu úp xỉu down",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Kinh ngạc, ngất lên ngất xuống",
    "meaning": "Trạng thái quá đỗi kinh ngạc hoặc quá thích thú trước một sự việc đến mức không chịu nổi.",
    "context": "Nghe tin nhóm nhạc thần tượng quốc tế chuẩn bị có chuyến lưu diễn chính thức tại Việt Nam.",
    "advice": "Chỉ sử dụng làm từ cảm thán cường điệu cảm xúc vui vẻ trên không gian mạng xã hội.",
    "status": "approved"
  },
  {
    "word": "Xóa tan khoảng cách",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Thấu hiểu và gắn kết với nhau hơn.",
    "meaning": "Hành động chủ động kết nối, trò chuyện để hiểu nhau hơn, thu hẹp khoảng cách thế hệ.",
    "context": "Sự bùng nổ của mạng internet băng thông rộng và trợ lý ảo AI đã giúp nhân loại xóa tan khoảng cách địa lý",
    "advice": "Mục tiêu cốt lõi của dự án: Giúp thầy cô, cha mẹ và học sinh hiểu nhau qua ngôn ngữ.",
    "status": "approved"
  },
  {
    "word": "Xoay chuyển càn khôn",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Thay đổi hoàn toàn kết cục một cách ngoạn mục.",
    "meaning": "Thay đổi hoàn toàn cục diện từ thế bị động, thất bại sang thế chủ động, chiến thắng vang dội.",
    "context": "Trận suy thoái kinh tế làm ma trận doanh nghiệp quá tải hệ thống, nhờ ứng dụng mô hình AI thông minh tự động hóa, các tập đoàn đa quốc gia đã xoay chuyển càn khôn gặt hái hào quang rực rỡ",
    "advice": "Khích lệ học sinh lội ngược dòng, cố gắng học tập để bứt phá điểm số ở giai đoạn cuối.",
    "status": "approved"
  },
  {
    "word": "Xót ví",
    "category": "Từ thuần Việt",
    "warning_light": "🟡",
    "standard": "Tiếc tiền",
    "meaning": "Cách nói hài hước diễn tả cảm giác đau lòng, tiếc nuối khi phải chi tiêu quá nhiều tiền hoặc nhìn tài khoản tụt dốc.",
    "context": "Than thở sau một buổi mua sắm thả ga, hoặc khi phải đóng các khoản chi phí phát sinh.",
    "advice": "Rất gần gũi và tạo sự đồng cảm lớn với học sinh, sinh viên và dân văn phòng.",
    "status": "approved"
  },
  {
    "word": "Xu cà na",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Xui xẻo / Đen đủi",
    "meaning": "Chỉ việc gặp tai xui, chuyện không may liên tiếp ngoài ý muốn.",
    "context": "Vừa ra khỏi nhà thì xe thủng lốp, xu cà na ghê.",
    "advice": "Dùng tự than thở hoặc đồng cảm vui với vận đen của bạn.",
    "status": "approved"
  },
  {
    "word": "Xu cà na luôn",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🔴",
    "standard": "Xui xẻo tột cùng",
    "meaning": "Gặp chuỗi tai nạn đen đủi liên tiếp ngoài ý muốn ngay trong một thời điểm.",
    "context": "Đi thi quên bút lại còn hỏng xe giữa đường, đúng là xu cà na luôn.",
    "advice": "Dùng tự than vãn hoặc đồng cảm sâu sắc với vận đen của bạn.",
    "status": "approved"
  },
  {
    "word": "Xu cà na luôn nha",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🔴",
    "standard": "Xui xẻo tột cùng",
    "meaning": "Gặp chuỗi tai nạn đen đủi liên tiếp ngoài ý muốn ngay trong một buổi sáng.",
    "context": "Đi thi quên bút lại còn hỏng xe giữa đường, đúng là xu cà na luôn nha.",
    "advice": "Dùng tự than vãn hoặc đồng cảm sâu sắc với vận đen của bạn.",
    "status": "approved"
  },
  {
    "word": "Xu hướng",
    "category": "Từ lóng mạng xã hội",
    "warning_light": "🟡",
    "standard": "Nổi tiếng nhanh",
    "meaning": "Chỉ video đạt lượng xem khủng, lên tab thịnh hành (Trending).",
    "context": "Đoạn clip nhảy của lớp mình được lên xu hướng rồi kìa.",
    "advice": "Bày tỏ sự vui mừng khi sản phẩm số được chú ý.",
    "status": "approved"
  },
  {
    "word": "Xuống ca",
    "category": "Từ dùng sai nghĩa cố ý",
    "warning_light": "🟡",
    "standard": "Hết giờ học",
    "meaning": "Mượn từ công nhân, học sinh dùng để chỉ việc kết thúc buổi học.",
    "context": "Tiếng chuông reo rồi, xuống ca đi về thôi anh em ơi.",
    "advice": "Tạo không khí vui vẻ, nhẹ nhàng sau giờ học căng thẳng.",
    "status": "approved"
  },
  {
    "word": "Xương xẩu",
    "category": "Từ dùng sai nghĩa cố ý",
    "warning_light": "🔴",
    "standard": "Khó khăn / Gai góc",
    "meaning": "Chỉ một nhiệm vụ hoặc một bài tập cực kỳ phức tạp, khó giải quyết.",
    "context": "Cái đề thi này nhìn câu cuối xương xẩu quá, bỏ qua thôi.",
    "advice": "Đánh giá độ khó của thử thách để phân bổ thời gian hợp lý.",
    "status": "approved"
  },
  {
    "word": "Yang hồ",
    "category": "Chơi chữ / Châm biếm",
    "warning_light": "🟡",
    "standard": "Giang hồ (cố tỏ ra ngầu)",
    "meaning": "Cách cố tình viết sai chính tả của từ \"Giang hồ\"; dùng để trêu những người cố tỏ ra gai góc, hổ báo trên mạng nhưng thực chất rất hiền.",
    "context": "Trêu đứa bạn đang giả vờ dọa dẫm, hoặc bình luận vui dưới các bài đăng khoe khoang.",
    "advice": "Mang tính chất đùa cợt, tấu hài; tránh dùng để miêu tả các thành phần tội phạm thật sự.",
    "status": "approved"
  },
  {
    "word": "Yáp",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Nói dông dài / Thuyên thuyên",
    "meaning": "Hành động nói liên tục, nói luyên thuyên về một chủ đề huyên thuyên mà không vào trọng tâm.",
    "context": "Thằng bạn mình nó ngồi yap cả buổi về trận game hôm qua.",
    "advice": "Thích hợp tán gẫu vui vẻ. Cần định hướng học sinh biết lắng nghe, tránh nói dông dài cắt lời người khác trong giờ học.",
    "status": "approved"
  },
  {
    "word": "Yêu nghiệt",
    "category": "Thuật ngữ phim ảnh",
    "warning_light": "🟡",
    "standard": "Quá cuốn hút / Đẹp lạ",
    "meaning": "Mượn từ phim cổ trang, dùng với nghĩa tích cực để khen ngợi một người có sức hút quyến rũ, ma mị khiến người khác không thể rời mắt.",
    "context": "Trầm trồ trước thần thái sân khấu của một nghệ sĩ hoặc phong cách ăn mặc phá cách của bạn bè.",
    "advice": "Một lời khen có cánh ở đẳng cấp cao, thể hiện sự ấn tượng mạnh mẽ.",
    "status": "approved"
  },
  {
    "word": "Zui",
    "category": "Từ biến âm/Lóng ngắn",
    "warning_light": "🟡",
    "standard": "Vui vẻ",
    "meaning": "Cách viết cố tình thay đổi chữ cái đầu từ \"V\" sang \"Z\" để tạo cảm giác trẻ trung, tinh nghịch.",
    "context": "Nhắn tin chúc mừng sinh nhật bạn học hoặc bày tỏ niềm vui khi được nghỉ học.",
    "advice": "Chỉ sử dụng trong tin nhắn trò chuyện thân mật, tuyệt đối không viết vào bài kiểm tra Văn.",
    "status": "approved"
  },
  {
    "word": "Cộng 1 máy.... (+ 1 máy...)",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Tôi cũng vậy, đồng cảm sâu sắc",
    "meaning": "Cách bình luận phổ biến trên mạng xã hội để xác nhận bản thân cũng đang rơi vào trạng thái, suy nghĩ hoặc hoàn cảnh giống hệt người đăng bài.",
    "context": "Dùng khi bày tỏ sự đồng tình, chia sẻ áp lực học tập hoặc sở thích với bạn bè. Ví dụ: \"Tối nay thức khuya ôn bài môn Sử nha mng, +1 máy thức cùng cậu nè.\"",
    "advice": "Ngôn ngữ mạng lành tính, tạo sự gắn kết và đồng cảm tích cực giữa học sinh; tránh dùng trong bài viết học thuật.",
    "status": "approved"
  },
  {
    "word": "Lốp / Lốp trưởng",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🔴",
    "standard": "Người dự phòng, kẻ đơn phương",
    "meaning": "Chơi chữ từ \"lốp dự phòng\", dùng để chỉ người luôn tận tụy, si tình trong một mối quan hệ nhưng thực chất chỉ là phương án thay thế khi đối phương buồn chán.",
    "context": "Dùng khi bàn tán chuyện tình cảm tuổi học trò hoặc trêu chọc bạn bè. Ví dụ: \"Người ta chỉ nhắn tin lúc cần nhờ làm bài tập thôi, tỉnh táo lên đừng làm lốp trưởng nữa bbi.\"",
    "advice": "Sắc thái trêu chọc, mang tính cảnh tỉnh về tình cảm. Học sinh cần tỉnh táo, trân trọng giá trị bản thân và tránh dùng để chế giễu nỗi buồn của bạn bè.",
    "status": "approved"
  },
  {
    "word": "Lò vi sóng",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🟡",
    "standard": "Quay lại với người yêu cũ",
    "meaning": "Mượn hình ảnh chiếc lò vi sóng dùng để \"hâm nóng\" thức ăn nhằm chỉ hành động chia tay rồi lại quay về nối lại tình cảm với người yêu cũ nhiều lần.",
    "context": "Dùng khi trò chuyện, tâm sự chuyện tình cảm lứa đôi giữa bạn bè thân thiết. Ví dụ: \"Tưởng hai đứa chia tay dứt khoát rồi mà nay lại thấy bật chế độ lò vi sóng à?\"",
    "advice": "Từ ngữ mang tính giải trí, ẩn dụ hóm hỉnh. Học sinh chỉ nên dùng trong giao tiếp bạn bè đồng trang lứa, không dùng trước mặt thầy cô.",
    "status": "approved"
  },
  {
    "word": "Manifest",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Tập trung tâm trí để hiện thực hóa mục tiêu",
    "meaning": "Hành động suy nghĩ tích cực, hình dung rõ ràng và tin tưởng mãnh liệt rằng một mong muốn hoặc kết quả tốt đẹp nào đó sẽ trở thành hiện thực.",
    "context": "Dùng để khích lệ bản thân và bạn bè trước các kỳ thi hoặc cuộc thi quan trọng. Ví dụ: \"Cả nhóm cùng manifest dự án nghiên cứu khoa học đạt giải cao nhất năm nay nha!\"",
    "advice": "Mang năng lượng lạc quan, tích cực; tuy nhiên cần nhắc nhở học sinh rằng niềm tin phải đi đôi với nỗ lực hành động thực tế mới thành công.",
    "status": "approved"
  },
  {
    "word": "Nấu xói",
    "category": "Từ lóng nói lái",
    "warning_light": "🔴",
    "standard": "Nói xấu, bàn tán sau lưng",
    "meaning": "Cách nói lái của từ \"nói xấu\" nhằm né tránh bộ lọc kiểm duyệt từ khóa trên mạng xã hội, chỉ hành vi tụ tập bàn tán về khuyết điểm hoặc đời tư của người khác.",
    "context": "Dùng khi nhắc nhở hoặc trêu đùa bạn bè trên mạng xã hội. Ví dụ: \"Giờ ra chơi lo ôn bài đi chứ đừng có tụm lại nấu xói chuyện lớp bên nữa nha.\"",
    "advice": "Hành vi nói xấu sau lưng đi ngược lại chuẩn mực đạo đức học đường. Học sinh cần tuyệt đối tránh xa việc bàn tán tiêu cực để giữ gìn tình bạn đẹp.",
    "status": "approved"
  },
  {
    "word": "To6",
    "category": "Từ lóng biến thể số",
    "warning_light": "🔴",
    "standard": "Độc hại, tiêu cực",
    "meaning": "Cách viết biến thể kết hợp số của từ \"Toxic\" (giữ âm \"To\", thay \"xic\" bằng số 6) nhằm tránh bị quét từ khóa vi phạm trên các nền tảng mạng xã hội.",
    "context": "Dùng khi nhận xét về các bình luận ác ý, môi trường mạng tiêu cực. Ví dụ: \"Gặp mấy bình luận to6 trên mạng thì tốt nhất là lướt qua cho nhẹ đầu cậu ơi.\"",
    "advice": "Giúp học sinh nhận diện hành vi độc hại trực tuyến một cách văn minh; không dùng từ này trong các bài kiểm tra chính quy.",
    "status": "approved"
  },
  {
    "word": "Chấp niệm",
    "category": "Từ mượn văn học mạng",
    "warning_light": "🟡",
    "standard": "Sự ám ảnh, cố chấp khó buông bỏ",
    "meaning": "Chỉ trạng thái tâm lý quá khao khát, vương vấn hoặc cố chấp theo đuổi một mục tiêu, một người hay một kỷ niệm nào đó đến mức khó dứt ra được.",
    "context": "Dùng khi nói về sự quyết tâm cao độ trong học tập hoặc tâm sự chuyện tình cảm. Ví dụ: \"Đạt điểm 10 môn Toán học kỳ này chính là chấp niệm lớn nhất của tớ.\"",
    "advice": "Có thể dùng với nghĩa tích cực để nói về sự kiên trì theo đuổi mục tiêu học tập, nhưng cần tránh sự cố chấp mù quáng gây áp lực tâm lý.",
    "status": "approved"
  },
  {
    "word": "Báo thủ",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Người chuyên gây rắc rối, phá hoại",
    "meaning": "Nâng cấp của từ \"Báo\", dùng để chỉ những cá nhân thường xuyên làm hỏng việc, gây ra các tình huống rắc rối khiến tập thể phải dọn dẹp hậu quả.",
    "context": "Dùng để trêu chọc vui vẻ những người bạn hay làm đổ vỡ, quên đồ hoặc mắc lỗi ngớ ngẩn. Ví dụ: \"Quên mang thẻ dự thi sát giờ G, cậu đúng là báo thủ của cả nhóm luôn á.\"",
    "advice": "Mang sắc thái suồng sã, trêu đùa giữa bạn bè thân thiết; tuyệt đối không dùng để xúc phạm hay đổ lỗi gây mất đoàn kết tập thể.",
    "status": "approved"
  },
  {
    "word": "Gaslighting",
    "category": "Từ mượn tâm lý học",
    "warning_light": "🔴",
    "standard": "Thao túng tâm lý, bóp méo sự thật",
    "meaning": "Thuật ngữ tâm lý chỉ hành vi cố tình nói dối, phủ nhận sự thật khiến đối phương nghi ngờ chính trí nhớ, nhận thức và sự tỉnh táo của bản thân.",
    "context": "Dùng khi phân tích các mối quan hệ độc hại hoặc tranh luận bảo vệ quan điểm đúng đắn. Ví dụ: \"Rõ ràng cậu làm sai quy định mà lại bảo do tớ nhớ nhầm, đừng có gaslighting tớ nha.\"",
    "advice": "Thuật ngữ tâm lý học hiện đại rất hữu ích giúp học sinh nhận diện hành vi thao túng, bảo vệ sức khỏe tinh thần và giữ vững lập trường đúng đắn.",
    "status": "approved"
  },
  {
    "word": "Pick me",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Cố tỏ ra khác biệt để lấy lòng người khác",
    "meaning": "Chỉ thái độ của những người luôn cố tình hạ thấp người cùng giới hoặc tỏ ra ngây thơ, yếu đuối khác thường nhằm thu hút sự chú ý và khen ngợi từ người khác giới.",
    "context": "Dùng khi nhận xét về các nhân vật trong phim ảnh hoặc tình huống ứng xử thiếu tự nhiên. Ví dụ: \"Cứ cố tỏ ra mình không biết gì để được chú ý nhìn đúng kiểu pick me luôn á.\"",
    "advice": "Mang tính phê phán hành vi thiếu chân thật; học sinh nên tránh lạm dụng để dán nhãn, công kích bạn bè xung quanh.",
    "status": "approved"
  },
  {
    "word": "Peak",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Đỉnh cao, xuất sắc tuyệt đối",
    "meaning": "Tính từ ngắn gọn dùng để khen ngợi một sản phẩm, màn trình diễn hoặc khoảnh khắc đạt đến độ hoàn hảo, không có điểm nào để chê.",
    "context": "Dùng để tán thưởng thành tích, bài thuyết trình hoặc tác phẩm nghệ thuật xuất sắc. Ví dụ: \"Phần phản biện trước hội đồng của nhóm mình hôm nay phải gọi là peak luôn!\"",
    "advice": "Từ ngữ tích cực, ngắn gọn, phù hợp dùng để cổ vũ tinh thần thi đua và khen ngợi lẫn nhau trong giao tiếp bạn bè.",
    "status": "approved"
  },
  {
    "word": "Mời đoàn mình di chuyển lên núi",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Suy nghĩ thiếu thực tế, xa rời đời sống",
    "meaning": "Câu nói đùa mang tính trêu chọc nhẹ nhàng khi ai đó đưa ra một ý tưởng quá ngây ngô, không thực tế hoặc có biểu hiện muốn trốn tránh thực tại.",
    "context": "Dùng khi trêu đùa bạn bè lúc đang mơ mộng viển vông. Ví dụ: \"Không ôn bài mà đòi trúng tủ 100%, mời đoàn mình di chuyển lên núi nhé bạn ơi.\"",
    "advice": "Câu nói trào phúng vui vẻ giúp nhắc nhở nhau quay về với thực tế; không dùng với người lớn tuổi để tránh gây hiểu lầm là bất kính.",
    "status": "approved"
  },
  {
    "word": "Healing",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Chữa lành, phục hồi tinh thần",
    "meaning": "Chỉ các hoạt động nhẹ nhàng (nghe nhạc, đọc sách, trò chuyện, đi dạo...) giúp xoa dịu căng thẳng, tổn thương và cân bằng lại cảm xúc sau áp lực.",
    "context": "Dùng khi chia sẻ về cách nghỉ ngơi, giải tỏa stress sau các kỳ thi căng thẳng. Ví dụ: \"Thi xong học kỳ rồi, cuối tuần cả nhóm đi cắm trại nhẹ nhàng để healing thôi mng.\"",
    "advice": "Khuyến khích học sinh tìm kiếm các phương pháp giải tỏa áp lực lành mạnh để chăm sóc sức khỏe tinh thần học đường.",
    "status": "approved"
  },
  {
    "word": "Tẩy trắng",
    "category": "Từ mượn mạng xã hội",
    "warning_light": "🔴",
    "standard": "Che giấu lỗi lầm, làm đẹp hình ảnh giả tạo",
    "meaning": "Hành động cố tình xóa bỏ các bằng chứng sai phạm trong quá khứ hoặc tạo dựng các hành động tốt đẹp giả tạo nhằm đánh lừa dư luận.",
    "context": "Dùng khi thảo luận về các sự việc truyền thông hoặc nhắc nhở về tính trung thực. Ví dụ: \"Mắc lỗi thì phải dũng cảm nhận sai và sửa đổi chứ đừng tìm cách tẩy trắng cho qua chuyện.\"",
    "advice": "Giáo dục học sinh đức tính trung thực, dám chịu trách nhiệm trước hành vi của mình thay vì che giấu khuyết điểm.",
    "status": "approved"
  },
  {
    "word": "Overdose",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Quá tải, tiếp nhận quá mức",
    "meaning": "Nghĩa gốc là quá liều, được Gen Z dùng để diễn tả trạng thái bị bội thực thông tin, bài vở hoặc cảm xúc vượt quá sức chịu đựng của bản thân.",
    "context": "Dùng khi than vãn về lịch học dày đặc hoặc tiếp nhận quá nhiều tin tức cùng lúc. Ví dụ: \"Học liền 4 tiếng không nghỉ làm não tớ bị overdose kiến thức luôn rồi.\"",
    "advice": "Nhắc nhở học sinh biết phân bổ thời gian học tập và nghỉ ngơi khoa học, tránh nhồi nhét kiến thức gây kiệt sức.",
    "status": "approved"
  },
  {
    "word": "Lên xu hướng",
    "category": "Cụm từ mạng xã hội",
    "warning_light": "🟢",
    "standard": "Nổi bật, lan tỏa rộng rãi",
    "meaning": "Chỉ việc một nội dung, sản phẩm sáng tạo hoặc phong trào tốt đẹp thu hút được sự quan tâm lớn và lan tỏa mạnh mẽ trong cộng đồng.",
    "context": "Dùng để cổ vũ các dự án sáng tạo, hoạt động phong trào của trường lớp. Ví dụ: \"Video tuyên truyền giữ gìn sự trong sáng của tiếng Việt của lớp mình sắp lên xu hướng rồi nè.\"",
    "advice": "Mang năng lượng tích cực, khích lệ học sinh sáng tạo những nội dung số hữu ích, văn minh.",
    "status": "approved"
  },
  {
    "word": "Sít rịt (Secret)",
    "category": "Từ mượn phát âm",
    "warning_light": "🟡",
    "standard": "Bí mật bất ngờ, tình huống ngoài dự tính",
    "meaning": "Phiên âm tiếng Việt của từ \"Secret\" (xuất phát từ trào lưu xé túi mù), chỉ việc bất ngờ nhận được một kết quả hoặc gặp một tình huống hoàn toàn ngoài dự đoán.",
    "context": "Dùng khi nói về các tình huống bất ngờ trong học tập hoặc đời sống. Ví dụ: \"Cứ tưởng đề thi ra văn xuôi ai ngờ bốc trúng sít rịt bài thơ mới học tối qua.\"",
    "advice": "Tạo không khí hào hứng, vui vẻ khi chia sẻ những sự trùng hợp bất ngờ; hạn chế dùng trong văn bản nghiêm túc.",
    "status": "approved"
  },
  {
    "word": "Mập mờ",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🔴",
    "standard": "Mối quan hệ không rõ ràng danh phận",
    "meaning": "Chỉ trạng thái tình cảm trên mức tình bạn nhưng chưa chính thức yêu đương, thiếu sự cam kết và dễ gây tổn thương cho người trong cuộc.",
    "context": "Dùng khi tâm sự, khuyên bảo bạn bè về các mối quan hệ tuổi học trò. Ví dụ: \"Đừng để bản thân rơi vào mối quan hệ mập mờ làm ảnh hưởng đến tâm lý học tập nha cậu.\"",
    "advice": "Định hướng học sinh giữ gìn tình bạn trong sáng, lành mạnh, tránh sa đà vào các mối quan hệ phức tạp gây xao nhãng việc học.",
    "status": "approved"
  },
  {
    "word": "Tự kỷ ám thị",
    "category": "Thuật ngữ tâm lý hóa",
    "warning_light": "🟡",
    "standard": "Tự suy diễn và tin vào suy nghĩ của bản thân",
    "meaning": "Hành động tự lặp đi lặp lại một suy nghĩ (thường là lo âu hoặc tự ti) trong đầu khiến bản thân tin rằng điều đó là sự thật dù chưa xảy ra.",
    "context": "Dùng khi động viên bạn bè vượt qua nỗi sợ thi cử hoặc sự thiếu tự tin. Ví dụ: \"Đừng tự kỷ ám thị là mình không làm được nữa, cậu ôn kỹ lắm rồi mà!\"",
    "advice": "Giúp học sinh nhận diện tâm lý lo âu trước kỳ thi để chủ động điều chỉnh suy nghĩ theo hướng tích cực, tự tin hơn.",
    "status": "approved"
  },
  {
    "word": "Vuýp (VIP)",
    "category": "Từ mượn biến điệu",
    "warning_light": "🟢",
    "standard": "Quá đỉnh, đẳng cấp vượt trội",
    "meaning": "Cách đọc kéo dài và nhấn mạnh âm của từ \"VIP\", dùng để khen ngợi một cách hào hứng và hài hước trước sự xuất sắc của ai đó.",
    "context": "Dùng để tán thưởng thành tích hoặc sự chuẩn bị chỉn chu của bạn bè. Ví dụ: \"Giao diện trang web từ điển Gen Z của nhóm mình nhìn vuýp thực sự luôn á!\"",
    "advice": "Từ cảm thán vui vẻ, tạo không khí phấn khởi và gắn kết tinh thần đồng đội trong học tập.",
    "status": "approved"
  },
  {
    "word": "Red flag di động",
    "category": "Từ lóng kết hợp",
    "warning_light": "🔴",
    "standard": "Người mang nhiều đặc điểm độc hại",
    "meaning": "Nâng cấp của cụm từ \"Red flag\", dùng để chỉ những cá nhân có quá nhiều thói quen xấu, tính cách ích kỷ hoặc hành vi thiếu tôn trọng người khác đến mức báo động.",
    "context": "Dùng khi nhận xét hài hước hoặc cảnh báo bạn bè về một đối tượng giao tiếp thiếu an toàn. Ví dụ: \"Đi học nhóm toàn đến muộn lại còn đùn đẩy việc cho người khác, đúng chuẩn red flag di động luôn.\"",
    "advice": "Giúp học sinh nhận diện các hành vi thiếu trách nhiệm trong tập thể để tự điều chỉnh bản thân và chọn bạn mà chơi.",
    "status": "approved"
  },
  {
    "word": "Chữa lành tâm hồn",
    "category": "Cụm từ xu hướng",
    "warning_light": "🟢",
    "standard": "Xoa dịu căng thẳng, tìm lại bình yên",
    "meaning": "Chỉ những hoạt động, lời nói hoặc không gian tích cực giúp con người giải tỏa áp lực, cân bằng cảm xúc sau những giờ học tập và làm việc mệt mỏi.",
    "context": "Dùng khi chia sẻ về các hoạt động giải trí nhẹ nhàng sau kỳ thi. Ví dụ: \"Ngồi nghe nhạc không lời bên bờ sông Thu Bồn buổi chiều đúng là liều thuốc chữa lành tâm hồn cực đỉnh.\"",
    "advice": "Khuyến khích học sinh tìm kiếm các phương pháp nghỉ ngơi lành mạnh, gắn kết với thiên nhiên và gia đình để giữ tinh thần lạc quan.",
    "status": "approved"
  },
  {
    "word": "Kiếp nạn thứ 83",
    "category": "Từ lóng phóng đại",
    "warning_light": "🟡",
    "standard": "Rắc rối mới phát sinh ngoài dự tính",
    "meaning": "Nâng cấp hài hước từ cụm \"Kiếp nạn thứ 82\" (mượn từ phim Tây Du Ký), chỉ việc vừa vượt qua một khó khăn này thì lại lập tức gặp ngay một sự cố éo le khác.",
    "context": "Dùng để than vãn vui vẻ khi gặp liên tiếp các tình huống trớ trêu trong học tập. Ví dụ: \"Vừa sửa xong lỗi phông chữ thì máy tính lại hết pin đột ngột, đúng là kiếp nạn thứ 83 của nhóm mình.\"",
    "advice": "Tạo tiếng cười giải tỏa căng thẳng trước các sự cố ngoài ý muốn; nhắc nhở học sinh luôn có phương án dự phòng trong học tập.",
    "status": "approved"
  },
  {
    "word": "Tắt nụ cười",
    "category": "Khẩu ngữ biểu cảm",
    "warning_light": "🟡",
    "standard": "Đứng hình, hụt hẫng bất ngờ",
    "meaning": "Diễn tả trạng thái đang vui vẻ, hào hứng bỗng dưng khựng lại, mất hết hứng thú vì gặp phải một tình huống phũ phàng hoặc tin tức ngoài mong đợi.",
    "context": "Dùng khi kể về những khoảnh khắc hụt hẫng hài hước trong đời sống học đường. Ví dụ: \"Đang hí hửng khoe được điểm cao thì nghe cô báo nhầm tên, cả đám tắt nụ cười ngang luôn.\"",
    "advice": "Ngôn ngữ giàu hình ảnh, tăng tính biểu cảm khi trò chuyện cùng bạn bè; tránh dùng trong các văn bản hành chính trang trọng.",
    "status": "approved"
  },
  {
    "word": "Đóng băng ngôn từ",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Cứng họng, không biết nói gì",
    "meaning": "Cách ví von trạng thái bối rối, ngượng ngùng hoặc quá bất ngờ đến mức đầu óc trống rỗng, không thể tìm ra từ ngữ nào để diễn đạt hay phản hồi.",
    "context": "Dùng khi miêu tả phản ứng lúc bị gọi phát biểu bất ngờ hoặc gặp người lạ. Ví dụ: \"Đứng trước hội đồng giám khảo hỏi câu phản biện hóc búa làm tớ bị đóng băng ngôn từ mất mấy giây.\"",
    "advice": "Cụm từ sáng tạo, giàu tính hình tượng và lành tính; có thể dùng linh hoạt trong giao tiếp đời thường để chia sẻ cảm xúc.",
    "status": "approved"
  },
  {
    "word": "Bật chế độ sinh tồn",
    "category": "Từ mượn thuật ngữ game",
    "warning_light": "🟡",
    "standard": "Nỗ lực hết sức để vượt qua giai đoạn khó khăn",
    "meaning": "Mượn khái niệm từ trò chơi điện tử, chỉ trạng thái tập trung toàn bộ sức lực, tinh thần để chống chọi với lịch học dày đặc, mùa thi cử hoặc hoàn cảnh thiếu thốn.",
    "context": "Dùng khi động viên nhau trong giai đoạn nước rút ôn thi hoặc cuối tháng hết tiền tiêu vặt. Ví dụ: \"Tuần này kiểm tra 1 tiết dồn dập cả 5 môn, cả lớp chính thức bật chế độ sinh tồn rồi mng ơi!\"",
    "advice": "Thể hiện tinh thần kiên cường, lạc quan vượt khó của tuổi học trò; nhắc nhở học sinh giữ gìn sức khỏe trong giai đoạn cao điểm.",
    "status": "approved"
  },
  {
    "word": "Cơm áo gạo tiền",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟢",
    "standard": "Áp lực mưu sinh, chi phí cuộc sống",
    "meaning": "Cụm từ truyền thống được Gen Z dùng lại với giọng điệu tự trào hài hước để chỉ nỗi lo về tiền tiêu vặt, học phí hoặc các khoản chi tiêu hằng ngày.",
    "context": "Dùng khi than thở vui vẻ với bạn bè lúc cuối tháng hết tiền tiêu vặt. Ví dụ: \"Mới giữa tháng mà ví đã mỏng dính, đúng là áp lực cơm áo gạo tiền tuổi học trò.\"",
    "advice": "Giúp học sinh trân trọng giá trị của đồng tiền, rèn luyện thói quen chi tiêu tiết kiệm và thấu hiểu nỗi vất vả của cha mẹ.",
    "status": "approved"
  },
  {
    "word": "Hội chứng sợ đám đông",
    "category": "Thuật ngữ tâm lý hóa",
    "warning_light": "🟡",
    "standard": "Ngại giao tiếp nơi đông người",
    "meaning": "Cách gọi nghiêm túc hóa trạng thái rụt rè, căng thẳng hoặc nhanh cạn năng lượng khi phải đứng trước nhiều người hay tham gia các sự kiện ồn ào.",
    "context": "Dùng khi chia sẻ về tính cách cá nhân hoặc xin phép rút lui khỏi những buổi tụ tập quá đông. Ví dụ: \"Lên thuyết trình trước toàn trường làm tớ tái phát hội chứng sợ đám đông luôn á.\"",
    "advice": "Giúp thầy cô và bạn bè thấu hiểu tâm lý nhút nhát của nhau để động viên, hỗ trợ bạn mình tự tin hơn thay vì trêu chọc.",
    "status": "approved"
  },
  {
    "word": "Nạn nhân của sự kỳ vọng",
    "category": "Cụm từ tự trào",
    "warning_light": "🟡",
    "standard": "Áp lực từ sự mong đợi quá lớn",
    "meaning": "Cách nói châm biếm nhẹ nhàng về trạng thái căng thẳng khi bản thân nhận được quá nhiều sự tin tưởng, kỳ vọng từ gia đình, thầy cô hoặc bạn bè.",
    "context": "Dùng khi tâm sự về áp lực điểm số hoặc trách nhiệm trong các cuộc thi. Ví dụ: \"Cả lớp ai cũng tin nhóm mình giật giải Nhất, tự dưng thấy mình thành nạn nhân của sự kỳ vọng ghê.\"",
    "advice": "Khuyến khích học sinh biến sự kỳ vọng thành động lực tích cực, đồng thời biết chia sẻ áp lực với thầy cô và gia đình.",
    "status": "approved"
  },
  {
    "word": "Tín hiệu vũ trụ",
    "category": "Cụm từ xu hướng",
    "warning_light": "🟢",
    "standard": "Dấu hiệu trùng hợp mang tính khích lệ",
    "meaning": "Cách gọi hài hước dành cho những sự trùng hợp ngẫu nhiên trong cuộc sống mà người trẻ coi như lời nhắc nhở hoặc sự cổ vũ để họ quyết định làm một việc gì đó.",
    "context": "Dùng khi tự tạo động lực cho bản thân hoặc vui vẻ đón nhận một sự trùng hợp bất ngờ. Ví dụ: \"Mở sách ra trúng ngay trang công thức đang cần tìm, đúng là tín hiệu vũ trụ bảo tớ phải học bài chăm chỉ rồi.\"",
    "advice": "Tạo góc nhìn lạc quan, vui tươi trong cuộc sống hằng ngày; tránh lạm dụng theo hướng mê tín dị đoan hay phụ thuộc vào may rủi.",
    "status": "approved"
  },
  {
    "word": "Vùng an toàn",
    "category": "Thuật ngữ tâm lý xã hội",
    "warning_light": "🟢",
    "standard": "Môi trường quen thuộc, ít rủi ro",
    "meaning": "Chỉ phạm vi những thói quen, công việc hoặc môi trường quen thuộc khiến con người cảm thấy thoải mái nhưng dễ làm hạn chế sự bứt phá, phát triển bản thân.",
    "context": "Dùng khi động viên nhau dám thử sức ở những lĩnh vực, cuộc thi mới. Ví dụ: \"Tham gia cuộc thi nghiên cứu khoa học lần này là cách để tụi mình bước ra khỏi vùng an toàn của bản thân.\"",
    "advice": "Thuật ngữ mang tính giáo dục cao, khích lệ tinh thần dũng cảm trải nghiệm, sáng tạo và không ngừng học hỏi ở học sinh.",
    "status": "approved"
  },
  {
    "word": "Áp lực đồng trang lứa",
    "category": "Thuật ngữ tâm lý học",
    "warning_light": "🟡",
    "standard": "Căng thẳng khi so sánh mình với bạn bè",
    "meaning": "Dịch từ cụm \"Peer pressure\", chỉ cảm giác tự ti, lo âu khi thấy bạn bè cùng lứa tuổi đạt được nhiều thành tích nổi bật hơn mình trong học tập hoặc cuộc sống.",
    "context": "Dùng khi tâm sự, chia sẻ nỗi lo lắng trong học tập với bạn bè hoặc thầy cô. Ví dụ: \"Thấy bạn bè xung quanh ai cũng giỏi ngoại ngữ và tin học làm tớ bị áp lực đồng trang lứa ghê.\"",
    "advice": "Giúp học sinh nhận diện đúng cảm xúc để chuyển hóa sự so sánh thành động lực phấn đấu lành mạnh, trân trọng thế mạnh riêng của mỗi người.",
    "status": "approved"
  },
  {
    "word": "Cạn pin xã hội",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🟡",
    "standard": "Mệt mỏi sau khi giao tiếp quá nhiều",
    "meaning": "Mượn hình ảnh thiết bị điện tử hết pin để diễn tả trạng thái kiệt sức về mặt tinh thần khi phải trò chuyện, tương tác với đám đông quá lâu và cần ở một mình để nghỉ ngơi.",
    "context": "Dùng khi xin phép rời khỏi các buổi tụ tập đông người hoặc từ chối khéo lời rủ đi chơi. Ví dụ: \"Hôm nay họp nhóm từ sáng đến chiều làm tớ cạn pin xã hội rồi, tối nay xin phép ở nhà nghỉ ngơi nha.\"",
    "advice": "Giúp học sinh và thầy cô thấu hiểu nhu cầu tái tạo năng lượng cá nhân của người hướng nội, tôn trọng không gian riêng của nhau.",
    "status": "approved"
  },
  {
    "word": "Giữ cái đầu lạnh",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Bình tĩnh, sáng suốt xử lý vấn đề",
    "meaning": "Chỉ trạng thái tâm lý vững vàng, không bị cảm xúc nóng giận hay hoảng loạn chi phối để đưa ra những quyết định chính xác nhất trước khó khăn.",
    "context": "Dùng khi động viên nhau bình tĩnh trong phòng thi hoặc khi giải quyết mâu thuẫn nhóm. Ví dụ: \"Gặp câu hỏi phản biện khó từ ban giám khảo thì cả nhóm nhớ giữ cái đầu lạnh để trả lời thật mạch lạc nhé.\"",
    "advice": "Rèn luyện bản lĩnh tâm lý vững vàng và kỹ năng kiểm soát cảm xúc tích cực cho học sinh trong học tập lẫn cuộc sống.",
    "status": "approved"
  },
  {
    "word": "Sống chậm lại",
    "category": "Cụm từ xu hướng",
    "warning_light": "🟢",
    "standard": "Thư thả, tận hưởng giá trị cuộc sống",
    "meaning": "Lời nhắc nhở bản thân tạm gác lại sự vội vã, áp lực chạy đua thành tích để quan sát, lắng nghe và trân trọng những điều bình dị xung quanh.",
    "context": "Dùng khi khuyên bạn bè nghỉ ngơi sau giai đoạn ôn thi căng thẳng. Ví dụ: \"Sau kỳ thi học kỳ căng thẳng, cuối tuần này tụi mình hãy sống chậm lại một chút để chăm sóc sức khỏe và trò chuyện cùng gia đình.\"",
    "advice": "Định hướng lối sống cân bằng, lành mạnh, giúp học sinh tránh rơi vào trạng thái kiệt sức vì áp lực học tập kéo dài.",
    "status": "approved"
  },
  {
    "word": "Tư duy phản biện",
    "category": "Thuật ngữ học thuật hóa",
    "warning_light": "🟢",
    "standard": "Suy nghĩ độc lập, đa chiều và có căn cứ",
    "meaning": "Khả năng phân tích, đánh giá một thông tin hoặc vấn đề từ nhiều góc độ khác nhau dựa trên bằng chứng logic thay vì tin theo cảm tính hay đám đông.",
    "context": "Dùng khi thảo luận nhóm hoặc nhận xét về cách tiếp cận thông tin trên mạng xã hội. Ví dụ: \"Đọc tin tức trên mạng bây giờ rất cần có tư duy phản biện để không bị dẫn dắt bởi tin giả.\"",
    "advice": "Thuật ngữ chuẩn mực mang tính giáo dục cao, khuyến khích học sinh chủ động đặt câu hỏi, suy nghĩ độc lập và tỉnh táo trên không gian số.",
    "status": "approved"
  },
  {
    "word": "Bẫy tâm lý",
    "category": "Thuật ngữ tâm lý xã hội",
    "warning_light": "🟡",
    "standard": "Sự đánh lừa nhận thức, dễ gây sai lầm",
    "meaning": "Chỉ những tình huống hoặc lời nói khéo léo đánh vào điểm yếu cảm xúc (như sợ hãi, tham lam, tự ti) khiến người khác dễ đưa ra quyết định sai lầm.",
    "context": "Dùng khi cảnh báo nhau về các chiêu trò lừa đảo trực tuyến hoặc thói quen trì hoãn. Ví dụ: \"Đừng rơi vào bẫy tâm lý trì hoãn, còn một tuần nữa là thi rồi nên phải bắt tay vào ôn tập ngay thôi.\"",
    "advice": "Giúp học sinh nâng cao nhận thức, rèn luyện sự tỉnh táo trước các cám dỗ và thông tin sai lệch trên môi trường mạng.",
    "status": "approved"
  },
  {
    "word": "Năng lượng tích cực",
    "category": "Cụm từ xu hướng",
    "warning_light": "🟢",
    "standard": "Tinh thần lạc quan, vui vẻ và lan tỏa điều tốt",
    "meaning": "Chỉ thái độ sống yêu đời, chủ động nhìn nhận mặt tốt đẹp của vấn đề và truyền cảm hứng, sự vui vẻ cho những người xung quanh.",
    "context": "Dùng để khen ngợi một người bạn hòa đồng hoặc khích lệ tinh thần tập thể lớp. Ví dụ: \"Lúc nào nói chuyện với cậu cũng thấy tràn đầy năng lượng tích cực, giúp tớ xua tan hết mệt mỏi học tập.\"",
    "advice": "Khuyến khích học sinh xây dựng môi trường học đường thân thiện, nhân văn, biết động viên và lan tỏa giá trị tốt đẹp đến cộng đồng.",
    "status": "approved"
  },
  {
    "word": "Bức tường lửa",
    "category": "Từ mượn công nghệ",
    "warning_light": "🟢",
    "standard": "Ranh giới bảo vệ cảm xúc cá nhân",
    "meaning": "Mượn thuật ngữ bảo mật máy tính để chỉ việc thiết lập giới hạn giao tiếp rõ ràng, chủ động ngăn chặn những lời nói tiêu cực hoặc sự xâm phạm đời tư từ người khác.",
    "context": "Dùng khi khuyên bạn bè biết cách bảo vệ bản thân trước các bình luận ác ý trên mạng. Ví dụ: \"Gặp mấy bình luận soi mói trên mạng xã hội thì cứ bật bức tường lửa lên, không cần phải bận tâm đâu cậu.\"",
    "advice": "Giúp học sinh ý thức được tầm quan trọng của việc thiết lập ranh giới cá nhân lành mạnh và bảo vệ sức khỏe tinh thần trên không gian mạng.",
    "status": "approved"
  },
  {
    "word": "Chế độ máy bay",
    "category": "Từ mượn công nghệ",
    "warning_light": "🟢",
    "standard": "Tạm ngắt kết nối để tập trung hoặc nghỉ ngơi",
    "meaning": "Mượn tính năng ngắt sóng điện thoại để chỉ trạng thái tạm rời xa mạng xã hội, tin nhắn và sự ồn ào xung quanh nhằm dành toàn bộ thời gian cho việc học hoặc nghỉ ngơi.",
    "context": "Dùng khi thông báo với bạn bè trước giờ ôn thi nước rút hoặc lúc cần không gian yên tĩnh. Ví dụ: \"Tối nay tớ bật chế độ máy bay để tập trung giải hết bộ đề thi thử, sáng mai tớ nhắn lại nha!\"",
    "advice": "Khuyến khích học sinh rèn luyện thói quen quản lý thời gian số hiệu quả, tránh bị xao nhãng bởi thông báo mạng xã hội trong giờ tự học.",
    "status": "approved"
  },
  {
    "word": "Cú hích tinh thần",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Động lực mạnh mẽ giúp bứt phá",
    "meaning": "Chỉ một lời động viên, một sự kiện tích cực hoặc một thành công nhỏ xuất hiện đúng lúc giúp vực dậy ý chí và tiếp thêm năng lượng để vượt qua khó khăn.",
    "context": "Dùng khi ghi nhận sự cổ vũ từ thầy cô, gia đình hoặc bạn bè trước các kỳ thi quan trọng. Ví dụ: \"Lời khen của cô giáo chủ nhiệm hôm nay đúng là cú hích tinh thần giúp cả nhóm tự tin hơn hẳn.\"",
    "advice": "Đề cao sức mạnh của sự động viên, khích lệ lẫn nhau trong tập thể lớp để cùng nhau tiến bộ.",
    "status": "approved"
  },
  {
    "word": "Hiệu ứng đám đông",
    "category": "Thuật ngữ tâm lý xã hội",
    "warning_light": "🟡",
    "standard": "Tâm lý làm theo số đông thiếu suy xét",
    "meaning": "Chỉ hiện tượng cá nhân dễ dàng bị cuốn theo hành động, cảm xúc hoặc trào lưu của nhiều người xung quanh mà bỏ qua sự suy nghĩ độc lập, tỉnh táo của bản thân.",
    "context": "Dùng khi phân tích các trào lưu trên mạng xã hội hoặc nhắc nhở nhau giữ vững lập trường đúng đắn. Ví dụ: \"Tham gia thử thách nào trên mạng cũng phải suy nghĩ kỹ chứ đừng chạy theo hiệu ứng đám đông nha mng.\"",
    "advice": "Rèn luyện cho học sinh bản lĩnh tự chủ, tư duy độc lập và khả năng chọn lọc thông tin văn minh trên môi trường trực tuyến.",
    "status": "approved"
  },
  {
    "word": "Khoảng lặng",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🟢",
    "standard": "Thời gian nghỉ ngơi để suy ngẫm và cân bằng",
    "meaning": "Chỉ những phút giây tạm dừng nhịp sống hối hả để tự nhìn nhận lại bản thân, lắng nghe cảm xúc bên trong và phục hồi năng lượng sau những biến động.",
    "context": "Dùng khi chia sẻ về cách cân bằng tâm lý sau những giai đoạn học tập căng thẳng. Ví dụ: \"Sau một học kỳ chạy đua với bài vở, ai cũng cần một khoảng lặng để nhìn lại những gì mình đã đạt được.\"",
    "advice": "Hướng học sinh đến lối sống sâu sắc, biết tự chiêm nghiệm để rút ra bài học kinh nghiệm và hoàn thiện bản thân.",
    "status": "approved"
  },
  {
    "word": "Ngôn ngữ cơ thể",
    "category": "Thuật ngữ giao tiếp",
    "warning_light": "🟢",
    "standard": "Biểu cảm, cử chỉ phi ngôn từ",
    "meaning": "Chỉ các tín hiệu giao tiếp thông qua ánh mắt, nét mặt, điệu bộ và tư thế đứng/ngồi giúp truyền tải cảm xúc và sự tự tin của người nói trước đám đông.",
    "context": "Dùng khi góp ý cho nhau trong lúc luyện tập thuyết trình hoặc phản biện dự án. Ví dụ: \"Khi đứng trình bày trước hội đồng, cậu nhớ kết hợp thêm ngôn ngữ cơ thể để bài nói thêm cuốn hút nhé.\"",
    "advice": "Hỗ trợ học sinh nâng cao kỹ năng giao tiếp toàn diện, tự tin làm chủ sân khấu trong các buổi thuyết trình học đường.",
    "status": "approved"
  },
  {
    "word": "Mỏ hỗn",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Ăn nói chua ngoa, thẳng thắn quá mức",
    "meaning": "Chỉ những người có thói quen phát ngôn sắc sảo, hay cãi lý hoặc nói năng đanh đá, bộc trực nhưng thường mang sắc thái trêu đùa giữa bạn bè thân thiết.",
    "context": "Dùng để trêu chọc bạn thân khi họ nói năng châm biếm hoặc đáp trả nhanh nhạy. Ví dụ: \"Nhìn mặt hiền lành vậy thôi chứ hễ mở miệng ra là thấy mỏ hỗn nhất nhóm luôn á.\"",
    "advice": "Sắc thái suồng sã, chỉ nên dùng trêu đùa giữa bạn bè cực kỳ thân thiết; tuyệt đối tránh ăn nói cộc lốc, thiếu chừng mực với thầy cô và người lớn.",
    "status": "approved"
  },
  {
    "word": "Mỏ hỗn tâm thiện",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🟡",
    "standard": "Miệng nói sắc sảo nhưng lòng tốt bụng",
    "meaning": "Chỉ kiểu người bên ngoài hay trêu chọc, nói lời thẳng thắn hoặc cằn nhằn bạn bè nhưng thực chất bên trong lại rất quan tâm, sẵn sàng giúp đỡ mọi người hết lòng.",
    "context": "Dùng để khen ngợi hoặc minh oan vui vẻ cho những người bạn hay càu nhàu nhưng giàu tình cảm. Ví dụ: \"Lớp trưởng tuy hơi mỏ hỗn tâm thiện, hay nhắc nhở ồn ào nhưng lúc nào cũng lo lắng cho quyền lợi của cả lớp.\"",
    "advice": "Giúp học sinh nhìn nhận thấu đáo bản chất tốt đẹp phía sau lời nói thẳng thắn của bạn bè, đồng thời nhắc nhở nhau rèn luyện cách giao tiếp khéo léo hơn.",
    "status": "approved"
  },
  {
    "word": "Kiếp nạn",
    "category": "Từ mượn phim ảnh",
    "warning_light": "🟡",
    "standard": "Rắc rối, thử thách bất ngờ",
    "meaning": "Mượn khái niệm từ phim Tây Du Ký, dùng để gọi vui những sự cố, khó khăn hoặc tình huống trớ trêu bất ngờ xảy ra trong học tập và đời sống hằng ngày.",
    "context": "Dùng khi than thở nhẹ nhàng về các rắc rối nhỏ để tìm sự đồng cảm. Ví dụ: \"Sáng nay đi học gặp trời mưa to lại còn kẹt xe ngay ngã tư, đúng là một kiếp nạn đầu tuần.\"",
    "advice": "Tạo góc nhìn lạc quan, hài hước trước các sự cố ngoài ý muốn; rèn luyện cho học sinh tâm thế bình tĩnh để tìm cách khắc phục khó khăn.",
    "status": "approved"
  },
  {
    "word": "Vượt ải",
    "category": "Từ mượn thuật ngữ game",
    "warning_light": "🟢",
    "standard": "Hoàn thành thử thách khó khăn",
    "meaning": "Mượn khái niệm vượt qua các màn chơi khó trong game để chỉ việc chinh phục thành công một kỳ thi, một bài kiểm tra hóc búa hoặc một giai đoạn áp lực.",
    "context": "Dùng để chúc mừng hoặc động viên nhau sau mỗi đợt kiểm tra lớn. Ví dụ: \"Chúc mừng cả nhóm đã chính thức vượt ải kỳ thi giữa kỳ với kết quả vô cùng rực rỡ nhé!\"",
    "advice": "Mang năng lượng tích cực, khích lệ tinh thần thi đua học tập và tạo cảm giác hào hứng khi chinh phục mục tiêu tri thức.",
    "status": "approved"
  },
  {
    "word": "Bắt sóng",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟢",
    "standard": "Hiểu ý nhau nhanh chóng",
    "meaning": "Mượn hiện tượng thu phát tín hiệu vô tuyến để chỉ sự ăn ý, thấu hiểu suy nghĩ hoặc ý tưởng của đối phương ngay lập tức mà không cần giải thích dài dòng.",
    "context": "Dùng khi khen ngợi sự phối hợp nhịp nhàng trong làm việc nhóm hoặc trò chuyện. Ví dụ: \"Hai đứa mình làm việc chung đúng là bắt sóng cực nhanh, vừa nêu ý tưởng là hiểu ngay cách làm.\"",
    "advice": "Đề cao tinh thần hợp tác, sự lắng nghe và thấu hiểu lẫn nhau giữa các thành viên trong tập thể lớp học.",
    "status": "approved"
  },
  {
    "word": "Trúng tủ",
    "category": "Từ lóng học đường",
    "warning_light": "🟢",
    "standard": "Đề thi ra đúng phần đã ôn kỹ",
    "meaning": "Chỉ sự may mắn và chuẩn bị kỹ lưỡng khi nội dung câu hỏi trong bài kiểm tra trùng khớp hoàn toàn với kiến thức trọng tâm mà bản thân đã ôn tập trước đó.",
    "context": "Dùng để chia sẻ niềm vui sau khi bước ra khỏi phòng thi. Ví dụ: \"Nhờ ôn kỹ theo sơ đồ tư duy của cô giáo nên hôm nay vào phòng thi tớ trúng tủ trọn vẹn luôn!\"",
    "advice": "Tạo không khí vui vẻ sau giờ thi; nhắc nhở học sinh cần ôn tập toàn diện, nắm chắc kiến thức cơ bản thay vì học tủ một cách may rủi.",
    "status": "approved"
  },
  {
    "word": "Cắm rễ",
    "category": "Từ lóng đời sống",
    "warning_light": "🟡",
    "standard": "Ngồi lì một chỗ không di chuyển",
    "meaning": "Mượn hình ảnh cây cối bám sâu xuống đất để diễn tả trạng thái ngồi học, làm việc hoặc ở yên trong phòng quá lâu mà không ra ngoài vận động.",
    "context": "Dùng để tự trào phúng vui vẻ về thói quen ngồi học liên tục trong mùa thi. Ví dụ: \"Ôn đề cương suốt từ sáng đến tối làm tớ cảm giác như sắp cắm rễ luôn trên ghế học bài rồi.\"",
    "advice": "Nhắc nhở học sinh chú ý cân bằng giữa việc học và vận động thể chất, nên đứng dậy thư giãn mắt và cơ thể sau mỗi 45 phút học tập.",
    "status": "approved"
  },
  {
    "word": "Chữa cháy",
    "category": "Từ lóng đời sống",
    "warning_light": "🟡",
    "standard": "Giải quyết tình huống khẩn cấp phút chót",
    "meaning": "Hành động xử lý vội vàng, tìm phương án thay thế tạm thời ngay sát giờ chót để cứu vãn một sự cố bất ngờ hoặc một bài tập chưa kịp hoàn thiện.",
    "context": "Dùng khi kể về việc xử lý sự cố kỹ thuật hoặc hoàn thành bài tập sát hạn nộp. Ví dụ: \"Slide thuyết trình bị lỗi phông chữ ngay trước giờ lên lớp nên cả nhóm phải chữa cháy bằng cách xuất sang file ảnh.\"",
    "advice": "Rèn luyện khả năng ứng biến linh hoạt trước sự cố; đồng thời nhắc nhở học sinh cần chuẩn bị bài vở sớm để tránh bị động phút chót.",
    "status": "approved"
  },
  {
    "word": "Hít hà",
    "category": "Từ lóng cảm thán",
    "warning_light": "🟢",
    "standard": "Trầm trồ, ngưỡng mộ thành tích",
    "meaning": "Diễn tả thái độ thích thú, ngưỡng mộ trước tài năng, điểm số cao hoặc năng lượng tích cực tỏa ra từ người khác (thường đi kèm ý muốn \"xin vía\" may mắn).",
    "context": "Dùng khi chúc mừng bạn bè đạt giải thưởng hoặc khen ngợi thành quả học tập xuất sắc. Ví dụ: \"Nhìn bảng điểm tổng kết toàn 9 với 10 của cậu mà cả lớp phải xuýt xoa hít hà ngưỡng mộ luôn á.\"",
    "advice": "Tạo bầu không khí thi đua học tập lành mạnh, biết trân trọng và học hỏi từ những tấm gương học sinh ưu tú trong lớp.",
    "status": "approved"
  },
  {
    "word": "Lệch tủ",
    "category": "Từ lóng học đường",
    "warning_light": "🟡",
    "standard": "Đề thi ra vào phần chưa ôn kỹ",
    "meaning": "Trạng thái bối rối, lo lắng khi nội dung câu hỏi trong bài kiểm tra rơi đúng vào phần kiến thức mà bản thân ít chú ý hoặc bỏ sót lúc ôn tập.",
    "context": "Dùng để chia sẻ tâm trạng sau giờ thi hoặc nhắc nhở nhau ôn bài kỹ hơn. Ví dụ: \"Lần trước chủ quan học lướt nên bị lệch tủ mất một câu, kỳ này tớ quyết tâm ôn thật chắc toàn bộ chương trình.\"",
    "advice": "Nhắc nhở học sinh tránh thói quen học tủ, học vẹt; cần nắm vững kiến thức nền tảng và ôn tập có hệ thống để tự tin trong mọi kỳ thi.",
    "status": "approved"
  },
  {
    "word": "Nằm vùng",
    "category": "Từ lóng mạng xã hội",
    "warning_light": "🟡",
    "standard": "Theo dõi âm thầm không tương tác",
    "meaning": "Chỉ hành động tham gia vào một hội nhóm hoặc theo dõi một trang mạng xã hội nhưng chỉ lặng lẽ đọc thông tin chứ không bao giờ bình luận hay bày tỏ cảm xúc.",
    "context": "Dùng khi nói về thói quen sử dụng mạng xã hội của bản thân hoặc bạn bè. Ví dụ: \"Tớ nằm vùng trong nhóm chia sẻ tài liệu ôn thi suốt cả học kỳ để tải đề cương chất lượng về tự học.\"",
    "advice": "Thể hiện thái độ tiếp nhận thông tin có chọn lọc, lặng lẽ học hỏi điều hay trên mạng xã hội thay vì sa đà vào tranh cãi vô bổ.",
    "status": "approved"
  },
  {
    "word": "Xin vía",
    "category": "Từ lóng tâm linh vui",
    "warning_light": "🟢",
    "standard": "Chúc may mắn, mong đạt thành tích tốt",
    "meaning": "Câu cửa miệng mang tính hài hước khi thấy ai đó đạt được kết quả cao hoặc gặp may mắn, thể hiện mong muốn được truyền thêm động lực và sự suôn sẻ giống như họ.",
    "context": "Dùng khi chúc mừng bạn bè đạt điểm cao và tự khích lệ bản thân trước kỳ thi. Ví dụ: \"Chúc mừng cậu đạt giải Nhất học sinh giỏi nhé, cho tớ xin vía chăm chỉ và may mắn để kỳ tới thi thật tốt nha!\"",
    "advice": "Ngôn ngữ giao tiếp vui vẻ, gắn kết tình bạn và lan tỏa động lực thi đua học tập; cần hiểu đây là lời chúc tinh thần chứ không thay thế sự nỗ lực tự thân.",
    "status": "approved"
  },
  {
    "word": "Bơm keo",
    "category": "Từ mượn thuật ngữ game",
    "warning_light": "🟡",
    "standard": "Phòng thủ, bảo vệ quan điểm chắc chắn",
    "meaning": "Mượn hành động đặt tường băng (keo) chắn đạn trong game bắn súng để chỉ việc chuẩn bị lập luận chặt chẽ, phòng ngừa mọi phản bác khi tranh luận hoặc thuyết trình.",
    "context": "Dùng khi nói về sự chuẩn bị kỹ lưỡng cho buổi bảo vệ dự án hoặc tranh biện trên lớp. Ví dụ: \"Nhóm mình đã chuẩn bị đủ số liệu dẫn chứng để bơm keo thật chắc trước phần phản biện của ban giám khảo.\"",
    "advice": "Khuyến khích học sinh rèn luyện tư duy logic, chuẩn bị lập luận có căn cứ khoa học vững chắc khi tham gia thảo luận học thuật.",
    "status": "approved"
  },
  {
    "word": "Cày cuốc",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🟢",
    "standard": "Nỗ lực học tập, làm việc chăm chỉ",
    "meaning": "Mượn hình ảnh lao động nông nghiệp vất vả để chỉ sự kiên trì, dồn toàn bộ thời gian và công sức vào việc ôn thi, làm bài tập hoặc hoàn thành dự án lớn.",
    "context": "Dùng khi động viên nhau quyết tâm học tập trước các kỳ thi quan trọng. Ví dụ: \"Còn hai tuần nữa là thi học kỳ rồi, cả lớp cùng nhau cày cuốc hết mình để đạt kết quả thật rực rỡ nhé!\"",
    "advice": "Tôn vinh tinh thần hiếu học, sự cần cù và nỗ lực vượt khó của học sinh; đồng thời nhắc nhở các bạn chú ý giữ gìn sức khỏe.",
    "status": "approved"
  },
  {
    "word": "Gánh còng lưng",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Gánh vác phần việc nặng nhất cho tập thể",
    "meaning": "Cách nói phóng đại hài hước chỉ việc một thành viên phải nỗ lực làm thay phần lớn công việc khó khăn để cứu vãn điểm số hoặc tiến độ chung của cả nhóm.",
    "context": "Dùng khi ghi nhận công sức của bạn nhóm trưởng hoặc tự trào phúng trong làm việc nhóm. Ví dụ: \"Bài thuyết trình hôm nay nhờ có cậu thiết kế slide và tổng hợp nội dung gánh còng lưng cho cả tổ.\"",
    "advice": "Đề cao tinh thần trách nhiệm của các cá nhân nòng cốt, đồng thời nhắc nhở các thành viên khác cần chia sẻ công việc công bằng, đoàn kết.",
    "status": "approved"
  },
  {
    "word": "Hết pin",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🟢",
    "standard": "Kiệt sức, mệt mỏi cần nghỉ ngơi",
    "meaning": "Mượn trạng thái thiết bị điện tử cạn năng lượng để diễn tả cảm giác mệt mỏi về thể chất lẫn tinh thần sau một ngày học tập, hoạt động phong trào liên tục.",
    "context": "Dùng khi chia sẻ trạng thái mệt mỏi với bạn bè hoặc xin phép nghỉ ngơi sau giờ học. Ví dụ: \"Hôm nay vừa học chính khóa vừa tập văn nghệ cả buổi chiều làm tớ hết pin hoàn toàn rồi.\"",
    "advice": "Giúp học sinh lắng nghe tín hiệu sức khỏe của cơ thể, biết sắp xếp thời gian nghỉ ngơi hợp lý để tái tạo năng lượng cho ngày học mới.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Chuẩn bị tinh thần sẵn sàng hành động",
    "meaning": "Mượn hình ảnh vặn cót đồng hồ để chỉ việc tự khích lệ bản thân, xốc lại tinh thần quyết tâm và tập trung cao độ trước khi bước vào một thử thách hay kỳ thi mới.",
    "context": "Dùng để cổ vũ tinh thần tập thể lớp vào đầu tuần hoặc trước mùa thi. Ví dụ: \"Tuần mới bắt đầu rồi, cả lớp cùng lên dây cót tinh thần để hoàn thành xuất sắc mọi mục tiêu học tập nha!\"",
    "advice": "Mang năng lượng tích cực, chủ động, giúp học sinh rèn luyện tâm thế sẵn sàng đối mặt và chinh phục các mục tiêu học đường.",
    "status": "approved"
  },
  {
    "word": "Tăng tốc",
    "category": "Từ lóng học đường",
    "warning_light": "🟢",
    "standard": "Đẩy nhanh tiến độ học tập giai đoạn cuối",
    "meaning": "Mượn thuật ngữ thể thao chỉ việc dồn toàn bộ sự tập trung, nâng cao hiệu suất ôn tập trong chặng nước rút để bứt phá điểm số trước kỳ thi.",
    "context": "Dùng khi nhắc nhở nhau tập trung cao độ trong những tuần cuối học kỳ. Ví dụ: \"Đã bước vào giai đoạn tăng tốc ôn thi cuối kỳ, tụi mình tạm gác lại các hoạt động giải trí để dồn sức cho bài vở nhé.\"",
    "advice": "Khích lệ tinh thần tự giác, kỷ luật và khả năng quản lý thời gian hiệu quả của học sinh trong những giai đoạn học tập quan trọng.",
    "status": "approved"
  },
  {
    "word": "Bật mood",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Tạo hứng khởi, sẵn sàng tinh thần",
    "meaning": "Kết hợp giữa động từ tiếng Việt và từ \"Mood\" (tâm trạng), chỉ việc tự kích hoạt trạng thái hứng thú, tập trung cao độ để bắt đầu học tập hoặc sáng tạo.",
    "context": "Dùng khi tự khích lệ bản thân hoặc rủ bạn bè cùng vào bàn học. Ví dụ: \"Sắp xếp bàn học gọn gàng rồi bật một bản nhạc nhẹ là tớ bật mood ôn thi ngay lập tức.\"",
    "advice": "Giúp học sinh chủ động điều tiết cảm xúc cá nhân, tạo thói quen khởi động tâm lý tích cực trước khi bước vào giờ tự học.",
    "status": "approved"
  },
  {
    "word": "Cày đề",
    "category": "Từ lóng học đường",
    "warning_light": "🟢",
    "standard": "Luyện giải nhiều bài tập, đề thi mẫu",
    "meaning": "Chỉ việc kiên trì làm đi làm lại nhiều dạng đề thi thử để rèn luyện kỹ năng phản xạ, củng cố kiến thức và làm quen với áp lực thời gian trước kỳ thi.",
    "context": "Dùng khi chia sẻ kinh nghiệm ôn thi hoặc động viên nhau học tập. Ví dụ: \"Giai đoạn nước rút này cả nhóm cùng nhau cày đề mỗi tối để nắm chắc mọi dạng bài trọng tâm nhé.\"",
    "advice": "Tôn vinh tinh thần tự giác và sự bền bỉ trong học tập; nhắc nhở học sinh kết hợp giữa luyện đề và hiểu sâu bản chất kiến thức.",
    "status": "approved"
  },
  {
    "word": "Chốt hạ",
    "category": "Từ lóng đời sống",
    "warning_light": "🟢",
    "standard": "Quyết định cuối cùng, dứt khoát",
    "meaning": "Chỉ hành động đưa ra lựa chọn sau cùng hoặc hoàn thành công việc quan trọng nhất để khép lại một quá trình thảo luận hay ôn tập.",
    "context": "Dùng khi thống nhất ý kiến nhóm hoặc kết thúc buổi học bài. Ví dụ: \"Cả nhóm đã thảo luận kỹ rồi, mình chốt hạ phương án trình bày này để kịp tiến độ nộp bài nhé.\"",
    "advice": "Rèn luyện khả năng ra quyết định dứt khoát, tính thống nhất và tinh thần trách nhiệm trong hoạt động làm việc nhóm học đường.",
    "status": "approved"
  },
  {
    "word": "Đốt cháy giai đoạn",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟡",
    "standard": "Làm tắt, thiếu sự tích lũy nền tảng",
    "meaning": "Chỉ hành vi muốn đạt được kết quả nhanh chóng bằng cách bỏ qua các bước cơ bản, học nhảy cóc hoặc chuẩn bị vội vàng không theo quy trình chuẩn.",
    "context": "Dùng để nhắc nhở nhau học tập bài bản, chắc chắn từ gốc. Ví dụ: \"Học ngoại ngữ hay lập trình đều cần kiên trì từng bước chứ không thể đốt cháy giai đoạn được đâu cậu ơi.\"",
    "advice": "Định hướng học sinh phương pháp học tập khoa học, đi từ cơ bản đến nâng cao để xây dựng nền tảng tri thức bền vững.",
    "status": "approved"
  },
  {
    "word": "Gỡ gạc",
    "category": "Từ lóng học đường",
    "warning_light": "🟡",
    "standard": "Cố gắng bù đắp điểm số bị thiếu hụt",
    "meaning": "Chỉ nỗ lực học tập chăm chỉ ở các bài kiểm tra sau nhằm kéo lại điểm trung bình môn khi lỡ làm chưa tốt ở một bài kiểm tra trước đó.",
    "context": "Dùng khi tự động viên bản thân sau một lần điểm chưa như ý. Ví dụ: \"Bài kiểm tra 15 phút vừa rồi hơi thấp nên kỳ thi giữa kỳ này tớ phải cố gắng hết sức để gỡ gạc lại điểm số.\"",
    "advice": "Khuyến khích tinh thần không bỏ cuộc, biết rút kinh nghiệm từ sai sót để nỗ lực cải thiện thành tích học tập.",
    "status": "approved"
  },
  {
    "word": "Hạ cánh an toàn",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟢",
    "standard": "Hoàn thành kỳ thi hoặc nhiệm vụ suôn sẻ",
    "meaning": "Mượn hình ảnh máy bay tiếp đất thuận lợi để chỉ việc vượt qua một kỳ thi căng thẳng, một buổi thuyết trình hoặc một dự án lớn mà không gặp sự cố nào.",
    "context": "Dùng để chúc mừng nhau sau khi kết thúc đợt thi cử quan trọng. Ví dụ: \"Vậy là cả lớp mình đã chính thức hạ cánh an toàn sau kỳ thi học kỳ căng thẳng rồi mng ơi!\"",
    "advice": "Tạo không khí nhẹ nhõm, vui tươi và gắn kết tập thể sau những giai đoạn học tập và rèn luyện đầy áp lực.",
    "status": "approved"
  },
  {
    "word": "Kịch trần",
    "category": "Từ lóng phóng đại",
    "warning_light": "🟢",
    "standard": "Đạt mức tối đa, cao nhất có thể",
    "meaning": "Chỉ một thành tích, điểm số hoặc mức độ cố gắng đã chạm đến giới hạn cao nhất, không thể vượt qua thêm được nữa.",
    "context": "Dùng để khen ngợi điểm số tuyệt đối hoặc sự nỗ lực hết mình của bạn bè. Ví dụ: \"Cậu ấy ôn luyện chăm chỉ nên bài thi lần này đạt điểm kịch trần 10/10 luôn.\"",
    "advice": "Tạo động lực phấn đấu vươn tới sự xuất sắc trong học tập, cổ vũ tinh thần chinh phục những mục tiêu cao của học sinh.",
    "status": "approved"
  },
  {
    "word": "Lên dây tinh thần",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Khích lệ ý chí, chuẩn bị tâm thế vững vàng",
    "meaning": "Chỉ hành động tự động viên bản thân và tập thể cùng giữ vững sự lạc quan, quyết tâm cao độ trước khi đối mặt với thử thách lớn.",
    "context": "Dùng để cổ vũ tinh thần cả lớp trước các cuộc thi phong trào hoặc thi học sinh giỏi. Ví dụ: \"Trước ngày lên đường dự thi cấp tỉnh, cả đội cùng ngồi lại lên dây tinh thần để tự tin tỏa sáng.\"",
    "advice": "Đề cao sức mạnh của tinh thần đoàn kết và sự chuẩn bị tâm lý vững vàng giúp học sinh tự tin khẳng định bản thân.",
    "status": "approved"
  },
  {
    "word": "Mở mang tầm mắt",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟢",
    "standard": "Tiếp thu thêm nhiều kiến thức, góc nhìn mới",
    "meaning": "Diễn tả cảm giác hào hứng, thích thú khi được tiếp cận với những tri thức hay, công nghệ mới hoặc những ý tưởng sáng tạo vượt trội từ người khác.",
    "context": "Dùng khi tham quan triển lãm khoa học hoặc nghe bài thuyết trình xuất sắc. Ví dụ: \"Xem phần trình bày ứng dụng trí tuệ nhân tạo của các bạn khối trên giúp tụi mình mở mang tầm mắt thật sự.\"",
    "advice": "Khuyến khích thái độ cầu thị, ham học hỏi và luôn sẵn sàng tiếp thu những tiến bộ khoa học kỹ thuật mới của học sinh.",
    "status": "approved"
  },
  {
    "word": "Tối ưu hóa",
    "category": "Thuật ngữ công nghệ",
    "warning_light": "🟢",
    "standard": "Sắp xếp, cải tiến để đạt hiệu quả cao nhất",
    "meaning": "Mượn thuật ngữ tin học và toán học để chỉ việc sắp xếp lại thời gian biểu, phương pháp học tập sao cho tiết kiệm công sức mà vẫn đạt kết quả tốt nhất.",
    "context": "Dùng khi chia sẻ bí quyết quản lý thời gian học tập hiệu quả. Ví dụ: \"Sử dụng sơ đồ tư duy giúp tớ tối ưu hóa thời gian ghi nhớ kiến thức môn Lịch sử rất nhiều.\"",
    "advice": "Khuyến khích học sinh áp dụng tư duy khoa học vào việc tổ chức đời sống cá nhân và cải tiến phương pháp tự học hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Bật đèn xanh",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟢",
    "standard": "Cho phép, tạo điều kiện thuận lợi",
    "meaning": "Mượn tín hiệu đèn giao thông để chỉ việc đồng ý, ủng hộ hoặc mở ra cơ hội thuận lợi cho ai đó bắt đầu thực hiện một kế hoạch hay bày tỏ tình cảm.",
    "context": "Dùng khi nói về sự ủng hộ của thầy cô cho dự án lớp hoặc chuyện tình cảm tuổi học trò. Ví dụ: \"Cô giáo chủ nhiệm đã bật đèn xanh cho ý tưởng tổ chức ngày hội đọc sách của lớp mình rồi mng ơi!\"",
    "advice": "Thể hiện sự cởi mở, hợp tác tích cực trong môi trường học đường; khuyến khích học sinh chủ động đề xuất các sáng kiến hay.",
    "status": "approved"
  },
  {
    "word": "Chạm đáy",
    "category": "Từ lóng phóng đại",
    "warning_light": "🟡",
    "standard": "Rơi vào trạng thái mệt mỏi hoặc điểm số thấp nhất",
    "meaning": "Diễn tả cảm giác cạn kiệt năng lượng, tinh thần đi xuống hoặc kết quả học tập giảm sút đến mức thấp nhất, cần phải vực dậy ngay lập tức.",
    "context": "Dùng để tự trào phúng khi mệt mỏi sau giờ học hoặc tự nhắc nhở bản thân cố gắng. Ví dụ: \"Học liền bốn tiết buổi chiều làm năng lượng của tớ chạm đáy luôn rồi, cần đi ăn nhẹ để nạp pin thôi.\"",
    "advice": "Giúp học sinh nhận diện kịp thời trạng thái kiệt sức để nghỉ ngơi hợp lý và tìm cách lấy lại phong độ học tập.",
    "status": "approved"
  },
  {
    "word": "Cú lừa",
    "category": "Từ lóng đời sống",
    "warning_light": "🟡",
    "standard": "Sự nhầm lẫn bất ngờ, tình huống trớ trêu",
    "meaning": "Chỉ những tình huống diễn ra hoàn toàn trái ngược với suy đoán ban đầu khiến người trong cuộc ngỡ ngàng (thường mang sắc thái hài hước giữa bạn bè).",
    "context": "Dùng khi kể về những pha đoán nhầm đề thi hoặc trò đùa vô hại của bạn bè. Ví dụ: \"Cứ tưởng hôm nay được nghỉ tiết cuối ai ngờ thầy dạy bù, đúng là một cú lừa ngoạn mục.\"",
    "advice": "Tạo không khí vui vẻ, hài hước khi chia sẻ những sự cố nhỏ; nhắc nhở học sinh luôn kiểm tra kỹ thông tin chính thức từ nhà trường.",
    "status": "approved"
  },
  {
    "word": "Đổi gió",
    "category": "Từ lóng đời sống",
    "warning_light": "🟢",
    "standard": "Thay đổi không gian, phương pháp để tạo hứng thú",
    "meaning": "Chỉ việc tạm rời khỏi thói quen hoặc không gian quen thuộc (như chuyển từ học ở nhà sang thư viện) nhằm làm mới tinh thần và tăng hiệu quả học tập.",
    "context": "Dùng khi rủ bạn bè cùng thay đổi địa điểm tự học hoặc thư giãn cuối tuần. Ví dụ: \"Cuối tuần này tụi mình rủ nhau ra thư viện thành phố học nhóm để đổi gió cho có thêm cảm hứng nhé!\"",
    "advice": "Khuyến khích học sinh linh hoạt làm mới môi trường và phương pháp học tập để duy trì sự sáng tạo và hứng khởi.",
    "status": "approved"
  },
  {
    "word": "Gỡ rối",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🟢",
    "standard": "Giải quyết khúc mắc, tìm ra cách làm bài",
    "meaning": "Chỉ hành động phân tích, tháo gỡ từng bước một bài toán khó, một lỗi lập trình hoặc một mâu thuẫn trong làm việc nhóm để mọi việc trở nên suôn sẻ.",
    "context": "Dùng khi hỗ trợ bạn bè học tập hoặc xử lý vấn đề chung của tập thể. Ví dụ: \"Nhờ bạn lớp phó học tập hướng dẫn tận tình nên tớ đã gỡ rối được dạng bài tập hình học không gian này rồi.\"",
    "advice": "Đề cao tinh thần tương trợ, giúp đỡ lẫn nhau trong học tập và kỹ năng giải quyết vấn đề một cách bình tĩnh, logic.",
    "status": "approved"
  },
  {
    "word": "Hết sảy",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🟢",
    "standard": "Tuyệt vời, xuất sắc không có chỗ chê",
    "meaning": "Từ cảm thán mang sắc thái thân mật, vui tươi dùng để khen ngợi một món ăn ngon, một kế hoạch hợp lý hoặc một thành tích học tập rất đáng tự hào.",
    "context": "Dùng để tán thưởng ý tưởng hay hoặc kết quả làm việc nhóm ăn ý. Ví dụ: \"Kế hoạch phân chia nhiệm vụ thuyết trình của nhóm trưởng lần này phải nói là chuẩn hết sảy luôn!\"",
    "advice": "Ngôn ngữ giàu sắc thái vùng miền, gần gũi và mang năng lượng tích cực giúp gắn kết tình bạn trong tập thể lớp.",
    "status": "approved"
  },
  {
    "word": "Lên ngôi",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🟢",
    "standard": "Trở thành xu hướng nổi bật, chiếm ưu thế",
    "meaning": "Chỉ một phong cách sống tích cực, một phương pháp học tập hiệu quả hoặc một trào lưu lành mạnh đang được đông đảo bạn trẻ yêu thích và áp dụng.",
    "context": "Dùng khi nhận xét về các xu hướng học tập hiện đại. Ví dụ: \"Phương pháp ghi chép thông minh kết hợp ứng dụng công nghệ đang lên ngôi trong cộng đồng học sinh năm nay.\"",
    "advice": "Khuyến khích học sinh cập nhật và áp dụng những phương pháp học tập tiên tiến, khoa học để nâng cao hiệu quả tiếp thu kiến thức.",
    "status": "approved"
  },
  {
    "word": "Mở đường",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🟢",
    "standard": "Tiên phong, tạo tiền đề thuận lợi cho người sau",
    "meaning": "Chỉ hành động dũng cảm thử sức ở một lĩnh vực mới hoặc đạt thành tích đầu tiên để truyền cảm hứng và tạo động lực cho cả tập thể cùng noi theo.",
    "context": "Dùng để tuyên dương những cá nhân tiên phong tham gia các cuộc thi sáng tạo. Ví dụ: \"Giải thưởng nghiên cứu khoa học của bạn ấy đã mở đường cho phong trào sáng tạo kỹ thuật của trường mình phát triển mạnh mẽ.\"",
    "advice": "Tôn vinh tinh thần tiên phong, dám nghĩ dám làm và lan tỏa cảm hứng thi đua học tập trong nhà trường.",
    "status": "approved"
  },
  {
    "word": "Nạp pin",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🟢",
    "standard": "Nghỉ ngơi, ăn uống để phục hồi năng lượng",
    "meaning": "Mượn hành động sạc điện cho thiết bị công nghệ để chỉ việc dành thời gian ăn uống, ngủ nghỉ hoặc thư giãn nhằm lấy lại sức lực và sự tỉnh táo sau giờ học.",
    "context": "Dùng khi nhắc nhở nhau nghỉ ngơi giữa các ca học căng thẳng. Ví dụ: \"Giải xong bộ đề ôn thi rồi, tụi mình nghỉ giải lao 15 phút để nạp pin trước khi chuyển sang môn tiếp theo nhé!\"",
    "advice": "Giúp học sinh ý thức được tầm quan trọng của việc cân bằng giữa học tập và nghỉ ngơi để bảo vệ sức khỏe lâu dài.",
    "status": "approved"
  },
  {
    "word": "Vào guồng",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Bắt nhịp thuận lợi, làm việc trôi chảy",
    "meaning": "Mượn hình ảnh bánh xe quay đều đặn để chỉ trạng thái đã quen với nhịp độ học tập, làm việc nên mọi thứ diễn ra suôn sẻ, tập trung và đạt năng suất cao.",
    "context": "Dùng khi nhận xét về tiến độ ôn thi hoặc triển khai dự án nhóm. Ví dụ: \"Sau vài ngày đầu còn bỡ ngỡ, đến hôm nay cả nhóm đã vào guồng và hoàn thành nội dung báo cáo rất nhanh chóng.\"",
    "advice": "Khuyến khích học sinh xây dựng thói quen kỷ luật và duy trì nhịp độ học tập đều đặn để đạt kết quả tốt nhất.",
    "status": "approved"
  },
  {
    "word": "Bắt nhịp",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🟢",
    "standard": "Thích nghi nhanh chóng với môi trường mới",
    "meaning": "Chỉ khả năng hòa nhập thuận lợi, làm quen kịp thời với phương pháp học tập, quy định mới hoặc tốc độ làm việc chung của tập thể.",
    "context": "Dùng để khen ngợi sự thích ứng nhanh nhạy của học sinh đầu năm học hoặc khi chuyển sang chuyên đề mới. Ví dụ: \"Dù chương trình học kỳ mới có nhiều kiến thức nâng cao nhưng cả lớp đã bắt nhịp rất tốt ngay từ tuần đầu tiên.\"",
    "advice": "Khuyến khích học sinh rèn luyện sự linh hoạt, chủ động thích nghi trước mọi thay đổi trong học tập và cuộc sống.",
    "status": "approved"
  },
  {
    "word": "Cán đích",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟢",
    "standard": "Hoàn thành xuất sắc mục tiêu đề ra",
    "meaning": "Mượn hình ảnh vận động viên chạy qua vạch đích để chỉ việc hoàn thành trọn vẹn một chặng đường ôn thi, một dự án nghiên cứu hoặc một học kỳ với kết quả tốt đẹp.",
    "context": "Dùng để chúc mừng tập thể hoặc cá nhân khi hoàn tất công việc đúng hạn. Ví dụ: \"Sau nhiều tuần nỗ lực không ngừng nghỉ, nhóm mình đã chính thức cán đích dự án đúng tiến độ đề ra.\"",
    "advice": "Mang năng lượng chiến thắng tích cực, khích lệ học sinh kiên trì bền bỉ cho đến phút cuối cùng để chạm tới thành công.",
    "status": "approved"
  },
  {
    "word": "Chìa khóa vàng",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟢",
    "standard": "Bí quyết quan trọng nhất dẫn đến thành công",
    "meaning": "Ví von phương pháp học tập đúng đắn, sự chăm chỉ hoặc kỹ năng cốt lõi như chiếc chìa khóa mở ra cánh cửa tri thức và thành tích cao.",
    "context": "Dùng khi chia sẻ kinh nghiệm học tập hiệu quả cho bạn bè. Ví dụ: \"Sự tự giác ghi chép và chủ động đặt câu hỏi trên lớp chính là chìa khóa vàng giúp cậu ấy luôn dẫn đầu khối.\"",
    "advice": "Định hướng học sinh tìm kiếm và xây dựng phương pháp học tập khoa học thay vì học vẹt thiếu hiệu quả.",
    "status": "approved"
  },
  {
    "word": "Đánh thức đam mê",
    "category": "Cụm từ xu hướng",
    "warning_light": "🟢",
    "standard": "Khơi dậy hứng thú, niềm yêu thích học hỏi",
    "meaning": "Chỉ quá trình khám phá ra thế mạnh của bản thân hoặc được truyền cảm hứng từ thầy cô, bạn bè để yêu thích một môn học, một lĩnh vực sáng tạo nào đó.",
    "context": "Dùng khi nói về giá trị của các hoạt động trải nghiệm, câu lạc bộ học thuật. Ví dụ: \"Những tiết thực hành thí nghiệm sinh động đã giúp đánh thức đam mê nghiên cứu khoa học trong lòng nhiều bạn học sinh.\"",
    "advice": "Khuyến khích học sinh tích cực tham gia các hoạt động ngoại khóa, câu lạc bộ để khám phá năng lực tiềm ẩn của chính mình.",
    "status": "approved"
  },
  {
    "word": "Gieo niềm tin",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Truyền sự lạc quan, cổ vũ tinh thần người khác",
    "meaning": "Hành động dùng lời động viên chân thành và sự đồng hành tích cực để giúp bạn bè vượt qua nỗi lo âu, tự tin hơn vào năng lực của bản thân.",
    "context": "Dùng để ca ngợi sự hỗ trợ tinh thần giữa các thành viên trong lớp học. Ví dụ: \"Những lời nhận xét tận tình của thầy giáo đã gieo niềm tin giúp tớ mạnh dạn đăng ký tham gia kỳ thi học sinh giỏi.\"",
    "advice": "Đề cao văn hóa ứng xử nhân văn, biết khích lệ và nâng đỡ tinh thần lẫn nhau trong môi trường học đường.",
    "status": "approved"
  },
  {
    "word": "Hạt nhân tích cực",
    "category": "Thuật ngữ biến tấu",
    "warning_light": "🟢",
    "standard": "Thành viên nòng cốt lan tỏa năng lượng tốt",
    "meaning": "Chỉ những bạn học sinh gương mẫu, nhiệt tình, luôn chủ động đóng góp ý kiến hay và dẫn dắt phong trào thi đua lành mạnh của lớp.",
    "context": "Dùng để tuyên dương ban cán sự lớp hoặc các bạn tích cực trong hoạt động tập thể. Ví dụ: \"Bạn bí thư chi đoàn thực sự là một hạt nhân tích cực, luôn kết nối mọi người tham gia các hoạt động thiện nguyện.\"",
    "advice": "Tôn vinh vai trò gương mẫu của các cá nhân tiêu biểu, thúc đẩy phong trào thi đua học tốt và rèn luyện đạo đức trong nhà trường.",
    "status": "approved"
  },
  {
    "word": "Kết nối đa chiều",
    "category": "Thuật ngữ công nghệ",
    "warning_light": "🟢",
    "standard": "Giao tiếp cởi mở, thấu hiểu từ nhiều phía",
    "meaning": "Chỉ sự tương tác, lắng nghe và chia sẻ thông tin hiệu quả giữa học sinh với thầy cô, gia đình và bạn bè thông qua cả giao tiếp trực tiếp lẫn nền tảng số.",
    "context": "Dùng khi nói về ý nghĩa của việc xây dựng cầu nối ngôn ngữ giữa các thế hệ. Ví dụ: \"Dự án từ điển số này giúp tạo ra sự kết nối đa chiều, giúp cha mẹ và con cái dễ dàng thấu hiểu ngôn ngữ của nhau hơn.\"",
    "advice": "Khuyến khích học sinh chủ động trò chuyện, chia sẻ suy nghĩ với người thân và thầy cô để xóa bỏ khoảng cách thế hệ.",
    "status": "approved"
  },
  {
    "word": "Lửa nhiệt huyết",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟢",
    "standard": "Sự hăng hái, đam mê cháy bỏng với tuổi trẻ",
    "meaning": "Ví tinh thần năng động, sự tận tâm và khát khao cống hiến của học sinh như ngọn lửa rực sáng, không ngại khó khăn thử thách.",
    "context": "Dùng để cổ vũ tinh thần tham gia các hoạt động Đoàn, hội thao hoặc chiến dịch tình nguyện. Ví dụ: \"Tuổi trẻ học đường luôn mang trong mình ngọn lửa nhiệt huyết sẵn sàng chinh phục mọi đỉnh cao tri thức.\"",
    "advice": "Khơi dậy tinh thần cống hiến, sự năng động và khát vọng vươn lên của thế hệ trẻ trong học tập và rèn luyện.",
    "status": "approved"
  },
  {
    "word": "Nền tảng vững chắc",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Kiến thức cơ bản được tích lũy kỹ lưỡng",
    "meaning": "Chỉ hệ thống kiến thức căn bản, kỹ năng cốt lõi và thái độ sống chuẩn mực được rèn luyện bền bỉ ngay từ trên ghế nhà trường làm bệ phóng cho tương lai.",
    "context": "Dùng khi nhấn mạnh tầm quan trọng của việc học chắc kiến thức sách giáo khoa. Ví dụ: \"Nắm vững kiến thức cơ bản ngay từ lớp 10 sẽ tạo nên nền tảng vững chắc giúp tụi mình tự tin trong các kỳ thi lớn.\"",
    "advice": "Nhắc nhở học sinh coi trọng việc học từ gốc, tích lũy tri thức từng ngày một cách nghiêm túc và bài bản.",
    "status": "approved"
  },
  {
    "word": "Vươn tầm cao mới",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Phát triển vượt bậc, đạt thành tích lớn hơn",
    "meaning": "Chỉ sự nỗ lực không ngừng nghỉ để vượt qua giới hạn cũ của bản thân, chinh phục những mục tiêu cao hơn và khẳng định năng lực trong học tập.",
    "context": "Dùng để chúc mừng thành tích của nhà trường hoặc động viên bạn bè phấn đấu. Ví dụ: \"Với tinh thần sáng tạo không ngừng, phong trào nghiên cứu khoa học của học sinh trường mình đang ngày càng vươn tầm cao mới.\"",
    "advice": "Cổ vũ khát vọng vươn lên, tinh thần đổi mới sáng tạo và ý chí chinh phục tri thức của thế hệ học sinh hiện đại.",
    "status": "approved"
  },
  {
    "word": "Sĩ diện hão",
    "category": "Từ lóng thuần Việt",
    "warning_light": "🔴",
    "standard": "Tự cao viển vông, thích thể hiện quá đà",
    "meaning": "Chỉ những người luôn cố tỏ ra mình giỏi giang, giàu có hoặc am hiểu mọi thứ nhưng thực chất lại rỗng tuếch, dễ mắc sai lầm ngớ ngẩn vì tính hiếu thắng.",
    "context": "Dùng để trêu chọc hoặc phê bình bạn bè khi họ cố chấp làm liều để giữ thể diện. Ví dụ: \"Không biết đường thì mở bản đồ lên xem chứ đừng có sĩ diện hão rồi dẫn cả nhóm đi lạc nha.\"",
    "advice": "Mang sắc thái châm biếm, phê phán trực diện; tuyệt đối không dùng để nhận xét người lớn tuổi và tránh đưa vào văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Hết cứu vãn",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Bất lực hoàn toàn, không thể sửa chữa",
    "meaning": "Cách nói cường điệu hóa trước một tình huống quá trớ trêu, một thói quen lười biếng hoặc một pha xử lý vụng về đến mức người xung quanh phải bó tay.",
    "context": "Dùng để trêu đùa bạn thân khi họ liên tục mắc cùng một lỗi ngớ ngẩn. Ví dụ: \"Sáng nào cũng đặt năm cái báo thức mà vẫn ngủ quên đi học muộn, ca này đúng là hết cứu vãn.\"",
    "advice": "Sắc thái suồng sã, trêu đùa giữa bạn bè đồng trang lứa; nghiêm cấm dùng khi thưa gửi với thầy cô, cha mẹ hoặc viết trong bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "Tụt mood",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Mất hứng, tụt cảm xúc đột ngột",
    "meaning": "Kết hợp giữa động từ tiếng Việt và từ \"Mood\" (tâm trạng), chỉ trạng thái đang vui vẻ, hào hứng bỗng dưng chán nản, mất hết năng lượng vì gặp chuyện không như ý.",
    "context": "Dùng để chia sẻ cảm xúc hụt hẫng nhẹ nhàng với bạn bè. Ví dụ: \"Đang háo hức chuẩn bị đi cắm trại thì trời đổ mưa rào làm cả đám tụt mood ngang luôn.\"",
    "advice": "Ngôn ngữ pha trộn Anh - Việt phổ biến trong giao tiếp đời thường của giới trẻ; không sử dụng trong bài làm văn hay báo cáo học thuật.",
    "status": "approved"
  },
  {
    "word": "Bật chế độ im lặng",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟡",
    "standard": "Tạm ngừng tranh cãi, thu mình lại",
    "meaning": "Mượn tính năng tắt chuông điện thoại để chỉ việc chủ động giữ im lặng, từ chối giải thích thêm khi cảm thấy mệt mỏi hoặc đối phương quá bảo thủ.",
    "context": "Dùng khi kể về cách phản ứng trước một cuộc tranh luận vô bổ. Ví dụ: \"Giải thích mãi mà cậu ấy vẫn không chịu lắng nghe nên tớ đành bật chế độ im lặng cho nhẹ đầu.\"",
    "advice": "Giúp diễn đạt sinh động trạng thái kiềm chế cảm xúc; có thể dùng trong giao tiếp bạn bè nhưng cần thưa gửi rõ ràng khi trò chuyện với thầy cô.",
    "status": "approved"
  },
  {
    "word": "Nói có sách mách có chứng",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟢",
    "standard": "Tranh luận dựa trên bằng chứng xác thực",
    "meaning": "Thành ngữ dân gian được Gen Z dùng lại như một câu cửa miệng để yêu cầu đối phương đưa ra hình ảnh, tin nhắn hoặc số liệu chứng minh thay vì nói suông.",
    "context": "Dùng khi thảo luận nhóm hoặc kiểm chứng thông tin trên mạng xã hội. Ví dụ: \"Cậu bảo đề cương năm nay giảm tải hai chương thì phải nói có sách mách có chứng, gửi văn bản lên nhóm xem nào!\"",
    "advice": "Thành ngữ chuẩn mực, giàu giá trị giáo dục; khuyến khích sử dụng trong cả giao tiếp đời thường lẫn bài văn nghị luận và thảo luận với thầy cô.",
    "status": "approved"
  },
  {
    "word": "Ăn dưa bở",
    "category": "Từ lóng đời sống",
    "warning_light": "🔴",
    "standard": "Tự huyễn hoặc, tin vào lời hứa hão",
    "meaning": "Chỉ trạng thái ngây thơ, dễ tin vào những lời khen ngợi xã giao hoặc lời hứa hẹn không có thật của người khác dẫn đến thất vọng.",
    "context": "Dùng để trêu đùa bạn bè khi họ tưởng bở về tình cảm hoặc lời hứa của ai đó. Ví dụ: \"Người ta chỉ hỏi mượn bút xã giao thôi mà cậu đã tưởng người ta thích mình, bớt ăn dưa bở lại đi nha!\"",
    "advice": "Từ lóng bình dân mang tính trêu chọc vui vẻ giữa bạn bè thân thiết; tuyệt đối không dùng trong môi trường sư phạm trang trọng hay bài thi.",
    "status": "approved"
  },
  {
    "word": "Cạn ý tưởng",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Bí từ, không nghĩ ra giải pháp mới",
    "meaning": "Chỉ trạng thái đầu óc mệt mỏi, trống rỗng sau khi suy nghĩ quá lâu mà vẫn chưa tìm ra phương án sáng tạo cho bài viết, thiết kế hoặc dự án nhóm.",
    "context": "Dùng khi than thở nhẹ nhàng lúc làm bài tập sáng tạo hoặc thiết kế sản phẩm. Ví dụ: \"Ngồi thiết kế bìa tập san suốt hai tiếng đồng hồ làm cả nhóm cạn ý tưởng luôn rồi.\"",
    "advice": "Khẩu ngữ gần gũi, vô hại trong giao tiếp học đường; nên thay bằng cụm từ \"bế tắc ý tưởng\" khi trình bày trong báo cáo chính thức.",
    "status": "approved"
  },
  {
    "word": "Chốt kèo",
    "category": "Từ lóng đời sống",
    "warning_light": "🟡",
    "standard": "Thống nhất lịch hẹn hoặc kế hoạch",
    "meaning": "Hành động xác nhận đồng ý lần cuối về thời gian, địa điểm đi chơi, học nhóm hoặc phân công nhiệm vụ sau khi đã bàn bạc kỹ lưỡng.",
    "context": "Dùng trong tin nhắn nhóm lớp hoặc hội bạn thân khi lên kế hoạch chung. Ví dụ: \"Thống nhất sáng Chủ nhật tập trung ở thư viện trường để hoàn thiện sản phẩm dự thi nhé, chốt kèo!\"",
    "advice": "Ngôn ngữ giao tiếp nhanh gọn của giới trẻ; chỉ nên dùng với bạn bè đồng trang lứa, không dùng khi xác nhận lịch hẹn với thầy cô giáo.",
    "status": "approved"
  },
  {
    "word": "Lên tinh thần",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🟢",
    "standard": "Chuẩn bị tâm lý sẵn sàng, tự tin",
    "meaning": "Chỉ việc tự động viên bản thân hoặc khích lệ tập thể giữ vững sự lạc quan, bình tĩnh và quyết tâm cao độ trước khi bước vào kỳ thi hay cuộc thi lớn.",
    "context": "Dùng để cổ vũ bạn bè và tập thể lớp trước giờ kiểm tra. Ví dụ: \"Trước khi bước vào phòng thi vấn đáp, cả nhóm đã cùng nhau lên tinh thần để trả lời thật trôi chảy.\"",
    "advice": "Từ ngữ tích cực, lành mạnh; có thể sử dụng tự nhiên trong giao tiếp với thầy cô, cha mẹ và trong các bài viết học đường.",
    "status": "approved"
  },
  {
    "word": "Bắt bài tâm lý",
    "category": "Từ lóng nâng cao",
    "warning_light": "🟡",
    "standard": "Đoán trúng suy nghĩ, ý định của người khác",
    "meaning": "Chỉ sự nhạy bén khi nhận ra ngay mục đích thật sự hoặc cảm xúc ẩn giấu đằng sau lời nói và hành động của đối phương.",
    "context": "Dùng khi nhận xét sự tinh tế của cha mẹ, thầy cô hoặc bạn thân. Ví dụ: \"Định giấu chuyện thức khuya chơi game nhưng vừa ngáp một cái là đã bị mẹ bắt bài tâm lý ngay lập tức.\"",
    "advice": "Thể hiện sự gắn kết và thấu hiểu trong giao tiếp; dùng vui vẻ trong đời sống hằng ngày, tránh lạm dụng trong văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Bóc trần sự thật",
    "category": "Từ lóng mạng xã hội",
    "warning_light": "🟡",
    "standard": "Làm sáng tỏ điều che giấu",
    "meaning": "Chỉ hành động đưa ra bằng chứng cụ thể để phơi bày bản chất thật sự của một lời nói dối hoặc một sự việc đang bị bóp méo trên mạng xã hội.",
    "context": "Dùng khi phân tích thông tin hoặc kiểm chứng các tin đồn trong lớp học. Ví dụ: \"Nhờ có ảnh chụp màn hình tin nhắn nên cả nhóm đã bóc trần sự thật về việc cậu ấy tự ý sửa lịch họp.\"",
    "advice": "Giúp rèn luyện tư duy phản biện, tôn trọng sự trung thực; dùng tự nhiên trong thảo luận nhưng cần giữ thái độ khách quan, tránh công kích cá nhân.",
    "status": "approved"
  },
  {
    "word": "Cà khịa nhẹ",
    "category": "Từ ngữ địa phương hóa",
    "warning_light": "🔴",
    "standard": "Trêu chọc, mỉa mai khéo léo",
    "meaning": "Hành động dùng lời nói ẩn ý, hài hước để châm biếm nhẹ nhàng một thói quen hoặc sai sót nhỏ của bạn bè nhằm tạo tiếng cười.",
    "context": "Dùng khi đùa giỡn thân mật giữa các thành viên trong nhóm bạn thân. Ví dụ: \"Hôm nay lớp trưởng đi học sớm bất thường, cả tổ lại được dịp cà khịa nhẹ làm cậu ấy đỏ mặt luôn.\"",
    "advice": "Sắc thái suồng sã, chỉ phù hợp trêu đùa giữa bạn bè cực kỳ thân thiết; tuyệt đối không dùng để mỉa mai thầy cô, người lớn tuổi hoặc đưa vào bài thi.",
    "status": "approved"
  },
  {
    "word": "Cháy hết mình",
    "category": "Từ lóng tích cực",
    "warning_light": "🟢",
    "standard": "Nỗ lực tối đa, cống hiến trọn vẹn",
    "meaning": "Diễn tả tinh thần tham gia một hoạt động, cuộc thi hoặc buổi biểu diễn với toàn bộ sức lực, sự nhiệt tình và đam mê không ngần ngại.",
    "context": "Dùng để cổ vũ tinh thần tập thể lớp trong các hội thao, văn nghệ hoặc kỳ thi. Ví dụ: \"Hôm nay ra sân thi đấu kéo co, cả lớp mình đã cháy hết mình và giành giải Nhất xứng đáng.\"",
    "advice": "Ngôn ngữ giàu năng lượng tích cực, truyền cảm hứng mạnh mẽ; có thể sử dụng thoải mái trong giao tiếp học đường và văn phong báo chí, nghị luận.",
    "status": "approved"
  },
  {
    "word": "Đứng hình mất 5 giây",
    "category": "Khẩu ngữ biểu cảm",
    "warning_light": "🟡",
    "standard": "Ngỡ ngàng, sững sờ bất ngờ",
    "meaning": "Cách nói phóng đại hài hước chỉ khoảnh khắc bất ngờ đến mức đầu óc ngừng hoạt động tạm thời, không kịp phản ứng trước một tình huống lạ.",
    "context": "Dùng khi kể lại những khoảnh khắc ngạc nhiên tột độ trong đời sống học đường. Ví dụ: \"Nghe thầy thông báo hôm nay kiểm tra miệng đột xuất làm cả lớp đứng hình mất 5 giây.\"",
    "advice": "Khẩu ngữ sinh động, mang tính giải trí cao trong giao tiếp bạn bè; không sử dụng trong văn bản hành chính hoặc bài thi chính quy.",
    "status": "approved"
  },
  {
    "word": "Gây bão mạng",
    "category": "Từ lóng truyền thông",
    "warning_light": "🟢",
    "standard": "Thu hút sự chú ý lớn trên internet",
    "meaning": "Chỉ hiện tượng một bài viết, video sáng tạo hoặc một câu chuyện ý nghĩa bỗng dưng được hàng triệu người chia sẻ và bàn luận sôi nổi.",
    "context": "Dùng khi nói về các dự án truyền thông, sản phẩm sáng tạo của học sinh được cộng đồng đón nhận. Ví dụ: \"Video tái hiện lịch sử bằng công nghệ AI của nhóm học sinh trường mình đang gây bão mạng những ngày qua.\"",
    "advice": "Thuật ngữ truyền thông phổ biến, văn minh; được phép dùng trong báo cáo dự án, bài thuyết trình và văn nghị luận xã hội.",
    "status": "approved"
  },
  {
    "word": "Lật mặt như bánh tráng",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🔴",
    "standard": "Thay đổi thái độ nhanh chóng, thiếu nhất quán",
    "meaning": "Ví von sự thay đổi ý định hoặc thái độ từ thân thiện sang lạnh lùng (hoặc ngược lại) một cách đột ngột, khó lường của ai đó.",
    "context": "Dùng để trêu chọc bạn bè khi họ thay đổi quyết định quá nhanh trong phút chót. Ví dụ: \"Vừa mới hứa bao cả nhóm uống trà sữa xong đã đổi ý bắt chia tiền, đúng là lật mặt như bánh tráng.\"",
    "advice": "Sắc thái châm biếm mạnh, mang tính khẩu ngữ dân gian; tuyệt đối không dùng để nhận xét người lớn tuổi và tránh đưa vào bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "Nói thẳng nói thật",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Phát ngôn trung thực, bộc trực, không vòng vo",
    "meaning": "Thái độ giao tiếp rõ ràng, dám góp ý trực tiếp vào vấn đề trên tinh thần xây dựng thay vì nể nang hay nói xấu sau lưng.",
    "context": "Dùng khi góp ý trong làm việc nhóm hoặc bày tỏ quan điểm cá nhân văn minh. Ví dụ: \"Trong quá trình làm dự án, tụi mình cứ nói thẳng nói thật để kịp thời sửa chữa những chỗ còn thiếu sót nhé.\"",
    "advice": "Phẩm chất giao tiếp đáng quý, đề cao sự minh bạch và trung thực; khuyến khích sử dụng rộng rãi trong mọi môi trường học đường.",
    "status": "approved"
  },
  {
    "word": "Quá tải thông tin",
    "category": "Thuật ngữ công nghệ",
    "warning_light": "🟡",
    "standard": "Bội thực kiến thức, mệt mỏi vì tiếp nhận quá nhiều",
    "meaning": "Chỉ trạng thái đầu óc căng thẳng, khó ghi nhớ khi phải đọc, nghe hoặc xử lý quá nhiều dữ liệu cùng một lúc từ mạng xã hội hoặc sách vở.",
    "context": "Dùng khi chia sẻ về áp lực ôn tập hoặc thói quen lướt mạng xã hội liên tục. Ví dụ: \"Lướt tin tức suốt hai tiếng liền làm tớ bị quá tải thông tin, cần tắt điện thoại để nghỉ ngơi một lát.\"",
    "advice": "Giúp học sinh nhận diện tác động của môi trường số đến sức khỏe tinh thần; có thể dùng trong cả giao tiếp đời thường lẫn bài viết phân tích xã hội.",
    "status": "approved"
  },
  {
    "word": "Thánh soi",
    "category": "Từ lóng mạng xã hội",
    "warning_light": "🔴",
    "standard": "Người cực kỳ tinh mắt, hay phát hiện chi tiết nhỏ",
    "meaning": "Danh hiệu hài hước dành cho những người có khả năng phát hiện ra các lỗi sai nhỏ nhặt hoặc chi tiết ẩn giấu trong ảnh, video hay bài viết.",
    "context": "Dùng để trêu chọc bạn bè khi họ phát hiện ra điểm bất thường trên mạng xã hội. Ví dụ: \"Lỗi chính tả nhỏ xíu ở góc cuối bức ảnh mà cậu cũng nhìn ra được, đúng là thánh soi của lớp.\"",
    "advice": "Mang sắc thái trêu đùa vui vẻ giữa bạn bè đồng lứa; không dùng làm danh xưng khi giao tiếp với thầy cô giáo và người lớn tuổi.",
    "status": "approved"
  },
  {
    "word": "Vô tư đi",
    "category": "Khẩu ngữ đời sống",
    "warning_light": "🟡",
    "standard": "Cứ thoải mái, đừng lo lắng quá mức",
    "meaning": "Câu nói mang sắc thái trấn an, cởi mở nhằm giúp đối phương gạt bỏ sự ngại ngùng, lo âu để tự tin hành động.",
    "context": "Dùng khi động viên bạn bè hoặc nhận lời giúp đỡ người khác một cách nhiệt tình. Ví dụ: \"Bài tập này tớ nắm chắc cách giải rồi, cậu cứ vô tư đi, chiều nay tớ sẽ hướng dẫn lại cho cậu thật kỹ.\"",
    "advice": "Thể hiện sự nhiệt tình, thân thiện giữa bạn bè cùng trang lứa; cần dùng kính ngữ lịch sự hơn (như \"thầy cô cứ yên tâm ạ\") khi nói với người lớn.",
    "status": "approved"
  },
  {
    "word": "Ăn theo",
    "category": "Từ lóng mạng xã hội",
    "warning_light": "🔴",
    "standard": "Lợi dụng sức hút có sẵn để nổi tiếng",
    "meaning": "Chỉ hành vi sao chép ý tưởng, bám víu vào một sự kiện hoặc một người đang nổi tiếng để thu hút sự chú ý và tương tác cho bản thân.",
    "context": "Dùng khi nhận xét về các nội dung bắt chước thiếu sáng tạo trên mạng xã hội. Ví dụ: \"Video này chỉ ăn theo trào lưu có sẵn chứ không có điểm gì mới mẻ cả.\"",
    "advice": "Mang sắc thái phê phán nhẹ nhàng; khuyến khích học sinh đề cao tư duy sáng tạo độc lập trong học tập và truyền thông số, tránh dùng trong bài thi.",
    "status": "approved"
  },
  {
    "word": "Bắt sóng cảm xúc",
    "category": "Cụm từ tâm lý hóa",
    "warning_light": "🟢",
    "standard": "Thấu hiểu nhanh tâm trạng người khác",
    "meaning": "Chỉ sự tinh tế, nhạy bén khi dễ dàng nhận ra nỗi buồn, niềm vui hoặc sự lo âu của bạn bè để kịp thời sẻ chia, động viên.",
    "context": "Dùng để khen ngợi sự quan tâm, tinh tế của bạn bè hoặc người thân. Ví dụ: \"Lúc nào tớ gặp áp lực thi cử, cậu cũng bắt sóng cảm xúc rất nhanh để an ủi và giúp tớ lấy lại tinh thần.\"",
    "advice": "Phẩm chất giao tiếp tích cực, giàu lòng nhân ái; có thể sử dụng tự nhiên trong giao tiếp học đường và các bài viết chia sẻ cảm xúc.",
    "status": "approved"
  },
  {
    "word": "Cày đêm",
    "category": "Từ lóng học đường",
    "warning_light": "🟡",
    "standard": "Thức khuya để học tập hoặc làm việc",
    "meaning": "Chỉ việc dành thời gian ban đêm, thức muộn để ôn thi, hoàn thành bài tập lớn hoặc xử lý các nhiệm vụ quan trọng trước hạn nộp.",
    "context": "Dùng khi chia sẻ quá trình ôn thi nước rút với bạn bè. Ví dụ: \"Giai đoạn chuẩn bị bảo vệ dự án khoa học kỹ thuật, cả nhóm đã phải cày đêm nhiều ngày liền để hoàn thiện sản phẩm.\"",
    "advice": "Khẩu ngữ quen thuộc của học sinh, sinh viên; nhắc nhở các bạn cân đối thời gian nghỉ ngơi hợp lý để bảo vệ sức khỏe, tránh lạm dụng trong văn viết trang trọng.",
    "status": "approved"
  },
  {
    "word": "Chốt đơn tinh thần",
    "category": "Từ lóng biến tấu",
    "warning_light": "🟡",
    "standard": "Đồng thuận, ủng hộ nhiệt tình về mặt ý chí",
    "meaning": "Mượn cụm từ \"chốt đơn\" trong mua sắm để chỉ việc nhanh chóng tán thành và hưởng ứng một ý tưởng hay hoặc một hoạt động tập thể ý nghĩa.",
    "context": "Dùng khi thống nhất kế hoạch hoạt động phong trào trong nhóm lớp. Ví dụ: \"Ý tưởng làm tập san chào mừng ngày Nhà giáo Việt Nam của lớp phó rất hay, cả lớp chốt đơn tinh thần ngay lập tức!\"",
    "advice": "Tạo không khí vui vẻ, đồng lòng trong tập thể lớp; chỉ nên dùng khi giao tiếp thân mật với bạn bè, không dùng khi thưa gửi thầy cô.",
    "status": "approved"
  },
  {
    "word": "Đánh tiếng",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🟡",
    "standard": "Báo trước khéo léo, thăm dò ý kiến",
    "meaning": "Hành động gửi tín hiệu, gợi ý nhẹ nhàng hoặc thông báo trước một cách tế nhị để người khác chuẩn bị tâm lý hoặc nắm bắt thông tin.",
    "context": "Dùng khi trao đổi công việc nhóm hoặc phối hợp chuẩn bị bất ngờ cho lớp. Ví dụ: \"Tớ đã đánh tiếng trước với ban cán sự lớp về lịch họp chiều nay để mọi người chủ động sắp xếp thời gian.\"",
    "advice": "Ngôn ngữ giao tiếp linh hoạt, lịch sự trong đời sống hằng ngày; nên thay bằng từ \"thông báo trước\" khi viết văn bản hành chính nhà trường.",
    "status": "approved"
  },
  {
    "word": "Hết nước hết cái",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🔴",
    "standard": "Nỗ lực tối đa, cạn kiệt mọi khả năng",
    "meaning": "Cách nói phóng đại chỉ việc đã dồn toàn bộ sức lực, trí tuệ hoặc lý lẽ để làm một việc gì đó đến mức không thể cố gắng thêm được nữa.",
    "context": "Dùng khi tự trào phúng về sự mệt mỏi sau giờ thi hoặc sự cố gắng hết mình. Ví dụ: \"Giải xong câu vận dụng cao môn Toán là tớ thấy mình đã vận dụng hết nước hết cái kiến thức suốt cả học kỳ rồi.\"",
    "advice": "Khẩu ngữ bình dân giàu tính biểu cảm giữa bạn bè đồng lứa; tuyệt đối không sử dụng trong bài làm văn nghị luận hay báo cáo khoa học.",
    "status": "approved"
  },
  {
    "word": "Lên sóng",
    "category": "Từ mượn truyền thông",
    "warning_light": "🟢",
    "standard": "Xuất hiện công khai, ra mắt sản phẩm",
    "meaning": "Mượn thuật ngữ phát thanh truyền hình để chỉ việc một bài viết, một video, một trang web hoặc một nhân vật chính thức xuất hiện trước công chúng.",
    "context": "Dùng khi giới thiệu sản phẩm học tập hoặc dự án truyền thông của nhóm. Ví dụ: \"Sau nhiều tuần xây dựng nội dung, trang web từ điển ngôn ngữ Gen Z của nhóm mình đã chính thức lên sóng phục vụ thầy cô và các bạn!\"",
    "advice": "Thuật ngữ truyền thông hiện đại, văn minh và tràn đầy năng lượng tích cực; được sử dụng rộng rãi trong môi trường học đường và sự kiện.",
    "status": "approved"
  },
  {
    "word": "Mất sóng",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🟡",
    "standard": "Mất tập trung, không nắm bắt được thông tin",
    "meaning": "Mượn hiện tượng điện thoại mất tín hiệu để diễn tả trạng thái đầu óc lơ đãng, nhất thời không theo kịp bài giảng hoặc câu chuyện của mọi người.",
    "context": "Dùng để tự nhận lỗi vui vẻ khi lơ đãng trong lúc thảo luận nhóm. Ví dụ: \"Nãy giờ mải ghi chép ý chính nên tớ hơi mất sóng đoạn thảo luận sau, cậu nhắc lại giúp tớ với nhé!\"",
    "advice": "Cách diễn đạt hóm hỉnh, giảm căng thẳng khi giao tiếp bạn bè; cần xin lỗi và hỏi bài lễ phép, chuẩn mực khi trao đổi với giáo viên.",
    "status": "approved"
  },
  {
    "word": "Nói được làm được",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Giữ chữ tín, hành động đi đôi với lời nói",
    "meaning": "Khẳng định sự nghiêm túc, trách nhiệm và quyết tâm thực hiện trọn vẹn những gì bản thân đã cam kết với tập thể hoặc người khác.",
    "context": "Dùng để khen ngợi tinh thần trách nhiệm hoặc tự nhắc nhở bản thân trong học tập. Ví dụ: \"Bạn nhóm trưởng đúng là người nói được làm được, đã hứa hoàn thành bản tổng hợp trước tối nay là làm xong đúng hẹn.\"",
    "advice": "Phẩm chất đạo đức chuẩn mực, đề cao chữ tín và tinh thần trách nhiệm; khuyến khích sử dụng rộng rãi trong mọi ngữ cảnh giao tiếp và bài thi.",
    "status": "approved"
  },
  {
    "word": "Tấu hài",
    "category": "Từ lóng giải trí",
    "warning_light": "🔴",
    "standard": "Làm trò vui, gây cười cho mọi người",
    "meaning": "Chỉ hành động pha trò, kể chuyện dí dỏm hoặc vô tình có những biểu cảm ngây ngô mang lại tiếng cười giải trí cho tập thể.",
    "context": "Dùng để nhận xét vui vẻ về những thành viên hài hước trong lớp. Ví dụ: \"Những lúc cả lớp căng thẳng vì bài tập khó, chỉ cần cậu ấy lên tiếng tấu hài vài câu là không khí vui vẻ trở lại ngay.\"",
    "advice": "Từ lóng mạng xã hội mang sắc thái giải trí, chỉ phù hợp dùng giữa bạn bè thân thiết; tránh dùng để nhận xét giáo viên hoặc trong văn bản nghiêm túc.",
    "status": "approved"
  },
  {
    "word": "Bật công tắc",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🟢",
    "standard": "Khởi động trạng thái làm việc, tập trung",
    "meaning": "Mượn hành động bật thiết bị điện để chỉ việc tự điều chỉnh tâm lý, gạt bỏ sự lười biếng và bắt tay ngay vào học tập hoặc thực hiện nhiệm vụ.",
    "context": "Dùng khi tự khích lệ bản thân hoặc nhắc nhở bạn bè bắt đầu giờ học. Ví dụ: \"Đã đến giờ tự học buổi tối rồi, cả nhóm cùng bật công tắc tập trung để giải quyết hết bài tập hôm nay nhé!\"",
    "advice": "Ngôn ngữ giàu hình ảnh, mang năng lượng chủ động và tích cực; có thể dùng linh hoạt trong giao tiếp học đường và động viên tinh thần tập thể.",
    "status": "approved"
  },
  {
    "word": "Cày view xuyên đêm",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Thức khuya ủng hộ sản phẩm trên mạng",
    "meaning": "Chỉ hành động thức muộn để xem đi xem lại video hoặc chia sẻ bài viết nhằm giúp sản phẩm của thần tượng hoặc của tập thể đạt lượt xem cao.",
    "context": "Dùng khi nói về văn hóa hâm mộ hoặc hoạt động truyền thông nhóm. Ví dụ: \"Nhờ cả lớp cùng nhau chia sẻ và cày view xuyên đêm mà video dự thi tuyên truyền an toàn giao thông của trường mình đã lọt vào vòng chung kết.\"",
    "advice": "Nhắc nhở học sinh biết cân đối thời gian giải trí và nghỉ ngơi, không thức khuya quá mức làm ảnh hưởng đến sức khỏe và giờ học chính khóa.",
    "status": "approved"
  },
  {
    "word": "Chốt sổ",
    "category": "Từ lóng đời sống",
    "warning_light": "🟡",
    "standard": "Tổng kết lần cuối, khép lại công việc",
    "meaning": "Mượn thuật ngữ kế toán để chỉ việc hoàn tất toàn bộ danh sách, điểm số hoặc nhiệm vụ cuối cùng để chính thức kết thúc một giai đoạn.",
    "context": "Dùng khi hoàn thành việc thu bài, tổng hợp danh sách hoặc kết thúc đợt ôn thi. Ví dụ: \"Đã thu đủ bài thu hoạch của cả bốn tổ, mình chính thức chốt sổ và gửi lên cho cô giáo chủ nhiệm nhé!\"",
    "advice": "Ngôn ngữ giao tiếp nhanh gọn, phổ biến trong sinh hoạt lớp học; nên thay bằng cụm từ \"hoàn tất tổng hợp\" khi viết báo cáo chính thức.",
    "status": "approved"
  },
  {
    "word": "Đứng hình toàn tập",
    "category": "Khẩu ngữ biểu cảm",
    "warning_light": "🔴",
    "standard": "Sững sờ, bất ngờ đến mức không phản ứng nổi",
    "meaning": "Cách nói phóng đại cảm xúc ngỡ ngàng, bối rối khi gặp một tình huống hoàn toàn nằm ngoài dự đoán hoặc một câu hỏi quá khó.",
    "context": "Dùng để kể lại những khoảnh khắc bất ngờ hài hước trong đời sống bạn bè. Ví dụ: \"Vừa bước vào lớp đã thấy thầy cầm xấp đề kiểm tra 15 phút trên tay làm cả đám đứng hình toàn tập.\"",
    "advice": "Sắc thái suồng sã, phóng đại cảm xúc đặc trưng của mạng xã hội; tuyệt đối không dùng trong bài thi Ngữ văn hoặc khi thưa gửi với người lớn tuổi.",
    "status": "approved"
  },
  {
    "word": "Gánh còng lưng cả team",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🔴",
    "standard": "Một mình làm thay phần việc nặng của cả nhóm",
    "meaning": "Cách nói cường điệu hóa việc một cá nhân phải nỗ lực gánh vác phần lớn khối lượng công việc để giúp cả tập thể hoàn thành mục tiêu đúng hạn.",
    "context": "Dùng để trêu đùa hoặc ghi nhận công sức của thành viên nòng cốt trong nhóm. Ví dụ: \"Nhờ có bạn nhóm trưởng thức khuya chỉnh sửa toàn bộ mã nguồn gánh còng lưng cả team nên dự án mới kịp nộp đúng hạn.\"",
    "advice": "Khẩu ngữ mạng mang tính hài hước giữa bạn bè thân thiết; không dùng trong văn bản hành chính và cần nhắc nhở cả nhóm chia sẻ công việc công bằng.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót lại",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟢",
    "standard": "Xốc lại tinh thần sau khi mệt mỏi hoặc vấp ngã",
    "meaning": "Chỉ hành động tự động viên bản thân vượt qua cảm giác chán nản, lấy lại sự tự tin và quyết tâm để tiếp tục cố gắng cho mục tiêu phía trước.",
    "context": "Dùng để an ủi và khích lệ bạn bè sau một kết quả chưa như ý. Ví dụ: \"Đừng buồn vì điểm kiểm tra lần này chưa cao, tụi mình cùng lên dây cót lại để bứt phá ở kỳ thi cuối kỳ sắp tới nhé!\"",
    "advice": "Mang thông điệp lạc quan, kiên cường; khuyến khích sử dụng rộng rãi trong giao tiếp học đường để lan tỏa tinh thần vượt khó.",
    "status": "approved"
  },
  {
    "word": "Mất kết nối thực tại",
    "category": "Cụm từ tâm lý hóa",
    "warning_light": "🟡",
    "standard": "Lơ đãng, mải suy nghĩ viển vông",
    "meaning": "Chỉ trạng thái đầu óc đang thả hồn theo những suy nghĩ riêng hoặc quá mải mê thế giới ảo mà tạm thời không chú ý đến sự việc diễn ra xung quanh.",
    "context": "Dùng để trêu chọc nhẹ nhàng bạn bè khi thấy họ ngồi thẫn thờ trong giờ ra chơi. Ví dụ: \"Nãy giờ gọi tên ba lần mà không thấy cậu trả lời, bộ đang bật chế độ mất kết nối thực tại hả?\"",
    "advice": "Cách diễn đạt hài hước, hiện đại giúp nhắc nhở nhau tập trung hơn vào hiện tại; tránh dùng để đánh giá người khác trong môi trường nghiêm túc.",
    "status": "approved"
  },
  {
    "word": "Nói có đầu có đuôi",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Trình bày mạch lạc, rõ ràng và lễ phép",
    "meaning": "Nhắc nhở cách giao tiếp đầy đủ chủ ngữ, vị ngữ, trình bày vấn đề theo trình tự logic để người nghe dễ hiểu và cảm nhận được sự tôn trọng.",
    "context": "Dùng khi hướng dẫn nhau kỹ năng giao tiếp và trình bày ý kiến trước tập thể. Ví dụ: \"Khi nhắn tin trao đổi công việc với thầy cô, tụi mình nhớ phải thưa gửi và nói có đầu có đuôi thật lịch sự nhé!\"",
    "advice": "Chuẩn mực giao tiếp sư phạm quan trọng; khuyến khích học sinh áp dụng hằng ngày để giữ gìn sự trong sáng và lịch sự của tiếng Việt.",
    "status": "approved"
  },
  {
    "word": "Sống thật với chính mình",
    "category": "Cụm từ xu hướng",
    "warning_light": "🟢",
    "standard": "Trung thực với cảm xúc và giá trị bản thân",
    "meaning": "Khuyến khích mỗi người tự tin thể hiện cá tính tốt đẹp, năng lực thật sự của bản thân thay vì chạy theo sự phô trương giả tạo trên mạng xã hội.",
    "context": "Dùng trong các buổi sinh hoạt chuyên đề về lối sống đẹp của thanh niên. Ví dụ: \"Thay vì cố tạo vỏ bọc hào nhoáng trên mạng, học sinh tụi mình hãy luôn sống thật với chính mình và không ngừng trau dồi tri thức.\"",
    "advice": "Thông điệp giáo dục nhân văn, sâu sắc; hoàn toàn phù hợp để sử dụng trong bài văn nghị luận xã hội và các buổi tọa đàm học đường.",
    "status": "approved"
  },
  {
    "word": "Tắt đài",
    "category": "Từ lóng đời sống",
    "warning_light": "🔴",
    "standard": "Im bặt, không thể cãi lại được nữa",
    "meaning": "Cách nói ví von như chiếc radio bị tắt tiếng, chỉ trạng thái một người đang nói rất hăng say bỗng dưng im lặng hoàn toàn vì bị bắt lỗi hoặc hết lý lẽ.",
    "context": "Dùng để trêu đùa bạn bè khi họ đang khoe khoang thì bị phát hiện sự thật. Ví dụ: \"Đang thao thao bất tuyệt khoe mình thuộc hết bài thì bị cô gọi lên bảng đọc, thế là cậu ấy tắt đài luôn.\"",
    "advice": "Từ lóng bình dân mang sắc thái châm biếm, suồng sã; nghiêm cấm dùng với thầy cô giáo, người lớn tuổi hoặc đưa vào bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "Banh xác",
    "category": "Từ lóng phóng đại",
    "warning_light": "🔴",
    "standard": "Thất bại thảm hại, kiệt sức hoàn toàn",
    "meaning": "Cách nói cường điệu hóa chỉ trạng thái làm bài thi không tốt, bị giao quá nhiều bài tập hoặc mệt mỏi rã rời sau một buổi vận động mạnh.",
    "context": "Dùng để than thở vui vẻ với bạn bè sau giờ kiểm tra khó. Ví dụ: \"Đề thi thử môn Lý hôm nay có nhiều câu vận dụng cao quá, làm xong tớ thấy mình banh xác luôn rồi.\"",
    "advice": "Sắc thái suồng sã, mang tính khẩu ngữ mạng bình dân; tuyệt đối nghiêm cấm dùng trong bài thi Ngữ văn hoặc khi báo cáo kết quả với thầy cô.",
    "status": "approved"
  },
  {
    "word": "Bật chế độ tự động",
    "category": "Từ mượn công nghệ",
    "warning_light": "🟡",
    "standard": "Làm việc theo quán tính, thiếu tập trung",
    "meaning": "Mượn tính năng lái tự động của máy móc để chỉ trạng thái làm bài, chép bài hoặc nghe giảng một cách máy móc khi đầu óc đang mệt mỏi, buồn ngủ.",
    "context": "Dùng khi tự trào phúng về sự mệt mỏi vào cuối buổi học. Ví dụ: \"Học đến tiết thứ năm là tay tớ cứ thế bật chế độ tự động chép bài chứ não bộ bắt đầu nghỉ ngơi rồi.\"",
    "advice": "Cách ví von hóm hỉnh giúp nhắc nhở nhau giữ sự tỉnh táo, chủ động tư duy trong giờ học; không dùng trong văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Chốt hạ vấn đề",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Kết luận dứt khoát, thống nhất phương án cuối",
    "meaning": "Hành động tổng hợp các ý kiến thảo luận và đưa ra quyết định cuối cùng rõ ràng, mạch lạc để các thành viên cùng bắt tay vào thực hiện.",
    "context": "Dùng khi điều hành thảo luận nhóm hoặc tổng kết ý kiến cuộc họp lớp. Ví dụ: \"Sau khi lắng nghe góp ý của tất cả các tổ, bạn lớp trưởng đã chốt hạ vấn đề để cả lớp thống nhất thực hiện.\"",
    "advice": "Ngôn ngữ giàu tính hành động, rõ ràng; có thể sử dụng tự nhiên trong giao tiếp học đường và các buổi thuyết trình nhóm.",
    "status": "approved"
  },
  {
    "word": "Đứng núi này trông núi nọ",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟢",
    "standard": "Thiếu kiên định, luôn so sánh và mơ tưởng thứ khác",
    "meaning": "Thành ngữ dân gian được Gen Z dùng lại để nhắc nhở những người dễ dao động, chưa làm xong việc này đã vội chạy theo trào lưu hay lựa chọn khác.",
    "context": "Dùng khi khuyên nhở bạn bè tập trung vào mục tiêu đã chọn. Ví dụ: \"Đã chọn theo đuổi khối tự nhiên thì phải kiên trì ôn luyện chứ đừng đứng núi này trông núi nọ rồi bỏ dở giữa chừng.\"",
    "advice": "Thành ngữ truyền thống giàu giá trị giáo dục; khuyến khích sử dụng trong cả giao tiếp đời thường lẫn bài văn nghị luận xã hội.",
    "status": "approved"
  },
  {
    "word": "Gánh team cực mạnh",
    "category": "Từ mượn thuật ngữ game",
    "warning_light": "🔴",
    "standard": "Gánh vác xuất sắc trọng trách của cả tập thể",
    "meaning": "Cách nói phóng đại mang tính cổ vũ, khen ngợi một thành viên có năng lực vượt trội đã nỗ lực hết mình giúp cả nhóm giành chiến thắng hoặc điểm cao.",
    "context": "Dùng để tán thưởng tinh thần trách nhiệm của đồng đội trong làm việc nhóm. Ví dụ: \"Nhờ phần thuyết trình lưu loát của cậu gánh team cực mạnh mà nhóm mình mới đạt điểm tối đa dự án lần này.\"",
    "advice": "Khẩu ngữ mạng pha trộn tiếng Anh, chỉ phù hợp dùng giữa bạn bè đồng trang lứa; không dùng trong báo cáo chính thức gửi nhà trường.",
    "status": "approved"
  },
  {
    "word": "Hết phép",
    "category": "Từ mượn phim ảnh",
    "warning_light": "🔴",
    "standard": "Bó tay, không còn cách nào xoay xở",
    "meaning": "Mượn hình ảnh nhân vật mất hết phép thuật trong truyện cổ tích để chỉ trạng thái cạn kiệt ý tưởng, hết tiền tiêu vặt hoặc không thể giải quyết nổi bài toán khó.",
    "context": "Dùng để tự trào phúng vui vẻ khi gặp tình huống bế tắc nhỏ. Ví dụ: \"Thử cả ba cách giải mà vẫn chưa ra đáp số, bài hình học nâng cao này làm tớ chính thức hết phép rồi.\"",
    "advice": "Từ lóng bình dân mang sắc thái hài hước giữa bạn bè thân thiết; tuyệt đối không dùng khi thưa gửi với thầy cô giáo hay viết trong bài thi.",
    "status": "approved"
  },
  {
    "word": "Lên ngôi vương",
    "category": "Từ lóng thể thao",
    "warning_light": "🟡",
    "standard": "Giành vị trí dẫn đầu, đạt thành tích cao nhất",
    "meaning": "Mượn thuật ngữ bóng đá để chỉ việc một cá nhân hoặc một tập thể xuất sắc vượt qua mọi đối thủ để đứng đầu bảng xếp hạng thi đua.",
    "context": "Dùng để chúc mừng tập thể lớp đạt hạng Nhất phong trào thi đua. Ví dụ: \"Với sự nỗ lực không ngừng nghỉ suốt cả tháng qua, lớp 11A đã chính thức lên ngôi vương trong đợt thi đua chào mừng ngày Nhà giáo.\"",
    "advice": "Ngôn ngữ giàu khí thế, mang năng lượng tích cực; dùng tốt trong các bản tin phong trào Đoàn trường, nên đổi thành \"dẫn đầu\" trong văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Mất phương hướng",
    "category": "Thuật ngữ tâm lý xã hội",
    "warning_light": "🟢",
    "standard": "Bối rối, chưa xác định được mục tiêu rõ ràng",
    "meaning": "Chỉ trạng thái tâm lý hoang mang, lo âu của người trẻ khi đứng trước nhiều lựa chọn về ngành nghề, khối thi hoặc phương pháp học tập mà chưa tìm ra lối đi phù hợp.",
    "context": "Dùng khi tâm sự, xin lời khuyên định hướng từ thầy cô và gia đình. Ví dụ: \"Khi cảm thấy mất phương hướng trong việc chọn ngành học tương lai, tụi mình nên chủ động tìm gặp thầy cô tư vấn tâm lý học đường.\"",
    "advice": "Thuật ngữ chuẩn mực, giàu tính chia sẻ; khuyến khích học sinh dùng để diễn đạt đúng cảm xúc khi trao đổi với cha mẹ, thầy cô và trong bài nghị luận.",
    "status": "approved"
  },
  {
    "word": "Nói lời giữ lời",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Trung thực, có trách nhiệm với cam kết của mình",
    "meaning": "Nhắc nhở mỗi cá nhân phải nghiêm túc thực hiện đúng những gì đã hứa với tập thể và bạn bè để xây dựng niềm tin bền vững.",
    "context": "Dùng khi nhắc nhở nhau giữ đúng tiến độ công việc nhóm. Ví dụ: \"Tụi mình đã phân công nhiệm vụ rõ ràng rồi thì ai cũng phải nói lời giữ lời để hoàn thành sản phẩm đúng thời hạn nhé.\"",
    "advice": "Phẩm chất đạo đức tốt đẹp, đề cao chữ tín trong giao tiếp học đường; dùng thoải mái trong mọi hoàn cảnh và bài viết học thuật.",
    "status": "approved"
  },
  {
    "word": "Tắt ngấm",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🟡",
    "standard": "Đột ngột im lặng, mất hết sự hào hứng ban đầu",
    "meaning": "Diễn tả trạng thái đang sôi nổi, phấn khích bỗng dưng chùng xuống hoàn toàn vì gặp phải một thông tin bất ngờ hoặc một lời nhắc nhở nghiêm khắc.",
    "context": "Dùng khi miêu tả sự thay đổi bầu không khí trong lớp học. Ví dụ: \"Cả lớp đang bàn tán xôn xao về chuyến dã ngoại thì nghe tin hoãn lịch do thời tiết xấu làm không khí tắt ngấm ngay lập tức.\"",
    "advice": "Từ ngữ giàu sức gợi hình, tự nhiên trong giao tiếp đời thường; có thể dùng trong văn kể chuyện nhưng hạn chế dùng trong văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Banh nóc",
    "category": "Từ lóng phóng đại",
    "warning_light": "🔴",
    "standard": "Quá tải, phấn khích hoặc bùng nổ tột độ",
    "meaning": "Cách nói cường điệu hóa chỉ bầu không khí cực kỳ sôi động, náo nhiệt hoặc trạng thái quá tải bài vở, cảm xúc vượt mức bình thường.",
    "context": "Dùng để miêu tả không khí lễ hội trường học hoặc than thở vui về lịch học dày đặc. Ví dụ: \"Tiết mục nhảy hiện đại của khối 11 hôm nay làm bầu không khí sân trường sôi động banh nóc luôn!\"",
    "advice": "Sắc thái suồng sã, mang tính khẩu ngữ mạng bình dân; tuyệt đối nghiêm cấm dùng trong bài thi Ngữ văn hoặc văn bản hành chính nhà trường.",
    "status": "approved"
  },
  {
    "word": "Bật chế độ phòng thủ",
    "category": "Thuật ngữ tâm lý hóa",
    "warning_light": "🟡",
    "standard": "Cảnh giác cao độ, khép mình để tự bảo vệ",
    "meaning": "Mượn khái niệm tâm lý và quân sự để chỉ thái độ dè chừng, không muốn chia sẻ cảm xúc thật hoặc giữ khoảng cách an toàn khi cảm thấy thiếu tin tưởng đối phương.",
    "context": "Dùng khi phân tích tâm lý giao tiếp hoặc chia sẻ cảm xúc cá nhân. Ví dụ: \"Sau vài lần bị trêu chọc quá đà trên mạng, cậu ấy bắt đầu bật chế độ phòng thủ và ít cởi mở với người lạ hơn.\"",
    "advice": "Giúp học sinh nhận diện cơ chế tự bảo vệ cảm xúc của bản thân và bạn bè để ứng xử tinh tế, tôn trọng không gian riêng của nhau.",
    "status": "approved"
  },
  {
    "word": "Chốt hạ cuộc chơi",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟡",
    "standard": "Hoàn thành bước cuối cùng để giành thắng lợi",
    "meaning": "Mượn hình ảnh kết thúc một ván đấu để chỉ hành động tung ra giải pháp quyết định hoặc hoàn tất phần việc quan trọng nhất giúp tập thể đạt mục tiêu.",
    "context": "Dùng khi tổng kết dự án nhóm hoặc ăn mừng hoàn thành kỳ thi. Ví dụ: \"Phần trả lời phản biện sắc bén của bạn nhóm trưởng đã giúp nhóm mình chốt hạ cuộc chơi và giành giải cao nhất.\"",
    "advice": "Ngôn ngữ giàu tính hành động, tự tin; dùng tốt trong giao tiếp bạn bè và bản tin phong trào, nên đổi thành \"hoàn tất mục tiêu\" trong báo cáo chính thức.",
    "status": "approved"
  },
  {
    "word": "Đứng hình mất nhịp",
    "category": "Khẩu ngữ biểu cảm",
    "warning_light": "🟡",
    "standard": "Ngỡ ngàng, bối rối làm gián đoạn phản ứng",
    "meaning": "Diễn tả trạng thái bất ngờ trước một tình huống lạ khiến lời nói hoặc hành động đang trôi chảy bỗng dưng bị khựng lại vài giây.",
    "context": "Dùng khi kể về những khoảnh khắc lúng túng đáng yêu trên sân khấu hoặc trong lớp học. Ví dụ: \"Đang thuyết trình trôi chảy thì màn chiếu bất ngờ tắt phụt làm tớ đứng hình mất nhịp vài giây trước khi bình tĩnh nói tiếp.\"",
    "advice": "Khẩu ngữ sinh động, giàu tính gợi hình trong giao tiếp đời thường; tránh sử dụng trong văn bản hành chính hoặc bài thi chính quy.",
    "status": "approved"
  },
  {
    "word": "Gánh vác giang sơn",
    "category": "Từ mượn phim ảnh",
    "warning_light": "🔴",
    "standard": "Chịu trách nhiệm lớn lao cho cả tập thể",
    "meaning": "Cách nói phóng đại hài hước mượn từ phim cổ trang để trêu đùa hoặc khen ngợi những bạn giữ chức vụ quan trọng (như Lớp trưởng, Bí thư) phải lo toan mọi việc chung.",
    "context": "Dùng để trêu đùa thân mật ban cán sự lớp hoặc nhóm trưởng. Ví dụ: \"Hôm nay lớp trưởng phải đi họp liên tục để chuẩn bị cho hội trại, đúng kiểu một mình gánh vác giang sơn luôn á!\"",
    "advice": "Mang sắc thái tấu hài, suồng sã giữa bạn bè đồng trang lứa; tuyệt đối không dùng để nói về thầy cô giáo hay đưa vào bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "Hết nước hết non",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🔴",
    "standard": "Cạn kiệt sức lực, nỗ lực đến giới hạn cuối cùng",
    "meaning": "Cách nói phóng đại chỉ trạng thái đã dồn toàn bộ tâm trí, sức lực để làm bài thi hoặc hoàn thành nhiệm vụ đến mức mệt rã rời.",
    "context": "Dùng khi tự trào phúng sau giờ kiểm tra căng thẳng hoặc buổi lao động tập thể. Ví dụ: \"Chạy tiếp sức xong vòng cuối cùng là tớ thấy mình cạn kiệt hết nước hết non rồi, chỉ muốn ngồi nghỉ ngay thôi.\"",
    "advice": "Khẩu ngữ bình dân giàu tính biểu cảm giữa bạn bè thân thiết; nghiêm cấm sử dụng trong bài làm văn nghị luận hay báo cáo khoa học.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót tinh thần",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Khích lệ ý chí, chuẩn bị tâm thế tự tin",
    "meaning": "Chỉ hành động tự động viên bản thân và cổ vũ tập thể giữ vững sự lạc quan, quyết tâm cao độ trước khi bước vào kỳ thi hoặc thử thách quan trọng.",
    "context": "Dùng để động viên bạn bè và tập thể lớp trước giờ kiểm tra lớn. Ví dụ: \"Trước ngày thi học kỳ, cô giáo chủ nhiệm đã dành thời gian trò chuyện để lên dây cót tinh thần cho cả lớp.\"",
    "advice": "Cụm từ chuẩn mực, giàu năng lượng tích cực; khuyến khích sử dụng rộng rãi trong giao tiếp học đường, thưa gửi thầy cô và bài viết nghị luận.",
    "status": "approved"
  },
  {
    "word": "Mất kết nối tâm hồn",
    "category": "Cụm từ tâm lý hóa",
    "warning_light": "🟡",
    "standard": "Không tìm được tiếng nói chung, xa cách cảm xúc",
    "meaning": "Chỉ trạng thái hai người bạn hoặc các thành viên trong gia đình dần ít chia sẻ, khó thấu hiểu suy nghĩ và cảm xúc của nhau do bận rộn hoặc khác biệt quan điểm.",
    "context": "Dùng khi tâm sự sâu sắc về tình bạn hoặc khoảng cách thế hệ. Ví dụ: \"Nếu chỉ mải mê nhìn vào màn hình điện thoại mà ít trò chuyện trực tiếp, chúng ta rất dễ rơi vào trạng thái mất kết nối tâm hồn.\"",
    "advice": "Giúp học sinh ý thức được giá trị của sự lắng nghe và giao tiếp chân thành; có thể dùng trong các bài viết chia sẻ cảm xúc cá nhân.",
    "status": "approved"
  },
  {
    "word": "Nói đi đôi với làm",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Cam kết đi kèm hành động thực tế, gương mẫu",
    "meaning": "Đề cao lối sống trung thực, có trách nhiệm, khẳng định lời hứa chỉ có giá trị khi được chứng minh bằng việc làm cụ thể và hiệu quả.",
    "context": "Dùng khi tuyên dương tinh thần gương mẫu hoặc nhắc nhở nhau giữ kỷ luật học tập. Ví dụ: \"Muốn đạt thành tích cao trong học tập, mỗi học sinh phải luôn rèn luyện tác phong nói đi đôi với làm, không hứa suông.\"",
    "advice": "Thành ngữ chuẩn mực mang giá trị giáo dục sâu sắc; hoàn toàn phù hợp để sử dụng trong mọi hoàn cảnh giao tiếp và bài thi Ngữ văn.",
    "status": "approved"
  },
  {
    "word": "Tắt nụ cười ngang",
    "category": "Khẩu ngữ biểu cảm",
    "warning_light": "🔴",
    "standard": "Đột ngột mất hứng, hụt hẫng bất ngờ",
    "meaning": "Kết hợp giữa cụm \"tắt nụ cười\" và phó từ \"ngang\" đặc trưng của Gen Z, diễn tả cảm xúc đang vui vẻ bỗng dưng khựng lại ngay lập tức vì gặp chuyện phũ phàng.",
    "context": "Dùng khi kể về những tình huống dở khóc dở cười trong đời sống học đường. Ví dụ: \"Đang hí hửng khoe với bạn là hôm nay không có bài tập về nhà thì lớp trưởng gửi danh sách đề cương làm cả đám tắt nụ cười ngang.\"",
    "advice": "Sắc thái suồng sã, mang tính khẩu ngữ mạng tự phát; tuyệt đối không dùng khi thưa gửi với thầy cô, người lớn tuổi hoặc viết trong bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "Bóc mẽ",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🔴",
    "standard": "Vạch trần lời nói dối hoặc chiêu trò",
    "meaning": "Chỉ hành động phát hiện và chỉ ra ngay sự thiếu trung thực, lời khoác lác hoặc mẹo vặt qua mặt của đối phương ngay tại chỗ.",
    "context": "Dùng khi trêu chọc bạn bè nói dối vụng về hoặc phân tích thông tin sai lệch. Ví dụ: \"Định bảo hôm qua thức khuya học bài nhưng nhìn lịch sử online game là bị cả nhóm bóc mẽ ngay lập tức.\"",
    "advice": "Mang sắc thái châm biếm, thẳng thắn giữa bạn bè thân thiết; tuyệt đối không dùng để nhận xét người lớn tuổi và tránh đưa vào văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Cày ải",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🟡",
    "standard": "Nỗ lực vượt qua giai đoạn học tập gian nan",
    "meaning": "Mượn hình ảnh làm ruộng vất vả để diễn tả quá trình kiên trì giải quyết khối lượng lớn bài tập, đề cương trong nhiều ngày liền trước kỳ thi.",
    "context": "Dùng khi chia sẻ quá trình ôn tập vất vả với bạn bè cùng lớp. Ví dụ: \"Sau hai tuần cày ải hết toàn bộ tập đề cương môn Hóa, cuối cùng tớ cũng nắm chắc các dạng bài tập khó.\"",
    "advice": "Ngôn ngữ giàu hình ảnh, thể hiện sự cần cù chịu khó; dùng tự nhiên trong giao tiếp học đường nhưng nên thay bằng \"miệt mài ôn luyện\" trong bài thi.",
    "status": "approved"
  },
  {
    "word": "Cháy máy",
    "category": "Từ lóng công nghệ",
    "warning_light": "🟡",
    "standard": "Liên lạc dồn dập, tương tác liên tục không ngừng",
    "meaning": "Cách nói phóng đại chỉ việc điện thoại đổ chuông hoặc nhận được quá nhiều tin nhắn, thông báo cùng một lúc khi có sự kiện nóng hoặc hạn nộp bài.",
    "context": "Dùng khi nói về không khí thảo luận sôi nổi trên nhóm chat lớp. Ví dụ: \"Tối qua sát hạn nộp bài dự án nên nhóm chat của tổ hoạt động muốn cháy máy luôn.\"",
    "advice": "Khẩu ngữ sinh động gắn liền với đời sống số của giới trẻ; chỉ nên dùng khi trò chuyện bạn bè, không dùng trong báo cáo chính thức.",
    "status": "approved"
  },
  {
    "word": "Cưa đổ",
    "category": "Từ lóng tình cảm",
    "warning_light": "🔴",
    "standard": "Chinh phục thành công tình cảm của đối phương",
    "meaning": "Chỉ việc kiên trì quan tâm, thể hiện sự chân thành và đã khiến người mình thầm thương trộm nhớ (crush) đồng ý đáp lại tình cảm.",
    "context": "Dùng khi trêu đùa hoặc chúc mừng chuyện tình cảm tuổi học trò giữa bạn bè thân thiết. Ví dụ: \"Sau bao ngày kiên trì giúp bạn ấy giảng bài môn Toán, cuối cùng cậu bạn lớp bên cũng cưa đổ được hoa khôi của lớp mình.\"",
    "advice": "Từ lóng mang sắc thái suồng sã về chủ đề tình cảm cá nhân; nghiêm cấm dùng khi thưa gửi thầy cô, người lớn tuổi hoặc đưa vào bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "Đánh úp",
    "category": "Từ mượn quân sự",
    "warning_light": "🟡",
    "standard": "Kiểm tra đột xuất, hành động bất ngờ không báo trước",
    "meaning": "Mượn thuật ngữ chiến thuật chỉ việc giáo viên bất ngờ kiểm tra bài cũ, phát đề kiểm tra 15 phút hoặc bạn bè tạo sự bất ngờ không báo trước.",
    "context": "Dùng để miêu tả tâm trạng hồi hộp trước các bài kiểm tra đột xuất trên lớp. Ví dụ: \"Hôm nay thầy giáo đánh úp bằng một bài kiểm tra 15 phút đầu giờ làm cả lớp trở tay không kịp.\"",
    "advice": "Khẩu ngữ hài hước đặc trưng của học sinh; chỉ dùng trò chuyện trong nội bộ bạn bè, cần dùng từ ngữ lịch sự, chuẩn mực khi thưa chuyện với thầy cô.",
    "status": "approved"
  },
  {
    "word": "Gài kèo",
    "category": "Từ lóng đời sống",
    "warning_light": "🔴",
    "standard": "Dẫn dụ khéo léo để người khác nhận lời",
    "meaning": "Hành động dùng lời nói khéo léo hoặc tạo tình huống bất ngờ khiến đối phương vô tình đồng ý tham gia một việc gì đó (như bao ăn uống, nhận nhiệm vụ).",
    "context": "Dùng khi trêu đùa vui vẻ trong nhóm bạn thân lúc rủ nhau đi chơi hoặc phân công việc nhỏ. Ví dụ: \"Hỏi khéo vài câu là cậu ấy đã bị cả nhóm gài kèo nhận nhiệm vụ thiết kế poster cho buổi ngoại khóa rồi.\"",
    "advice": "Sắc thái suồng sã, mang tính trêu đùa giữa bạn bè đồng trang lứa; tuyệt đối không dùng trong giao tiếp sư phạm hay môi trường nghiêm túc.",
    "status": "approved"
  },
  {
    "word": "Học đi đôi với hành",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Gắn kết lý thuyết sách vở với thực hành thực tế",
    "meaning": "Đề cao phương pháp học tập khoa học, kết hợp giữa việc nắm vững kiến thức lý thuyết trên lớp với vận dụng giải quyết các vấn đề trong đời sống.",
    "context": "Dùng khi nói về ý nghĩa của các tiết thực hành thí nghiệm hoặc dự án nghiên cứu khoa học. Ví dụ: \"Việc tự tay xây dựng trang web từ điển số giúp tụi mình thực hiện đúng phương châm học đi đôi với hành.\"",
    "advice": "Thành ngữ chuẩn mực, giàu giá trị giáo dục; khuyến khích sử dụng rộng rãi trong mọi ngữ cảnh giao tiếp, thuyết trình và bài thi Ngữ văn.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót cảm xúc",
    "category": "Cụm từ tâm lý hóa",
    "warning_light": "🟢",
    "standard": "Chuẩn bị tâm thế tích cực, chủ động đón nhận thử thách",
    "meaning": "Chỉ việc tự điều chỉnh suy nghĩ theo hướng lạc quan, xua tan nỗi lo âu để sẵn sàng bước vào các hoạt động học tập, biểu diễn hoặc thi cử.",
    "context": "Dùng khi động viên nhau giữ bình tĩnh trước giờ lên sân khấu hoặc vào phòng thi. Ví dụ: \"Trước khi bước vào phần thi thuyết trình, cả nhóm đã cùng nhau lên dây cót cảm xúc để tự tin truyền tải thông điệp.\"",
    "advice": "Cụm từ văn minh, giàu năng lượng tích cực; có thể sử dụng tự nhiên trong giao tiếp học đường và các bài viết chia sẻ kỹ năng sống.",
    "status": "approved"
  },
  {
    "word": "Mất hút",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🟡",
    "standard": "Vắng bóng hoàn toàn, không thấy xuất hiện hoặc phản hồi",
    "meaning": "Diễn tả trạng thái một thành viên đột ngột im lặng trên nhóm chat, không tham gia thảo luận hoặc vắng mặt trong các hoạt động chung của tập thể.",
    "context": "Dùng khi hỏi thăm hoặc nhắc nhở nhẹ nhàng thành viên làm việc nhóm. Ví dụ: \"Từ lúc phân công nhiệm vụ đến giờ vẫn chưa thấy cậu ấy phản hồi trên nhóm, đi đâu mất hút rồi không biết.\"",
    "advice": "Khẩu ngữ đời thường tự nhiên giữa bạn bè; nên dùng từ ngữ lịch sự hơn (như \"chưa thấy phản hồi\") khi trao đổi công việc nghiêm túc.",
    "status": "approved"
  },
  {
    "word": "Tự lực cánh sinh",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Tự mình nỗ lực, chủ động giải quyết công việc",
    "meaning": "Đề cao tinh thần tự giác, độc lập suy nghĩ và tự bản thân vượt qua khó khăn thay vì ỷ lại, trông chờ vào sự giúp đỡ của người khác.",
    "context": "Dùng khi động viên nhau tự giác ôn tập hoặc tự nghiên cứu giải quyết bài tập khó. Ví dụ: \"Đối với các bài tập vận dụng cao, tụi mình nên tự lực cánh sinh suy nghĩ tìm lời giải trước khi nhờ thầy cô hướng dẫn.\"",
    "advice": "Thành ngữ truyền thống giàu tính giáo dục; hoàn toàn phù hợp để dùng khi giao tiếp với thầy cô, gia đình và trong bài văn nghị luận xã hội.",
    "status": "approved"
  },
  {
    "word": "POV",
    "category": "Viết tắt tiếng Anh",
    "warning_light": "🟢",
    "standard": "Góc nhìn, đặt mình vào tình huống cụ thể",
    "meaning": "Viết tắt của \"Point Of View\", dùng mở đầu các video hoặc câu chuyện để mô tả cảm giác khi bản thân trực tiếp trải qua một tình huống hài hước hoặc quen thuộc nào đó.",
    "context": "Dùng khi kể chuyện trên mạng xã hội hoặc làm video thuyết trình sáng tạo. Ví dụ: \"POV: Khi bạn vừa ôn tủ xong chương 1 thì thầy giáo thông báo kiểm tra chương 2.\"",
    "advice": "Thuật ngữ truyền thông số phổ biến, lành tính; có thể dùng trong các sản phẩm video sáng tạo của học sinh nhưng tránh đưa vào bài thi viết.",
    "status": "approved"
  },
  {
    "word": "Rizz",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Sức hút cá nhân, sự duyên dáng tự nhiên",
    "meaning": "Rút gọn từ \"Charisma\" (sức lôi cuốn), chỉ khả năng giao tiếp khéo léo, phong thái tự tin và duyên dáng khiến người khác dễ dàng bị thu hút.",
    "context": "Dùng để khen ngợi sự tự tin, hoạt ngôn của bạn bè trong giao tiếp. Ví dụ: \"Cách cậu ấy thuyết trình tự tin và trả lời câu hỏi dí dỏm trước hội đồng đúng là có rizz thật sự.\"",
    "advice": "Từ lóng quốc tế hiện đại của Gen Z; chỉ nên dùng khi trò chuyện vui vẻ với bạn bè đồng trang lứa, không dùng khi giao tiếp với thầy cô.",
    "status": "approved"
  },
  {
    "word": "Lowkey",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Kín tiếng, khiêm tốn, không phô trương",
    "meaning": "Chỉ lối sống hoặc tính cách điềm đạm, ít khoe khoang trên mạng xã hội nhưng vẫn âm thầm nỗ lực và đạt được những thành tích đáng nể.",
    "context": "Dùng để khen ngợi những bạn học giỏi nhưng khiêm tốn trong lớp. Ví dụ: \"Cậu ấy rất lowkey, ít khi đăng bài lên mạng xã hội nhưng kỳ thi nào cũng nằm trong nhóm dẫn đầu khối.\"",
    "advice": "Mang sắc thái tích cực, đề cao sự khiêm tốn và tập trung vào giá trị thực chất; có thể dùng tự nhiên trong giao tiếp học đường.",
    "status": "approved"
  },
  {
    "word": "NPC",
    "category": "Từ mượn thuật ngữ game",
    "warning_light": "🔴",
    "standard": "Người hành xử rập khuôn, thiếu chính kiến",
    "meaning": "Viết tắt của \"Non-Player Character\" (nhân vật phụ trong game), dùng để trêu chọc những người hành động máy móc, thiếu sự linh hoạt hoặc chỉ lặp lại ý kiến của đám đông.",
    "context": "Dùng khi trêu đùa bạn bè lúc họ ngơ ngác hoặc làm việc thiếu chủ động. Ví dụ: \"Ngồi học nhóm mà chẳng đóng góp ý kiến gì, ai bảo gì làm nấy nhìn y như NPC vậy cậu ơi.\"",
    "advice": "Sắc thái châm biếm nhẹ nhàng giữa bạn bè thân thiết; tuyệt đối không dùng để nhận xét người lớn tuổi và tránh gây tổn thương cho bạn bè nhút nhát.",
    "status": "approved"
  },
  {
    "word": "Cơm nước gì chưa người đẹp",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Câu chào hỏi xã giao hài hước, thân mật",
    "meaning": "Câu nói bắt trend từ mạng xã hội TikTok, dùng để mở đầu cuộc trò chuyện một cách dí dỏm, phá tan sự ngại ngùng và tạo không khí gần gũi.",
    "context": "Dùng khi nhắn tin bắt chuyện với bạn bè thân thiết trên mạng xã hội. Ví dụ: \"Lâu rồi không thấy cậu lên nhóm chat thảo luận bài tập, cơm nước gì chưa người đẹp ơi?\"",
    "advice": "Câu nói bắt trend vui vẻ, vô hại giữa bạn bè cùng trang lứa; tuyệt đối không dùng khi nhắn tin thưa gửi với thầy cô giáo hay người lớn tuổi.",
    "status": "approved"
  },
  {
    "word": "Ngoan xinh yêu của anh đâu rồi",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🔴",
    "standard": "Câu nói nịnh nọt, cưng nựng hài hước",
    "meaning": "Câu nói lan truyền từ các video giải trí trên mạng xã hội, được Gen Z dùng lại để trêu đùa bạn bè hoặc làm nũng một cách hài hước khi cần nhờ vả việc gì đó.",
    "context": "Dùng khi trêu đùa bạn thân trong nhóm chat lúc muốn nhờ vả. Ví dụ: \"Ngoan xinh yêu của anh đâu rồi, gửi giúp tớ file tài liệu ôn tập môn Văn tối qua với nha!\"",
    "advice": "Khẩu ngữ mạng mang tính tấu hài suồng sã; nghiêm cấm sử dụng trong môi trường sư phạm, với người lớn tuổi hoặc trong các văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Gét gô",
    "category": "Từ mượn phát âm",
    "warning_light": "🟢",
    "standard": "Đi thôi, bắt tay vào làm ngay nào",
    "meaning": "Cách phiên âm hài hước từ cụm tiếng Anh \"Let's go\", thể hiện sự hào hứng, quyết tâm cao độ và tinh thần sẵn sàng hành động ngay lập tức.",
    "context": "Dùng để cổ vũ tinh thần cả nhóm cùng bắt tay vào học tập hoặc tham gia hoạt động phong trào. Ví dụ: \"Đề cương ôn tập đã sẵn sàng rồi, cả tổ cùng mở sách ra học bài thôi, gét gô!\"",
    "advice": "Từ cảm thán vui tươi, tràn đầy năng lượng tích cực; dùng rất tốt để khuấy động không khí học nhóm nhưng tránh viết vào bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "Simp",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Mê muội, nuông chiều đối phương quá mức",
    "meaning": "Chỉ trạng thái dành quá nhiều tình cảm, sự quan tâm và thời gian cho một người (hoặc thần tượng) một cách mù quáng, đôi khi đánh mất cả lý trí.",
    "context": "Dùng để trêu chọc bạn bè khi họ quá say mê một nhân vật phim ảnh hoặc người mình thích. Ví dụ: \"Học bài thì lơ là mà cứ nhắc đến thần tượng là mắt sáng rực lên, đúng là simp quá rồi đó nha!\"",
    "advice": "Từ lóng mạng xã hội mang tính trêu đùa; nhắc nhở học sinh giữ sự tỉnh táo, cân bằng giữa sở thích cá nhân và nhiệm vụ học tập chính khóa.",
    "status": "approved"
  },
  {
    "word": "Check var",
    "category": "Từ mượn thể thao",
    "warning_light": "🟡",
    "standard": "Kiểm tra lại sự thật, đối chiếu bằng chứng",
    "meaning": "Mượn thuật ngữ công nghệ trọng tài video trong bóng đá (VAR), dùng để chỉ hành động kiểm chứng độ chính xác của một lời nói, tin đồn hoặc thông tin trên mạng.",
    "context": "Dùng khi xác minh thông tin học tập hoặc trêu đùa bạn bè nói khoác. Ví dụ: \"Cậu bảo đề thi thử lần này không có phần hình học không gian hả, để tớ nhắn tin hỏi lại lớp trưởng check var cho chắc nhé!\"",
    "advice": "Khuyến khích tư duy kiểm chứng thông tin tỉnh táo trên không gian số; nên thay bằng cụm \"xác minh thông tin\" khi viết báo cáo học thuật.",
    "status": "approved"
  },
  {
    "word": "Đỉnh nóc kịch trần",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Tuyệt vời nhất, đạt mức xuất sắc tối đa",
    "meaning": "Cụm từ bắt trend từ chương trình truyền hình thực tế, dùng để khen ngợi một thành tích, tiết mục biểu diễn hoặc cảm xúc vui sướng đạt đến đỉnh cao nhất.",
    "context": "Dùng để tán thưởng màn trình diễn văn nghệ hoặc kết quả học tập xuất sắc của lớp. Ví dụ: \"Tiết mục kịch lịch sử của lớp mình hôm nay diễn xuất quá cảm xúc, phải gọi là đỉnh nóc kịch trần luôn!\"",
    "advice": "Cụm từ bắt trend giàu năng lượng tích cực, vui tươi; dùng rất hay trong sinh hoạt tập thể nhưng không đưa vào bài làm văn nghị luận.",
    "status": "approved"
  },
  {
    "word": "Bắt bẻ",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🔴",
    "standard": "Soi mói, tìm lỗi nhỏ để chỉ trích",
    "meaning": "Chỉ hành vi cố tình vạch ra những sai sót nhỏ nhặt trong lời nói hoặc hành động của người khác nhằm tranh cãi cho bằng thắng thay vì góp ý xây dựng.",
    "context": "Dùng khi nhắc nhở bạn bè trong thảo luận nhóm. Ví dụ: \"Tụi mình đang tìm giải pháp chung chứ đừng có ngồi bắt bẻ từng câu chữ của nhau nữa nha.\"",
    "advice": "Mang sắc thái phê phán nhẹ nhàng; khuyến khích học sinh rèn luyện tinh thần góp ý chân thành, cởi mở và tôn trọng lẫn nhau.",
    "status": "approved"
  },
  {
    "word": "Bật đèn đỏ",
    "category": "Phép ẩn dụ/Hoán dụ",
    "warning_light": "🔴",
    "standard": "Cảnh báo dừng lại, từ chối dứt khoát",
    "meaning": "Mượn tín hiệu đèn giao thông để chỉ việc thiết lập ranh giới rõ ràng, báo hiệu đối phương không được vượt quá giới hạn cho phép trong giao tiếp hay hành động.",
    "context": "Dùng khi từ chối những trò đùa quá trớn hoặc lời rủ rê thiếu lành mạnh. Ví dụ: \"Trêu đùa vui vẻ thì được chứ đụng chạm đến chuyện cá nhân là tớ bật đèn đỏ ngay lập tức đó nha.\"",
    "advice": "Giúp học sinh biết cách bảo vệ giới hạn cá nhân và giữ gìn sự tôn trọng trong các mối quan hệ bạn bè học đường.",
    "status": "approved"
  },
  {
    "word": "Cày cuốc xuyên màn đêm",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Thức khuya học tập hoặc hoàn thành dự án",
    "meaning": "Cách nói phóng đại chỉ sự nỗ lực miệt mài thức đến khuya để ôn thi, giải đề hoặc hoàn thiện sản phẩm dự thi trước hạn nộp.",
    "context": "Dùng khi chia sẻ quá trình chuẩn bị cho kỳ thi quan trọng. Ví dụ: \"Để kịp tiến độ nộp bài nghiên cứu khoa học cấp thành phố, cả nhóm đã phải cày cuốc xuyên màn đêm suốt tuần qua.\"",
    "advice": "Tôn vinh tinh thần trách nhiệm và sự nỗ lực vượt khó; đồng thời nhắc nhở học sinh phân bổ thời gian khoa học để bảo vệ sức khỏe.",
    "status": "approved"
  },
  {
    "word": "Chốt đơn tình bạn",
    "category": "Từ lóng biến tấu",
    "warning_light": "🟢",
    "standard": "Nhanh chóng làm quen và kết thân với nhau",
    "meaning": "Mượn cụm từ \"chốt đơn\" trong mua sắm để diễn tả việc hai người nhanh chóng tìm thấy sự đồng điệu, hợp tính cách và trở thành bạn thân của nhau.",
    "context": "Dùng khi kể về tình bạn mới gắn bó trong lớp học. Ví dụ: \"Vừa ngồi chung bàn đầu năm học mà nói chuyện hợp gu quá trời nên tụi mình chốt đơn tình bạn luôn từ hôm đó.\"",
    "advice": "Ngôn ngữ trẻ trung, giàu năng lượng tích cực; góp phần gắn kết tình bạn trong sáng, đoàn kết trong môi trường học đường.",
    "status": "approved"
  },
  {
    "word": "Đánh rơi nhịp thở",
    "category": "Từ lóng cảm xúc",
    "warning_light": "🟡",
    "standard": "Hồi hộp, bất ngờ đến mức nín thở",
    "meaning": "Diễn tả cảm giác hồi hộp tột độ hoặc ngỡ ngàng trước một khoảnh khắc kịch tính, một kết quả thi cử bất ngờ hay một pha lội ngược dòng ngoạn mục.",
    "context": "Dùng khi kể lại cảm xúc lúc chờ công bố điểm thi hoặc xem thi đấu thể thao. Ví dụ: \"Khoảnh khắc ban giám khảo chuẩn bị đọc tên đội đạt giải Nhất làm cả hội trường như đánh rơi nhịp thở.\"",
    "advice": "Khẩu ngữ giàu tính biểu cảm, sinh động trong giao tiếp đời thường; nên thay bằng \"hồi hộp nín thở\" trong văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Gieo mầm tri thức",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Truyền dạy kiến thức, nuôi dưỡng tinh thần hiếu học",
    "meaning": "Ví công việc giảng dạy của thầy cô và việc chia sẻ tài liệu học tập hay giữa bạn bè như hành động gieo những hạt mầm tốt đẹp để gặt hái thành công.",
    "context": "Dùng trong các bài viết tri ân thầy cô hoặc giới thiệu câu lạc bộ học tập. Ví dụ: \"Mỗi tiết giảng tâm huyết của thầy cô đều góp phần gieo mầm tri thức và chắp cánh ước mơ cho bao thế hệ học trò.\"",
    "advice": "Cụm từ chuẩn mực, giàu ý nghĩa nhân văn; khuyến khích sử dụng rộng rãi trong giao tiếp sư phạm, báo tường và bài thi Ngữ văn.",
    "status": "approved"
  },
  {
    "word": "Hết pin ngang",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Đột ngột mệt mỏi, cạn kiệt năng lượng tức thì",
    "meaning": "Kết hợp hình ảnh thiết bị điện tử hết pin với phó từ \"ngang\" của Gen Z, diễn tả trạng thái đang hoạt động bình thường bỗng dưng mệt rã rời, buồn ngủ ngay lập tức.",
    "context": "Dùng để tự trào phúng vui vẻ vào cuối buổi học dài. Ví dụ: \"Học xong hai tiết Thể dục giữa trời nắng xong vào lớp ngồi nghe giảng làm tớ hết pin ngang luôn á.\"",
    "advice": "Khẩu ngữ mạng hóm hỉnh giữa bạn bè đồng lứa; không sử dụng trong văn bản hành chính hoặc khi thưa gửi nghiêm túc với thầy cô.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót trí tuệ",
    "category": "Cụm từ học đường",
    "warning_light": "🟢",
    "standard": "Khởi động tư duy, tập trung cao độ giải quyết vấn đề",
    "meaning": "Chỉ việc kích hoạt sự tỉnh táo, tập trung toàn bộ khả năng phân tích và sáng tạo để chinh phục các bài toán khó hoặc câu hỏi hóc búa.",
    "context": "Dùng để động viên nhau trước giờ kiểm tra các môn khoa học tự nhiên. Ví dụ: \"Gặp đề thi có nhiều câu vận dụng cao thì tụi mình càng phải lên dây cót trí tuệ để tìm ra hướng giải chính xác nhất.\"",
    "advice": "Cụm từ tích cực, khích lệ tinh thần tư duy độc lập và bản lĩnh chinh phục tri thức của học sinh trong học tập.",
    "status": "approved"
  },
  {
    "word": "Nói có căn cứ",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Phát biểu dựa trên cơ sở khoa học và sự thật",
    "meaning": "Nhắc nhở thái độ giao tiếp văn minh, có trách nhiệm, mọi nhận xét hoặc tranh luận đều phải dựa trên thông tin xác thực thay vì suy đoán vô căn cứ.",
    "context": "Dùng khi thảo luận nhóm hoặc định hướng văn hóa ứng xử trên mạng xã hội. Ví dụ: \"Trước khi chia sẻ bất kỳ thông tin nào lên mạng xã hội, học sinh tụi mình cần kiểm chứng kỹ lưỡng để luôn nói có căn cứ.\"",
    "advice": "Chuẩn mực giao tiếp quan trọng trong thời đại số; hoàn toàn phù hợp để dùng trong học tập, thảo luận với thầy cô và bài thi viết.",
    "status": "approved"
  },
  {
    "word": "Tắt chế độ lười",
    "category": "Từ mượn công nghệ",
    "warning_light": "🟢",
    "standard": "Chủ động vượt qua sự trì hoãn để bắt tay vào việc",
    "meaning": "Mượn thao tác điều khiển trên thiết bị thông minh để chỉ việc tự nhắc nhở bản thân gạt bỏ sự uể oải, bắt đầu học bài và hoàn thành nhiệm vụ đúng hạn.",
    "context": "Dùng để tự khích lệ bản thân hoặc rủ bạn bè cùng học nhóm. Ví dụ: \"Cuối tuần rồi nhưng vẫn còn tập đề cương chưa giải xong, tụi mình cùng tắt chế độ lười để học bài thôi nào!\"",
    "advice": "Ngôn ngữ hiện đại, giàu tính tự giác và năng lượng tích cực; giúp học sinh rèn luyện thói quen kỷ luật trong học tập.",
    "status": "approved"
  },
  {
    "word": "Ủ tê",
    "category": "Từ lóng phát âm",
    "warning_light": "🟡",
    "standard": "Uất ức, ấm ức nhưng không nói nên lời",
    "meaning": "Cách phát âm biến điệu từ chữ \"Uất ức\" hoặc viết tắt \"UT\", diễn tả trạng thái bực bội, ấm ức trước một tình huống trớ trêu nhưng đành ngậm ngùi cho qua.",
    "context": "Dùng khi than thở vui vẻ về những tình huống bất công nhỏ nhặt với bạn bè. Ví dụ: \"Làm bài tập nhóm cật lực xong đến lúc thuyết trình lại bị mất điện, cảm giác ủ tê ngang luôn á.\"",
    "advice": "Khẩu ngữ mạng mang tính giải trí giữa bạn bè đồng trang lứa; tuyệt đối không dùng trong bài thi Ngữ văn hoặc khi thưa gửi thầy cô.",
    "status": "approved"
  },
  {
    "word": "Suộc (Source)",
    "category": "Từ mượn phát âm",
    "warning_light": "🔴",
    "standard": "Nguồn gốc, tài liệu tham khảo gốc",
    "meaning": "Cách phiên âm tiếng Việt của từ \"Source\" (nguồn), dùng để hỏi xin đường dẫn bài viết, tài liệu gốc hoặc bằng chứng xác thực của một thông tin trên mạng.",
    "context": "Dùng khi hỏi xin tài liệu ôn tập hoặc kiểm chứng nguồn tin. Ví dụ: \"Bộ đề cương tóm tắt kiến thức này hay quá, cho tớ xin suộc để tải về tự học với nhé!\"",
    "advice": "Ngôn ngữ phổ biến trong môi trường số và học tập trực tuyến; nên dùng từ \"nguồn tài liệu\" khi viết báo cáo nghiên cứu khoa học chính thức.",
    "status": "approved"
  },
  {
    "word": "Move on",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🔴",
    "standard": "Bước tiếp, vượt qua nỗi buồn quá khứ",
    "meaning": "Chỉ việc buông bỏ những chuyện không vui, những thất bại hay kỷ niệm buồn trong quá khứ để tập trung hướng tới mục tiêu tích cực ở hiện tại và tương lai.",
    "context": "Dùng để động viên bạn bè vượt qua nỗi buồn điểm kém hoặc chuyện tình cảm. Ví dụ: \"Kỳ thi vừa rồi chưa đạt kết quả như ý thì tụi mình rút kinh nghiệm rồi move on để ôn tập thật tốt cho kỳ tới nha!\"",
    "advice": "Mang năng lượng tích cực, khích lệ tinh thần lạc quan và bản lĩnh vượt khó; dùng tốt trong giao tiếp bạn bè nhưng tránh viết vào bài thi Ngữ văn.",
    "status": "approved"
  },
  {
    "word": "Hồng hài nhi",
    "category": "Từ mượn phim ảnh",
    "warning_light": "🔴",
    "standard": "Chàng trai trẻ tuổi yêu người lớn tuổi hơn",
    "meaning": "Mượn tên nhân vật trong phim Tây Du Ký, dùng để trêu đùa vui vẻ những bạn nam trẻ tuổi có tình cảm hoặc thích sự chăm sóc từ các bạn nữ lớn tuổi hơn.",
    "context": "Dùng khi trêu đùa chuyện tình cảm tuổi học trò trên mạng xã hội. Ví dụ: \"Cậu bạn khóa dưới suốt ngày tìm cớ hỏi bài chị lớp trưởng, nhìn đúng chuẩn hồng hài nhi luôn á.\"",
    "advice": "Từ lóng mạng xã hội mang sắc thái trêu đùa về chuyện tình cảm; nghiêm cấm dùng trong giao tiếp sư phạm, bài kiểm tra hoặc trêu chọc quá đà gây ngại ngùng.",
    "status": "approved"
  },
  {
    "word": "Dịu Kha",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟢",
    "standard": "Nhẹ nhàng, dễ chịu, tạo cảm giác thư thái",
    "meaning": "Xuất phát từ biệt danh của một nhà sáng tạo nội dung trên TikTok, được Gen Z dùng làm tính từ khen ngợi phong thái điềm đạm, giọng nói nhẹ nhàng và lối sống bình yên.",
    "context": "Dùng để khen ngợi tính cách hòa nhã hoặc không gian học tập yên tĩnh. Ví dụ: \"Giọng giảng bài của cô giáo nhẹ nhàng và truyền cảm, nghe thấy dịu kha và dễ tiếp thu kiến thức vô cùng.\"",
    "advice": "Mang sắc thái khen ngợi tích cực, văn minh; phù hợp dùng trong giao tiếp đời thường nhưng nên đổi thành \"nhẹ nhàng, truyền cảm\" trong văn viết.",
    "status": "approved"
  },
  {
    "word": "Ra dại",
    "category": "Từ lóng địa phương",
    "warning_light": "🔴",
    "standard": "Phấn khích tột độ, bất ngờ đến mức mất kiểm soát",
    "meaning": "Bắt nguồn từ phương ngữ Nghệ Tĩnh mang nghĩa phát điên, được Gen Z dùng rộng rãi trên TikTok để cảm thán trước một pha xử lý quá đỉnh hoặc tình huống khó tin.",
    "context": "Dùng khi cổ vũ thể thao hoặc bất ngờ trước kết quả cao. Ví dụ: \"Cú sút xa ghi bàn ở giây cuối cùng của đội bóng lớp mình làm cả sân trường hò reo ra dại luôn!\"",
    "advice": "Khẩu ngữ vùng miền mang tính cảm thán mạnh, suồng sã; tuyệt đối không sử dụng trong bài thi chính quy hay khi thưa gửi với thầy cô, người lớn tuổi.",
    "status": "approved"
  },
  {
    "word": "Cộng tươi",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Trẻ trung, rạng rỡ, tràn đầy năng lượng tích cực",
    "meaning": "Cụm từ bắt trend dùng để khen ngợi những người có ngoại hình sáng sủa, nụ cười tươi tắn và luôn mang lại bầu không khí vui vẻ cho tập thể.",
    "context": "Dùng để khen ngợi bạn bè trong các hoạt động phong trào, văn nghệ. Ví dụ: \"Hôm nay tham gia ngày hội thanh niên, bạn nào cũng ăn mặc gọn gàng, cười nói cộng tươi hết nấc.\"",
    "advice": "Ngôn ngữ khen ngợi vui tươi, lành mạnh và giàu năng lượng tích cực; rất thích hợp dùng để cổ vũ tinh thần bạn bè trong sinh hoạt lớp.",
    "status": "approved"
  },
  {
    "word": "Liêm",
    "category": "Từ lóng rút gọn",
    "warning_light": "🟢",
    "standard": "Liêm khiết, giữ vững nguyên tắc và chữ tín",
    "meaning": "Rút gọn từ \"Liêm khiết\", được Gen Z dùng lại với giọng điệu hài hước nhưng trân trọng để khen ngợi những người sống ngay thẳng, giữ đúng lời hứa và không gian lận.",
    "context": "Dùng để khen ngợi sự trung thực trong thi cử hoặc giữ giờ giấc làm việc nhóm. Ví dụ: \"Hẹn 7 giờ sáng họp nhóm mà 6 giờ 55 cậu ấy đã có mặt đầy đủ tài liệu, đúng là liêm thiệt sự!\"",
    "advice": "Mang ý nghĩa đề cao sự trung thực, kỷ luật và uy tín cá nhân; dùng rất hay để khích lệ lối sống đẹp trong học đường.",
    "status": "approved"
  },
  {
    "word": "Mng",
    "category": "Viết tắt tiếng Việt",
    "warning_light": "🔴",
    "standard": "Mọi người (cách viết tắt nhanh trên tin nhắn)",
    "meaning": "Viết tắt các phụ âm đầu của cụm từ \"Mọi người\", giúp tiết kiệm thời gian gõ phím khi nhắn tin trò chuyện hoặc thông báo nhanh trong các nhóm chat trực tuyến.",
    "context": "Dùng khi mở đầu tin nhắn trao đổi bài tập trong nhóm lớp. Ví dụ: \"Mng ơi nhớ hoàn thành phần nội dung thuyết trình trước 8 giờ tối nay để nhóm trưởng tổng hợp nhé!\"",
    "advice": "Từ viết tắt thông dụng nhất của thế hệ số; hoàn toàn lành tính trong tin nhắn bạn bè nhưng tuyệt đối không được dùng trong bài kiểm tra hay đơn từ.",
    "status": "approved"
  },
  {
    "word": "Nma",
    "category": "Viết tắt tiếng Việt",
    "warning_light": "🔴",
    "standard": "Nhưng mà (từ nối viết tắt trong giao tiếp số)",
    "meaning": "Viết tắt ba chữ cái đầu của từ nối \"Nhưng mà\", thường dùng trong tin nhắn mạng xã hội để chuyển ý nhanh gọn, tự nhiên giữa các vế câu.",
    "context": "Dùng khi nhắn tin thảo luận bài vở hoặc tâm sự với bạn bè. Ví dụ: \"Bài toán này nhìn qua thì có vẻ dài dòng nma áp dụng đúng công thức là giải ra ngay.\"",
    "advice": "Thuận tiện cho việc nhắn tin trao đổi nhanh giữa bạn bè đồng lứa; học sinh cần lưu ý viết đầy đủ chữ \"nhưng mà\" trong mọi bài làm văn và văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Lụy view",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Ám ảnh bởi lượt xem và tương tác mạng xã hội",
    "meaning": "Chỉ trạng thái quá đặt nặng, lo âu về số lượng lượt xem, lượt thích mỗi khi đăng bài viết hoặc video lên mạng xã hội, dễ bị chi phối cảm xúc bởi sự chú ý ảo.",
    "context": "Dùng khi nhắc nhở nhau giữ tâm lý thoải mái khi làm sản phẩm truyền thông. Ví dụ: \"Tụi mình làm video tuyên truyền vì ý nghĩa giáo dục chứ đừng để bản thân bị lụy view rồi mất đi sự sáng tạo ban đầu nhé.\"",
    "advice": "Giúp học sinh nhận diện tác động tâm lý của mạng xã hội, giữ vững giá trị thực chất thay vì chạy theo sự nổi tiếng ảo.",
    "status": "approved"
  },
  {
    "word": "J4F (Just for fun)",
    "category": "Viết tắt tiếng Anh",
    "warning_light": "🔴",
    "standard": "Chỉ để giải trí, đùa vui vô hại",
    "meaning": "Viết tắt của cụm từ tiếng Anh \"Just For Fun\", dùng để chú thích dưới các bài đăng, bình luận hoặc trò đùa nhằm khẳng định mục đích chỉ để tạo tiếng cười, không có ý công kích.",
    "context": "Dùng khi đăng tải nội dung hài hước hoặc trêu đùa nhẹ nhàng trên mạng xã hội. Ví dụ: \"Bài trắc nghiệm đoán tính cách qua món ăn sáng này chỉ mang tính chất J4F thôi nha mng ơi!\"",
    "advice": "Thể hiện sự tinh tế và văn minh khi giao tiếp trực tuyến giúp tránh hiểu lầm không đáng có; không dùng trong văn bản hành chính hay bài thi.",
    "status": "approved"
  },
  {
    "word": "Ní",
    "category": "Từ lóng địa phương",
    "warning_light": "🟡",
    "standard": "Bạn bè thân thiết (cách gọi gần gũi miền Tây)",
    "meaning": "Bắt nguồn từ cách xưng hô thân mật của người miền Tây Nam Bộ, được Gen Z sử dụng rộng rãi trên TikTok như một đại từ gọi bạn bè đầy hài hước và gắn kết.",
    "context": "Dùng khi trò chuyện thân mật, rủ rê bạn bè cùng tham gia hoạt động. Ví dụ: \"Chiều nay tan học nhớ ở lại thư viện cùng ôn đề cương môn Hóa với tui nha ní ơi!\"",
    "advice": "Ngôn ngữ giàu sắc thái vùng miền, vui tươi và gắn kết tình bạn; tuyệt đối không dùng để xưng hô với thầy cô giáo hay người lớn tuổi.",
    "status": "approved"
  },
  {
    "word": "Tới công chuyện thiệt",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Gặp tình huống nghiêm trọng hoặc bất ngờ lớn",
    "meaning": "Biến thể nhấn mạnh của cụm \"tới công chuyện\", dùng để cảm thán khi đối mặt với một bài kiểm tra khó bất ngờ hoặc một sự cố đòi hỏi phải tập trung cao độ để giải quyết.",
    "context": "Dùng khi chia sẻ sự hồi hộp trước kỳ thi hoặc thông báo tình huống khẩn cấp trong nhóm. Ví dụ: \"Đề cương ôn tập dài tận mười trang giấy, kỳ này đúng là tới công chuyện thiệt rồi mng ơi!\"",
    "advice": "Khẩu ngữ sinh động, mang tính giải tỏa áp lực giữa bạn bè cùng trang lứa; tránh dùng trong bài thi viết hoặc báo cáo học thuật.",
    "status": "approved"
  },
  {
    "word": "Đỉnh cao nhân loại",
    "category": "Từ lóng phóng đại",
    "warning_light": "🟢",
    "standard": "Xuất sắc tuyệt đối, vượt ngoài sức tưởng tượng",
    "meaning": "Cách nói cường điệu hóa mang sắc thái ngưỡng mộ nhiệt tình dành cho một phát minh hữu ích, một ý tưởng sáng tạo xuất sắc hoặc một màn giải bài tập quá thông minh.",
    "context": "Dùng để tán thưởng ý tưởng hay của bạn bè trong làm việc nhóm. Ví dụ: \"Cách giải ngắn gọn chỉ trong ba dòng cho bài toán hình học phức tạp này đúng là đỉnh cao nhân loại luôn á!\"",
    "advice": "Từ ngữ khen ngợi vui tươi, khích lệ tinh thần sáng tạo và tư duy logic trong học tập; không đưa vào văn bản nghị luận nghiêm túc.",
    "status": "approved"
  },
  {
    "word": "Đu trend",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Tham gia, bắt kịp trào lưu đang thịnh hành",
    "meaning": "Kết hợp giữa động từ tiếng Việt và từ \"Trend\" (xu hướng), chỉ hành động nhanh chóng thực hiện theo các thử thách, điệu nhảy hoặc cách nói chuyện đang phổ biến trên mạng.",
    "context": "Dùng khi thảo luận về các trào lưu giới trẻ hoặc lập kế hoạch truyền thông. Ví dụ: \"Lớp mình cùng đu trend quay video giới thiệu sách hay để hưởng ứng ngày hội văn hóa đọc của trường nhé!\"",
    "advice": "Khuyến khích học sinh chọn lọc thông minh, chỉ hưởng ứng những trào lưu tích cực, văn minh và mang lại giá trị giáo dục tốt đẹp.",
    "status": "approved"
  },
  {
    "word": "Cạn lời tập 2",
    "category": "Khẩu ngữ biểu cảm",
    "warning_light": "🟡",
    "standard": "Tiếp tục ngỡ ngàng trước tình huống lặp lại",
    "meaning": "Cách nói hài hước khi chứng kiến một sự cố ngớ ngẩn hoặc một hành động khó hiểu lặp lại lần thứ hai khiến người xung quanh không biết nói gì hơn.",
    "context": "Dùng khi trêu đùa bạn thân lúc họ tái phạm một lỗi nhỏ hài hước. Ví dụ: \"Hôm qua vừa quên mang máy tính bỏ túi, hôm nay lại quên tiếp thước kẻ, làm tớ cạn lời tập 2 luôn rồi.\"",
    "advice": "Khẩu ngữ đời thường vô hại, tạo không khí vui vẻ giữa bạn bè thân thiết; không dùng để nhận xét người lớn tuổi hay viết trong bài thi.",
    "status": "approved"
  },
  {
    "word": "Gét gô cực mạnh",
    "category": "Từ mượn phát âm nâng cao",
    "warning_light": "🔴",
    "standard": "Quyết tâm cao độ, sẵn sàng bứt phá ngay lập tức",
    "meaning": "Nâng cấp từ cụm \"Gét gô\" (Let's go), thể hiện tinh thần hào hứng tột độ và sự đồng lòng của cả tập thể trước khi bước vào một hoạt động thi đua quan trọng.",
    "context": "Dùng để khuấy động phong trào thi đua học tập hoặc cổ vũ đội tuyển lớp. Ví dụ: \"Mục tiêu của lớp mình trong đợt thi đua này là giành cờ luân lưu toàn trường, gét gô cực mạnh nào các bạn ơi!\"",
    "advice": "Cụm từ giàu năng lượng tích cực, thúc đẩy tinh thần đoàn kết và sự tự tin; dùng rất hiệu quả trong sinh hoạt tập thể học đường.",
    "status": "approved"
  },
  {
    "word": "Thần thái ngút ngàn",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Phong cách tự tin, cuốn hút và đầy bản lĩnh",
    "meaning": "Chỉ vẻ ngoài đĩnh đạc, sự tự tin tỏa sáng và phong cách trình bày lôi cuốn của một người khi đứng trước đám đông hoặc trên sân khấu.",
    "context": "Dùng để khen ngợi phần thuyết trình hoặc biểu diễn văn nghệ của bạn bè. Ví dụ: \"Khi đứng phản biện trước ban giám khảo, bạn nhóm trưởng giữ phong thái bình tĩnh và thần thái ngút ngàn thật sự.\"",
    "advice": "Lời khen ngợi văn minh, cổ vũ sự tự tin của học sinh trong giao tiếp và thuyết trình; hoàn toàn có thể dùng trong các bản tin trường học.",
    "status": "approved"
  },
  {
    "word": "Hết sảy con bà bảy",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🔴",
    "standard": "Tuyệt vời hoàn hảo, không còn gì để chê",
    "meaning": "Cách nói vần điệu hài hước bắt nguồn từ phương ngữ Nam Bộ, dùng để khen ngợi hết lời một món ăn ngon, một kết quả mỹ mãn hoặc sự phối hợp ăn ý.",
    "context": "Dùng để tán thưởng thành quả làm việc nhóm hoặc không khí vui vẻ của lớp. Ví dụ: \"Sản phẩm thiết kế mô hình STEM của tổ 2 vừa đẹp mắt vừa hoạt động trơn tru, đúng là hết sảy con bà bảy luôn!\"",
    "advice": "Ngôn ngữ giàu chất dân gian hiện đại, tạo sự gần gũi và vui tươi trong giao tiếp bạn bè; tránh dùng trong bài thi Ngữ văn.",
    "status": "approved"
  },
  {
    "word": "Gét gô tới bến",
    "category": "Từ mượn phát âm nâng cao",
    "warning_light": "🟡",
    "standard": "Quyết tâm thực hiện đến cùng, không bỏ cuộc",
    "meaning": "Biến thể mở rộng của \"Gét gô\" (Let's go), thể hiện sự hào hứng tột độ và tinh thần kiên trì theo đuổi một mục tiêu học tập, dự án hoặc phong trào cho đến khi hoàn thành trọn vẹn.",
    "context": "Dùng để khích lệ tinh thần cả nhóm trước giai đoạn nước rút. Ví dụ: \"Chỉ còn một bước cuối cùng là hoàn thiện xong trang web từ điển số rồi, cả nhóm cùng gét gô tới bến luôn nha!\"",
    "advice": "Ngôn ngữ giàu năng lượng tích cực, thúc đẩy tinh thần đồng đội và ý chí vượt khó; phù hợp dùng trong sinh hoạt tập thể nhưng tránh đưa vào bài thi viết.",
    "status": "approved"
  },
  {
    "word": "Cơm áo gạo tiền bản học sinh",
    "category": "Cụm từ tự trào",
    "warning_light": "🟡",
    "standard": "Nỗi lo chi tiêu vặt, tiền mua tài liệu học tập",
    "meaning": "Biến tấu hài hước từ thành ngữ truyền thống, dùng để than thở vui vẻ về việc hết tiền tiêu vặt vào cuối tháng do mua sách vở, dụng cụ học tập hoặc ăn vặt cùng bạn bè.",
    "context": "Dùng khi trò chuyện vui vẻ với bạn thân lúc hết tiền tiêu vặt. Ví dụ: \"Đầu tuần vừa mua thêm bộ sách tham khảo và đóng quỹ lớp xong là ví mỏng dính, đúng cảnh cơm áo gạo tiền bản học sinh.\"",
    "advice": "Giúp học sinh ý thức được giá trị của đồng tiền, học cách quản lý chi tiêu cá nhân tiết kiệm và thấu hiểu sự vất vả của cha mẹ.",
    "status": "approved"
  },
  {
    "word": "Bật chế độ máy cày",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🟢",
    "standard": "Học tập và làm việc chăm chỉ không ngừng nghỉ",
    "meaning": "Mượn hình ảnh động cơ máy cày hoạt động bền bỉ trên đồng ruộng để chỉ trạng thái tập trung cao độ, giải quyết khối lượng lớn bài tập và đề cương ôn thi một cách đều đặn.",
    "context": "Dùng để tự khích lệ bản thân hoặc rủ bạn bè cùng học nhóm. Ví dụ: \"Tuần này cả tổ bật chế độ máy cày để giải quyết trọn vẹn tập đề cương môn Vật lý trước kỳ kiểm tra giữa kỳ nhé!\"",
    "advice": "Tôn vinh tinh thần cần cù, chịu khó trong học tập; đồng thời nhắc nhở học sinh phân bổ thời gian nghỉ ngơi hợp lý để bảo vệ sức khỏe.",
    "status": "approved"
  },
  {
    "word": "Tắt chế độ hướng nội",
    "category": "Cụm từ tâm lý hóa",
    "warning_light": "🟢",
    "standard": "Chủ động giao tiếp, tự tin hòa nhập đám đông",
    "meaning": "Chỉ việc tạm gác lại sự rụt rè, ngại ngùng thường ngày để mạnh dạn phát biểu ý kiến, tham gia hoạt động tập thể hoặc tự tin thuyết trình trước nhiều người.",
    "context": "Dùng khi động viên bạn bè tự tin tham gia phong trào lớp. Ví dụ: \"Hôm nay đại diện tổ lên thuyết trình trước toàn lớp nên tớ quyết định tắt chế độ hướng nội để trình bày thật lưu loát.\"",
    "advice": "Khuyến khích học sinh rèn luyện sự tự tin, kỹ năng giao tiếp trước đám đông và tích cực tham gia các hoạt động tập thể của nhà trường.",
    "status": "approved"
  },
  {
    "word": "Lên sóng trực tiếp",
    "category": "Từ mượn truyền thông",
    "warning_light": "🟢",
    "standard": "Xuất hiện công khai, trình bày ngay tại chỗ",
    "meaning": "Mượn thuật ngữ phát thanh truyền hình để chỉ việc một học sinh được gọi lên bảng trả bài, thuyết trình bất ngờ hoặc công bố sản phẩm ngay trước lớp học.",
    "context": "Dùng khi kể lại những khoảnh khắc hồi hộp trên lớp hoặc giới thiệu dự án. Ví dụ: \"Đầu giờ kiểm tra miệng mà bị thầy gọi tên đầu tiên đúng là cảm giác lên sóng trực tiếp đầy hồi hộp luôn á!\"",
    "advice": "Thuật ngữ truyền thông hiện đại, văn minh và sinh động; có thể sử dụng tự nhiên trong giao tiếp học đường và các bản tin phong trào.",
    "status": "approved"
  },
  {
    "word": "Mất kết nối vệ tinh",
    "category": "Từ lóng công nghệ",
    "warning_light": "🟡",
    "standard": "Lơ đãng hoàn toàn, không nắm bắt được thông tin",
    "meaning": "Mượn hình ảnh trạm thu phát mất tín hiệu vũ trụ để trêu đùa trạng thái đầu óc đang thả hồn suy nghĩ viển vông, không theo kịp bài giảng hay cuộc trò chuyện của bạn bè.",
    "context": "Dùng để trêu chọc nhẹ nhàng bạn thân khi thấy họ ngồi thẫn thờ trong giờ ra chơi. Ví dụ: \"Nãy giờ cả tổ đang bàn sôi nổi về kịch bản văn nghệ mà cậu cứ nhìn ra cửa sổ, bộ đang mất kết nối vệ tinh hả?\"",
    "advice": "Cách diễn đạt hóm hỉnh giúp nhắc nhở nhau tập trung hơn vào hiện tại; tuyệt đối không dùng để nhận xét thầy cô giáo hay trong văn bản nghiêm túc.",
    "status": "approved"
  },
  {
    "word": "Chốt đơn kiến thức",
    "category": "Từ lóng học đường",
    "warning_light": "🟢",
    "standard": "Nắm vững trọng tâm, ghi nhớ chắc chắn bài học",
    "meaning": "Mượn cụm từ \"chốt đơn\" trong mua sắm để chỉ việc tổng hợp, hệ thống hóa lại những công thức và ý chính quan trọng nhất sau mỗi buổi ôn tập.",
    "context": "Dùng khi tổng kết buổi học nhóm hoặc chia sẻ phương pháp học tập. Ví dụ: \"Sau hai tiếng cùng nhau thảo luận và vẽ sơ đồ tư duy, nhóm mình đã chốt đơn kiến thức chương này cực kỳ chắc chắn.\"",
    "advice": "Ngôn ngữ sáng tạo, gắn kết đời sống số với mục tiêu học tập tích cực; dùng rất hay để tạo hứng thú trong các buổi tự học nhóm.",
    "status": "approved"
  },
  {
    "word": "Gánh vác tri thức",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Ghi nhớ lượng lớn kiến thức để bước vào kỳ thi",
    "meaning": "Cách nói trang trọng hóa hài hước về việc ôn luyện kỹ lưỡng, nạp đầy đủ kiến thức các môn học vào đầu trước khi bước vào những kỳ thi quan trọng.",
    "context": "Dùng để động viên nhau trước mùa thi học kỳ hoặc thi học sinh giỏi. Ví dụ: \"Hành trang của tụi mình trước ngày thi chính là sự tự tin và đôi vai gánh vác tri thức suốt cả một học kỳ nỗ lực.\"",
    "advice": "Cụm từ giàu hình ảnh, mang năng lượng tích cực và tinh thần hiếu học; có thể dùng trong giao tiếp học đường và các bài viết cổ vũ phong trào.",
    "status": "approved"
  },
  {
    "word": "Bắt nhịp xu hướng",
    "category": "Cụm từ truyền thông",
    "warning_light": "🟢",
    "standard": "Nhanh nhạy cập nhật các trào lưu, công nghệ mới",
    "meaning": "Chỉ khả năng tiếp thu nhanh chóng những tiến bộ công nghệ, phương pháp học tập hiện đại hoặc các trào lưu văn minh đang thịnh hành trong giới trẻ.",
    "context": "Dùng khi khen ngợi các dự án sáng tạo của học sinh ứng dụng công nghệ. Ví dụ: \"Việc xây dựng từ điển giải mã ngôn ngữ mạng giúp học sinh vừa bắt nhịp xu hướng thời đại số vừa giữ gìn sự trong sáng của tiếng Việt.\"",
    "advice": "Thuật ngữ chuẩn mực, hiện đại và giàu giá trị giáo dục; khuyến khích sử dụng rộng rãi trong thuyết trình, báo cáo dự án và bài viết nghị luận.",
    "status": "approved"
  },
  {
    "word": "Đánh thức tiềm năng",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Khám phá và phát huy năng lực ẩn giấu của bản thân",
    "meaning": "Chỉ quá trình rèn luyện, thử sức ở những lĩnh vực mới giúp mỗi cá nhân nhận ra thế mạnh thật sự của mình để phát triển vượt bậc trong học tập.",
    "context": "Dùng trong các buổi tọa đàm hướng nghiệp hoặc động viên bạn bè tham gia cuộc thi. Ví dụ: \"Các cuộc thi sáng tạo khoa học kỹ thuật chính là sân chơi bổ ích giúp đánh thức tiềm năng tư duy và sáng tạo của học sinh.\"",
    "advice": "Cụm từ chuẩn mực, giàu ý nghĩa nhân văn và giáo dục; hoàn toàn phù hợp để dùng khi giao tiếp với thầy cô, gia đình và trong bài thi Ngữ văn.",
    "status": "approved"
  },
  {
    "word": "Slay hết nấc",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Xuất sắc, tự tin và cuốn hút tối đa",
    "meaning": "Kết hợp từ mượn tiếng Anh \"Slay\" với khẩu ngữ thuần Việt \"hết nấc\", dùng để khen ngợi thần thái tự tin vượt trội hoặc màn thể hiện ấn tượng của ai đó.",
    "context": "Dùng để tán thưởng phần trình diễn văn nghệ hoặc bài thuyết trình xuất sắc của bạn bè. Ví dụ: \"Phần thuyết trình bằng tiếng Anh của nhóm mình hôm nay lưu loát và tự tin đến mức slay hết nấc luôn!\"",
    "advice": "Ngôn ngữ khen ngợi tràn đầy năng lượng tích cực, cổ vũ sự tự tin của giới trẻ; chỉ nên dùng trong giao tiếp bạn bè, tránh đưa vào bài thi viết.",
    "status": "approved"
  },
  {
    "word": "Delulu level max",
    "category": "Từ mượn tiếng Anh nâng cao",
    "warning_light": "🔴",
    "standard": "Mơ mộng, ảo tưởng ở mức độ cao nhất",
    "meaning": "Cấp độ cao nhất của từ \"Delulu\" (Delusional), dùng để trêu chọc vui vẻ những người có suy nghĩ viển vông, tự huyễn hoặc bản thân quá đà mà không dựa trên thực tế.",
    "context": "Dùng khi trêu đùa bạn thân lúc họ mơ mộng hão huyền hoặc lười học nhưng mong điểm cao. Ví dụ: \"Không thèm mở sách ôn bài mà đòi đạt giải Nhất môn Văn thì đúng là delulu level max rồi bạn ơi!\"",
    "advice": "Sắc thái châm biếm, hài hước giữa bạn bè thân thiết; tuyệt đối nghiêm cấm dùng với thầy cô, người lớn tuổi hoặc viết trong bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "FOMO toàn tập",
    "category": "Viết tắt tiếng Anh nâng cao",
    "warning_light": "🟡",
    "standard": "Lo âu tột độ vì sợ bỏ lỡ mọi trào lưu",
    "meaning": "Biến thể nhấn mạnh của từ viết tắt \"FOMO\" (Fear Of Missing Out), diễn tả tâm lý bồn chồn, đứng ngồi không yên khi thấy bạn bè xung quanh đều cập nhật xu hướng mới mà mình chưa biết.",
    "context": "Dùng khi tự trào phúng về thói quen theo dõi tin tức mạng xã hội của bản thân. Ví dụ: \"Thấy cả lớp ai cũng bàn tán sôi nổi về cuốn sách mới ra mắt làm tớ bị FOMO toàn tập nên phải tìm đọc ngay.\"",
    "advice": "Giúp học sinh nhận diện tác động tâm lý của hiệu ứng đám đông trên mạng xã hội để giữ sự tỉnh táo, chọn lọc thông tin phù hợp.",
    "status": "approved"
  },
  {
    "word": "GATO toàn tập",
    "category": "Viết tắt tiếng Việt nâng cao",
    "warning_light": "🔴",
    "standard": "Ghen tị, ngưỡng mộ đến mức cực độ",
    "meaning": "Biến thể phóng đại của từ viết tắt \"GATO\" (Ghen Ăn Tức Ở), dùng để trêu đùa vui vẻ khi thấy bạn bè đạt được thành tích quá xuất sắc hoặc gặp nhiều may mắn liên tiếp.",
    "context": "Dùng khi chúc mừng bạn bè nhận phần thưởng lớn trong học tập. Ví dụ: \"Vừa được học bổng toàn phần lại vừa được chọn đi giao lưu quốc tế, nhìn thành tích của cậu mà cả lớp GATO toàn tập luôn á!\"",
    "advice": "Chỉ nên dùng với giọng điệu đùa giỡn thân thiện để tự khích lệ nhau phấn đấu; tuyệt đối không dùng trong văn bản hành chính hay bài thi.",
    "status": "approved"
  },
  {
    "word": "Overthinking xuyên màn đêm",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Thức khuya suy nghĩ quá nhiều, lo âu kéo dài",
    "meaning": "Kết hợp từ \"Overthinking\" với cụm từ giàu hình ảnh \"xuyên màn đêm\", chỉ trạng thái trằn trọc mất ngủ vì suy diễn quá mức về một lời nói hay kết quả bài kiểm tra.",
    "context": "Dùng khi tâm sự về áp lực tâm lý trước các kỳ thi quan trọng. Ví dụ: \"Chỉ vì lỡ làm sai một câu trắc nghiệm dễ mà tối qua tớ bị overthinking xuyên màn đêm luôn mng ơi.\"",
    "advice": "Giúp học sinh chia sẻ áp lực tinh thần để tìm sự đồng cảm từ bạn bè, thầy cô; nhắc nhở các bạn giữ tâm lý thoải mái, ngủ đủ giấc.",
    "status": "approved"
  },
  {
    "word": "Red flag chúa",
    "category": "Từ mượn kết hợp",
    "warning_light": "🔴",
    "standard": "Người tập hợp quá nhiều thói quen xấu, độc hại",
    "meaning": "Biến thể cường điệu của cụm \"Red flag\", dùng để cảnh báo hoặc trêu chọc những cá nhân có quá nhiều biểu hiện thiếu trách nhiệm, ích kỷ hoặc hay gây rắc rối trong tập thể.",
    "context": "Dùng khi nhận xét hài hước về thói quen làm việc nhóm thiếu nghiêm túc của bạn bè. Ví dụ: \"Đã hay trễ hẹn lại còn hay đổ lỗi cho hoàn cảnh, cậu đúng là red flag chúa trong các buổi họp nhóm luôn á.\"",
    "advice": "Giúp học sinh nhận diện và điều chỉnh các hành vi thiếu chuẩn mực trong tập thể; tránh dùng để công kích cá nhân trước đám đông.",
    "status": "approved"
  },
  {
    "word": "Green flag chính hiệu",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Hình mẫu lý tưởng, đáng tin cậy và tử tế",
    "meaning": "Biến thể khẳng định của cụm \"Green flag\", dùng để khen ngợi những người bạn có lối sống chuẩn mực, chân thành, luôn tôn trọng và sẵn sàng giúp đỡ mọi người xung quanh.",
    "context": "Dùng để tuyên dương những tấm gương người tốt việc tốt trong lớp học. Ví dụ: \"Luôn lắng nghe ý kiến của mọi người và âm thầm hỗ trợ các bạn học yếu tiến bộ, cậu ấy đúng là green flag chính hiệu.\"",
    "advice": "Mang năng lượng tích cực, đề cao các phẩm chất đạo đức tốt đẹp trong học đường; dùng tốt trong giao tiếp bạn bè nhưng tránh viết vào bài thi.",
    "status": "approved"
  },
  {
    "word": "Khui túi mù",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Thử vận may, đón nhận điều bất ngờ chưa biết trước",
    "meaning": "Bắt nguồn từ trào lưu mua hộp quà bí mật (Blind box) trên mạng xã hội, được Gen Z dùng để ví von việc đối mặt với những tình huống ngẫu nhiên như bốc thăm đề thi hoặc nhận kết quả bất ngờ.",
    "context": "Dùng khi nói về cảm giác hồi hộp trước giờ kiểm tra hoặc tham gia trò chơi bốc thăm. Ví dụ: \"Mỗi lần thầy giáo cầm danh sách lớp chuẩn bị gọi tên kiểm tra miệng đầu giờ là cả lớp lại hồi hộp như đang khui túi mù.\"",
    "advice": "Cụm từ bắt trend sinh động, hài hước giúp giảm bớt căng thẳng học đường; chỉ nên dùng trò chuyện với bạn bè đồng trang lứa.",
    "status": "approved"
  },
  {
    "word": "Bắt trúng tín hiệu",
    "category": "Cụm từ xu hướng",
    "warning_light": "🟢",
    "standard": "Nhận ra sự đồng điệu, hiểu rõ ý định của đối phương",
    "meaning": "Biến thể hiện đại của cụm \"tín hiệu vũ trụ\", chỉ sự nhạy bén khi kịp thời nhận ra lời gợi ý khéo léo, sự ủng hộ hoặc tâm trạng của người đối diện để phản hồi phù hợp.",
    "context": "Dùng khi khen ngợi sự tinh tế, ăn ý trong giao tiếp và làm việc nhóm. Ví dụ: \"Vừa thấy bạn nhóm trưởng nháy mắt ra hiệu là tớ đã bắt trúng tín hiệu để chuyển sang phần trình bày tiếp theo ngay.\"",
    "advice": "Thể hiện sự tinh tế, ăn ý trong giao tiếp học đường; khuyến khích học sinh rèn luyện kỹ năng quan sát và lắng nghe khi làm việc tập thể.",
    "status": "approved"
  },
  {
    "word": "Cơm tró ngập tràn",
    "category": "Từ lóng biến âm nâng cao",
    "warning_light": "🔴",
    "standard": "Thể hiện tình cảm ngọt ngào quá mức trước đám đông",
    "meaning": "Biến thể phóng đại của từ \"Cơm tró\", dùng để trêu chọc vui vẻ những cặp đôi thường xuyên quan tâm, chăm sóc nhau lộ liễu khiến những người xung quanh phải trầm trồ trêu ghẹo.",
    "context": "Dùng khi trêu đùa các cặp đôi trong lớp học hoặc bình luận dưới ảnh kỷ yếu. Ví dụ: \"Đi dã ngoại cả lớp mà hai bạn ấy cứ ngồi một góc chia sẻ đồ ăn cho nhau làm cả tổ ăn cơm tró ngập tràn luôn.\"",
    "advice": "Khẩu ngữ mạng mang tính suồng sã, chỉ phù hợp trêu đùa giữa bạn bè thân thiết; tuyệt đối nghiêm cấm sử dụng với thầy cô hay trong bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "Bắt bài nhanh",
    "category": "Từ lóng nâng cao",
    "warning_light": "🟡",
    "standard": "Đoán trúng ý định ngay lập tức",
    "meaning": "Chỉ sự nhạy bén vượt trội khi nhanh chóng nhận ra suy nghĩ ẩn giấu hoặc chiêu trò của đối phương chỉ qua một ánh mắt hay câu nói ngắn.",
    "context": "Dùng để khen ngợi sự tinh tế của bạn bè hoặc người thân. Ví dụ: \"Định rủ cả nhóm đi ăn vặt nhưng vừa mở lời đã bị bạn lớp trưởng bắt bài nhanh là đang định trốn trực nhật.\"",
    "advice": "Thể hiện sự thấu hiểu trong giao tiếp đời thường; dùng vui vẻ giữa bạn bè đồng lứa, tránh dùng trong văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Bật chế độ nghiêm túc",
    "category": "Cụm từ học đường",
    "warning_light": "🟢",
    "standard": "Chuyển sang thái độ tập trung, kỷ luật cao",
    "meaning": "Chỉ hành động dừng ngay sự đùa giỡn, gạt bỏ mọi yếu tố gây xao nhãng để dồn toàn bộ tâm trí vào việc học tập, thảo luận hoặc giải quyết công việc quan trọng.",
    "context": "Dùng để nhắc nhở cả nhóm bắt đầu giờ học hoặc làm việc nghiêm túc. Ví dụ: \"Còn đúng ba ngày nữa là bảo vệ dự án trước hội đồng rồi, cả nhóm bật chế độ nghiêm túc để rà soát lại toàn bộ slide nhé!\"",
    "advice": "Cụm từ giàu tính tự giác và kỷ luật; phù hợp dùng trong giao tiếp học đường và sinh hoạt tập thể.",
    "status": "approved"
  },
  {
    "word": "Cày cuốc thâu đêm",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Thức suốt đêm để học bài hoặc hoàn thành nhiệm vụ",
    "meaning": "Cách nói phóng đại chỉ sự nỗ lực miệt mài, kiên trì thức khuya giải đề cương hoặc chỉnh sửa sản phẩm dự án cho kịp tiến độ.",
    "context": "Dùng khi chia sẻ quá trình chuẩn bị vất vả cho kỳ thi lớn. Ví dụ: \"Để hoàn thành kịp bộ dữ liệu từ điển lên tới hàng nghìn từ, cả nhóm đã phải cày cuốc thâu đêm suốt mấy ngày liền.\"",
    "advice": "Tôn vinh tinh thần trách nhiệm cao; đồng thời nhắc nhở học sinh chú ý bảo vệ sức khỏe, không thức quá khuya làm ảnh hưởng thể chất.",
    "status": "approved"
  },
  {
    "word": "Chốt hạ nhanh gọn",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟡",
    "standard": "Quyết định dứt khoát, không chần chừ do dự",
    "meaning": "Chỉ tác phong làm việc dứt khoát, thống nhất phương án tối ưu một cách nhanh chóng sau khi đã cân nhắc kỹ lưỡng các yếu tố.",
    "context": "Dùng khi điều hành cuộc họp nhóm hoặc lựa chọn phương án tối ưu. Ví dụ: \"Sau khi xem xét ưu nhược điểm của cả hai giao diện, bạn nhóm trưởng đã chốt hạ nhanh gọn phương án tối giản và dễ sử dụng nhất.\"",
    "advice": "Rèn luyện kỹ năng ra quyết định dứt khoát và tác phong làm việc khoa học cho học sinh.",
    "status": "approved"
  },
  {
    "word": "Đánh thức tư duy",
    "category": "Cụm từ học đường",
    "warning_light": "🟢",
    "standard": "Khơi gợi khả năng suy luận và sáng tạo",
    "meaning": "Chỉ tác động tích cực của những câu hỏi mở, bài toán hay hoặc phương pháp dạy học hiện đại giúp học sinh chủ động suy nghĩ và tìm tòi tri thức.",
    "context": "Dùng trong các bài viết nhận xét về phương pháp học tập mới. Ví dụ: \"Những câu hỏi tình huống thực tế của thầy giáo đã giúp đánh thức tư duy phản biện của cả lớp ngay từ đầu tiết học.\"",
    "advice": "Thuật ngữ chuẩn mực, giàu giá trị giáo dục; khuyến khích sử dụng trong thuyết trình, báo cáo và bài văn nghị luận.",
    "status": "approved"
  },
  {
    "word": "Gánh vác trọng trách",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Đảm nhận nhiệm vụ quan trọng của tập thể",
    "meaning": "Chỉ tinh thần dũng cảm, sẵn sàng nhận lấy phần việc khó khăn và chịu trách nhiệm chính để dẫn dắt cả nhóm đi đến thành công.",
    "context": "Dùng để tuyên dương ban cán sự lớp hoặc đại diện đi thi đấu. Ví dụ: \"Được tin tưởng giao nhiệm vụ gánh vác trọng trách đội trưởng đội tuyển học sinh giỏi, cậu ấy luôn nỗ lực hết mình mỗi ngày.\"",
    "advice": "Cụm từ trang trọng, đề cao tinh thần trách nhiệm và lòng tự hào tập thể; dùng tốt trong mọi ngữ cảnh giao tiếp và bài thi.",
    "status": "approved"
  },
  {
    "word": "Hết sạch năng lượng",
    "category": "Từ lóng cảm xúc",
    "warning_light": "🟡",
    "standard": "Mệt mỏi rã rời, không còn sức hoạt động",
    "meaning": "Diễn tả trạng thái cạn kiệt sức lực về cả thể chất lẫn tinh thần sau một ngày học tập căng thẳng hoặc tham gia hoạt động ngoài trời liên tục.",
    "context": "Dùng khi chia sẻ trạng thái mệt mỏi với bạn bè vào cuối ngày. Ví dụ: \"Vừa hoàn thành xong bài kiểm tra hai tiết lại tham gia tập duyệt văn nghệ cả buổi chiều làm tớ hết sạch năng lượng luôn.\"",
    "advice": "Giúp học sinh nhận diện tín hiệu mệt mỏi của cơ thể để sắp xếp thời gian nghỉ ngơi, thư giãn hợp lý.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót tự tin",
    "category": "Cụm từ tâm lý hóa",
    "warning_light": "🟢",
    "standard": "Khích lệ bản lĩnh, xua tan sự rụt rè lo âu",
    "meaning": "Chỉ hành động tự động viên bản thân giữ vững tâm thế bình tĩnh, đĩnh đạc và tin tưởng vào năng lực của chính mình trước khi bước vào thử thách.",
    "context": "Dùng để cổ vũ bạn bè trước giờ thuyết trình hoặc thi vấn đáp. Ví dụ: \"Trước khi bước lên sân khấu trình bày dự án, cả nhóm cùng nắm tay nhau lên dây cót tự tin để nói thật trôi chảy.\"",
    "advice": "Mang năng lượng tích cực, giúp học sinh rèn luyện sự tự tin và bản lĩnh làm chủ đám đông.",
    "status": "approved"
  },
  {
    "word": "Mất dấu",
    "category": "Từ lóng mạng xã hội",
    "warning_light": "🟡",
    "standard": "Mất liên lạc tạm thời, không theo kịp diễn biến",
    "meaning": "Chỉ trạng thái một thành viên đột ngột vắng mặt trong cuộc trò chuyện hoặc không cập nhật kịp các thông báo mới nhất của nhóm lớp.",
    "context": "Dùng khi hỏi thăm bạn bè hoặc cập nhật lại thông tin cho nhau. Ví dụ: \"Hôm qua điện thoại hết pin nên tớ bị mất dấu cuộc thảo luận của tổ, sáng nay vào lớp phải hỏi lại ngay.\"",
    "advice": "Khẩu ngữ đời thường tự nhiên giữa bạn bè; nên dùng cụm từ \"chưa kịp cập nhật thông tin\" khi trao đổi với thầy cô.",
    "status": "approved"
  },
  {
    "word": "Nói có trọng lượng",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Phát ngôn uy tín, thuyết phục và đáng tin cậy",
    "meaning": "Chỉ lời nói của những người có kiến thức vững vàng, sống gương mẫu nên mỗi khi phát biểu đều được mọi người lắng nghe và tôn trọng.",
    "context": "Dùng để khen ngợi uy tín của thầy cô, bạn bè hoặc các chuyên gia. Ví dụ: \"Nhờ luôn gương mẫu trong học tập và công việc chung nên mỗi lần bạn lớp trưởng góp ý đều nói có trọng lượng và được cả lớp đồng tình.\"",
    "advice": "Cụm từ chuẩn mực, đề cao uy tín cá nhân và giá trị của lời nói chân thành; dùng tốt trong mọi văn bản và bài thi.",
    "status": "approved"
  },
  {
    "word": "Overload",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Quá tải, vượt quá sức chịu đựng cho phép",
    "meaning": "Thuật ngữ tiếng Anh được Gen Z dùng phổ biến để diễn tả trạng thái bị bội thực bài vở, lịch trình dày đặc hoặc áp lực tâm lý dồn dập cùng lúc.",
    "context": "Dùng khi than thở nhẹ nhàng về lịch học hoặc công việc bận rộn. Ví dụ: \"Tuần này vừa ôn thi giữa kỳ vừa hoàn thiện báo cáo nghiên cứu khoa học làm tớ hơi bị overload một chút.\"",
    "advice": "Từ mượn phổ biến trong giao tiếp của giới trẻ; nhắc nhở học sinh biết cách sắp xếp thứ tự ưu tiên công việc để tránh kiệt sức.",
    "status": "approved"
  },
  {
    "word": "Vibe tích cực",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Bầu không khí vui vẻ, nguồn năng lượng lạc quan",
    "meaning": "Kết hợp từ mượn tiếng Anh \"Vibe\" (cảm giác/năng lượng) với tính từ tiếng Việt, dùng để khen ngợi những người hoặc không gian mang lại sự thoải mái, truyền cảm hứng tốt đẹp.",
    "context": "Dùng để khen ngợi tính cách hòa đồng của bạn bè hoặc không khí lớp học. Ví dụ: \"Lúc nào ngồi học nhóm cùng cậu cũng cảm nhận được nguồn vibe tích cực giúp mọi người giải bài nhanh hơn hẳn.\"",
    "advice": "Ngôn ngữ trẻ trung, hiện đại và lan tỏa tinh thần lạc quan; phù hợp dùng trong giao tiếp bạn bè nhưng tránh viết vào bài thi.",
    "status": "approved"
  },
  {
    "word": "Check var lịch sử",
    "category": "Từ mượn nâng cao",
    "warning_light": "🟡",
    "standard": "Đối chiếu lại sự thật đã diễn ra trong quá khứ",
    "meaning": "Biến thể hài hước của cụm \"Check var\", dùng để chỉ hành động tìm lại tin nhắn cũ, hình ảnh cũ hoặc tài liệu lưu trữ nhằm chứng minh ai đúng ai sai.",
    "context": "Dùng khi trêu đùa bạn bè nhắc lại kỷ niệm hoặc kiểm chứng lời hứa cũ. Ví dụ: \"Cậu bảo tuần trước không hứa bao cả nhóm đi ăn kem hả, để tớ mở lại tin nhắn nhóm check var lịch sử cho xem nha!\"",
    "advice": "Khẩu ngữ mạng vui nhộn giữa bạn bè thân thiết; tuyệt đối không dùng trong giao tiếp sư phạm trang trọng hay bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "Tắt chế độ hoài nghi",
    "category": "Cụm từ tâm lý hóa",
    "warning_light": "🟢",
    "standard": "Mở lòng tin tưởng, sẵn sàng đón nhận điều mới",
    "meaning": "Chỉ việc gạt bỏ sự e dè, tự ti hoặc định kiến ban đầu để tự tin thử sức với một phương pháp học tập mới hoặc tin tưởng vào khả năng của đồng đội.",
    "context": "Dùng khi động viên nhau hợp tác làm việc nhóm hoặc thử nghiệm ý tưởng mới. Ví dụ: \"Khi làm việc nhóm, tụi mình hãy tắt chế độ hoài nghi để lắng nghe và phát huy tối đa thế mạnh của từng thành viên.\"",
    "advice": "Mang thông điệp cởi mở, đề cao tinh thần đoàn kết và sự tin tưởng lẫn nhau trong tập thể học đường.",
    "status": "approved"
  },
  {
    "word": "Cán mốc thành công",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Đạt được mục tiêu lớn đã đề ra ban đầu",
    "meaning": "Chỉ khoảnh khắc hoàn thành trọn vẹn một chặng đường nỗ lực dài hơi với những con số ấn tượng hoặc thành tích đáng tự hào.",
    "context": "Dùng để chúc mừng tập thể đạt được mục tiêu chung. Ví dụ: \"Với sự kiên trì bổ sung dữ liệu mỗi ngày, trang web từ điển Gen Z của nhóm mình sắp sửa cán mốc thành công 1000 từ rồi!\"",
    "advice": "Cụm từ chuẩn mực, giàu khí thế và năng lượng tích cực; hoàn toàn phù hợp để dùng trong báo cáo dự án, thuyết trình và bài thi.",
    "status": "approved"
  },
  {
    "word": "Ăn chắc mặc bền",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟢",
    "standard": "Lựa chọn phương án an toàn, hiệu quả lâu dài",
    "meaning": "Thành ngữ dân gian được Gen Z dùng lại để chỉ phong cách học tập hoặc làm việc cẩn trọng, ưu tiên nắm vững kiến thức cơ bản thay vì mạo hiểm học tủ hay làm liều.",
    "context": "Dùng khi khuyên bảo nhau chiến thuật ôn thi an toàn. Ví dụ: \"Kỳ thi lần này tụi mình cứ theo phương châm ăn chắc mặc bền, làm đúng trọn vẹn các câu cơ bản trước rồi mới chinh phục câu vận dụng cao.\"",
    "advice": "Thành ngữ truyền thống giàu tính thực tế và giáo dục; khuyến khích sử dụng rộng rãi trong giao tiếp học đường, thảo luận và bài văn nghị luận.",
    "status": "approved"
  },
  {
    "word": "Bật đèn pha",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🟡",
    "standard": "Tập trung quan sát kỹ lưỡng, soi xét chi tiết",
    "meaning": "Mượn hình ảnh bật đèn chiếu sáng xa của xe cộ để chỉ việc tập trung toàn bộ sự chú ý nhằm kiểm tra lỗi sai chính tả, lỗi công thức hoặc theo dõi sát sao tình hình xung quanh.",
    "context": "Dùng khi rà soát bài làm trước khi nộp hoặc trêu đùa bạn bè tinh mắt. Ví dụ: \"Trước khi gửi bản thảo dự án đi in, cả nhóm phải bật đèn pha rà soát lại từng dấu câu để không mắc lỗi chính tả nào.\"",
    "advice": "Khẩu ngữ sinh động, gợi hình trong giao tiếp bạn bè; nên thay bằng cụm \"kiểm tra kỹ lưỡng\" khi viết báo cáo chính thức.",
    "status": "approved"
  },
  {
    "word": "Cày nát đề cương",
    "category": "Từ lóng học đường",
    "warning_light": "🟡",
    "standard": "Ôn luyện kỹ lưỡng toàn bộ tài liệu trọng tâm",
    "meaning": "Cách nói phóng đại chỉ sự nỗ lực giải đi giải lại toàn bộ câu hỏi và bài tập trong tài liệu ôn thi cho đến khi thuộc lòng và hiểu sâu mọi dạng bài.",
    "context": "Dùng khi chia sẻ quá trình chuẩn bị cho kỳ thi cuối kỳ. Ví dụ: \"Suốt tuần qua tớ đã cày nát đề cương môn Địa lý nên giờ nhìn câu hỏi nào cũng tự tin trình bày mạch lạc.\"",
    "advice": "Khẩu ngữ quen thuộc của học sinh; thể hiện tinh thần chăm chỉ nhưng nên thay bằng \"ôn luyện kỹ lưỡng\" trong bài viết trang trọng.",
    "status": "approved"
  },
  {
    "word": "Chốt hạ danh sách",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Hoàn tất việc tổng hợp thành viên hoặc nội dung cuối",
    "meaning": "Chỉ hành động kiểm tra và xác nhận lần cuối cùng các thông tin đăng ký tham gia hoạt động tập thể, cuộc thi hoặc phân công nhiệm vụ để chính thức triển khai.",
    "context": "Dùng trong công tác quản lý lớp học hoặc điều hành nhóm dự án. Ví dụ: \"Đã hết hạn đăng ký tham gia hội thao cấp trường, ban cán sự lớp xin phép chốt hạ danh sách để gửi lên Đoàn trường nhé!\"",
    "advice": "Ngôn ngữ rõ ràng, dứt khoát và chuyên nghiệp; phù hợp dùng trong sinh hoạt tập thể, nhóm học tập và thông báo lớp.",
    "status": "approved"
  },
  {
    "word": "Đánh rơi tự tin",
    "category": "Từ lóng cảm xúc",
    "warning_light": "🟡",
    "standard": "Bỗng dưng rụt rè, lo âu và mất bình tĩnh",
    "meaning": "Diễn tả trạng thái tâm lý đang chuẩn bị rất kỹ nhưng khi đứng trước đám đông hoặc gặp câu hỏi bất ngờ lại trở nên lúng túng, ngập ngừng và thiếu tự tin.",
    "context": "Dùng khi tâm sự về cảm giác hồi hộp lúc thuyết trình hoặc thi vấn đáp. Ví dụ: \"Bước lên bục giảng thấy nhiều ánh mắt nhìn mình quá làm tớ suýt đánh rơi tự tin ở mấy câu mở đầu.\"",
    "advice": "Giúp học sinh chia sẻ áp lực tâm lý một cách nhẹ nhàng để nhận được sự cổ vũ, động viên từ bạn bè và thầy cô.",
    "status": "approved"
  },
  {
    "word": "Gánh team thầm lặng",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Âm thầm cống hiến phần việc quan trọng cho tập thể",
    "meaning": "Chỉ những thành viên khiêm tốn, ít phô trương nhưng luôn lặng lẽ hoàn thành xuất sắc những khâu hậu cần khó khăn nhất (như tổng hợp dữ liệu, sửa lỗi) giúp cả nhóm thành công.",
    "context": "Dùng để tri ân những người bạn tận tụy phía sau thành công chung của tập thể. Ví dụ: \"Tuy không trực tiếp đứng thuyết trình nhưng cậu ấy chính là người gánh team thầm lặng khi tự tay xử lý toàn bộ số liệu cho cả nhóm.\"",
    "advice": "Đề cao tinh thần cống hiến thầm lặng và sự khiêm tốn đáng quý; dùng rất hay để khen ngợi bạn bè trong sinh hoạt nhóm.",
    "status": "approved"
  },
  {
    "word": "Hết nước hết cái với bạn",
    "category": "Khẩu ngữ biểu cảm",
    "warning_light": "🔴",
    "standard": "Hoàn toàn bất lực trước sự ngây ngô hoặc bướng bỉnh",
    "meaning": "Cách nói phóng đại mang tính trêu chọc khi chứng kiến người bạn thân liên tục làm những hành động khó hiểu, hài hước hoặc bảo thủ không chịu nghe lời khuyên.",
    "context": "Dùng để trêu đùa thân mật trong nhóm bạn thân. Ví dụ: \"Nhắc đi nhắc lại ba lần rồi mà vẫn mang nhầm vở bài tập môn khác, tớ đúng là hết nước hết cái với bạn luôn á!\"",
    "advice": "Sắc thái suồng sã, mang tính trêu đùa giữa bạn bè thân thiết; tuyệt đối không dùng khi thưa gửi thầy cô, người lớn tuổi hoặc viết trong bài thi.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót hành động",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Chuyển từ suy nghĩ sang bắt tay làm việc ngay",
    "meaning": "Chỉ tinh thần quyết tâm không chần chừ, nhanh chóng biến các kế hoạch và ý tưởng trên giấy thành những bước thực hiện cụ thể, hiệu quả.",
    "context": "Dùng để thúc đẩy tiến độ làm việc nhóm hoặc phong trào thi đua. Ví dụ: \"Bản kế hoạch chi tiết đã được thông qua rồi, ngay chiều nay cả tổ cùng lên dây cót hành động để hoàn thành sản phẩm đúng hẹn nhé!\"",
    "advice": "Cụm từ giàu tính chủ động và kỷ luật; khuyến khích sử dụng trong học tập, làm việc nhóm và các bài thuyết trình dự án.",
    "status": "approved"
  },
  {
    "word": "Mất sóng tạm thời",
    "category": "Từ lóng công nghệ",
    "warning_light": "🟡",
    "standard": "Ngừng tương tác một lúc để tập trung việc riêng",
    "meaning": "Mượn trạng thái thiết bị mất tín hiệu để thông báo với bạn bè rằng bản thân sẽ tạm rời khỏi nhóm chat trong ít phút hoặc ít giờ để làm bài tập, phụ giúp gia đình.",
    "context": "Dùng khi nhắn tin báo trước cho bạn bè trong nhóm làm việc chung. Ví dụ: \"Tớ xin phép mất sóng tạm thời khoảng một tiếng để hoàn thành bài tập về nhà môn Toán rồi sẽ quay lại thảo luận tiếp nhé!\"",
    "advice": "Thể hiện sự lịch sự, có trách nhiệm khi tạm gián đoạn giao tiếp nhóm; nên dùng câu văn chuẩn mực hơn khi trao đổi với giáo viên.",
    "status": "approved"
  },
  {
    "word": "Nói có đầu có đũa",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟢",
    "standard": "Trình bày rành mạch, lễ phép và đầy đủ ý tứ",
    "meaning": "Biến thể gần gũi của thành ngữ dân gian, nhắc nhở cách ăn nói rõ ràng, có trước có sau, tôn trọng người nghe và tránh kiểu nói cộc lốc, thiếu chủ ngữ.",
    "context": "Dùng khi nhắc nhở nhau giữ gìn phép lịch sự trong giao tiếp hằng ngày. Ví dụ: \"Dù nhắn tin trên mạng xã hội hay trò chuyện trực tiếp với người lớn, học sinh tụi mình đều phải tập thói quen nói có đầu có đũa.\"",
    "advice": "Chuẩn mực giao tiếp văn minh, góp phần giữ gìn sự trong sáng và nét đẹp ứng xử của tiếng Việt trong học đường.",
    "status": "approved"
  },
  {
    "word": "Burnout",
    "category": "Từ mượn tâm lý học",
    "warning_light": "🟡",
    "standard": "Kiệt sức cả về thể chất lẫn tinh thần do quá tải",
    "meaning": "Thuật ngữ tâm lý quốc tế được Gen Z dùng phổ biến để chỉ trạng thái mệt mỏi sâu sắc, mất hết động lực và cảm hứng học tập sau một thời gian dài chịu áp lực cao liên tục.",
    "context": "Dùng khi chia sẻ về tình trạng căng thẳng kéo dài trong mùa thi. Ví dụ: \"Học liên tục không có thời gian nghỉ ngơi suốt cả tháng qua khiến nhiều bạn dễ rơi vào trạng thái burnout.\"",
    "advice": "Thuật ngữ tâm lý hữu ích giúp học sinh nhận diện sớm dấu hiệu kiệt sức để điều chỉnh lịch sinh hoạt, cân bằng giữa học tập và nghỉ ngơi.",
    "status": "approved"
  },
  {
    "word": "Skip",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Bỏ qua, tạm gác lại để tiết kiệm thời gian",
    "meaning": "Thuật ngữ tiếng Anh quen thuộc trong video và âm nhạc, được Gen Z dùng trong giao tiếp để chỉ việc tạm bỏ qua một câu hỏi quá khó hoặc một chuyện không đáng bận tâm.",
    "context": "Dùng khi trao đổi chiến thuật làm bài thi trắc nghiệm hoặc khuyên bạn bỏ qua chuyện buồn. Ví dụ: \"Gặp câu trắc nghiệm vận dụng cao mất quá nhiều thời gian thì tụi mình nên tạm skip để làm chắc các câu dễ trước rồi quay lại sau.\"",
    "advice": "Từ mượn phổ biến trong đời sống số của giới trẻ; giúp diễn đạt nhanh gọn khi trao đổi bạn bè nhưng tránh dùng trong bài viết tiếng Việt chuẩn.",
    "status": "approved"
  },
  {
    "word": "Flex nhẹ",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Khoe khéo thành tích hoặc niềm vui một cách khiêm tốn",
    "meaning": "Kết hợp từ \"Flex\" (khoe khoang) với phó từ \"nhẹ\", chỉ hành động chia sẻ thành quả học tập hoặc món đồ yêu thích lên mạng xã hội một cách tinh tế, vui vẻ và không gây phản cảm.",
    "context": "Dùng khi đăng bài chia sẻ niềm vui đạt điểm cao hoặc hoàn thành dự án. Ví dụ: \"Hôm nay xin phép flex nhẹ với cả lớp giao diện trang web từ điển Gen Z mà nhóm mình vừa hoàn thiện xong nhé!\"",
    "advice": "Mang sắc thái vui tươi, tự hào chính đáng về thành quả nỗ lực của bản thân; chỉ nên dùng trên mạng xã hội hoặc với bạn bè đồng trang lứa.",
    "status": "approved"
  },
  {
    "word": "Tắt chế độ lo âu",
    "category": "Cụm từ tâm lý hóa",
    "warning_light": "🟢",
    "standard": "Giữ tâm thế bình tĩnh, lạc quan và tin tưởng",
    "meaning": "Chỉ việc chủ động xua tan những suy nghĩ tiêu cực, nỗi sợ hãi trước kỳ thi hoặc thử thách mới để giữ đầu óc minh mẫn và tự tin thể hiện năng lực.",
    "context": "Dùng để động viên bạn bè trước giờ bước vào phòng thi. Ví dụ: \"Kiến thức cơ bản tụi mình đã ôn luyện rất kỹ rồi, giờ thì cùng nhau tắt chế độ lo âu để tự tin làm bài thật tốt nhé!\"",
    "advice": "Thông điệp tâm lý tích cực, giúp học sinh ổn định tinh thần và phát huy tối đa khả năng trong học tập cũng như thi cử.",
    "status": "approved"
  },
  {
    "word": "Chinh phục đỉnh cao",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Nỗ lực vươn tới thành tích xuất sắc nhất",
    "meaning": "Chỉ ý chí quyết tâm vượt qua mọi khó khăn, thử thách trong học tập và nghiên cứu khoa học để giành được những giải thưởng cao quý và khẳng định giá trị bản thân.",
    "context": "Dùng để cổ vũ tinh thần các đội tuyển học sinh giỏi hoặc các dự án sáng tạo. Ví dụ: \"Với sự chuẩn bị bài bản và tinh thần đoàn kết, đội tuyển của trường mình đã sẵn sàng chinh phục đỉnh cao tại cuộc thi năm nay.\"",
    "advice": "Cụm từ chuẩn mực, giàu khí thế và truyền cảm hứng mạnh mẽ; hoàn toàn phù hợp để sử dụng trong mọi văn bản, thuyết trình và bài thi.",
    "status": "approved"
  },
  {
    "word": "Bật chế độ học bá",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Tập trung cao độ, học tập nghiêm túc và hiệu quả",
    "meaning": "Kết hợp động từ công nghệ với từ \"học bá\", chỉ việc tự điều chỉnh tinh thần để bước vào trạng thái chăm chỉ, say mê nghiên cứu kiến thức và giải bài tập với năng suất cao nhất.",
    "context": "Dùng để tự khích lệ bản thân hoặc rủ bạn bè cùng ôn thi nước rút. Ví dụ: \"Chỉ còn một tuần nữa là bước vào kỳ thi học kỳ rồi, cả tổ cùng bật chế độ học bá để chinh phục điểm cao nhé!\"",
    "advice": "Mang năng lượng tích cực, thúc đẩy tinh thần tự giác và thi đua học tập lành mạnh trong môi trường học đường.",
    "status": "approved"
  },
  {
    "word": "Deadline dí",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Áp lực thời hạn nộp bài cận kề",
    "meaning": "Kết hợp từ tiếng Anh \"Deadline\" (hạn chót) với động từ thuần Việt \"dí\", diễn tả cảm giác vội vã, căng thẳng khi thời gian hoàn thành bài tập lớn hoặc dự án sắp hết.",
    "context": "Dùng khi than thở vui vẻ về tiến độ công việc nhóm hoặc bài tập về nhà. Ví dụ: \"Tối nay hạn cuối nộp báo cáo thí nghiệm rồi, cả nhóm đang phải tăng tốc làm bài vì bị deadline dí sát nút.\"",
    "advice": "Khẩu ngữ quen thuộc của học sinh, sinh viên; nhắc nhở các bạn lập kế hoạch học tập sớm để tránh rơi vào tình trạng nước đến chân mới nhảy.",
    "status": "approved"
  },
  {
    "word": "Chill hết nấc",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Thư giãn tối đa, tận hưởng sự bình yên trọn vẹn",
    "meaning": "Kết hợp từ \"Chill\" (thư giãn) với khẩu ngữ \"hết nấc\", diễn tả trạng thái tâm hồn hoàn toàn thả lỏng, thoải mái và dễ chịu sau khi hoàn thành xong các kỳ thi căng thẳng.",
    "context": "Dùng khi chia sẻ khoảnh khắc nghỉ ngơi, giải trí lành mạnh cuối tuần. Ví dụ: \"Thi xong học kỳ rồi, chiều nay ra bờ sông ngồi hóng gió và đọc cuốn sách yêu thích đúng là chill hết nấc luôn.\"",
    "advice": "Khuyến khích học sinh biết cân bằng giữa học tập và nghỉ ngơi để tái tạo năng lượng tích cực cho tinh thần.",
    "status": "approved"
  },
  {
    "word": "Check in",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Ghi lại khoảnh khắc, xác nhận sự có mặt",
    "meaning": "Thuật ngữ tiếng Anh quen thuộc dùng để chỉ hành động chụp ảnh kỷ niệm tại một địa điểm đẹp, một sự kiện trường lớp hoặc điểm danh xác nhận tham gia hoạt động tập thể.",
    "context": "Dùng trong các hoạt động ngoại khóa, lễ hội hoặc sinh hoạt câu lạc bộ. Ví dụ: \"Trước khi bắt đầu buổi tham quan bảo tàng lịch sử, cả lớp cùng tập trung chụp ảnh check in lưu giữ kỷ niệm đẹp nhé!\"",
    "advice": "Thuật ngữ phổ biến trong đời sống hiện đại, lành tính; nên dùng từ \"chụp ảnh kỷ niệm\" hoặc \"điểm danh\" trong văn bản hành chính nhà trường.",
    "status": "approved"
  },
  {
    "word": "Feedback có tâm",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Nhận xét, góp ý chi tiết và mang tính xây dựng",
    "meaning": "Kết hợp từ \"Feedback\" (phản hồi) với cụm từ thuần Việt \"có tâm\", dùng để khen ngợi những lời góp ý chân thành, chỉ ra rõ điểm mạnh và cách khắc phục lỗi sai giúp người khác tiến bộ.",
    "context": "Dùng để cảm ơn sự hỗ trợ của thầy cô, ban giám khảo hoặc bạn bè khi làm dự án. Ví dụ: \"Nhờ những lời feedback có tâm của thầy giáo hướng dẫn mà nhóm mình đã hoàn thiện trang web từ điển mượt mà hơn hẳn.\"",
    "advice": "Đề cao văn hóa góp ý chân thành, mang tính xây dựng và tinh thần cầu thị học hỏi trong môi trường học đường.",
    "status": "approved"
  },
  {
    "word": "Brainstorm",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Thảo luận nhóm để tìm kiếm ý tưởng sáng tạo",
    "meaning": "Thuật ngữ quốc tế chỉ phương pháp cùng nhau suy nghĩ tự do, đóng góp nhiều góc nhìn mới mẻ nhằm tìm ra giải pháp tối ưu cho một bài tập lớn hoặc dự án nghiên cứu.",
    "context": "Dùng trong các buổi họp nhóm lập kế hoạch hoặc chuẩn bị thuyết trình. Ví dụ: \"Chiều nay cả nhóm sẽ ngồi lại thư viện để brainstorm ý tưởng thiết kế giao diện cho sản phẩm dự thi khoa học kỹ thuật.\"",
    "advice": "Thuật ngữ chuyên môn hiện đại, rất hữu ích trong học tập nhóm và nghiên cứu khoa học; có thể dùng tự nhiên trong thuyết trình dự án.",
    "status": "approved"
  },
  {
    "word": "OT (Overtime)",
    "category": "Viết tắt tiếng Anh",
    "warning_light": "🟡",
    "standard": "Làm thêm giờ, học vượt khung thời gian dự kiến",
    "meaning": "Viết tắt của \"Overtime\", được Gen Z dùng hài hước để chỉ việc phải ở lại trường muộn, thức thêm giờ buổi tối để hoàn thành nốt bài tập nhóm hoặc tập luyện văn nghệ.",
    "context": "Dùng khi chia sẻ về sự bận rộn trong các đợt hoạt động phong trào hoặc thi cử. Ví dụ: \"Tuần này chuẩn bị cho hội diễn văn nghệ chào mừng ngày thành lập Đoàn nên đội múa của lớp phải OT đến tận chiều muộn.\"",
    "advice": "Từ viết tắt phổ biến trong môi trường làm việc hiện đại; nhắc nhở học sinh sắp xếp lịch trình khoa học để đảm bảo sức khỏe.",
    "status": "approved"
  },
  {
    "word": "ASAP (As soon as possible)",
    "category": "Viết tắt tiếng Anh",
    "warning_light": "🟡",
    "standard": "Càng sớm càng tốt, khẩn trương ngay lập tức",
    "meaning": "Viết tắt của cụm từ tiếng Anh \"As Soon As Possible\", dùng trong tin nhắn nhóm để nhắc nhở các thành viên nhanh chóng gửi phần bài làm hoặc phản hồi thông tin gấp.",
    "context": "Dùng khi điều phối công việc nhóm sát hạn nộp bài. Ví dụ: \"Mng ơi gửi giúp tớ phần tổng hợp số liệu khảo sát ASAP để tối nay tớ kịp ghép vào bài báo cáo chung nhé!\"",
    "advice": "Thuận tiện trong giao tiếp nhóm nhanh gọn; tuyệt đối không dùng từ viết tắt này khi nhắn tin thưa gửi với thầy cô giáo hay trong bài thi.",
    "status": "approved"
  },
  {
    "word": "Tụt mood ngang",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Đột ngột mất hứng, hụt hẫng không báo trước",
    "meaning": "Biến thể nhấn mạnh của cụm \"tụt mood\", kết hợp thêm phó từ \"ngang\" đặc trưng của Gen Z để diễn tả cảm xúc đang vui vẻ bỗng dưng chùng xuống ngay lập tức vì sự cố bất ngờ.",
    "context": "Dùng khi kể lại những khoảnh khắc hụt hẫng nhẹ nhàng với bạn bè. Ví dụ: \"Đang háo hức chuẩn bị đi đá bóng thì trời đổ mưa rào làm cả đội tụt mood ngang luôn á.\"",
    "advice": "Khẩu ngữ mạng pha trộn Anh - Việt giữa bạn bè đồng trang lứa; không sử dụng trong bài làm văn hay báo cáo học thuật.",
    "status": "approved"
  },
  {
    "word": "Hết cứu nổi",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🔴",
    "standard": "Bó tay toàn tập, không thể sửa chữa được nữa",
    "meaning": "Biến thể nhấn mạnh của cụm \"hết cứu\", dùng để trêu chọc vui vẻ những pha xử lý ngớ ngẩn, thói quen hay quên hoặc tình huống hài hước khó đỡ của bạn bè.",
    "context": "Dùng để trêu đùa thân mật trong nhóm bạn thân. Ví dụ: \"Học thuộc lòng công thức suốt cả buổi sáng mà bước vào phòng thi lại quên sạch, ca này đúng là hết cứu nổi rồi.\"",
    "advice": "Sắc thái suồng sã, mang tính trêu đùa giữa bạn bè thân thiết; tuyệt đối nghiêm cấm dùng với thầy cô, người lớn tuổi hoặc trong bài thi.",
    "status": "approved"
  },
  {
    "word": "Flexing nhẹ",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Chia sẻ thành tích một cách tinh tế, khiêm tốn",
    "meaning": "Dạng tiếp diễn kết hợp phó từ \"nhẹ\" của từ \"Flex\", chỉ việc đăng tải niềm vui đạt điểm cao hoặc thành quả sáng tạo lên mạng xã hội với thái độ vui vẻ, truyền cảm hứng.",
    "context": "Dùng khi chia sẻ kết quả học tập tốt với bạn bè. Ví dụ: \"Sau bao ngày nỗ lực ôn luyện, hôm nay xin phép flexing nhẹ bảng điểm tổng kết học kỳ đạt loại Giỏi với cả nhà nhé!\"",
    "advice": "Mang sắc thái tự hào chính đáng về thành quả nỗ lực của bản thân; chỉ nên dùng trên mạng xã hội hoặc với bạn bè đồng trang lứa.",
    "status": "approved"
  },
  {
    "word": "Bật chế độ phòng thi",
    "category": "Cụm từ học đường",
    "warning_light": "🟢",
    "standard": "Tập trung cao độ, nghiêm túc tuyệt đối như lúc thi",
    "meaning": "Chỉ việc tự rèn luyện tính kỷ luật khi tự học ở nhà bằng cách bấm giờ nghiêm ngặt, không sử dụng điện thoại hay tài liệu để làm quen với áp lực phòng thi thật.",
    "context": "Dùng khi chia sẻ bí quyết luyện đề hiệu quả trước kỳ thi lớn. Ví dụ: \"Mỗi tối giải đề thi thử, tụi mình đều bật chế độ phòng thi nghiêm túc trong 90 phút để rèn kỹ năng phân bổ thời gian.\"",
    "advice": "Phương pháp học tập khoa học, đề cao tính tự giác và kỷ luật cá nhân; khuyến khích áp dụng rộng rãi trong môi trường học đường.",
    "status": "approved"
  },
  {
    "word": "Vượt mức cho phép",
    "category": "Ngữ cảnh thịnh hành",
    "warning_light": "🟡",
    "standard": "Vượt quá giới hạn bình thường, quá mức quy định",
    "meaning": "Cụm từ dùng để cảm thán trước một khối lượng bài tập quá lớn, một sự việc diễn ra ngoài tầm kiểm soát hoặc một hành động trêu đùa hơi quá trớn của bạn bè.",
    "context": "Dùng khi nhận xét về khối lượng kiến thức ôn tập hoặc nhắc nhở bạn bè giữ chừng mực. Ví dụ: \"Tuần này lịch kiểm tra dồn dập cả sáu môn học làm áp lực bài vở tăng vượt mức cho phép luôn mng ơi!\"",
    "advice": "Giúp học sinh bày tỏ cảm xúc rõ ràng và ý thức được giới hạn chừng mực trong hành vi giao tiếp hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Cày xuyên màn đêm",
    "category": "Từ lóng học đường",
    "warning_light": "🟡",
    "standard": "Thức khuya miệt mài ôn bài hoặc hoàn thành dự án",
    "meaning": "Cách nói phóng đại chỉ sự quyết tâm thức muộn để giải quyết trọn vẹn tập đề cương khó hoặc hoàn thiện sản phẩm dự án trước ngày báo cáo.",
    "context": "Dùng khi chia sẻ quá trình nỗ lực vượt khó cùng bạn bè. Ví dụ: \"Nhờ tinh thần đồng lòng cày xuyên màn đêm mà cả nhóm đã kịp hoàn thành bản thuyết trình chỉn chu trước giờ G.\"",
    "advice": "Tôn vinh sự cần cù và tinh thần trách nhiệm; nhắc nhở học sinh chú ý giữ gìn sức khỏe, không lạm dụng thức khuya kéo dài.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót ý chí",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Củng cố quyết tâm, sẵn sàng chinh phục thử thách",
    "meaning": "Chỉ hành động tự động viên bản thân giữ vững bản lĩnh, không nản lòng trước những bài toán khó hay kỳ thi cam go để vươn tới kết quả tốt đẹp nhất.",
    "context": "Dùng để cổ vũ tinh thần tập thể lớp trước các đợt thi đua học tập. Ví dụ: \"Dù đề thi học sinh giỏi có nhiều câu hỏi phân loại cao, cả đội tuyển vẫn cùng nhau lên dây cót ý chí để làm bài hết khả năng.\"",
    "advice": "Cụm từ chuẩn mực, giàu năng lượng tích cực và tính giáo dục; hoàn toàn phù hợp để dùng trong mọi ngữ cảnh giao tiếp và bài thi.",
    "status": "approved"
  },
  {
    "word": "Bật chế độ turbo",
    "category": "Từ mượn công nghệ",
    "warning_light": "🟢",
    "standard": "Tăng tốc tối đa, làm việc với hiệu suất cao nhất",
    "meaning": "Mượn chế độ tăng áp công suất của động cơ xe để chỉ trạng thái tập trung toàn lực, đẩy nhanh tốc độ giải bài tập hoặc hoàn thành dự án trong chặng nước rút.",
    "context": "Dùng để cổ vũ tinh thần cả nhóm khi sắp đến hạn nộp bài. Ví dụ: \"Chỉ còn hai tiếng nữa là hết hạn nộp bài dự thi trực tuyến rồi, cả tổ bật chế độ turbo hoàn thiện nốt phần kết luận nhé!\"",
    "advice": "Ngôn ngữ giàu hình ảnh công nghệ, tạo khí thế khẩn trương và tích cực; phù hợp dùng trong sinh hoạt nhóm học tập.",
    "status": "approved"
  },
  {
    "word": "Cày cuốc ngày đêm",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Học tập, ôn luyện miệt mài không ngừng nghỉ",
    "meaning": "Cách nói phóng đại chỉ sự kiên trì dành phần lớn thời gian trong ngày để giải đề cương, luyện kỹ năng hoặc chuẩn bị cho các kỳ thi quan trọng.",
    "context": "Dùng khi chia sẻ quá trình nỗ lực ôn thi của bản thân hoặc khen ngợi bạn bè. Ví dụ: \"Nhờ kiên trì cày cuốc ngày đêm suốt cả tháng qua nên cậu ấy đã tự tin bước vào kỳ thi học sinh giỏi cấp thành phố.\"",
    "advice": "Tôn vinh tinh thần hiếu học và ý chí vượt khó; đồng thời nhắc nhở học sinh phân bổ thời gian nghỉ ngơi khoa học để bảo vệ sức khỏe.",
    "status": "approved"
  },
  {
    "word": "Deadline ngập đầu",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Quá nhiều bài tập và nhiệm vụ dồn dập cùng lúc",
    "meaning": "Kết hợp từ \"Deadline\" (hạn chót) với thành ngữ \"ngập đầu\", diễn tả cảm giác choáng ngợp khi có quá nhiều bài tập nhóm, bài kiểm tra đến hạn nộp trong cùng một tuần.",
    "context": "Dùng khi than thở nhẹ nhàng về lịch trình bận rộn với bạn bè. Ví dụ: \"Tuần này vừa phải nộp báo cáo thí nghiệm vừa chuẩn bị thuyết trình môn Sử làm tớ bị deadline ngập đầu luôn á.\"",
    "advice": "Khẩu ngữ quen thuộc của học sinh, sinh viên; nhắc nhở các bạn lập kế hoạch quản lý thời gian sớm để tránh bị dồn ứ công việc.",
    "status": "approved"
  },
  {
    "word": "Fix lỗi",
    "category": "Từ mượn công nghệ",
    "warning_light": "🟢",
    "standard": "Sửa chữa sai sót, khắc phục điểm chưa hoàn thiện",
    "meaning": "Kết hợp động từ tiếng Anh \"Fix\" (sửa) với tiếng Việt, dùng để chỉ hành động chỉnh sửa lỗi sai trong bài tập, lỗi chính tả văn bản hoặc lỗi kỹ thuật trên phần mềm.",
    "context": "Dùng khi trao đổi công việc nhóm hoặc làm dự án tin học. Ví dụ: \"Sau khi nhận góp ý của cô giáo, cả nhóm đã cùng nhau ngồi lại để fix lỗi hiển thị trên giao diện trang web từ điển.\"",
    "advice": "Thuật ngữ công nghệ phổ biến, ngắn gọn; nên dùng từ \"khắc phục sai sót\" hoặc \"chỉnh sửa lỗi\" khi viết báo cáo chính thức.",
    "status": "approved"
  },
  {
    "word": "Gánh còng vai",
    "category": "Từ ghép sáng tạo",
    "warning_light": "🟡",
    "standard": "Đảm nhận phần việc nặng nhọc nhất cho tập thể",
    "meaning": "Biến thể gần gũi của \"gánh còng lưng\", chỉ việc một thành viên có trách nhiệm cao đã nỗ lực gánh vác phần lớn công việc khó khăn để giúp cả nhóm hoàn thành mục tiêu.",
    "context": "Dùng để ghi nhận công sức của bạn nhóm trưởng hoặc tự trào phúng vui vẻ. Ví dụ: \"Phần tổng hợp số liệu khảo sát phức tạp nhất đều do bạn lớp phó học tập gánh còng vai cho cả tổ.\"",
    "advice": "Đề cao tinh thần trách nhiệm của cá nhân nòng cốt, đồng thời nhắc nhở tập thể cần chia sẻ công việc công bằng, đoàn kết.",
    "status": "approved"
  },
  {
    "word": "Hết pin toàn tập",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🟡",
    "standard": "Kiệt sức hoàn toàn, không còn chút năng lượng nào",
    "meaning": "Biến thể nhấn mạnh của \"hết pin\", diễn tả trạng thái mệt mỏi rã rời cả về thể chất lẫn tinh thần sau một ngày dài học tập và hoạt động liên tục.",
    "context": "Dùng khi chia sẻ cảm giác mệt mỏi vào cuối buổi học hoặc sau kỳ thi. Ví dụ: \"Vừa hoàn thành xong ba môn thi liên tiếp trong một buổi sáng làm tớ hết pin toàn tập luôn rồi mng ơi.\"",
    "advice": "Giúp học sinh nhận diện kịp thời trạng thái kiệt sức để nghỉ ngơi, ăn uống đầy đủ và phục hồi năng lượng tích cực.",
    "status": "approved"
  },
  {
    "word": "Layout",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Bố cục trình bày, thiết kế giao diện sản phẩm",
    "meaning": "Thuật ngữ thiết kế được Gen Z dùng phổ biến để chỉ cách sắp xếp hình ảnh, chữ viết và màu sắc trên trang trình chiếu (slide), áp phích hoặc trang web.",
    "context": "Dùng khi thảo luận nhóm làm bài thuyết trình hoặc thiết kế sản phẩm sáng tạo. Ví dụ: \"Phần layout của bài thuyết trình hôm nay được sắp xếp rất khoa học, rõ ràng và dễ theo dõi.\"",
    "advice": "Thuật ngữ chuyên môn hiện đại, văn minh; hoàn toàn có thể sử dụng tự nhiên trong thuyết trình dự án và học tập tin học.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót năng lượng",
    "category": "Cụm từ tâm lý hóa",
    "warning_light": "🟢",
    "standard": "Tái tạo sự hứng khởi, chuẩn bị tinh thần tươi mới",
    "meaning": "Chỉ hành động tự động viên bản thân, nghỉ ngơi hợp lý và nạp lại sự lạc quan để sẵn sàng bắt đầu một tuần học tập hoặc một thử thách mới đầy hiệu quả.",
    "context": "Dùng để cổ vũ tinh thần cả lớp vào sáng thứ Hai đầu tuần. Ví dụ: \"Cuối tuần đã nghỉ ngơi thư giãn đầy đủ rồi, sáng nay cả lớp cùng lên dây cót năng lượng cho tuần học mới nhé!\"",
    "advice": "Mang thông điệp tích cực, khuyến khích học sinh duy trì thói quen sinh hoạt điều độ và tinh thần lạc quan trong học đường.",
    "status": "approved"
  },
  {
    "word": "Mất dấu vết",
    "category": "Từ lóng đời sống",
    "warning_light": "🟡",
    "standard": "Vắng mặt hoàn toàn, không để lại thông tin phản hồi",
    "meaning": "Cách nói phóng đại hài hước chỉ việc một thành viên đột ngột im lặng trên nhóm chat hoặc chưa thấy nộp bài đúng hẹn khiến cả nhóm phải tìm kiếm.",
    "context": "Dùng khi trêu đùa nhẹ nhàng hoặc nhắc nhở bạn bè trong nhóm học tập. Ví dụ: \"Từ lúc nhận phần việc thiết kế bìa đến giờ vẫn chưa thấy cậu ấy phản hồi, cứ như bị mất dấu vết luôn vậy.\"",
    "advice": "Khẩu ngữ đời thường vui vẻ giữa bạn bè đồng lứa; nên dùng cách diễn đạt lịch sự hơn khi trao đổi công việc nghiêm túc.",
    "status": "approved"
  },
  {
    "word": "Nói có đầu có cuối",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Trình bày rành mạch, đủ ý và tôn trọng người nghe",
    "meaning": "Nhắc nhở tác phong giao tiếp chuẩn mực, diễn đạt vấn đề theo trình tự rõ ràng, có mở đầu và kết thúc lịch sự thay vì nói cộc lốc, thiếu chủ ngữ.",
    "context": "Dùng khi rèn luyện kỹ năng thuyết trình hoặc giao tiếp hằng ngày. Ví dụ: \"Khi phát biểu ý kiến xây dựng bài trước lớp, tụi mình cần chú ý diễn đạt lưu loát và nói có đầu có cuối.\"",
    "advice": "Chuẩn mực giao tiếp sư phạm quan trọng, góp phần giữ gìn sự trong sáng và nét đẹp văn hóa ứng xử của tiếng Việt.",
    "status": "approved"
  },
  {
    "word": "On point",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Chính xác tuyệt đối, đúng trọng tâm vấn đề",
    "meaning": "Thuật ngữ tiếng Anh được Gen Z dùng để khen ngợi một câu trả lời ngắn gọn nhưng trúng đích, một lập luận sắc bén hoặc một phong cách trình bày chuẩn xác.",
    "context": "Dùng khi nhận xét câu trả lời trên lớp hoặc phần phản biện dự án. Ví dụ: \"Câu trả lời phản biện của bạn nhóm trưởng trước câu hỏi khó của ban giám khảo phải nói là cực kỳ on point!\"",
    "advice": "Từ mượn hiện đại mang sắc thái khen ngợi tích cực; dùng tốt trong giao tiếp bạn bè nhưng nên thay bằng \"chính xác, đúng trọng tâm\" trong bài thi.",
    "status": "approved"
  },
  {
    "word": "Review có tâm",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Đánh giá chi tiết, khách quan và hữu ích",
    "meaning": "Kết hợp từ \"Review\" (đánh giá) với cụm từ thuần Việt \"có tâm\", chỉ việc chia sẻ cảm nhận chân thực, kỹ lưỡng về một cuốn sách hay, một ứng dụng học tập hoặc tài liệu bổ ích.",
    "context": "Dùng khi giới thiệu tài liệu ôn tập hoặc sách hay cho bạn bè. Ví dụ: \"Nhờ bài review có tâm của cậu trên diễn đàn trường mà tớ đã tìm được bộ sách luyện đề rất phù hợp với năng lực.\"",
    "advice": "Khuyến khích tinh thần chia sẻ tri thức chân thành, khách quan và hữu ích trong cộng đồng học sinh.",
    "status": "approved"
  },
  {
    "word": "Tắt chế độ trì hoãn",
    "category": "Cụm từ học đường",
    "warning_light": "🟢",
    "standard": "Chấm dứt sự chần chừ, bắt tay hành động ngay",
    "meaning": "Chỉ việc tự kỷ luật bản thân, gạt bỏ thói quen \"để mai tính\" để lập tức ngồi vào bàn học và giải quyết các nhiệm vụ học tập đúng kế hoạch.",
    "context": "Dùng để tự khích lệ bản thân hoặc nhắc nhở bạn bè cùng tiến bộ. Ví dụ: \"Đề cương ôn tập đã phát từ đầu tuần rồi, hôm nay tụi mình quyết tâm tắt chế độ trì hoãn để bắt đầu ôn luyện ngay nhé!\"",
    "advice": "Thông điệp giáo dục thiết thực, giúp học sinh hình thành thói quen quản lý thời gian hiệu quả và tinh thần tự giác cao.",
    "status": "approved"
  },
  {
    "word": "Tụt năng lượng",
    "category": "Từ thuần Việt biến nghĩa",
    "warning_light": "🟡",
    "standard": "Mệt mỏi, giảm sút sự hào hứng và tập trung",
    "meaning": "Chỉ trạng thái cơ thể và tinh thần bị chùng xuống, thiếu sự sôi nổi sau nhiều giờ học tập căng thẳng hoặc khi gặp chuyện chưa như ý.",
    "context": "Dùng khi chia sẻ tâm trạng với bạn bè hoặc xin phép nghỉ giải lao ngắn. Ví dụ: \"Ngồi giải toán liên tục suốt hai tiếng đồng hồ làm tớ hơi tụt năng lượng, mình nghỉ ngơi 10 phút rồi học tiếp nhé.\"",
    "advice": "Giúp học sinh lắng nghe trạng thái sức khỏe tinh thần của bản thân để điều chỉnh nhịp độ học tập hợp lý.",
    "status": "approved"
  },
  {
    "word": "Update thông tin",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Cập nhật dữ liệu, nắm bắt diễn biến mới nhất",
    "meaning": "Kết hợp động từ tiếng Anh \"Update\" (cập nhật) với tiếng Việt, chỉ hành động bổ sung kiến thức mới, thông báo lịch học hoặc dữ liệu mới vào hệ thống.",
    "context": "Dùng trong sinh hoạt lớp học hoặc quản lý dự án nhóm. Ví dụ: \"Ban cán sự lớp vừa update thông tin mới nhất về lịch thi học kỳ lên nhóm chung, mng nhớ vào xem kỹ nhé!\"",
    "advice": "Thuật ngữ công nghệ thông dụng, lành tính; nên dùng hoàn toàn bằng tiếng Việt (\"cập nhật thông tin\") trong văn bản hành chính nhà trường.",
    "status": "approved"
  },
  {
    "word": "Bật chế độ chiến đấu",
    "category": "Từ mượn thuật ngữ game",
    "warning_light": "🟡",
    "standard": "Tập trung cao độ, quyết tâm vượt qua thử thách",
    "meaning": "Mượn khái niệm trong trò chơi điện tử để chỉ việc xốc lại tinh thần, gạt bỏ mọi sự xao nhãng nhằm dồn toàn bộ năng lượng chinh phục kỳ thi hoặc dự án lớn.",
    "context": "Dùng để cổ vũ tinh thần cả nhóm trước giờ thi hoặc bảo vệ dự án. Ví dụ: \"Đã đến tuần thi cuối kỳ rồi, cả lớp cùng bật chế độ chiến đấu để hoàn thành mục tiêu đạt điểm cao nhé!\"",
    "advice": "Ngôn ngữ giàu khí thế, thúc đẩy tinh thần tự giác và quyết tâm vượt khó của học sinh trong học tập.",
    "status": "approved"
  },
  {
    "word": "Cày cuốc kiến thức",
    "category": "Từ lóng học đường",
    "warning_light": "🟢",
    "standard": "Chăm chỉ tích lũy, ôn luyện bài vở mỗi ngày",
    "meaning": "Chỉ quá trình kiên trì đọc sách, làm bài tập và hệ thống hóa kiến thức từng chút một để xây dựng nền tảng học tập vững chắc.",
    "context": "Dùng khi chia sẻ kinh nghiệm học tập hoặc động viên bạn bè cùng tiến bộ. Ví dụ: \"Nhờ thói quen chăm chỉ cày cuốc kiến thức đều đặn mỗi tối nên cậu ấy luôn tự tin trước mọi bài kiểm tra.\"",
    "advice": "Tôn vinh đức tính cần cù, hiếu học và tinh thần tự giác trau dồi tri thức của học sinh trong nhà trường.",
    "status": "approved"
  },
  {
    "word": "Chốt hạ ý tưởng",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Thống nhất phương án sáng tạo cuối cùng",
    "meaning": "Chỉ hành động lựa chọn giải pháp tối ưu nhất sau khi cả nhóm đã cùng nhau thảo luận, phân tích ưu nhược điểm của nhiều đề xuất khác nhau.",
    "context": "Dùng trong các buổi họp nhóm lên kế hoạch hoạt động hoặc làm dự án khoa học. Ví dụ: \"Sau hơn một tiếng thảo luận sôi nổi, cả nhóm đã chốt hạ ý tưởng xây dựng trang web từ điển ngôn ngữ Gen Z.\"",
    "advice": "Rèn luyện kỹ năng làm việc nhóm khoa học, biết lắng nghe và đưa ra quyết định thống nhất, hiệu quả.",
    "status": "approved"
  },
  {
    "word": "Deadline rượt",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Áp lực thời gian hoàn thành công việc sát nút",
    "meaning": "Biến thể gần gũi của \"deadline dí\", diễn tả trạng thái vội vã, khẩn trương chạy đua với thời gian khi hạn nộp bài tập hoặc báo cáo đã đến rất gần.",
    "context": "Dùng khi than thở nhẹ nhàng về lịch trình bận rộn trong nhóm học tập. Ví dụ: \"Còn đúng hai tiếng nữa là khóa cổng nộp bài trực tuyến rồi, cả tổ đang phải tăng tốc vì bị deadline rượt sát nút.\"",
    "advice": "Khẩu ngữ quen thuộc của học sinh, sinh viên; nhắc nhở các bạn lập kế hoạch học tập sớm để tránh bị dồn việc phút chót.",
    "status": "approved"
  },
  {
    "word": "Đánh thức năng lực",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Khám phá và phát huy thế mạnh tiềm ẩn của bản thân",
    "meaning": "Chỉ quá trình rèn luyện, trải nghiệm thực tế giúp mỗi học sinh nhận ra khả năng tư duy, sáng tạo hoặc năng khiếu đặc biệt của chính mình.",
    "context": "Dùng trong các buổi tọa đàm hướng nghiệp hoặc động viên bạn bè tham gia phong trào. Ví dụ: \"Những sân chơi sáng tạo khoa học kỹ thuật là cơ hội tuyệt vời giúp đánh thức năng lực tiềm ẩn của học sinh.\"",
    "advice": "Cụm từ chuẩn mực, giàu tính giáo dục; hoàn toàn phù hợp để dùng khi giao tiếp với thầy cô và trong bài văn nghị luận.",
    "status": "approved"
  },
  {
    "word": "Gánh vác công việc",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Chủ động nhận trách nhiệm và hoàn thành nhiệm vụ",
    "meaning": "Chỉ tinh thần trách nhiệm cao, sẵn sàng chia sẻ phần việc khó khăn cùng tập thể để đảm bảo tiến độ và chất lượng chung của cả nhóm.",
    "context": "Dùng để khen ngợi tinh thần hợp tác tích cực của các thành viên trong lớp. Ví dụ: \"Nhờ mọi người đều chủ động gánh vác công việc theo đúng phân công nên dự án của tổ mình hoàn thành vượt tiến độ.\"",
    "advice": "Đề cao tinh thần đoàn kết, ý thức trách nhiệm cá nhân đối với tập thể trong môi trường học đường.",
    "status": "approved"
  },
  {
    "word": "Hết sạch pin",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🟡",
    "standard": "Mệt mỏi rã rời, cần được nghỉ ngơi phục hồi",
    "meaning": "Biến thể nhấn mạnh của \"hết pin\", diễn tả trạng thái cơ thể và trí óc đã cạn kiệt năng lượng sau một ngày học tập, thi cử hoặc hoạt động ngoại khóa liên tục.",
    "context": "Dùng khi chia sẻ trạng thái mệt mỏi với bạn bè vào cuối buổi học. Ví dụ: \"Vừa trải qua hai ca thi liên tiếp lại tham gia cổ vũ bóng đá cả buổi chiều làm tớ hết sạch pin luôn rồi.\"",
    "advice": "Giúp học sinh lắng nghe tín hiệu sức khỏe của bản thân để nghỉ ngơi, ăn uống điều độ và tái tạo năng lượng.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót kỷ luật",
    "category": "Cụm từ học đường",
    "warning_light": "🟢",
    "standard": "Tự giác tuân thủ nề nếp và kế hoạch học tập",
    "meaning": "Chỉ hành động tự nhắc nhở bản thân giữ vững thói quen sinh hoạt điều độ, học tập đúng giờ và thực hiện nghiêm túc các mục tiêu đã đề ra.",
    "context": "Dùng để tự khích lệ bản thân hoặc động viên nhóm học tập trước mùa thi. Ví dụ: \"Để không bị chậm tiến độ ôn tập, ngay từ đầu tuần tụi mình đã cùng nhau lên dây cót kỷ luật cho cả nhóm.\"",
    "advice": "Khuyến khích tinh thần tự chủ, ý thức kỷ luật và tác phong học tập khoa học, nghiêm túc của học sinh.",
    "status": "approved"
  },
  {
    "word": "Mất sóng thông tin",
    "category": "Từ lóng công nghệ",
    "warning_light": "🟡",
    "standard": "Chưa kịp cập nhật diễn biến hoặc thông báo mới",
    "meaning": "Mượn hiện tượng thiết bị mất tín hiệu để chỉ việc một người tạm thời chưa nắm bắt được tin tức mới nhất của lớp học hoặc xã hội do bận việc riêng.",
    "context": "Dùng khi hỏi thăm bạn bè hoặc cập nhật lại lịch trình chung. Ví dụ: \"Hôm qua bận ôn thi nên tớ hơi bị mất sóng thông tin về lịch tập văn nghệ của lớp, cậu nhắn lại giúp tớ nhé!\"",
    "advice": "Cách diễn đạt hóm hỉnh trong giao tiếp bạn bè; nên dùng câu văn chuẩn mực hơn khi trao đổi thông tin với giáo viên.",
    "status": "approved"
  },
  {
    "word": "Nói có đầu có đuôi rõ ràng",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟢",
    "standard": "Trình bày mạch lạc, lễ phép và đầy đủ chủ ngữ vị ngữ",
    "meaning": "Nhắc nhở tác phong giao tiếp chuẩn mực, diễn đạt vấn đề theo trình tự logic, có lời chào hỏi và kết thúc lịch sự để thể hiện sự tôn trọng người nghe.",
    "context": "Dùng khi rèn luyện kỹ năng giao tiếp và trình bày ý kiến trước tập thể. Ví dụ: \"Khi gửi tin nhắn hỏi bài thầy cô, học sinh tụi mình luôn phải thưa gửi lễ phép và nói có đầu có đuôi rõ ràng.\"",
    "advice": "Chuẩn mực giao tiếp sư phạm thiết yếu, góp phần giữ gìn sự trong sáng và nét đẹp văn hóa ứng xử của tiếng Việt.",
    "status": "approved"
  },
  {
    "word": "Multitask",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟡",
    "standard": "Làm nhiều việc cùng một lúc",
    "meaning": "Thuật ngữ công nghệ chỉ khả năng xử lý đồng thời nhiều nhiệm vụ khác nhau (như vừa nghe giảng vừa ghi chép tóm tắt ý chính hoặc làm nhiều bài tập).",
    "context": "Dùng khi chia sẻ về thói quen học tập hoặc sự bận rộn trong công việc nhóm. Ví dụ: \"Hôm nay vừa phải tổng hợp số liệu vừa chỉnh sửa giao diện trang web nên tớ phải multitask hết công suất.\"",
    "advice": "Từ mượn phổ biến trong đời sống số; nhắc nhở học sinh tập trung từng việc một khi học kiến thức khó để đạt hiệu quả cao nhất.",
    "status": "approved"
  },
  {
    "word": "Note lại",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Ghi chú, lưu giữ lại những ý chính quan trọng",
    "meaning": "Kết hợp động từ tiếng Anh \"Note\" (ghi chép) với tiếng Việt, chỉ hành động ghi nhanh những công thức, lưu ý của thầy cô hoặc lịch hẹn quan trọng vào sổ tay để tránh quên.",
    "context": "Dùng trong học tập trên lớp hoặc thảo luận nhóm dự án. Ví dụ: \"Những lưu ý quan trọng thầy giáo vừa nhấn mạnh cho kỳ thi sắp tới, các bạn nhớ note lại cẩn thận vào vở nhé!\"",
    "advice": "Thói quen học tập tích cực, khoa học; nên dùng từ thuần Việt \"ghi chú lại\" khi viết trong bài kiểm tra hay văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Tắt chế độ tự ti",
    "category": "Cụm từ tâm lý hóa",
    "warning_light": "🟢",
    "standard": "Xua tan sự rụt rè, mạnh dạn khẳng định bản thân",
    "meaning": "Chỉ việc chủ động vượt qua nỗi sợ hãi, sự e dè trước đám đông để tự tin phát biểu ý kiến, tham gia hoạt động tập thể và thể hiện năng lực cá nhân.",
    "context": "Dùng để động viên bạn bè tự tin tham gia các cuộc thi hoặc phát biểu trên lớp. Ví dụ: \"Cậu có ý tưởng rất sáng tạo nên hãy tắt chế độ tự ti và mạnh dạn trình bày trước cả lớp nhé!\"",
    "advice": "Thông điệp tâm lý tích cực, giúp học sinh xây dựng sự tự tin và bản lĩnh giao tiếp trong môi trường học đường.",
    "status": "approved"
  },
  {
    "word": "Tụt mood nhẹ",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Hơi mất hứng, thoáng chút hụt hẫng",
    "meaning": "Biến thể nhẹ nhàng của \"tụt mood\", diễn tả cảm giác hơi tiếc nuối hoặc giảm bớt sự hào hứng ban đầu khi gặp một sự cố nhỏ không như mong đợi.",
    "context": "Dùng khi chia sẻ cảm xúc đời thường với bạn bè. Ví dụ: \"Bài kiểm tra bị thiếu mất 0,25 điểm để đạt điểm tròn làm tớ hơi tụt mood nhẹ một chút nhưng sẽ cố gắng hơn ở lần sau.\"",
    "advice": "Khẩu ngữ mạng pha trộn Anh - Việt giữa bạn bè đồng trang lứa; không sử dụng trong bài làm văn hay báo cáo học thuật.",
    "status": "approved"
  },
  {
    "word": "Vibe học đường",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Bầu không khí tươi vui, năng động của tuổi học trò",
    "meaning": "Kết hợp từ \"Vibe\" (không khí/cảm xúc) với tiếng Việt, chỉ nguồn năng lượng trẻ trung, hồn nhiên, gắn liền với tình bạn trong sáng và những kỷ niệm đẹp dưới mái trường.",
    "context": "Dùng khi chia sẻ cảm xúc về các hoạt động phong trào, lễ hội của trường lớp. Ví dụ: \"Những buổi tập văn nghệ và trang trí trại truyền thống luôn mang lại nguồn vibe học đường tràn đầy sức trẻ và kỷ niệm.\"",
    "advice": "Cụm từ giàu cảm xúc tích cực, ngợi ca nét đẹp tuổi học trò; phù hợp dùng trong truyền thông học đường nhưng tránh đưa vào bài thi viết.",
    "status": "approved"
  },
  {
    "word": "Slay toàn tập",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Xuất sắc, tự tin và tỏa sáng trọn vẹn",
    "meaning": "Biến thể nhấn mạnh của từ mượn tiếng Anh \"Slay\", dùng để khen ngợi một màn trình diễn, bài thuyết trình hoặc phong thái tự tin, bản lĩnh vượt trội từ đầu đến cuối.",
    "context": "Dùng để tán thưởng màn thể hiện xuất sắc của bạn bè trong các cuộc thi hoặc giờ thuyết trình. Ví dụ: \"Phần trả lời phản biện lưu loát và đầy tự tin của nhóm mình trước ban giám khảo hôm nay phải gọi là slay toàn tập!\"",
    "advice": "Từ lóng hiện đại mang năng lượng tích cực, cổ vũ sự tự tin của học sinh; chỉ nên dùng trong giao tiếp bạn bè, tránh đưa vào bài thi Ngữ văn.",
    "status": "approved"
  },
  {
    "word": "Cày cuốc thâu đêm suốt sáng",
    "category": "Từ ghép sáng tạo nâng cao",
    "warning_light": "🟡",
    "standard": "Học tập, làm việc liên tục không nghỉ ngơi",
    "meaning": "Cách nói phóng đại chỉ sự nỗ lực miệt mài, thức suốt đêm để ôn thi nước rút, giải đề hoặc hoàn thiện sản phẩm dự án trước ngày báo cáo.",
    "context": "Dùng khi chia sẻ quá trình nỗ lực vượt khó cùng bạn bè. Ví dụ: \"Để kịp tiến độ nộp bài nghiên cứu khoa học cấp thành phố, cả nhóm đã phải cày cuốc thâu đêm suốt sáng suốt mấy ngày liền.\"",
    "advice": "Tôn vinh tinh thần trách nhiệm cao; đồng thời nhắc nhở học sinh phân bổ thời gian nghỉ ngơi hợp lý để bảo vệ sức khỏe thể chất và tinh thần.",
    "status": "approved"
  },
  {
    "word": "Deadline dí sát nút",
    "category": "Từ mượn kết hợp nâng cao",
    "warning_light": "🟡",
    "standard": "Thời hạn nộp bài đã đến cực kỳ gấp gáp",
    "meaning": "Biến thể nhấn mạnh của \"deadline dí\", diễn tả trạng thái khẩn trương cao độ khi chỉ còn rất ít thời gian là hết hạn nộp bài tập lớn hoặc dự án nhóm.",
    "context": "Dùng khi nhắc nhở các thành viên trong nhóm tăng tốc hoàn thiện công việc. Ví dụ: \"Chỉ còn đúng một tiếng nữa là khóa cổng nộp bài trực tuyến rồi, cả tổ đang bị deadline dí sát nút nên tập trung tối đa nhé!\"",
    "advice": "Khẩu ngữ quen thuộc của thế hệ số; nhắc nhở học sinh hình thành thói quen lập kế hoạch học tập sớm để tránh bị dồn ứ bài vở phút chót.",
    "status": "approved"
  },
  {
    "word": "Check var uy tín",
    "category": "Từ mượn nâng cao",
    "warning_light": "🟡",
    "standard": "Kiểm chứng thông tin từ nguồn chính thống, đáng tin cậy",
    "meaning": "Kết hợp thuật ngữ \"Check var\" với tính từ \"uy tín\", chỉ hành động đối chiếu thông tin với các văn bản chính thức của nhà trường hoặc cơ quan chức năng để đảm bảo độ chính xác tuyệt đối.",
    "context": "Dùng khi xác minh thông tin học tập, lịch thi hoặc quy chế tuyển sinh. Ví dụ: \"Trước khi chia sẻ lịch thi mới lên nhóm lớp, bạn bí thư đã lên cổng thông tin của trường để check var uy tín rồi mới thông báo.\"",
    "advice": "Khuyến khích tư duy tỉnh táo, thói quen kiểm chứng nguồn tin khoa học trên không gian số; nên thay bằng \"xác minh chính thức\" trong văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Tắt chế độ ngủ đông",
    "category": "Từ mượn ẩn dụ",
    "warning_light": "🟢",
    "standard": "Chấm dứt sự trì trệ, bắt tay ngay vào học tập",
    "meaning": "Mượn tập tính của động vật để chỉ việc tự xốc lại tinh thần sau kỳ nghỉ dài hoặc giai đoạn lười biếng, nhanh chóng lấy lại nhịp độ học tập nghiêm túc và năng động.",
    "context": "Dùng để tự khích lệ bản thân hoặc khuấy động tinh thần lớp sau kỳ nghỉ lễ. Ví dụ: \"Kỳ nghỉ lễ đã kết thúc rồi, sáng nay cả lớp cùng tắt chế độ ngủ đông để bắt nhịp ngay vào guồng quay ôn thi cuối kỳ nhé!\"",
    "advice": "Ngôn ngữ giàu hình ảnh, vui tươi và mang tính tự giác cao; phù hợp dùng để động viên tinh thần tập thể trong học đường.",
    "status": "approved"
  },
  {
    "word": "Đánh rơi liêm sỉ",
    "category": "Từ lóng châm biếm",
    "warning_light": "🔴",
    "standard": "Hành động vô tư quá đà, tạm quên sự ngại ngùng",
    "meaning": "Cách nói hài hước chỉ việc một người sẵn sàng làm những hành động ngây ngô, tấu hài hoặc năn nỉ bạn bè một cách đáng yêu mà không còn giữ vẻ ngoài nghiêm túc thường ngày.",
    "context": "Dùng để trêu chọc vui vẻ bạn thân khi họ làm trò hài hước hoặc năn nỉ mượn tài liệu. Ví dụ: \"Vì muốn xin bằng được cuốn sổ tay tóm tắt công thức của lớp trưởng mà cậu ấy sẵn sàng đánh rơi liêm sỉ năn nỉ suốt giờ ra chơi.\"",
    "advice": "Sắc thái suồng sã, mang tính trêu đùa giữa bạn bè cực kỳ thân thiết; tuyệt đối nghiêm cấm dùng với thầy cô, người lớn tuổi hoặc viết trong bài thi.",
    "status": "approved"
  },
  {
    "word": "Bật chế độ tập trung tối đa",
    "category": "Cụm từ học đường",
    "warning_light": "🟢",
    "standard": "Dồn 100% tâm trí vào nhiệm vụ học tập",
    "meaning": "Chỉ trạng thái kỷ luật cao độ, tạm gác lại mọi thiết bị giải trí và suy nghĩ bên ngoài để giải quyết trọn vẹn bài kiểm tra hoặc nội dung ôn tập quan trọng.",
    "context": "Dùng khi tự nhắc nhở bản thân hoặc động viên nhóm học tập trước giờ kiểm tra. Ví dụ: \"Còn 15 phút cuối giờ làm bài tự luận, tụi mình hãy bật chế độ tập trung tối đa để rà soát lại toàn bộ lập luận cho thật chặt chẽ.\"",
    "advice": "Cụm từ giàu tính tự chủ và kỷ luật học đường; khuyến khích học sinh rèn luyện khả năng tập trung sâu để nâng cao hiệu quả học tập.",
    "status": "approved"
  },
  {
    "word": "Gánh team hết công suất",
    "category": "Từ mượn kết hợp nâng cao",
    "warning_light": "🟡",
    "standard": "Nỗ lực hết sức mình để dẫn dắt tập thể vượt khó",
    "meaning": "Biến thể phóng đại của \"gánh team\", dùng để khen ngợi tinh thần trách nhiệm của thành viên đã dồn toàn bộ năng lực và thời gian giúp cả nhóm hoàn thành xuất sắc nhiệm vụ chung.",
    "context": "Dùng để ghi nhận công sức của nhóm trưởng hoặc các thành viên nòng cốt. Ví dụ: \"Trong buổi thi thuyết trình trực tiếp hôm nay, bạn nhóm trưởng đã gánh team hết công suất khi trả lời trọn vẹn mọi câu hỏi phản biện.\"",
    "advice": "Đề cao tinh thần trách nhiệm cá nhân đối với tập thể; nhắc nhở các thành viên khác cùng nỗ lực đóng góp để tạo nên sức mạnh đoàn kết.",
    "status": "approved"
  },
  {
    "word": "Hết pin giữa chừng",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🟡",
    "standard": "Mệt mỏi, giảm sút tập trung khi đang làm việc",
    "meaning": "Mượn hình ảnh thiết bị điện tử sập nguồn khi chưa hoàn thành tác vụ để diễn tả trạng thái hụt hơi, thiếu năng lượng giữa buổi học hoặc khi đang giải bài tập dài.",
    "context": "Dùng khi chia sẻ cảm giác mệt mỏi và đề nghị nghỉ giải lao ngắn trong buổi học nhóm. Ví dụ: \"Giải liên tục năm đề trắc nghiệm môn Lý làm tớ hơi hết pin giữa chừng, cả nhóm nghỉ giải lao 10 phút uống nước rồi học tiếp nhé!\"",
    "advice": "Giúp học sinh nhận diện giới hạn sức khỏe của bản thân để điều chỉnh nhịp độ học tập và nghỉ ngơi khoa học, tránh kiệt sức.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót tự giác",
    "category": "Cụm từ học đường",
    "warning_light": "🟢",
    "standard": "Chủ động xây dựng ý thức kỷ luật cá nhân",
    "meaning": "Chỉ hành động tự nhắc nhở bản thân không cần chờ thầy cô hay cha mẹ đôn đốc mà vẫn tự nguyện ngồi vào bàn học, hoàn thành đầy đủ bài tập và kế hoạch đã đặt ra.",
    "context": "Dùng trong các buổi sinh hoạt lớp hoặc chia sẻ phương pháp tự học hiệu quả. Ví dụ: \"Bước vào cấp trung học phổ thông, mỗi học sinh cần tự lên dây cót tự giác để làm chủ kiến thức và thời gian của chính mình.\"",
    "advice": "Thông điệp giáo dục thiết thực, đề cao tính tự lập và ý thức trách nhiệm của học sinh trong học tập và rèn luyện.",
    "status": "approved"
  },
  {
    "word": "Mất sóng hoàn toàn",
    "category": "Từ lóng công nghệ",
    "warning_light": "🟡",
    "standard": "Không nắm bắt được thông tin, vắng mặt trên nhóm chat",
    "meaning": "Biến thể nhấn mạnh của \"mất sóng\", dùng để trêu đùa hoặc thông báo việc một người hoàn toàn không truy cập mạng xã hội nên chưa biết gì về các sự kiện vừa diễn ra trong lớp.",
    "context": "Dùng khi cập nhật lại thông tin cho bạn bè sau thời gian bận rộn. Ví dụ: \"Hôm qua về quê thăm ông bà không có mạng nên tớ bị mất sóng hoàn toàn về lịch họp lớp tối qua luôn.\"",
    "advice": "Khẩu ngữ đời thường gần gũi giữa bạn bè đồng trang lứa; nên dùng câu văn chuẩn mực hơn khi trình bày lý do với giáo viên chủ nhiệm.",
    "status": "approved"
  },
  {
    "word": "Nói có đầu có đuôi lễ phép",
    "category": "Thành ngữ biến tấu",
    "warning_light": "🟢",
    "standard": "Giao tiếp chuẩn mực, kính trên nhường dưới",
    "meaning": "Nhắc nhở học sinh luôn giữ gìn phép lịch sự, thưa gửi rõ ràng, trình bày mạch lạc và sử dụng kính ngữ phù hợp khi trò chuyện với thầy cô giáo, cha mẹ và người lớn tuổi.",
    "context": "Dùng để định hướng văn hóa ứng xử học đường văn minh. Ví dụ: \"Dù giao tiếp trực tiếp hay nhắn tin qua mạng xã hội với thầy cô, học sinh tụi mình luôn phải thưa gửi và nói có đầu có đuôi lễ phép.\"",
    "advice": "Chuẩn mực đạo đức học đường cốt lõi, góp phần bảo vệ sự trong sáng của tiếng Việt và nét đẹp tôn sư trọng đạo.",
    "status": "approved"
  },
  {
    "word": "Overthinking nhẹ",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Hơi suy nghĩ nhiều, thoáng chút băn khoăn lo âu",
    "meaning": "Biến thể giảm nhẹ của \"Overthinking\", chỉ trạng thái hơi bận tâm, suy diễn một chút về lời nhận xét của người khác hoặc kết quả bài làm nhưng vẫn giữ được sự bình tĩnh.",
    "context": "Dùng khi tâm sự nhẹ nhàng với bạn thân về những băn khoăn tuổi học trò. Ví dụ: \"Chỉ vì lúc nãy trả lời câu hỏi hơi ngập ngừng một chút mà về nhà tớ cứ bị overthinking nhẹ mãi thôi.\"",
    "advice": "Giúp học sinh chia sẻ cảm xúc một cách tự nhiên để nhận được sự động viên từ bạn bè; tránh đưa từ pha trộn Anh - Việt này vào bài thi viết.",
    "status": "approved"
  },
  {
    "word": "Chill cùng tri thức",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Học tập với tâm thế thư thái, say mê và nhẹ nhàng",
    "meaning": "Kết hợp từ \"Chill\" (thư giãn) với tiếng Việt, diễn tả phương pháp học tập chủ động, biến việc đọc sách và khám phá kiến thức thành niềm vui thư giãn thay vì áp lực nặng nề.",
    "context": "Dùng để lan tỏa cảm hứng đọc sách và tự học tích cực trong nhà trường. Ví dụ: \"Mỗi buổi chiều ngồi đọc sách tại thư viện xanh của trường là khoảng thời gian giúp tớ chill cùng tri thức thật bình yên.\"",
    "advice": "Khuyến khích thái độ học tập tích cực, biến áp lực thi cử thành niềm đam mê khám phá tri thức một cách tự nhiên và bền vững.",
    "status": "approved"
  },
  {
    "word": "Cán mốc mục tiêu",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Hoàn thành trọn vẹn kế hoạch và chỉ số đã đề ra",
    "meaning": "Chỉ khoảnh khắc cá nhân hoặc tập thể đạt được kết quả mong đợi sau một quá trình kiên trì nỗ lực, kỷ luật và phối hợp ăn ý cùng nhau.",
    "context": "Dùng để chúc mừng thành tích của lớp học hoặc dự án nghiên cứu. Ví dụ: \"Chỉ còn hơn một trăm từ nữa thôi là kho dữ liệu từ điển Gen Z của nhóm mình sẽ chính thức cán mốc mục tiêu 1000 từ rồi!\"",
    "advice": "Cụm từ chuẩn mực, giàu năng lượng chiến thắng và tính chuyên nghiệp; hoàn toàn phù hợp để sử dụng trong báo cáo dự án, thuyết trình và bài thi.",
    "status": "approved"
  },
  {
    "word": "Bật mood học tập",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Tạo hứng khởi, sẵn sàng bước vào giờ học",
    "meaning": "Kết hợp động từ tiếng Việt với từ \"Mood\" (tâm trạng), chỉ việc chủ động sắp xếp góc học tập gọn gàng và điều chỉnh tâm lý tích cực để tiếp thu bài vở hiệu quả.",
    "context": "Dùng để tự khích lệ bản thân hoặc rủ bạn bè cùng bắt đầu giờ tự học. Ví dụ: \"Dọn dẹp bàn học ngăn nắp và mở một bản nhạc không lời nhẹ nhàng là cách giúp tớ bật mood học tập nhanh nhất.\"",
    "advice": "Khuyến khích học sinh xây dựng thói quen khởi động tâm lý tích cực và kỷ luật tự giác trong học tập hằng ngày.",
    "status": "approved"
  },
  {
    "word": "Cày đề xuyên tối",
    "category": "Từ lóng học đường",
    "warning_light": "🟡",
    "standard": "Luyện giải nhiều đề thi mẫu vào buổi tối",
    "meaning": "Chỉ việc dành trọn thời gian buổi tối để giải các bộ đề thi thử, rèn luyện kỹ năng phân bổ thời gian và củng cố kiến thức trọng tâm trước kỳ thi.",
    "context": "Dùng khi chia sẻ quá trình ôn tập nước rút cùng bạn bè. Ví dụ: \"Tuần này cả nhóm rủ nhau cày đề xuyên tối môn Hóa học để nắm vững toàn bộ các dạng bài tập tính toán.\"",
    "advice": "Tôn vinh tinh thần tự giác và sự chăm chỉ; đồng thời nhắc nhở học sinh cân đối thời gian nghỉ ngơi hợp lý để bảo vệ thị lực và sức khỏe.",
    "status": "approved"
  },
  {
    "word": "Chốt đơn kế hoạch",
    "category": "Từ lóng biến tấu",
    "warning_light": "🟢",
    "standard": "Thống nhất phương án triển khai công việc chung",
    "meaning": "Mượn cụm từ \"chốt đơn\" trong mua sắm để chỉ việc tập thể nhanh chóng đồng thuận, thống nhất lịch trình và phân công nhiệm vụ cụ thể cho từng thành viên.",
    "context": "Dùng trong các buổi họp nhóm làm dự án hoặc lên kế hoạch phong trào lớp. Ví dụ: \"Sau khi nghe bạn nhóm trưởng trình bày chi tiết tiến độ thực hiện, cả tổ đã chốt đơn kế hoạch ngay lập tức.\"",
    "advice": "Ngôn ngữ trẻ trung, giàu tính hành động và sự đồng lòng; dùng rất hay trong sinh hoạt tập thể nhưng tránh đưa vào văn bản hành chính.",
    "status": "approved"
  },
  {
    "word": "Deadline bủa vây",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Nhiều hạn nộp bài và nhiệm vụ dồn dập cùng lúc",
    "meaning": "Kết hợp từ \"Deadline\" (hạn chót) với động từ giàu hình ảnh \"bủa vây\", diễn tả cảm giác bận rộn khi có quá nhiều bài tập nhóm, bài kiểm tra đến hạn cùng thời điểm.",
    "context": "Dùng khi than thở nhẹ nhàng về lịch trình bận rộn trong nhóm học tập. Ví dụ: \"Vừa chuẩn bị thi giữa kỳ vừa hoàn thiện báo cáo thực hành làm tụi mình rơi vào cảnh deadline bủa vây suốt cả tuần.\"",
    "advice": "Khẩu ngữ quen thuộc của thế hệ số; nhắc nhở học sinh lập thời gian biểu khoa học để giải quyết từng việc theo thứ tự ưu tiên.",
    "status": "approved"
  },
  {
    "word": "Fix bug",
    "category": "Từ mượn công nghệ",
    "warning_light": "🟢",
    "standard": "Tìm và sửa lỗi kỹ thuật trong lập trình hoặc quy trình",
    "meaning": "Thuật ngữ chuyên ngành tin học chỉ hành động phát hiện, phân tích nguyên nhân và khắc phục các lỗi sai trong mã nguồn phần mềm, trang web hoặc quy trình làm việc.",
    "context": "Dùng trong các giờ học Tin học, câu lạc bộ lập trình hoặc dự án khoa học kỹ thuật. Ví dụ: \"Cả nhóm đã ngồi lại cùng nhau để fix bug hiển thị dữ liệu trên trang web từ điển giúp người dùng tra cứu mượt mà hơn.\"",
    "advice": "Thuật ngữ công nghệ chuẩn mực, hiện đại; hoàn toàn phù hợp để sử dụng trong học tập môn Tin học, thuyết trình và báo cáo dự án kỹ thuật.",
    "status": "approved"
  },
  {
    "word": "Gánh team hết mình",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Nỗ lực tối đa để hỗ trợ tập thể hoàn thành mục tiêu",
    "meaning": "Kết hợp cụm từ \"gánh team\" với sắc thái tích cực, khen ngợi tinh thần trách nhiệm cao của thành viên đã dồn toàn bộ tâm sức giúp nhóm đạt kết quả tốt đẹp.",
    "context": "Dùng để ghi nhận đóng góp nổi bật của các thành viên trong hoạt động nhóm. Ví dụ: \"Trong buổi thi thuyết trình dự án hôm nay, bạn nhóm trưởng đã gánh team hết mình khi trình bày vô cùng lưu loát.\"",
    "advice": "Đề cao tinh thần trách nhiệm cá nhân đối với tập thể; dùng tự nhiên trong giao tiếp bạn bè nhưng nên đổi thành \"nỗ lực đóng góp\" trong báo cáo chính thức.",
    "status": "approved"
  },
  {
    "word": "Hết pin hoàn toàn",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🟡",
    "standard": "Mệt mỏi rã rời, cạn kiệt sức lực sau hoạt động dài",
    "meaning": "Mượn trạng thái thiết bị điện tử tắt nguồn để diễn tả cảm giác mệt mỏi cả về thể chất lẫn tinh thần sau một ngày học tập, thi cử hoặc hoạt động ngoại khóa liên tục.",
    "context": "Dùng khi chia sẻ trạng thái mệt mỏi với bạn bè vào cuối ngày. Ví dụ: \"Vừa hoàn thành xong ba môn thi trong một ngày lại tham gia tập văn nghệ buổi chiều làm tớ hết pin hoàn toàn luôn.\"",
    "advice": "Giúp học sinh nhận diện tín hiệu mệt mỏi của cơ thể để nghỉ ngơi, ngủ đủ giấc và phục hồi năng lượng tích cực cho ngày hôm sau.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót quyết tâm",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Củng cố ý chí, sẵn sàng chinh phục mục tiêu cao",
    "meaning": "Chỉ hành động tự động viên bản thân và cổ vũ tập thể giữ vững tinh thần kiên trì, không ngại khó khăn để đạt được thành tích xuất sắc trong học tập.",
    "context": "Dùng để khích lệ tinh thần tập thể lớp trước các đợt thi đua quan trọng. Ví dụ: \"Trước thềm kỳ thi học sinh giỏi cấp tỉnh, cả đội tuyển cùng nhau lên dây cót quyết tâm để mang vinh quang về cho nhà trường.\"",
    "advice": "Cụm từ chuẩn mực, giàu khí thế và năng lượng tích cực; hoàn toàn phù hợp để sử dụng trong giao tiếp sư phạm và bài viết nghị luận.",
    "status": "approved"
  },
  {
    "word": "Mất kết nối nhất thời",
    "category": "Cụm từ công nghệ",
    "warning_light": "🟡",
    "standard": "Lơ đãng thoáng qua, tạm thời chưa bắt kịp thông tin",
    "meaning": "Chỉ trạng thái đầu óc bỗng dưng xao nhãng trong vài giây khiến bản thân chưa nghe rõ lời giảng hoặc chưa kịp cập nhật diễn biến cuộc trò chuyện của bạn bè.",
    "context": "Dùng để tự nhận lỗi vui vẻ khi nhất thời lơ đãng trong lúc thảo luận nhóm. Ví dụ: \"Nãy giờ mải suy nghĩ cách giải câu toán nâng cao nên tớ bị mất kết nối nhất thời, cậu nhắc lại ý vừa rồi giúp tớ nhé!\"",
    "advice": "Cách diễn đạt hóm hỉnh, lịch sự giữa bạn bè đồng lứa; cần thưa gửi lễ phép và dùng từ ngữ chuẩn mực khi hỏi lại bài thầy cô giáo.",
    "status": "approved"
  },
  {
    "word": "Nói có chủ ngữ vị ngữ",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Giao tiếp lễ phép, đầy đủ cấu trúc và tôn trọng người nghe",
    "meaning": "Nhắc nhở tác phong ứng xử văn minh trong học đường, diễn đạt câu văn trọn vẹn ý nghĩa, có thưa gửi rõ ràng khi trò chuyện với thầy cô, cha mẹ và người lớn tuổi.",
    "context": "Dùng để định hướng văn hóa giao tiếp chuẩn mực cho học sinh trên cả đời thực lẫn mạng xã hội. Ví dụ: \"Dù nhắn tin nhanh trên mạng xã hội hay trò chuyện trực tiếp, học sinh tụi mình luôn phải giữ thói quen nói có chủ ngữ vị ngữ.\"",
    "advice": "Chuẩn mực đạo đức và ngôn ngữ học đường cốt lõi, góp phần bảo vệ sự trong sáng của tiếng Việt và nét đẹp tôn sư trọng đạo.",
    "status": "approved"
  },
  {
    "word": "OT xuyên tối",
    "category": "Viết tắt tiếng Anh nâng cao",
    "warning_light": "🟡",
    "standard": "Làm thêm giờ vào buổi tối để hoàn thành nhiệm vụ",
    "meaning": "Kết hợp từ viết tắt \"OT\" (Overtime) với cụm từ thuần Việt, diễn tả việc ở lại trường hoặc thức thêm giờ buổi tối để hoàn thiện sản phẩm dự án, báo cáo nhóm.",
    "context": "Dùng khi chia sẻ về sự bận rộn trong các giai đoạn chuẩn bị sự kiện hoặc dự án lớn. Ví dụ: \"Để kịp hoàn thiện mô hình STEM trước ngày triển lãm, cả tổ đã cùng nhau OT xuyên tối tại phòng thực hành.\"",
    "advice": "Từ viết tắt pha trộn phổ biến trong đời sống hiện đại; nhắc nhở học sinh cân bằng thời gian học tập và nghỉ ngơi để đảm bảo sức khỏe.",
    "status": "approved"
  },
  {
    "word": "Ping",
    "category": "Từ mượn công nghệ",
    "warning_light": "🟢",
    "standard": "Nhắn tin gọi tên, gửi thông báo nhắc nhở trực tuyến",
    "meaning": "Mượn thuật ngữ kiểm tra tín hiệu mạng máy tính để chỉ hành động gắn thẻ tên (@) hoặc nhắn tin trực tiếp nhằm thu hút sự chú ý và phản hồi nhanh của ai đó trong nhóm chat.",
    "context": "Dùng trong giao tiếp nhóm trực tuyến khi cần trao đổi công việc gấp. Ví dụ: \"Khi nào cậu tổng hợp xong phần nội dung thuyết trình thì ping lên nhóm để tớ bắt đầu thiết kế slide nhé!\"",
    "advice": "Thuật ngữ công nghệ thông dụng, tiện lợi trong học tập trực tuyến; chỉ nên dùng với bạn bè đồng trang lứa, không dùng khi nhắn tin với thầy cô.",
    "status": "approved"
  },
  {
    "word": "Tắt chế độ lo lắng",
    "category": "Cụm từ tâm lý hóa",
    "warning_light": "🟢",
    "standard": "Giữ tâm thế bình tĩnh, tự tin và lạc quan",
    "meaning": "Chỉ việc chủ động xua tan sự hồi hộp, áp lực tâm lý trước giờ kiểm tra hoặc thuyết trình để giữ đầu óc minh mẫn và thể hiện tốt nhất năng lực bản thân.",
    "context": "Dùng để động viên bạn bè giữ bình tĩnh trước khi bước vào phòng thi. Ví dụ: \"Tụi mình đã ôn luyện rất kỹ toàn bộ kiến thức trọng tâm rồi, giờ thì cùng tắt chế độ lo lắng để tự tin làm bài thật tốt nhé!\"",
    "advice": "Thông điệp tâm lý tích cực, giúp học sinh rèn luyện bản lĩnh vững vàng và sự tự tin trong học tập cũng như thi cử.",
    "status": "approved"
  },
  {
    "word": "Tụt mood tập thể",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Cả nhóm cùng mất hứng hoặc hụt hẫng trước sự cố chung",
    "meaning": "Biến thể mở rộng của \"tụt mood\", diễn tả trạng thái cả lớp hoặc cả nhóm cùng chùng xuống, giảm sự hào hứng ban đầu khi gặp tin tức không mong đợi như hoãn lịch dã ngoại.",
    "context": "Dùng khi miêu tả phản ứng chung của tập thể trước một tình huống bất ngờ. Ví dụ: \"Nghe thông báo hoãn lịch hội trại truyền thống do thời tiết mưa bão làm cả lớp tụt mood tập thể mất một lúc.\"",
    "advice": "Khẩu ngữ mạng sinh động giữa bạn bè cùng trang lứa; không sử dụng trong bài làm văn nghị luận hay báo cáo hành chính nhà trường.",
    "status": "approved"
  },
  {
    "word": "Vượt ngưỡng giới hạn",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Bứt phá khỏi vùng an toàn để đạt thành tích vượt trội",
    "meaning": "Chỉ sự nỗ lực phi thường giúp bản thân vượt qua những khó khăn, rào cản từng nghĩ là không thể chinh phục được để vươn tới đỉnh cao mới trong học tập.",
    "context": "Dùng để tuyên dương sự tiến bộ vượt bậc của học sinh trong học tập và nghiên cứu. Ví dụ: \"Việc tự tay xây dựng thành công kho từ điển 1000 từ Gen Z là minh chứng cho tinh thần vượt ngưỡng giới hạn của nhóm mình.\"",
    "advice": "Cụm từ chuẩn mực, giàu cảm hứng và ý nghĩa giáo dục sâu sắc; hoàn toàn phù hợp để dùng trong mọi văn bản, thuyết trình và bài thi.",
    "status": "approved"
  },
  {
    "word": "Bật chế độ tự học",
    "category": "Cụm từ học đường",
    "warning_light": "🟢",
    "standard": "Chủ động tìm tòi, nghiên cứu kiến thức độc lập",
    "meaning": "Chỉ trạng thái tự giác ngồi vào bàn học, chủ động đọc tài liệu và giải bài tập mà không cần sự nhắc nhở hay đôn đốc từ thầy cô và cha mẹ.",
    "context": "Dùng để chia sẻ thói quen học tập tích cực hoặc khích lệ bạn bè. Ví dụ: \"Mỗi tối sau bữa cơm, tớ đều tắt điện thoại và bật chế độ tự học trong hai tiếng để nắm chắc bài giảng trên lớp.\"",
    "advice": "Đề cao tinh thần tự chủ, ý thức tự giác và phương pháp học tập suốt đời trong môi trường học đường.",
    "status": "approved"
  },
  {
    "word": "Cày đề cấp tốc",
    "category": "Từ lóng học đường",
    "warning_light": "🟡",
    "standard": "Ôn luyện đề thi trong thời gian ngắn trước kỳ thi",
    "meaning": "Chỉ việc tập trung giải nhanh các đề thi thử trọng tâm trong những ngày sát kỳ thi nhằm hệ thống hóa kiến thức và rèn phản xạ làm bài.",
    "context": "Dùng khi trao đổi kế hoạch ôn tập nước rút với bạn bè. Ví dụ: \"Chỉ còn ba ngày nữa là thi giữa kỳ rồi, cả tổ cùng tập trung cày đề cấp tốc để rà soát lại toàn bộ lỗi sai thường gặp nhé!\"",
    "advice": "Khẩu ngữ quen thuộc của học sinh; nhắc nhở các bạn duy trì việc học đều đặn từ sớm thay vì chỉ ôn dồn dập sát ngày thi.",
    "status": "approved"
  },
  {
    "word": "Chốt hạ đáp án",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Xác nhận lựa chọn cuối cùng sau khi đã tính toán kỹ",
    "meaning": "Chỉ hành động tự tin chọn ra phương án trả lời chính xác nhất sau khi đã phân tích kỹ đề bài và loại trừ các đáp án gây nhiễu.",
    "context": "Dùng khi thảo luận bài tập trắc nghiệm hoặc chia sẻ kinh nghiệm làm bài thi. Ví dụ: \"Sau khi kiểm tra lại kỹ lưỡng điều kiện của bài toán, tớ mới tự tin chốt hạ đáp án chính xác cuối cùng.\"",
    "advice": "Ngôn ngữ giàu tính hành động, rèn luyện sự cẩn trọng và tư duy logic cho học sinh trong quá trình làm bài kiểm tra.",
    "status": "approved"
  },
  {
    "word": "Deadline chồng chất",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Nhiều hạn nộp bài và công việc dồn lại cùng lúc",
    "meaning": "Kết hợp từ \"Deadline\" (hạn chót) với tính từ \"chồng chất\", diễn tả tình trạng có quá nhiều bài tập nhóm, báo cáo thực hành và lịch kiểm tra cùng đến hạn.",
    "context": "Dùng khi than thở nhẹ nhàng về lịch trình học tập bận rộn với bạn bè. Ví dụ: \"Cuối học kỳ vừa phải hoàn thiện bài thu hoạch vừa chuẩn bị thuyết trình môn Văn làm tụi mình rơi vào cảnh deadline chồng chất.\"",
    "advice": "Khẩu ngữ phổ biến của thế hệ số; nhắc nhở học sinh biết cách lập thời gian biểu khoa học để phân bổ công việc hợp lý.",
    "status": "approved"
  },
  {
    "word": "Gánh team thầm kín",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Lặng lẽ cống hiến phần việc quan trọng cho tập thể",
    "meaning": "Biến thể gần gũi của \"gánh team\", khen ngợi những thành viên khiêm tốn, ít nói nhưng âm thầm hoàn thành xuất sắc khâu hậu cần khó khăn nhất giúp cả nhóm thành công.",
    "context": "Dùng để tri ân những đóng góp lặng thầm của bạn bè trong làm việc nhóm. Ví dụ: \"Tuy không trực tiếp lên thuyết trình nhưng cậu ấy chính là người gánh team thầm kín khi tự tay kiểm tra toàn bộ lỗi chính tả cho cả nhóm.\"",
    "advice": "Đề cao sự khiêm tốn, tinh thần cống hiến thầm lặng và sự đoàn kết gắn bó giữa các thành viên trong lớp học.",
    "status": "approved"
  },
  {
    "word": "Hết pin giữa buổi",
    "category": "Từ lóng ẩn dụ",
    "warning_light": "🟡",
    "standard": "Mệt mỏi, giảm sự tỉnh táo khi đang học tập",
    "meaning": "Mượn trạng thái thiết bị điện tử sập nguồn khi chưa hết ngày để diễn tả cảm giác uể oải, buồn ngủ hoặc thiếu năng lượng vào giữa ca học dài.",
    "context": "Dùng khi chia sẻ cảm giác mệt mỏi và đề nghị nghỉ giải lao ngắn trong giờ tự học. Ví dụ: \"Học liên tục ba tiếng buổi sáng làm tớ hơi hết pin giữa buổi, mình nghỉ ngơi 10 phút uống nước rồi học tiếp nhé!\"",
    "advice": "Giúp học sinh lắng nghe tín hiệu sức khỏe của cơ thể để sắp xếp thời gian nghỉ ngơi ngắn giúp tái tạo sự tập trung.",
    "status": "approved"
  },
  {
    "word": "Lên dây cót bản lĩnh",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Củng cố sự tự tin, vững vàng trước thử thách lớn",
    "meaning": "Chỉ hành động tự động viên bản thân giữ vững tâm thế đĩnh đạc, không nao núng trước những câu hỏi khó hay áp lực của các kỳ thi quan trọng.",
    "context": "Dùng để cổ vũ tinh thần đội tuyển học sinh giỏi hoặc các bạn tham gia thuyết trình. Ví dụ: \"Trước khi bước vào vòng thi phản biện trực tiếp, cả đội cùng nhau lên dây cót bản lĩnh để trả lời thật mạch lạc.\"",
    "advice": "Cụm từ chuẩn mực, giàu khí thế và năng lượng tích cực; hoàn toàn phù hợp để sử dụng trong giao tiếp sư phạm và bài viết nghị luận.",
    "status": "approved"
  },
  {
    "word": "Mất sóng tạm thời trong lớp",
    "category": "Từ lóng công nghệ",
    "warning_light": "🟡",
    "standard": "Đầu óc lơ đãng thoáng qua trong giờ giảng",
    "meaning": "Cách nói hài hước khi một học sinh nhất thời xao nhãng vài giây nên chưa nghe kịp câu hỏi của giáo viên hoặc nội dung bạn bè đang thảo luận.",
    "context": "Dùng để tự trào phúng nhẹ nhàng khi nhất thời mất tập trung trong lúc học nhóm. Ví dụ: \"Nãy giờ mải suy nghĩ cách giải câu toán nâng cao nên tớ bị mất sóng tạm thời trong lớp, cậu nhắc lại ý vừa rồi giúp tớ nhé!\"",
    "advice": "Khẩu ngữ vui vẻ giữa bạn bè đồng trang lứa; cần xin lỗi lễ phép và dùng ngôn ngữ chuẩn mực khi hỏi lại bài thầy cô giáo.",
    "status": "approved"
  },
  {
    "word": "Nói có trình tự",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Trình bày mạch lạc, logic theo từng bước rõ ràng",
    "meaning": "Nhắc nhở kỹ năng giao tiếp và thuyết trình khoa học, sắp xếp các ý chính theo bố cục chặt chẽ để người nghe dễ dàng nắm bắt và thấu hiểu.",
    "context": "Dùng khi hướng dẫn nhau kỹ năng thuyết trình dự án hoặc trả lời câu hỏi tự luận. Ví dụ: \"Khi trình bày kết quả nghiên cứu khoa học trước hội đồng, tụi mình cần chú ý nói có trình tự từ lý do chọn đề tài đến giải pháp thực hiện.\"",
    "advice": "Chuẩn mực giao tiếp học đường quan trọng, giúp học sinh phát triển tư duy mạch lạc trong cả văn nói lẫn văn viết.",
    "status": "approved"
  },
  {
    "word": "OT cuối tuần",
    "category": "Viết tắt tiếng Anh nâng cao",
    "warning_light": "🟡",
    "standard": "Dành thời gian ngày nghỉ để hoàn thành nhiệm vụ học tập",
    "meaning": "Kết hợp từ viết tắt \"OT\" (Overtime) với tiếng Việt, chỉ việc cả nhóm hẹn nhau học bài, thiết kế sản phẩm hoặc tập văn nghệ vào thứ Bảy, Chủ nhật cho kịp tiến độ.",
    "context": "Dùng khi chia sẻ về lịch trình hoạt động phong trào hoặc dự án nhóm vào cuối tuần. Ví dụ: \"Để kịp hoàn thiện mô hình STEM trước ngày hội sáng tạo, cả tổ đã hẹn nhau lên thư viện trường OT cuối tuần.\"",
    "advice": "Từ viết tắt pha trộn phổ biến trong đời sống hiện đại; nhắc nhở học sinh cân đối thời gian nghỉ ngơi để tái tạo sức khỏe cho tuần mới.",
    "status": "approved"
  },
  {
    "word": "Take note",
    "category": "Từ mượn tiếng Anh",
    "warning_light": "🟢",
    "standard": "Ghi chép nhanh những ý chính và lưu ý quan trọng",
    "meaning": "Thuật ngữ tiếng Anh được Gen Z dùng phổ biến trong học tập để chỉ thói quen ghi lại tóm tắt công thức, lời dặn của thầy cô hoặc các đầu việc cần làm.",
    "context": "Dùng trong giờ học trên lớp hoặc các buổi họp nhóm triển khai dự án. Ví dụ: \"Những điểm mới trong cấu trúc đề thi minh họa năm nay thầy giáo vừa phân tích, các bạn nhớ take note cẩn thận vào sổ tay nhé!\"",
    "advice": "Thói quen học tập khoa học, chủ động; nên dùng từ thuần Việt \"ghi chép lại\" khi viết trong bài kiểm tra hay báo cáo chính thức.",
    "status": "approved"
  },
  {
    "word": "Tắt chế độ chủ quan",
    "category": "Cụm từ học đường",
    "warning_light": "🟢",
    "standard": "Nâng cao sự cẩn trọng, không lơ là trước mọi nhiệm vụ",
    "meaning": "Chỉ việc tự nhắc nhở bản thân phải kiểm tra kỹ lưỡng từng chi tiết nhỏ trong bài làm, tránh tâm lý tự tin thái quá dẫn đến những lỗi sai đáng tiếc.",
    "context": "Dùng khi nhắc nhở nhau rà soát bài làm trước khi nộp cho giáo viên. Ví dụ: \"Dù gặp những câu hỏi lý thuyết quen thuộc thì tụi mình cũng phải tắt chế độ chủ quan, đọc thật kỹ từng chữ để không bị mất điểm oan.\"",
    "advice": "Thông điệp giáo dục thiết thực, rèn luyện tính cẩn thận và tác phong làm việc nghiêm túc, chuẩn xác cho học sinh.",
    "status": "approved"
  },
  {
    "word": "Tụt mood bất ngờ",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟡",
    "standard": "Đột ngột mất hứng, hụt hẫng trước tình huống ngoài dự tính",
    "meaning": "Biến thể mở rộng của \"tụt mood\", diễn tả trạng thái đang hào hứng, vui vẻ bỗng dưng chùng xuống ngay lập tức vì một tin tức hoặc sự cố không mong đợi.",
    "context": "Dùng khi kể lại những khoảnh khắc hụt hẫng nhẹ nhàng trong đời sống học đường. Ví dụ: \"Đang háo hức chuẩn bị cho buổi sinh hoạt ngoại khóa ngoài trời thì trời đổ mưa rào làm cả lớp tụt mood bất ngờ.\"",
    "advice": "Khẩu ngữ mạng pha trộn Anh - Việt giữa bạn bè đồng trang lứa; không sử dụng trong bài làm văn nghị luận hay báo cáo học thuật.",
    "status": "approved"
  },
  {
    "word": "Vibe tích cực lan tỏa",
    "category": "Từ mượn kết hợp",
    "warning_light": "🟢",
    "standard": "Nguồn năng lượng vui vẻ truyền cảm hứng cho tập thể",
    "meaning": "Kết hợp từ \"Vibe\" (năng lượng/cảm xúc) với tiếng Việt, dùng để khen ngợi tinh thần lạc quan, sự nhiệt tình của một cá nhân giúp cả lớp cùng hào hứng và gắn kết hơn.",
    "context": "Dùng để tuyên dương những thành viên hòa đồng, tích cực trong lớp học. Ví dụ: \"Sự nhiệt tình và nụ cười rạng rỡ của bạn bí thư chi đoàn luôn mang lại nguồn vibe tích cực lan tỏa đến tất cả các bạn trong lớp.\"",
    "advice": "Ngôn ngữ trẻ trung, đề cao tinh thần lạc quan và văn hóa ứng xử thân thiện; phù hợp dùng trong truyền thông học đường.",
    "status": "approved"
  },
  {
    "word": "Chạm tay tới ước mơ",
    "category": "Thành ngữ hiện đại",
    "warning_light": "🟢",
    "standard": "Hiện thực hóa mục tiêu lớn nhờ sự kiên trì nỗ lực",
    "meaning": "Chỉ khoảnh khắc hạnh phúc và tự hào khi gặt hái được thành quả xứng đáng sau một hành trình dài bền bỉ học tập, rèn luyện và vượt qua mọi thử thách.",
    "context": "Dùng để chúc mừng thành tích xuất sắc của học sinh hoặc cổ vũ tinh thần thi đua. Ví dụ: \"Với những giải thưởng rực rỡ đạt được tại cuộc thi nghiên cứu khoa học, các bạn học sinh trường mình đã từng bước chạm tay tới ước mơ.\"",
    "advice": "Cụm từ chuẩn mực, giàu cảm xúc nhân văn và tính truyền cảm hứng; hoàn toàn phù hợp để sử dụng trong mọi văn bản và bài thi.",
    "status": "approved"
  }
];
