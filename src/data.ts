/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Article, Review, FAQ } from './types';

export const APPLE_PRODUCTS: Product[] = [
  {
    id: 'ip-17-max',
    name: 'iPhone 17 Pro Max',
    category: 'iphone',
    price: 1750000,
    batteryHealth: 'Mới 100%',
    storage: '256GB',
    color: ['Titan Sa Mạc', 'Titan Tự Nhiên', 'Titan Đen', 'Titan Trắng'],
    imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80',
    status: 'pre-order',
    description: 'Tuyệt tác công nghệ mới nhất của Apple với chip A19 Pro, camera ẩn dưới màn hình siêu mỏng và thời lượng pin vượt trội.',
    specs: {
      'Vi xử lý': 'Apple A19 Pro (3nm)',
      'Màn hình': '6.9" Super Retina XDR OLED 120Hz',
      'Camera': '48MP Main + 48MP UltraWide + 40MP Telephoto 5x',
      'Thời lượng Pin': 'Sử dụng liên tục lên đến 33 giờ',
      'Trọng lượng': '221g'
    }
  },
  {
    id: 'ip-17-pro',
    name: 'iPhone 17 Pro',
    category: 'iphone',
    price: 1550000,
    batteryHealth: 'Mới 100%',
    storage: '256GB',
    color: ['Titan Sa Mạc', 'Titan Tự Nhiên', 'Titan Xanh Cosmic', 'Titan Trắng'],
    imageUrl: 'https://images.unsplash.com/photo-1701173605933-bf66c8a493e8?auto=format&fit=crop&w=600&q=80',
    status: 'pre-order',
    description: 'Kích thước hoàn hảo, hiệu năng tối tân. Trải nghiệm hệ thống Siri thế hệ mới tích hợp Apple Intelligence sâu sắc hơn.',
    specs: {
      'Vi xử lý': 'Apple A19 Pro (3nm)',
      'Màn hình': '6.3" Super Retina XDR OLED 120Hz',
      'Camera': '48MP Main + 48MP UltraWide + 48MP Telephoto 5x',
      'Thời lượng Pin': 'Sử dụng liên tục lên đến 29 giờ',
      'Trọng lượng': '187g'
    }
  },
  {
    id: 'ip-16-pro',
    name: 'iPhone 16 Pro',
    category: 'iphone',
    price: 1150000,
    batteryHealth: 'Lướt 99% (Pin 100%)',
    storage: '128GB',
    color: ['Titan Sa Mạc', 'Titan Tự Nhiên', 'Titan Đen'],
    imageUrl: 'https://images.unsplash.com/photo-1727371131102-f38b2cedd52e?auto=format&fit=crop&w=600&q=80',
    status: 'like-new',
    description: 'Lựa chọn kinh tế tối ưu cho du học sinh. Ngoại hình đẹp như mới hoàn hảo, dung lượng pin 100% cực kỳ bền bỉ.',
    specs: {
      'Vi xử lý': 'Apple A18 Pro',
      'Màn hình': '6.3" ProMotion OLED 120Hz',
      'Camera': '48MP + 48MP + 12MP zoom 5x',
      'Tình trạng pin': 'Cam kết bảo hành Pin trên 98%',
      'Trọng lượng': '199g'
    }
  },
  {
    id: 'ipad-pro-m5',
    name: 'iPad Pro M5 (Thế hệ mới)',
    category: 'ipad',
    price: 1650000,
    batteryHealth: 'Mới 100% Nguyên Seal',
    storage: '256GB',
    color: ['Sliver (Bạc)', 'Space Black (Đen Không Gian)'],
    imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
    status: 'new',
    description: 'Cỗ máy tối thượng cho việc học tập, thiết kế vẽ đồ hoạ 3D và lập trình trực tiếp ngay trên lớp học Hàn Quốc.',
    specs: {
      'Vi xử lý': 'Apple M5 cực đỉnh',
      'Màn hình': '11" Tandem OLED Ultra Retina XDR',
      'Độ mỏng': 'Mỏng kỷ lục chỉ 5.1mm',
      'Hỗ trợ': 'Apple Pencil Pro & Magic Keyboard'
    }
  },
  {
    id: 'ipad-air-m3',
    name: 'iPad Air M3 (11 inch)',
    category: 'ipad',
    price: 920000,
    batteryHealth: 'Mới 100%',
    storage: '128GB',
    color: ['Xanh Dương', 'Tím Pastel', 'Ánh Sao', 'Xám Không Gian'],
    imageUrl: 'https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&w=600&q=80',
    status: 'new',
    description: 'Cân bằng hoàn hảo giữa hiệu năng của chip M3 và giá tiền. Dòng máy được hơn 80% sinh viên Việt Nam tại Hàn Quốc chọn để chép bài bài giảng.',
    specs: {
      'Vi xử lý': 'Apple M3',
      'Màn hình': '11" Liquid Retina IPS',
      'Bộ nhớ': '128GB tiêu chuẩn lưu trữ bài học thoải mái',
      'Trọng lượng': '462g'
    }
  },
  {
    id: 'ipad-gen-11',
    name: 'iPad Gen 11 (2026)',
    category: 'ipad',
    price: 590000,
    batteryHealth: 'Mới 100%',
    storage: '64GB',
    color: ['Xám Không Gian', 'Bạc'],
    imageUrl: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=600&q=80',
    status: 'new',
    description: 'Sự khởi đầu tuyệt vời cho tân sinh viên. Phục vụ nhu cầu dịch thuật tài liệu, ôn thi TOPIK và xem bài giảng trực tuyến cực tiện lợi.',
    specs: {
      'Vi xử lý': 'Apple A16 Bionic',
      'Màn hình': '10.9" Liquid Retina',
      'Cổng kết nối': 'USB-C hiện đại',
      'Camera học trực tuyến': '12MP Ultra-wide nằm ngang tiện lợi'
    }
  },
  {
    id: 'mac-air-m4',
    name: 'Macbook Air M4 13"',
    category: 'macbook',
    price: 1390000,
    batteryHealth: 'Mới 100%',
    storage: '256GB (16GB RAM)',
    color: ['Midnight (Xanh Đen)', 'Starlight (Ánh Sao)', 'Silver', 'Space Gray'],
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
    status: 'new',
    description: 'Chiếc laptop mỏng nhẹ quốc dân sở hữu tiến trình Apple M4 mạnh mẽ gấp 3 lần dòng cũ, thời lượng pin sử dụng suốt 2 ngày không cần sạc.',
    specs: {
      'Vi xử lý': 'Apple M4 chuyên dụng cho AI',
      'RAM': '16GB tiêu chuẩn (Hỗ trợ Apple Intelligence mượt mà)',
      'Thời lượng Pin': 'Sử dụng thực tế lên đến 20 giờ',
      'Màn hình': '13.6" Liquid Retina hiển thị siêu sắc nét'
    }
  },
  {
    id: 'airpods-pro-2',
    name: 'AirPods Pro 2 Type-C',
    category: 'airpods',
    price: 290000,
    batteryHealth: 'Mới 100% Nguyên Seal',
    storage: 'Hộp sạc MagSafe (USB-C)',
    color: ['White (Trắng Chuẩn Phao)'],
    imageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80',
    status: 'new',
    description: 'Chống ồn chủ động mạnh gấp đôi giúp tập trung tối đa tự học trên thư viện trường hay nghe nhạc thư giãn trên xe tàu điện ngầm Hàn Quốc.',
    specs: {
      'Tính năng': 'Chống ồn thích ứng tinh tế, sạc qua USB-C',
      'Thời lượng sử dụng': 'Lên đến 6 tiếng một lần sạc, kết hợp hộp sạc đến 30 tiếng',
      'Chipset': 'Apple H2'
    }
  }
];

