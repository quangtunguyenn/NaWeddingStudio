// Toàn bộ nội dung dễ thay đổi (giá, địa chỉ, trang phục, album) nằm ở đây.
export const shop = {
  tel: '0972921904', telShow: '0972 921 904',
  zalo: 'https://zalo.me/0972921904',
  messenger: 'https://m.me/100089739132248',
  facebook: 'https://www.facebook.com/profile.php?id=100089739132248',
  places: [
    { name: 'Chi nhánh 1, Đức Trọng', addr: '678 Quốc Lộ 20, Liên Nghĩa, Đức Trọng, Lâm Đồng',
      link: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('678 Quốc Lộ 20, Liên Nghĩa, Đức Trọng, Lâm Đồng'),
      // Google chưa định vị được số nhà này, nên khung chỉ hiện khu vực Liên Nghĩa. Có link Maps của chi nhánh 1 thì thay vào đây.
      embed: 'https://www.google.com/maps?q=' + encodeURIComponent('Thị trấn Liên Nghĩa, Đức Trọng, Lâm Đồng') + '&z=14&output=embed' },
    // Link Maps khách gửi trỏ về "Na Wedding II" (toạ độ Thạnh Mỹ) nên gắn cho chi nhánh 2
    { name: 'Chi nhánh 2, Đơn Dương', addr: '274 Đường 2/4, Thạnh Mỹ, Đơn Dương, Lâm Đồng',
      link: 'https://maps.app.goo.gl/LBZbiL69SLjpcyTo6',
      embed: 'https://www.google.com/maps?q=11.7607501,108.486324&z=16&output=embed' },
  ],
};

// Giá lấy từ bài đăng Facebook của Na Wedding (ảnh chụp ngày 24/12/2026)
export type Item = { id: string; name: string; price?: number; note?: string; list?: string[]; text?: string };
export const prices: (Item & { price: number })[] = [
  { id: 'tron-goi', name: 'Trọn gói ngày cưới', price: 5200000, note: '',
    list: ['1 lần makeup cô dâu + phụ kiện', '1 váy sân khấu', '1 váy đi bàn', '1 vest chú rể', '1 cặp áo dài dâu rể', 'Tặng makeup mẹ dâu'],
    text: 'Không tính phí makeup tại nhà cô dâu.' },
  { id: 'anh-studio', name: 'Ảnh cổng tại studio', price: 3200000, note: 'từ', text: '2 ảnh cổng, chụp 2 concept tại studio.' },
  { id: 'anh-da-lat', name: 'Ảnh cổng ngoại cảnh Đà Lạt', price: 5500000, note: 'từ', text: 'Chụp giữa đồi cỏ, hồ nước và rừng thông Đà Lạt.' },
];
export const quotes: Item[] = [
  { id: 'thue-do', name: 'Thuê váy cưới, áo dài, vest, hỷ phục' },
  { id: 'be-le', name: 'Đồ bê lễ' },
  { id: 'makeup', name: 'Makeup mẹ cô dâu, kỷ yếu, tiệc và sự kiện' },
  { id: 'xe-hoa', name: 'Xe hoa cưới hỏi' },
  { id: 'khoa-hoc', name: 'Khóa học makeup' },
];

