
const DEFAULT_PLANTS = [
  {
    id: 1,
    name: 'Sen đá',
    category: 'indoor',
    price: 85000,
    datePlanted: '2026-01-10',
    description: 'Cây mọng nước dễ chăm, ưa sáng gián tiếp. Tưới ít nước, chịu hạn tốt, rất phù hợp cho người bận rộn.',
    image: 'https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=600&q=80'
  },
  {
    id: 2,
    name: 'Trầu bà',
    category: 'indoor',
    price: 120000,
    datePlanted: '2026-02-15',
    description: 'Cây lọc không khí tuyệt vời, dễ trồng trong nhà. Lá xanh bóng đẹp, thích hợp đặt ở góc phòng.',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=600&q=80'
  },
  {
    id: 3,
    name: 'Hoa hồng',
    category: 'outdoor',
    price: 250000,
    datePlanted: '2026-03-03',
    description: 'Hoa hồng đỏ thắm, biểu tượng của tình yêu. Cần nắng tốt, tưới nước đều đặn và bón phân định kỳ.',
    image: 'https://images.unsplash.com/photo-1495490138452-c17430c4be91?w=600&q=80'
  },
  {
    id: 4,
    name: 'Xoài cát Hòa Lộc',
    category: 'fruit',
    price: 450000,
    datePlanted: '2026-04-01',
    description: 'Giống xoài đặc sản miền Nam, thịt vàng, ngọt thanh, thơm. Trồng được trong chậu lớn hoặc ngoài vườn.',
    image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&q=80'
  },
  {
    id: 5,
    name: 'Xương rồng cầu vàng',
    category: 'outdoor',
    price: 60000,
    datePlanted: '2026-01-20',
    description: 'Cây xương rồng hình cầu, dễ trồng, không cần tưới nhiều. Nở hoa màu vàng rực vào mùa hè.',
    image: 'https://images.unsplash.com/photo-1526397751294-331021109fbd?w=600&q=80'
  },
  {
    id: 6,
    name: 'Lan hồ điệp',
    category: 'indoor',
    price: 380000,
    datePlanted: '2026-02-08',
    description: 'Hoa lan cao cấp, nở hoa kéo dài 2-3 tháng. Thích hợp trang trí nội thất, không cần tưới nhiều.',
    image: 'https://images.unsplash.com/photo-1567696153798-9111f9cd3d0d?w=600&q=80'
  },
  {
    id: 7,
    name: 'Dừa cảnh mini',
    category: 'indoor',
    price: 290000,
    datePlanted: '2025-12-05',
    description: 'Dừa cảnh dáng nhỏ xinh, lá xanh tươi. Phù hợp đặt trong phòng khách hoặc sảnh văn phòng.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'
  },
  {
    id: 8,
    name: 'Ổi lê Đài Loan',
    category: 'fruit',
    price: 320000,
    datePlanted: '2026-03-18',
    description: 'Giống ổi lê ngọt, trái to, ít hạt. Trồng trong chậu cỡ 30-40cm, ra trái quanh năm.',
    image: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?w=600&q=80'
  },
  {
    id: 9,
    name: 'Bonsai tùng la hán',
    category: 'outdoor',
    price: 1500000,
    datePlanted: '2024-06-15',
    description: 'Cây bonsai tùng la hán già, dáng đẹp, tuổi thọ cao. Cần ánh nắng và không khí thoáng.',
    image: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=600&q=80'
  },
  {
    id: 10,
    name: 'Cúc vạn thọ',
    category: 'outdoor',
    price: 45000,
    datePlanted: '2026-05-01',
    description: 'Hoa cúc vạn thọ màu vàng cam rực rỡ, thường trồng dịp Tết. Dễ trồng, hoa bền màu.',
    image: 'https://cdn2.fptshop.com.vn/unsafe/1920x0/filters:format(webp):quality(75)/cuc_van_tho_dbb3f2eb18.jpg'
  },
  {
    id: 11,
    name: 'Cây mai vàng',
    category: 'outdoor',
    price: 850000,
    datePlanted: '2024-11-10',
    description: 'Mai vàng 5 cánh truyền thống, nở hoa đúng dịp Tết. Cây lâu năm, dáng đẹp tự nhiên.',
    image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&q=80'
  },
  {
    id: 12,
    name: 'Chanh tứ quý',
    category: 'fruit',
    price: 270000,
    datePlanted: '2025-09-22',
    description: 'Chanh không hạt, ra trái quanh năm, vỏ mỏng nhiều nước. Trồng chậu 25-30cm rất sai trái.',
    image: 'https://images.unsplash.com/photo-1590502593747-42a996133562?w=600&q=80'
  },
  {
    id: 13,
    name: 'Bạch môn',
    category: 'indoor',
    price: 95000,
    datePlanted: '2026-01-28',
    description: 'Cây lọc không khí cực tốt, hoa trắng tinh khiết. Ưa bóng mát, không cần nhiều ánh sáng.',
    image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=600&q=80'
  },
  {
    id: 14,
    name: 'Cây sung cảnh',
    category: 'indoor',
    price: 420000,
    datePlanted: '2025-07-14',
    description: 'Cây sung Ficus dáng bonsai nhỏ gọn, biểu tượng may mắn tài lộc. Chịu ánh sáng yếu tốt.',
    image: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=600&q=80'
  },
  {
    id: 15,
    name: 'Hoa lavender',
    category: 'outdoor',
    price: 150000,
    datePlanted: '2026-04-20',
    description: 'Hoa oải hương tím mộng mơ, mùi thơm dịu nhẹ giúp thư giãn. Phù hợp trồng ban công.',
    image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=600&q=80'
  },
  {
    id: 16,
    name: 'Cà chua bi',
    category: 'fruit',
    price: 55000,
    datePlanted: '2026-03-30',
    description: 'Cà chua bi sai trái, màu đỏ cam bắt mắt. Trồng chậu nhỏ trên ban công, thu hoạch sau 60-75 ngày.',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&q=80'
  },
  {
    id: 17,
    name: 'Kim ngân',
    category: 'indoor',
    price: 185000,
    datePlanted: '2026-02-22',
    description: 'Cây kim ngân (Pothos) leo trụ đẹp, lá vàng xanh đan xen. Rất dễ trồng, hợp góc phòng thiếu sáng.',
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=600&q=80'
  },
  {
    id: 18,
    name: 'Thông đỏ Đà Lạt',
    category: 'outdoor',
    price: 680000,
    datePlanted: '2024-12-25',
    description: 'Cây thông đỏ trồng chậu, không khí mát lạnh. Phù hợp sân vườn hoặc biệt thự rộng.',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80'
  },
  {
    id: 19,
    name: 'Đu đủ ruột đỏ',
    category: 'fruit',
    price: 135000,
    datePlanted: '2026-05-05',
    description: 'Đu đủ lùn ruột đỏ, sai trái, thu hoạch sau 6-8 tháng. Giống ghép cho trái to và ngọt.',
    image: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=600&q=80'
  },
  {
    id: 20,
    name: 'Hoa huệ tây',
    category: 'indoor',
    price: 220000,
    datePlanted: '2026-04-10',
    description: 'Hoa huệ tây (Lily) cánh trắng hoặc hồng, hương thơm dịu. Trồng chậu trong phòng rất thanh lịch.',
    image: 'https://images.unsplash.com/photo-1490750967868-88df5691a461?w=600&q=80'
  },
  {
    id: 21,
    name: 'Bưởi năm roi',
    category: 'fruit',
    price: 390000,
    datePlanted: '2025-08-08',
    description: 'Giống bưởi đặc sản miền Tây, vỏ mỏng, múi ráo nước, vị ngọt thanh ít chua. Trái to đều.',
    image: 'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?w=600&q=80'
  },
  {
    id: 22,
    name: 'Lộc vừng',
    category: 'outdoor',
    price: 560000,
    datePlanted: '2025-06-20',
    description: 'Lộc vừng hoa đỏ rủ đẹp, biểu tượng thịnh vượng. Thường trồng bên ao hồ hoặc bờ nước.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'
  }
];