export const BLOG_ARTICLES: Article[] = [
  {
    id: 'blog-1',
    slug: 'top-ipad-cho-sinh-vien',
    title: 'Top 3 dòng iPad đáng mua nhất cho du học sinh Việt tại Hàn năm 2026',
    excerpt: 'Lựa chọn iPad phù hợp để dịch thuật, ghi âm bài giảng bằng tiếng Hàn và làm bài tập hiệu quả không lo tốn ví.',
    content: `Việc sở hữu một chiếc máy tính bảng thông minh hiện nay đã không còn xa lạ gì đối với các du học sinh tại Hàn Quốc. Hầu như 95% giáo trình đại học tại Hàn Quốc hiện nay đều được cung cấp qua dạng file PDF hoặc slide trực tuyến của Giáo sư. Việc xách 1-2 cân sách dày cộp lên dốc núi cao Hàn Quốc đã lùi vào dĩ vãng!

### Vì sao sinh viên Hàn Quốc luôn mang theo iPad?
1. **Dịch trực tiếp trên file PDF**: Dễ dàng quét chữ tiếng Hàn khó, tra từ điển Naver ngay lập tức bằng tính năng chia đôi màn hình.
2. **Ghi âm song song với chép bài**: Với ứng dụng Notability hay GoodNotes, bạn vừa có thể ghi âm lời giáo sư giảng bài vừa có thể ghi chú, khi bấm vào nét vẽ thì âm thanh đoạn đó sẽ phát lại.
3. **Mỏng nhẹ**: Di chuyển giữa các giảng đường hay ôn tập tại quán cafe Twosome Place rất tiện lợi.

### Top 3 đề xuất hàng đầu từ HOANGHIEP.STORE:
- ⭐ **iPad Air M3 (11 inch) - Sự lựa chọn Quốc Dân**: Hiệu năng tiệm cận dòng Pro, đủ sức dùng mượt suốt 4 năm đại học mà giá lại vô cùng dễ tiếp cận đối với gia đình Việt Nam.
- ⭐ **iPad Gen 11 - Sự lựa chọn tiết kiệm**: Đầy đủ mọi tính năng viết vẽ, nghe giảng cơ bản với mức giá chưa tới 600,000 Won. Bạn hoàn toàn có thể dùng dư dả cho các môn dịch thuật thông thường.
- ⭐ **iPad Pro M5 - Đẳng cấp tối thượng**: Nếu bạn theo học các ngành kỹ thuật thiết kế đồ hoạ, truyền thông đa phương tiện hay thời trang tại Hongdae, đây chính là cỗ máy hoàn hảo không đối thủ.

**Lời khuyên đặc biệt:** Tại HOANGHIEP.STORE, chúng tôi có chương trình hỗ trợ thu cũ đổi mới (Trade-in) trợ giá lên tới 50,000 won cho các bạn học sinh chuyển đổi sang iPad mới phục vụ học tập!`,
    category: 'huong-dan',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
    author: 'Admin Hoàng Hiệp',
    readTime: '4 phút đọc',
    createdAt: '2026-06-18',
    views: 1240
  },
  {
    id: 'blog-2',
    slug: 'huong-dan-lam-arc',
    title: 'Chi tiết hướng dẫn tự đăng ký Thẻ cư trú ARC (Alien Registration Card) từ A-Z',
    excerpt: 'ARC là tấm thẻ sinh mệnh của bạn tại Hàn Quốc. Hãy đọc kỹ lịch trình và quy trình chuẩn bị hồ sơ để có thẻ nhanh nhất!',
    content: `Thẻ đăng ký người nước ngoài (ARC - Alien Registration Card, hay nay gọi là **Residence Card** tại Hàn) là giấy tờ xác minh danh tính hợp pháp cực kỳ quan trọng đối với các du học sinh học hệ tiếng hay hệ chuyên ngành. Không có ARC, bạn không thể mở tài khoản ngân hàng chính chủ, không thể đăng ký SIM chính chủ và không thể đăng ký Wifi hay Hanpass!

### 1. Thời điểm cần làm thẻ ARC
Theo luật xuất nhập cảnh Hàn Quốc, bạn phải thực hiện đăng ký làm thẻ ARC trong vòng **90 ngày kể từ ngày nhập cảnh**. Nếu quá hạn, bạn sẽ bị phạt hành chính rất nặng hoặc ảnh hưởng trực tiếp đến visa. Tuy nhiên, do lượng du học sinh đến Hàn Quốc đầu mỗi kỳ học rất đông, bạn nên đăng ký đặt lịch hẹn (Booking) ngay từ tuần đầu tiên nhập cảnh.

### 2. Bộ hồ sơ chuẩn bị đầy đủ gồm:
- 📑 **Hộ chiếu bản gốc** và bản photocopy trang thông tin kèm trang dán visa.
- 📑 **Đơn xin cấp (Application Form)**: Có thể lấy sẵn tại Văn phòng xuất nhập cảnh nơi bạn cư trú hoặc tải về từ trang web Hikorea.
- 📑 **Giấy chứng nhận đang theo học (Certificate of Enrollment)** do trường đại học của bạn cấp tại Hàn Quốc (bản tiếng Hàn).
- 📑 **Giấy tờ chứng minh nơi cư trú**:
  - Hợp đồng thuê nhà đứng tên bạn.
  - Hoặc Giấy xác nhận ở Ký túc xá (Ký túc xá cấp).
  - Hoặc nếu ở ghép nhà bạn, cần bản chụp hợp đồng thuê nhà của bạn đó + CMT ngoại kiều của chủ nhà + Giấy xác nhận cung cấp chỗ ở (Confirmation of Residence).
- 🖼️ **01 Ảnh thẻ nền trắng cỡ 3.5 x 4.5 cm** (chụp lộ rõ tai khuôn mặt, chụp trong vòng 6 tháng gần nhất).
- 💸 **Lệ phí**: 30,000 Won (hoặc 33,000 Won nếu đăng ký nhận thẻ qua đường bưu điện chuyển phát nhanh, chúng tôi khuyên bạn nên chọn bưu điện gửi tận nhà để không phải quay lại phòng XNC chờ đợi cả tiếng).

### 3. Quy trình thực hiện:
1. Đăng ký tài khoản trên cổng thông tin điện tử **HiKorea (www.hikorea.go.kr)**.
2. Tiến hành đặt lịch hẹn nộp hồ sơ tại văn phòng xuất nhập cảnh quản lý quận mà bạn ở (Đặt lịch trước mới được tiếp nhận!).
3. Đến đúng giờ hẹn, nộp hồ sơ cá nhân và lăn dấu vân tay.
4. Chờ 3-4 tuần để nhận thẻ bưu điện.

**Mẹo hữu ích cho người mới**: Để chuẩn bị sẵn SIM liên lạc tạm thời trong lúc chờ đợi thẻ ARC làm xong, bạn có thể đăng ký sử dụng **SIM Hộ chiếu tạm thời** hoặc **SIM miễn phí 3 tháng cho sinh viên mới nhập cảnh** trực tiếp tại **HOANGHIEP.STORE**. Sau khi có thẻ ARC chính chủ, chúng tôi sẽ hỗ trợ chuyển đổi thông tin SIM từ hộ chiếu sang ARC chính chủ hoàn toàn miễn phí!`,
    category: 'cam-nang',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
    author: 'Trần Thị Thu Hà (Cựu Học Sinh Daejeon)',
    readTime: '6 phút đọc',
    createdAt: '2026-06-15',
    views: 3120
  },
  {
    id: 'blog-3',
    slug: 'hanpass-la-gi',
    title: 'Hanpass là gì? Hướng dẫn kích hoạt nhận ngay 10,000 Won tích lũy vào tài khoản',
    excerpt: 'Khám phá ứng dụng thanh toán và chuyển tiền quốc tế quốc dân Hanpass. Tặng ngay 10,000W tiền mặt dành riêng cho khách hàng HOANGHIEP.STORE!',
    content: `Đối với cộng đồng người Việt sinh sống, học tập tại Hàn Quốc, cái tên **Hanpass** chắc chắn là ứng dụng tài chính quốc dân tiện lợi hàng đầu. Đây là ứng dụng được cấp phép bởi Ngân hàng Trung ương Hàn Quốc giúp người nước ngoài giao dịch tài chính nhanh chóng và tối ưu nhất.

### 4 thế mạnh nổi bật nhất của Hanpass
1. **Chuyển tiền về Việt Nam siêu tốc**: Tiền về tài khoản Việt Nam chỉ sau 2-5 phút, tỷ giá cực tốt (thường cao hơn thị trường tự do) và phí gửi tiền cực kỳ thấp.
2. **Thẻ Hanpass đa năng (Debit Card)**: Thanh toán giao dịch trực tiếp tại tất cả các cửa hàng tiện lợi CU, GS25, Olive Young, siêu thị E-Mart, Lotte Mart và liên kết trực tiếp làm thẻ tàu điện ngầm / xe bus cực kỳ tiện lợi (tính năng Rail+).
3. **Rút tiền mặt ATM miễn phí**: Bạn có thể rút tiền mặt từ bất kỳ ATM nào của các ngân hàng thương mại lớn tại Hàn hay cây ATM tại cửa hàng tiện lợi.
4. **Hỗ trợ dịch vụ bằng tiếng Việt**: Đội ngũ tổng đài chăm sóc khách hàng bằng tiếng Việt 24/7 nhiệt tình, không lo rào cản tiếng Anh hay tiếng Hàn.

### Nhận ngay 10,000 Won quà tặng độc quyền tại HOANGHIEP.STORE
Hiện tại, **HOANGHIEP.STORE** là đối tác VIP phân phối chính thức của Hanpass Hàn Quốc tại Daejeon. Khi các bạn du học sinh đến đăng ký thẻ Hanpass trực tiếp tại quầy hoặc qua form online của chúng tôi, bạn sẽ được:
- ✅ **Kích hoạt thẻ hoàn toàn miễn phí**
- ✅ **Nhận ngay 10,000 Won ưu đãi chuyển khoản đầu tiên** nạp trực tiếp vào số dư của bạn.
- ✅ Tặng kèm thẻ cứng được giao hỏa tốc đến tận tay ký túc xá.

Bạn chỉ cần chuẩn bị ảnh chụp rõ nét thẻ ARC hoặc Hộ chiếu còn hạn, nhân viên của Hoàng Hiệp Store sẽ hỗ trợ bạn đăng ký xong chỉ trong 5 phút!`,
    category: 'sim-wifi',
    thumbnailUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80',
    author: 'Chuyên gia Tài Chính Hanpass',
    readTime: '3 phút đọc',
    createdAt: '2026-06-10',
    views: 1890
  },
  {
    id: 'blog-4',
    slug: 'sim-nao-tot-nhat-tai-han',
    title: 'Nên chọn nhà mạng nào tại Hàn? So sánh SIM SKT, KT, LGU+ và SIM trả trước MVNO',
    excerpt: 'Giúp du học sinh phân biệt SIM chính chủ, SIM trả trước tiết kiệm dữ liệu internet, và cách sở hữu SIM miễn phí 3 tháng đầu tiên.',
    content: `Bước chân xuống sân bay Incheon, việc đầu tiên bất kỳ ai cũng cần là có kết nối Internet để liên lạc với người thân, gọi xe hay tra bản đồ tàu điện ngầm. Tại Hàn Quốc có 3 nhà mạng viễn thông lớn là SK Telecom (SKT), KT, và LG Uplus (LGU+). Bên cạnh đó là các nhà mạng con (MVNO) sử dụng chung hạ tầng sóng của 3 ông lớn này với mức giá rẻ hơn rất nhiều gọi là 알뜰폰 (Altheul-phone).

### 1. SIM 3 nhà mạng lớn (SKT, KT, LGU+)
- **Ưu điểm**: Sóng mạnh tuyệt đối ở mọi ngóc ngách, ngay cả trong hang động hay đỉnh núi cao; hỗ trợ nhiều mã giảm giá ăn uống tại nhà hàng, rạp chiếu phim (Membership).
- **Nhược điểm**: Giá cước rất đắt đỏ (thường từ 45,000 - 80,000 Won / tháng), bắt buộc đăng ký hợp đồng ràng buộc kéo dài 1-2 năm, nếu huỷ giữa chừng sẽ bị phạt tiền rất nặng.

### 2. SIM MVNO Trả trước (Sự lựa chọn ưu việt cho du học sinh)
- **Ưu điểm**:
  - Không cần ký hợp đồng ràng buộc phức tạp, có thể huỷ bất cứ lúc nào.
  - Giá cước cực kỳ hạt dẻ kinh tế: Chỉ từ 15,000 Won - 25,000 Won đã có ngay 4G tốc độ cao không giới hạn.
  - Sử dụng chung cột sóng của KT hoặc LGU+ nên độ phủ sóng mượt mà 100% y hệt nhà mạng chính.
- **Nhược điểm**: Không có nhiều ưu đãi membership đi kèm.

### Chương trình đặc biệt: SIM Miễn phí 3 tháng cho sinh viên mới nhập cảnh
Để tiếp sức cho thế hệ du học sinh Việt Nam mới tới Hàn Quốc học tập, **HOANGHIEP.STORE** triển khai chương trình tặng **SIM miễn phí 3 tháng đầu cước sử dụng**. Bạn sẽ nhận được:
- 📱 Gói cước nghe gọi miễn phí nội mạng.
- 📶 Dung lượng 4G sử dụng miễn phí liên tục 90 ngày.
- 📱 Không cọc, không phát sinh chi phí ẩn.
- 📱 Hỗ trợ đăng ký nhanh gọn bằng hộ chiếu gốc vô cùng tiện lợi.

Hãy nhấp ngay vào trang **SIM HÀN QUỐC** trên menu của chúng tôi để điền thông tin đăng ký nhận SIM trực tiếp tại Việt Nam trước khi bay hoặc giao hỏa tốc đến trường học của bạn tại Hàn Quốc nhé!`,
    category: 'sim-wifi',
    thumbnailUrl: 'https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=600&q=80',
    author: 'Admin Hoàng Hiệp',
    readTime: '5 phút đọc',
    createdAt: '2026-06-05',
    views: 2450
  },
  {
    id: 'blog-5',
    slug: 'wifi-gia-re',
    title: 'Bí quyết đăng ký Wifi cố định giá rẻ, tặng tiền mặt và lắp đặt hỏa tốc tại Daejeon',
    excerpt: 'Học tập và giải trí tẹt ga với hướng dẫn lắp mạng Internet không lo bị hớ giá, nhận ưu đãi miễn phí modem WiFi phát sóng cực xa.',
    content: `Khi dọn ra ngoài ở trọ một phòng (One-room) hoặc ở chung căn hộ với nhóm bạn tại khu vực Daejeon, việc đầu tiên các bạn quan tâm chắc chắn là lắp mạng Internet WiFi cố định để phục vụ học tập nhóm, xem video thuyết trình buổi tối rảnh rỗi hay chiến game cùng đồng đội.

### Thực tế thị trường WiFi tại Hàn Quốc:
Thường khi tự ra đại lý của các hãng lớn của Hàn nộp hồ sơ, bạn sẽ gặp khó khăn vì:
- ❌ Rào cản ngôn ngữ chuyên ngành phức tạp trong việc ký cam kết hợp đồng.
- ❌ Đòi hỏi giấy tờ bảo lãnh tài chính hoặc thời hạn visa còn cực dài mới được lắp.
- ❌ Giá cước bị đẩy lên cao do bị ép mua kèm các dịch vụ tivi, điện thoại bàn không sử dụng.

### Gói Wifi Siêu Ưu Đãi tại HOANGHIEP.STORE (Đối tác KT/LGU+ Daejeon)
Tại khu vực thành phố khoa học Daejeon, Hoàng Hiệp Store tự hào là đơn vị số 1 hỗ trợ cộng đồng sinh viên đăng ký Internet Wifi với các chính sách ưu tuyển:
1. **Giá cước sinh viên siêu rẻ**: Bắt đầu chỉ từ **22,000 Won/tháng** cho đường truyền cáp quang tốc độ cao 500Mbps cực kỳ ổn định.
2. **Khuyến mãi cực đậm**: Tặng ngay modem bộ phát WiFi 2 băng tần trị giá 80,000 Won, miễn phí 100% công lắp đặt của thợ viễn thông. Đặc biệt có gói cam kết tặng thêm tiền mặt hỗ trợ lên tới 100,000 Won hoặc **miễn phí tới 6 tháng cước sử dụng** cho hợp đồng dài hạn.
3. **Thủ tục đơn giản**: Chỉ cần chụp ảnh thẻ ARC cùng địa chỉ căn hộ của bạn, chúng tôi sẽ điều phối kỹ thuật viên người Hàn đến lắp đặt nhanh chóng, hỗ trợ bàn giao chạy thử mượt mới thanh toán cước tháng đầu.

Hãy điền ngay thông tin đăng ký trực tuyến tại trang **WIFI** trên website của chúng tôi để nhận tư vấn chi tiết hoàn toàn miễn phí nhé!`,
    category: 'huong-dan',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80',
    author: 'Hoàng Văn Hiệp (Daejeon Chief Developer)',
    readTime: '4 phút đọc',
    createdAt: '2026-06-01',
    views: 1560
  }
];