export const cats: [string, string][] = [['vay', 'Váy cưới'], ['aodai', 'Áo dài'], ['vest', 'Vest chú rể'], ['hy', 'Hỷ phục']];
export type Wear = { id: string; cat: string; name: string; desc: string; imgs: string[] };
export const wear: Wear[] = ([
  ['vay-tre-vai', 'vay', 'Váy satin trễ vai, corset đính ngọc', 'Chân váy satin xếp ly lớn, đi cùng voan dài viền ren.', ['25', '14', '30']],
  ['vay-hoa-bac', 'vay', 'Váy satin cúp ngang, họa tiết bạc', 'Thân corset đính họa tiết bạc chạy dọc eo, voan điểm hạt.', ['53', '44', '50']],
  ['vay-dinh-ket', 'vay', 'Váy đính kết tay dài', 'Cổ chữ V, thân và tay áo đính kết dày, chân váy satin phồng.', ['58', '56', '57']],
  ['vay-ren-tay-dai', 'vay', 'Váy ren tay dài, cổ thuyền', 'Phần vai và tay bằng ren mềm, chân váy trơn rất rộng.', ['55']],
  ['vay-phong-lon', 'vay', 'Váy phồng viền ngực đính đá', 'Satin trơn, tà rộng, hợp chụp studio và lên sân khấu.', ['31', '34', '9']],
  ['vay-ta-roi', 'vay', 'Váy suông cúp ngang, tà rời', 'Dáng ôm gọn, tà phụ hai bên, dễ di chuyển khi đi bàn.', ['17', '27', '40']],
  ['vay-hoa-noi', 'vay', 'Váy cúp ngực hoa nổi', 'Họa tiết hoa nổi trên nền satin, hợp ngoại cảnh.', ['18', '11', '43']],
  ['vay-vai-ren', 'vay', 'Váy satin vai ren', 'Thân ren, chân váy satin suông rộng, voan dài.', ['49', '21']],
  ['ao-dai-voan-do', 'aodai', 'Áo dài voan đỏ hai lớp', 'Lớp voan mỏng phủ ngoài, cổ đứng, ngực đính kết.', ['22', '26', '42', '16']],
  ['ao-dai-gam-do', 'aodai', 'Áo dài gấm đỏ tay loe', 'Cổ đứng, tay loe thắt nơ, hợp lễ vu quy và đám hỏi.', ['59', '23', '24']],
  ['cap-ao-dai-trang', 'aodai', 'Cặp áo dài trắng dâu rể', 'Cô dâu đội mấn trắng, chú rể áo dài cùng tông.', ['28', '32']],
  ['vest-den', 'vest', 'Tuxedo đen ve satin', 'Một khuy, ve satin bóng, đi cùng nơ đen.', ['33', '35', '7']],
  ['vest-navy', 'vest', 'Vest xanh navy', 'Hai khuy, cà vạt tối màu, dáng gọn.', ['51', '3', '39']],
  ['vest-trang-kem', 'vest', 'Tuxedo trắng kem', 'Hai hàng khuy, phối quần đen và nơ đen.', ['47', '15']],
  ['vest-trang-ve-den', 'vest', 'Vest trắng ve đen', 'Áo trắng phối ve đen, quần trắng.', ['41']],
  ['vest-den-hai-hang', 'vest', 'Vest đen hai hàng khuy', 'Dáng cổ điển, sơ mi trắng và nơ đen.', ['29', '54', '4']],
  ['co-phuc-doi', 'hy', 'Cổ phục đôi đỏ và xanh', 'Cặp áo tay thụng cho cô dâu chú rể, đi kèm khăn vấn.', ['12', '5', '6']],
] as [string, string, string, string, string[]][]).map(([id, cat, name, desc, imgs]) => ({ id, cat, name, desc, imgs: imgs.map(i => i.padStart(2, '0')) }));

export const kinds: [string, string][] = [['dalat', 'Ngoại cảnh Đà Lạt'], ['studio', 'Studio'], ['le', 'Ngày lễ'], ['beauty', 'Ảnh beauty']];
export const shoots = ([
  ['ho-va-doi-co', 'dalat', 'Hồ và đồi cỏ', ['48', '10', '18', '1', '43', '11', '2', '29', '4']],
  ['phong-trang', 'studio', 'Phông trắng và hoa rum', ['34', '0', '7', '35', '9', '33', '31']],
  ['vuon-da', 'dalat', 'Vườn đá', ['21', '47', '49', '15']],
  ['co-phuc', 'studio', 'Cổ phục trên phông đỏ', ['12', '5', '06']],
  ['tulip', 'studio', 'Vest navy và tulip trắng', ['03', '17', '39', '27', '51', '40']],
  ['ngay-le', 'le', 'Ngày lễ của cô dâu chú rể', ['08', '32', '28', '59', '23', '24']],
  ['co-dau', 'beauty', 'Chân dung cô dâu', ['25', '57', '53', '55', '50', '58']],
] as [string, string, string, string[]][]).map(([id, kind, name, imgs]) => ({ id, kind, name, imgs: imgs.map(i => i.padStart(2, '0')) }));

export const nav: [string, string][] = [['#ve-chung-toi', 'Về Na'], ['#bang-gia', 'Bảng giá'], ['#trang-phuc', 'Trang phục'], ['#album', 'Album'], ['#dich-vu', 'Dịch vụ'], ['#quy-trinh', 'Quy trình'], ['#khoa-hoc', 'Khóa học'], ['#lien-he', 'Liên hệ']];
export const vnd = (n: number) => n.toLocaleString('vi-VN') + 'đ';