export const CUSTOMER_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Nguyễn Minh Anh',
    role: 'Tân sinh viên Đại học Quốc gia Chungnam (CNU)',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'Vừa chân ướt chân ráo sang Hàn được anh Hiệp tặng ngay cái Sim 3 Tháng dùng lướt web vô tư. Sau đó em còn mua thêm một em iPad Air phục vụ học tập tại quán cafe. Cửa hàng hỗ trợ giao tận KTX nhiệt tình lắm ạ!',
    serviceUsed: 'Tặng SIM 3 Tháng + iPad Air M3',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
    tag: 'sim'
  },
  {
    id: 'rev-2',
    name: 'Lê Hoàng Long',
    role: 'Học viên Cao học Đại học KAIST (Trường top 1 công nghệ)',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'Đăng ký Wifi ở Daejeon qua anh Hiệp nhận lắp đặt siêu tốc chỉ sau 24 tiếng. Đường truyền 500Mbps chơi game, tải file bài giảng nhanh khủng khiếp, cước phí lại được giảm sâu cực kỳ hài lòng.',
    serviceUsed: 'Wifi Daejeon 500Mbps',
    imageUrl: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80',
    tag: 'macbook'
  },
  {
    id: 'rev-3',
    name: 'Phạm Quỳnh Chi',
    role: 'Du học sinh Đại học Hannam',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'Tôi đã giới thiệu cả nhóm bạn cùng lớp sang HOANGHIEP.STORE làm thẻ Hanpass tiện lợi, ai nấy đều được nhận 10,000 Won khuyến mại vào ví. Ngoài ra em mua thêm MacBook Air M4 giá siêu hời phục vụ biên tập video.',
    serviceUsed: 'Thẻ Hanpass + MacBook Air M4',
    imageUrl: 'https://images.unsplash.com/photo-1496181130204-7552cc1524e2?auto=format&fit=crop&w=600&q=80',
    tag: 'gift'
  },
  {
    id: 'rev-4',
    name: 'Vũ Đức Mạnh',
    role: 'Du học sinh Đại học Mokwon',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'Lần đầu tiên sắm iPhone 16 Pro tại đây máy cực kỳ đẹp, pin 100% lướt sướng tay. Chế độ bảo hành lỗi 1 đổi 1 của anh Hiệp giúp em cực kỳ an tâm trong quá trình học tập xa quê hương.',
    serviceUsed: 'iPhone 16 Pro lướt 99%',
    imageUrl: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=600&q=80',
    tag: 'iphone'
  }
];

export const FAQS_LIST: FAQ[] = [
  {
    question: 'Làm thế nào để đăng ký nhận SIM miễn phí 3 tháng cho sinh viên mới?',
    answer: 'Bạn chỉ cần có hộ chiếu gốc kèm hình chụp visa nhập cảnh còn thời hạn. Đơn giản điền vào Form Đăng ký trên trang "SIM" của website HOANGHIEP.STORE, nhân viên của chúng tôi sẽ giao SIM miễn phí trực tiếp qua bưu điện về tận địa chỉ trường học/ký túc xá của bạn tại Hàn Quốc, hoặc bạn có thể ghé trực tiếp quầy để lấy nhanh!',
    category: 'sim'
  },
  {
    question: 'Chưa có thẻ ARC (thẻ ngoại kiều) thì có lắp đặt được Wifi cố định hay không?',
    answer: 'Có! HOANGHIEP.STORE hỗ trợ tạo hồ sơ lắp đặt Wifi đặc cách sử dụng Hộ chiếu cá nhân trong giai đoạn đầu mới sang Hàn Quốc. Kỹ thuật viên của chúng tôi sẽ xử lý nhanh để bạn có mạng ổn định ngay khi dọn vào phòng trọ mới.',
    category: 'wifi'
  },
  {
    question: 'Tại sao làm thẻ Hanpass thông qua Hoàng Hiệp Store lại được tặng thêm 10,000 Won?',
    answer: 'Chúng tôi là đối tác phát triển chiến lược của ứng dụng thanh toán quốc tế Hanpass Hàn Quốc cho cộng đồng người Việt. Khoản tiền 10,000 Won là quà tặng độc quyền của Hanpass trích từ quỹ tiếp thị trực tiếp tới khách hàng đăng ký qua hệ thống phân phối của Hoàng Hiệp Store.',
    category: 'hanpass'
  },
  {
    question: 'Điện thoại, iPad và Macbook bán tại HOANGHIEP.STORE có chính sách bảo hành ra sao?',
    answer: 'Tất cả các dòng Apple chúng tôi bán ra đều cam kết là hàng xách tay chính hãng Apple Hàn Quốc hoặc Quốc Tế. Đối với hàng Mới 100% nguyên seal được bảo hành chính hãng Apple Việt-Hàn trọn vẹn 12 tháng. Đối với máy Lướt 99% lỗi 1 đổi 1 trong vòng 30 ngày và bảo hành phần cứng ưu đãi 6 tháng cho du học sinh.',
    category: 'mua-hang'
  }
];
