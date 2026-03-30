export interface Listing {
  id: string;
  isVip?: boolean;
  title: string;
  price: string;
  area: string;
  location: string;
  address: string;
  description: string;
  author: string;
  agentName?: string;
  phone?: string;
  hasVideo?: boolean;
  slug: string;
  image: string;
  images?: string[];
  imageCount?: number;
  time?: string;
  postedTime?: string;
  details?: { label: string; value: string | React.ReactNode }[];
  rating?: number;
  amenities?: string[];
  status?: 'available' | 'rented' | 'maintenance';
  tenantId?: string;
  contractId?: string;
  // Phase 9: Core Logic Fields
  deposit?: string;
  electricityPrice?: string;
  waterPrice?: string;
  serviceFee?: string;
  rules?: string[];
  hostStats?: {
    joinTime: string;
    responseRate: string;
    totalListings: number;
    verified: boolean;
  };
  poi?: {
    name: string;
    distance: string;
    time: string;
    category: 'education' | 'health' | 'market' | 'transport';
  }[];
  monthlyViews?: number;
  savingCount?: number;
}

export interface Tenant {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar?: string;
  idNumber: string;
  hometown: string;
  job: string;
  roomId: string;
}

export interface Contract {
  id: string;
  tenantId: string;
  roomId: string;
  startDate: string;
  endDate: string;
  deposit: number;
  monthlyRent: number;
  status: 'active' | 'expired' | 'terminated';
  terms: string[];
}

export const LISTINGS: Listing[] = [
  {
    id: "703673",
    isVip: true,
    title: "CHÍNH CHỦ CHO THUÊ PHÒNG TẠI QUẬN 12, GIÁ CHỈ TỪ 2.3 TRIỆU",
    price: "2.3 triệu/tháng",
    area: "34 m²",
    location: "Quận 12, Hồ Chí Minh",
    address: "140/40/63/2 Vườn Lài, An Phú Đông, Quận 12, Hồ Chí Minh",
    description: "Hệ thống phòng trọ cao cấp Vườn Lài - Mang đến không gian sống an toàn và tiện nghi:\n\n• Vị trí: Cực kỳ thuận tiện, ngay mặt tiền hẻm lớn 140 Vườn Lài, giáp Gò Vấp, di chuyển sang ĐH Nguyễn Tất Thành chỉ 5 phút.\n• Đặc điểm phòng: Diện tích 34m2 vô cùng rộng rãi, có gác lửng đúc cao, kệ bếp đá hoa cương sạch sẽ, bồn rửa chén tiện lợi. Toilet riêng trong phòng, thiết bị vệ sinh cao cấp.\n• An ninh tuyệt đối: Ra vào bằng khóa vân tay hiện đại, hệ thống Camera giám sát 24/7 toàn bộ khu vực hành lang và hầm xe.\n• Hệ thống PCCC: Trang bị đầy đủ tiêu chuẩn PCCC, mặt nạ chống khói và bình chữa cháy tại mỗi tầng, đảm bảo an toàn tối đa cho cư dân.\n• Tiện ích đi kèm: Wifi tốc độ cao riêng từng lầu, khu vực để xe rộng rãi, không chung chủ, giờ giấc hoàn toàn tự do.",
    author: "Nguyễn Hữu Bình",
    agentName: "Nguyễn Hữu Bình",
    phone: "0903691580",
    slug: "cho-thue-phong-tro-quan-12-chinh-chu",
    image: "/images/listing/room-1.png",
    images: ["/images/listing/room-1.png", "/images/listing/room-2.png", "/images/listing/room-3.png"],
    imageCount: 15,
    time: "Hôm nay",
    postedTime: "8 giờ trước",
    rating: 5,
    details: [
      { label: "Mã tin", value: "#703673" },
      { label: "Khu vực", value: "Cho thuê phòng trọ Quận 12" },
      { label: "Loại tin", value: "Phòng trọ" },
      { label: "Đối tượng", value: "Tất cả" },
      { label: "Gói tin", value: "Tin VIP 2" },
      { label: "Ngày đăng", value: "26/03/2026" },
      { label: "Ngày hết hạn", value: "31/03/2026" },
    ],
    deposit: "2.300.000đ (1 tháng)",
    electricityPrice: "3.500đ/kwh",
    waterPrice: "100.000đ/người",
    serviceFee: "150.000đ (Wifi + Rác)",
    rules: ["Giờ giấc tự do", "Không chung chủ", "Được nuôi thú cưng", "Giới hạn 2 người"],
    hostStats: {
      joinTime: "3 năm",
      responseRate: "98%",
      totalListings: 12,
      verified: true
    },
    amenities: ["Kệ bếp", "Không chung chủ", "Giờ giấc tự do", "Camera an ninh", "Chỗ để xe", "Wifi tốc độ cao", "Có gác"],
    poi: [
      { name: "ĐH Nguyễn Tất Thành", distance: "450m", time: "6 phút bộ", category: "education" },
      { name: "Chợ Thạnh Lộc", distance: "800m", time: "3 phút xe", category: "market" },
      { name: "Bệnh viện Quận 12", distance: "2.5km", time: "8 phút xe", category: "health" },
      { name: "Bến xe Ngã Tư Ga", distance: "1.2km", time: "5 phút xe", category: "transport" }
    ],
    monthlyViews: 1240,
    savingCount: 85
  },
  {
    id: "801456",
    isVip: true,
    title: "KYTUCXA.COM.VN CHI NHÁNH Q7 TRỌN GÓI 1TR1 GẦN LOTTE MART",
    price: "1.1 triệu/tháng",
    area: "20 m²",
    location: "Quận 7, Hồ Chí Minh",
    address: "Đường số 9, Phường Tân Kiểng, Quận 7, Hồ Chí Minh",
    description: "Hệ thống Ký túc xá cao cấp Homestay Hoàng Phúc - Chi nhánh Quận 7:\n\n• Vị trí thuận lợi: Giáp Quận 4, Quận 1, cách Lotte Mart Q7 chỉ 300m. Gần các trường đại học: Tôn Đức Thắng, RMIT, Marketing.\n• Tiện nghi phòng: Phòng máy lạnh 24/24, trang bị giường tầng sắt cao cấp có nệm, drap mới. Có tủ cá nhân riêng biệt, bàn làm việc chung.\n• An ninh & Dịch vụ: Ra vào khóa vân tay, có quản lý túc trực đảm bảo trật tự. Giờ giấc tự do, không chung chủ.\n• Giá thuê trọn gói: ĐÃ BAO GỒM điện, nước, wifi, phí gửi xe, nước uống và dịch vụ dọn vệ sinh phòng 3 lần/tuần.\n• An toàn: Trang bị đầy đủ hệ thống PCCC, thang thoát hiểm và mặt nạ phòng độc tại mỗi phòng.",
    author: "Hoàng Phúc",
    agentName: "Hoàng Phúc",
    phone: "0931313570",
    hasVideo: true,
    slug: "ky-tuc-xa-quan-7-tron-goi",
    image: "/images/listing/room-2.png",
    images: ["/images/listing/room-2.png", "/images/listing/room-1.png", "/images/listing/room-3.png"],
    imageCount: 8,
    time: "2 giờ trước",
    postedTime: "Tối qua",
    rating: 4,
    details: [
      { label: "Mã tin", value: "#801456" },
      { label: "Khu vực", value: "Cho thuê phòng ở ghép Quận 7" },
      { label: "Loại tin", value: "Ở ghép / KTX" },
      { label: "Đối tượng", value: "Sinh viên, Người đi làm" },
      { label: "Gói tin", value: "Tin VIP 1" },
      { label: "Ngày đăng", value: "27/03/2026" },
      { label: "Ngày hết hạn", value: "10/04/2026" },
    ],
    deposit: "500.000đ",
    electricityPrice: "0đ (Trọn gói)",
    waterPrice: "0đ (Trọn gói)",
    serviceFee: "0đ (Trọn gói)",
    rules: ["Giờ giấc tự do", "Không hút thuốc", "Giữ vệ sinh chung", "Có bảo vệ 24/7"],
    hostStats: {
      joinTime: "5 năm",
      responseRate: "100%",
      totalListings: 45,
      verified: true
    },
    amenities: ["Máy lạnh", "Wifi tốc độ cao", "Chỗ để xe", "Bảo vệ 24/24", "Camera an ninh", "Có gác"],
    poi: [
      { name: "Lotte Mart Quận 7", distance: "300m", time: "4 phút bộ", category: "market" },
      { name: "ĐH Tôn Đức Thắng", distance: "1.2km", time: "5 phút xe", category: "education" },
      { name: "ĐH RMIT", distance: "2km", time: "7 phút xe", category: "education" },
      { name: "Trạm Bus Lotte", distance: "250m", time: "3 phút bộ", category: "transport" }
    ],
    monthlyViews: 3500,
    savingCount: 210
  },
  {
    id: "902233",
    isVip: true,
    title: "KÝ TÚC XÁ QUẬN 5 – BAO ĐIỆN NƯỚC, ĐỂ XE – GẦN ĐH SÀI GÒN 100M",
    price: "1.3 triệu/tháng",
    area: "20 m²",
    location: "Quận 5, Hồ Chí Minh",
    address: "51/22 Nguyễn Trãi, Quận 5, Hồ Chí Minh",
    description: "Kytucxa.com.vn Chi nhánh Quận 5 - Không gian sống lý tưởng cho Sinh viên:\n\n• Vị trí đắc địa: Ngay trung tâm Quận 5, cách ĐH Sài Gòn 100m, ĐH Sư Phạm 200m. Khu vực sầm uất, an ninh.\n• Cơ sở vật chất: Phòng rộng, thoáng mát, có ban công. Giường tầng chắc chắn, nệm êm. Có khu vực nấu ăn và khu vực phơi đồ riêng biệt.\n• An ninh: Hệ thống camera giám sát toàn bộ tòa nhà, ra vào vân tay. Môi trường sống văn minh, yên tĩnh dành cho sinh viên.\n• Tiện ích: Đã bao gồm trọn gói điện nước và wifi cáp quang tốc độ cao. Có người dọn dẹp vệ sinh khu vực chung hàng ngày.\n• An toàn cháy nổ: Hệ thống báo cháy đạt chuẩn, có lối thoát hiểm riêng.",
    author: "Hoàng Phúc",
    agentName: "Hoàng Phúc",
    phone: "0931313570",
    slug: "ky-tuc-xa-quan-5-gia-re",
    image: "/images/listing/room-3.png",
    images: ["/images/listing/room-3.png", "/images/listing/room-2.png", "/images/listing/room-1.png"],
    imageCount: 12,
    time: "5 giờ trước",
    postedTime: "Sáng nay",
    rating: 5,
    details: [
      { label: "Mã tin", value: "#902233" },
      { label: "Khu vực", value: "Cho thuê phòng ở ghép Quận 5" },
      { label: "Loại tin", value: "Ở ghép / KTX" },
      { label: "Đối tượng", value: "Sinh viên" },
      { label: "Gói tin", value: "Tin VIP Silver" },
      { label: "Ngày đăng", value: "28/03/2026" },
      { label: "Ngày hết hạn", value: "28/04/2026" },
    ],
    deposit: "500.000đ",
    electricityPrice: "0đ (Trọn gói)",
    waterPrice: "0đ (Trọn gói)",
    serviceFee: "0đ (Trọn gói)",
    rules: ["Giờ giấc tự do", "Không tụ tập bạn bè", "Giờ im lặng sau 23h"],
    hostStats: {
      joinTime: "5 năm",
      responseRate: "100%",
      totalListings: 45,
      verified: true
    },
    amenities: ["Máy lạnh", "Wifi tốc độ cao", "Chỗ để xe", "Bảo vệ 24/24", "Có tủ lạnh", "Tivi"],
    poi: [
      { name: "ĐH Sài Gòn", distance: "100m", time: "1 phút bộ", category: "education" },
      { name: "ĐH Sư Phạm TP.HCM", distance: "200m", time: "2 phút bộ", category: "education" },
      { name: "Chợ An Đông", distance: "1km", time: "5 phút xe", category: "market" },
      { name: "Bệnh viện Chợ Rẫy", distance: "2km", time: "10 phút xe", category: "health" }
    ],
    monthlyViews: 2800,
    savingCount: 156
  },
  {
    id: "603344",
    title: "Căn hộ Studio Quận 1, Full nội thất cao cấp, Ban công thoáng",
    price: "8.5 triệu/tháng",
    area: "35 m²",
    location: "Quận 1, Hồ Chí Minh",
    address: "Lý Tự Trọng, Phường Bến Thành, Quận 1, Hồ Chí Minh",
    description: "Căn hộ dịch vụ cao cấp ngay trung tâm Sài Gòn (Lý Tự Trọng, Quận 1):\n\n• Thiết kế: Căn hộ Studio hiện đại, trang bị đầy đủ nội thất cao cấp: Giường, nệm, tủ quần áo, bàn trang điểm, sofa, bàn làm việc.\n• Tiện nghi: Bếp nấu ăn đầy đủ dụng cụ, tủ lạnh, tivi Smart, máy lạnh Inverter tiết kiệm điện. Có ban công rộng, view thành phố cực đẹp.\n• Dịch vụ: Thay drap giường và dọn vệ sinh phòng 2 lần/tuần. Giặt sấy trong tòa nhà cực kỳ tiện lợi.\n• An ninh: Bảo vệ 24/7, thang máy thẻ từ tầng cao. Hệ thống PCCC đạt chuẩn resort, cảm biến khói tự động.\n• Vị trí: Cách chợ Bến Thành 300m, gần công viên Tao Đàn, xung quanh đầy đủ tiện ích nhà hàng, quán cafe sang trọng.",
    author: "Thanh Trúc",
    agentName: "Thanh Trúc",
    phone: "0909 888 777",
    slug: "can-ho-studio-quan-1-full-noi-that",
    image: "/images/listing/room-1.png",
    images: ["/images/listing/room-1.png", "/images/listing/room-3.png", "/images/listing/room-2.png"],
    imageCount: 10,
    time: "1 giờ trước",
    postedTime: "1 giờ trước",
    rating: 5,
    details: [
      { label: "Mã tin", value: "#603344" },
      { label: "Khu vực", value: "Cho thuê căn hộ Quận 1" },
      { label: "Loại tin", value: "Căn hộ dịch vụ" },
      { label: "Đối tượng", value: "Cá nhân, Chuyên gia" },
      { label: "Gói tin", value: "Tin Thường" },
      { label: "Ngày đăng", value: "29/03/2026" },
      { label: "Ngày hết hạn", value: "29/04/2026" },
    ],
    deposit: "8.500.000đ",
    electricityPrice: "4.000đ/kwh",
    waterPrice: "150.000đ/tháng",
    serviceFee: "200.000đ (Quản lý + Rác)",
    rules: ["Giờ giấc tự do", "Cho người nước ngoài thuê", "Không vật nuôi", "Số lượng 2 người lớn"],
    hostStats: {
      joinTime: "2 năm",
      responseRate: "95%",
      totalListings: 8,
      verified: true
    },
    amenities: ["Máy lạnh", "Tủ lạnh", "Tivi", "Kệ bếp", "Thang máy", "Bảo vệ 24/24", "Wifi tốc độ cao", "Có gác", "Máy giặt"]
  },
  {
    id: "504455",
    title: "Phòng trọ ban công Bình Thạnh, Gần Hàng Xanh, Đầy đủ tiện nghi",
    price: "4.5 triệu/tháng",
    area: "25 m²",
    location: "Bình Thạnh, Hồ Chí Minh",
    address: "Đường Xô Viết Nghệ Tĩnh, Phường 25, Quận Bình Thạnh, Hồ Chí Minh",
    description: "Phòng trọ mới xây cực thoáng ngay ngã tư Hàng Xanh:\n\n• Cấu trúc: Phòng mới 100%, có ban công riêng mỗi phòng lấy gió và ánh sáng tự nhiên. Kệ bếp riêng biệt, sạch sẽ.\n• Nội thất: Đồ mới hoàn toàn bao gồm Máy lạnh, Tủ lạnh, Tủ quần áo âm tường tiết kiệm diện tích.\n• An ninh: Hệ thống ra vào bằng vân tay, bãi đậu xe rộng rãi có Camera 24/24. Không chung chủ, bạn bè đến chơi thoải mái.\n• PCCC: Được trang bị đầy đủ vòi phun nước tự động và hệ thống báo cháy tại mỗi phòng, cực kỳ an toàn.\n• Kết nối: Cách trung tâm Quận 1 chỉ 5 phút đi xe, sát cạnh các trường đại học: Hutech, Ngoại Thương, Giao Thông Vận Tải.",
    author: "Minh Tâm",
    agentName: "Minh Tâm",
    phone: "0934 555 666",
    slug: "phong-tro-binh-thanh-gan-hang-xanh",
    image: "/images/listing/room-2.png",
    images: ["/images/listing/room-2.png", "/images/listing/room-1.png", "/images/listing/room-3.png"],
    imageCount: 6,
    time: "3 giờ trước",
    postedTime: "3 giờ trước",
    rating: 4,
    details: [
      { label: "Mã tin", value: "#504455" },
      { label: "Khu vực", value: "Cho thuê phòng trọ Bình Thạnh" },
      { label: "Loại tin", value: "Phòng trọ" },
      { label: "Gói tin", value: "Tin Tiêu điểm" },
      { label: "Ngày đăng", value: "29/03/2026" },
    ],
    amenities: ["Có máy lạnh", "Có tủ lạnh", "Kệ bếp", "Không chung chủ", "Giờ giấc tự do", "Có hầm để xe", "Bảo vệ 24/24"]
  },
  {
    id: "405566",
    title: "Nhà nguyên căn Gò Vấp, Hẻm xe hơi, Phù hợp ở gia đình",
    price: "7 triệu/tháng",
    area: "60 m²",
    location: "Gò Vấp, Hồ Chí Minh",
    address: "Đường Lê Đức Thọ, Phường 15, Quận Gò Vấp, Hồ Chí Minh",
    description: "Cho thuê nhà nguyên căn Gò Vấp - Không gian riêng tư, ấm cúng cho gia đình:\n\n• Cấu trúc: Nhà 1 trệt 1 lầu, diện tích sử dụng 60m2. Gồm 2 phòng ngủ riêng biệt, 2 nhà vệ sinh, phòng khách và bếp rộng.\n• Ưu điểm: Hẻm rộng 6m xe hơi vào tận nhà. Sân trước để xe thoải mái. Nhà mới sơn sửa lại, sạch sẽ vào ở ngay.\n• Khu vực: Dân cư an ninh thông thoáng, gần chợ, trường học, siêu thị Lotte Mart Gò Vấp. Phù hợp cho gia đình có con nhỏ hoặc nhóm sinh viên ở cố định.\n• Pháp lý: Hợp đồng rõ ràng, dài hạn. Điện nước tính theo đơn giá nhà nước nên chi phí cực kỳ rẻ.\n• An toàn: Toàn bộ nhà có hệ thống cửa sắt kiên cố, ban công có chuồng cọp an toàn.",
    author: "Chị Lan",
    agentName: "Chị Lan",
    phone: "0918 222 333",
    slug: "nha-nguyen-can-go-vap-hem-xe-hoi",
    image: "/images/listing/room-3.png",
    images: ["/images/listing/room-3.png", "/images/listing/room-2.png", "/images/listing/room-1.png"],
    imageCount: 15,
    time: "Hôm qua",
    postedTime: "Hôm qua",
    rating: 5,
    details: [
      { label: "Mã tin", value: "#405566" },
      { label: "Khu vực", value: "Cho thuê nhà Gò Vấp" },
      { label: "Loại tin", value: "Nhà nguyên căn" },
      { label: "Ngày đăng", value: "28/03/2026" },
    ],
    amenities: ["Không chung chủ", "Giờ giấc tự do", "Có hầm để xe", "Kệ bếp", "Đầy đủ nội thất"]
  },
  {
    id: "306677",
    title: "Phòng trọ cao cấp Cầu Giấy, Full đồ, Thống Nhất, Hà Nội",
    price: "3.8 triệu/tháng",
    area: "22 m²",
    location: "Cầu Giấy, Hà Nội",
    address: "Đường Xuân Thủy, Dịch Vọng Hậu, Cầu Giấy, Hà Nội",
    description: "Phòng trọ xịn xò ngay trung tâm Cầu Giấy. Full nội thất: Giường, tủ, bàn học, máy lạnh, bình nóng lạnh. Có chỗ để xe máy miễn phí.",
    author: "Anh Đức",
    agentName: "Anh Đức",
    phone: "0988 123 456",
    slug: "phong-tro-cau-giay-full-do-gia-re",
    image: "/images/listing/room-1.png",
    images: ["/images/listing/room-1.png", "/images/listing/room-2.png"],
    imageCount: 5,
    time: "4 giờ trước",
    postedTime: "4 giờ trước",
    rating: 5,
    details: [
      { label: "Mã tin", value: "#306677" },
      { label: "Khu vực", value: "Cho thuê phòng trọ Cầu Giấy" },
      { label: "Loại tin", value: "Phòng trọ" },
      { label: "Ngày đăng", value: "29/03/2026" },
    ]
  },
  {
    id: "207788",
    title: "Căn hộ Ocean Park Gia Lâm, 1PN+1, View biển hồ nhân tạo",
    price: "6 triệu/tháng",
    area: "45 m²",
    location: "Gia Lâm, Hà Nội",
    address: "Vinhomes Ocean Park, Gia Lâm, Hà Nội",
    description: "Cho thuê căn hộ 1PN+1 tại Vinhomes Ocean Park. Nhà mới, view cực đẹp nhìn ra biển hồ. Phù hợp cho cặp đôi trẻ hoặc người độc thân thích sự yên tĩnh.",
    author: "Bùi Tuyết",
    agentName: "Bùi Tuyết",
    phone: "0345 666 777",
    slug: "can-ho-vinhomes-ocean-park-view-bien",
    image: "/images/listing/room-2.png",
    images: ["/images/listing/room-2.png", "/images/listing/room-3.png"],
    imageCount: 10,
    time: "Mới nhất",
    postedTime: "Vừa mới đây",
    rating: 5,
    details: [
      { label: "Mã tin", value: "#207788" },
      { label: "Khu vực", value: "Cho thuê căn hộ Gia Lâm" },
      { label: "Loại tin", value: "Căn hộ CC" },
      { label: "Ngày đăng", value: "30/03/2026" },
    ]
  },
  // --- ADDITIONAL MOCK DATA FOR PAGINATION (60+ LISTINGS) ---
  // HỒ CHÍ MINH (15 listings)
  {
    id: "900001",
    title: "PHÒNG TRỌ GIÁ RẺ QUẬN 7, ĐẦY ĐỦ TIỆN NGHI, GIỜ GIẤC TỰ DO",
    price: "3.2 triệu/tháng",
    area: "20 m²",
    location: "Quận 7, Hồ Chí Minh",
    address: "Đường 15, Quận 7, Hồ Chí Minh",
    description: "Phòng trọ mới sạch sẽ, an ninh, gần Lotte Mart Q7.",
    author: "Anh Tuấn",
    agentName: "Anh Tuấn",
    phone: "0912123456",
    slug: "phong-tro-hcm-9001",
    image: "/images/listing/room-1.png",
    images: ["/images/listing/room-1.png"],
    time: "1 giờ trước",
    details: [{ label: "Loại tin", value: "Phòng trọ" }]
  },
  {
    id: "900002",
    title: "CĂN HỘ STUDIO BÌNH THẠNH MỚI XÂY, CÓ BAN CÔNG",
    price: "5.5 triệu/tháng",
    area: "35 m²",
    location: "Bình Thạnh, Hồ Chí Minh",
    address: "Phan Văn Trị, Bình Thạnh, Hồ Chí Minh",
    description: "Studio hiện đại, full nội thất, gần ĐH Công Nghiệp.",
    author: "Chị Mai",
    phone: "0934567890",
    slug: "phong-tro-hcm-9002",
    image: "/images/listing/room-2.png",
    images: ["/images/listing/room-2.png"],
    time: "2 giờ trước",
    details: [{ label: "Loại tin", value: "Căn hộ" }]
  },
  {
    id: "900003",
    title: "KÝ TÚC XÁ MÁY LẠNH QUẬN 1, BAO TRỌN GÓI ĐIỆN NƯỚC",
    price: "1.5 triệu/tháng",
    area: "15 m²",
    location: "Quận 1, Hồ Chí Minh",
    address: "Cống Quỳnh, Quận 1, Hồ Chí Minh",
    description: "KTX cao cấp, có bảo vệ 24/7, gần phố đi bộ.",
    author: "Hoàng Phúc",
    slug: "phong-tro-hcm-9003",
    image: "/images/listing/room-3.png",
    images: ["/images/listing/room-3.png"],
    time: "3 giờ trước",
    details: [{ label: "Loại tin", value: "KTX" }]
  },
  {
    id: "900004",
    title: "PHÒNG TRỌ SV GÒ VẤP GẦN TRƯỜNG ĐẠI HỌC, SẠCH SẼ",
    price: "2.8 triệu/tháng",
    area: "18 m²",
    location: "Gò Vấp, Hồ Chí Minh",
    address: "Quang Trung, Gò Vấp, Hồ Chí Minh",
    description: "Phòng trọ sinh viên giá rẻ, an ninh tốt.",
    author: "Bác Nam",
    slug: "phong-tro-hcm-9004",
    image: "/images/listing/room-1.png",
    images: ["/images/listing/room-1.png"],
    time: "Hôm nay",
    details: [{ label: "Loại tin", value: "Phòng trọ" }]
  },
  {
    id: "900005",
    title: "CĂN HỘ DỊCH VỤ QUẬN 3 FULL ĐỒ, DỌN DẸP HÀNG TUẦN",
    price: "8.0 triệu/tháng",
    area: "40 m²",
    location: "Quận 3, Hồ Chí Minh",
    address: "Lê Quý Đôn, Quận 3, Hồ Chí Minh",
    description: "Căn hộ cao cấp cho người đi làm, chuyên gia.",
    author: "Minh Anh",
    slug: "phong-tro-hcm-9005",
    image: "/images/listing/room-2.png",
    images: ["/images/listing/room-2.png"],
    time: "Hôm qua",
    details: [{ label: "Loại tin", value: "Căn hộ DV" }]
  },
  {
    id: "900006",
    title: "PHÒNG TRỌ THỦ ĐỨC CHO THUÊ, GẦN KCN CAO",
    price: "2.2 triệu/tháng",
    area: "22 m²",
    location: "Thủ Đức, Hồ Chí Minh",
    address: "Lê Văn Việt, Thủ Đức, Hồ Chí Minh",
    description: "Phòng rộng, thoáng, có gác lửng.",
    author: "Chú Hùng",
    slug: "phong-tro-hcm-9006",
    image: "/images/listing/room-3.png",
    images: ["/images/listing/room-3.png"],
    time: "Vừa xong",
    details: [{ label: "Loại tin", value: "Phòng trọ" }]
  },
  {
    id: "900007",
    title: "PHÒNG TRỌ TÂN BÌNH GẦN SÂN BAY, FULL NỘI THẤT",
    price: "4.5 triệu/tháng",
    area: "25 m²",
    location: "Tân Bình, Hồ Chí Minh",
    address: "Phú Lộc, Tân Bình, Hồ Chí Minh",
    description: "Phòng đẹp, nội thất mới, an ninh, yên tĩnh.",
    author: "Chị Hạnh",
    slug: "phong-tro-hcm-9007",
    image: "/images/listing/room-1.png",
    images: ["/images/listing/room-1.png"],
    time: "10 phút trước",
    details: [{ label: "Loại tin", value: "Phòng trọ" }]
  },
  {
    id: "900010",
    title: "STUDIO QUẬN 2 THẢO ĐIỀN, VIEW SÔNG CỰC ĐẸP",
    price: "12 triệu/tháng",
    area: "50 m²",
    location: "Quận 2, Hồ Chí Minh",
    address: "Thảo Điền, Quận 2, Hồ Chí Minh",
    description: "Luxury studio in Thao Dien, safe and quiet.",
    author: "Alex",
    slug: "phong-tro-hcm-9010",
    image: "/images/listing/room-2.png",
    images: ["/images/listing/room-2.png"],
    time: "1 giờ trước",
    details: [{ label: "Loại tin", value: "Căn hộ" }]
  },
  {
    id: "900011",
    title: "PHÒNG TRỌ HÓC MÔN GIÁ RẺ CHO CÔNG NHÂN",
    price: "1.2 triệu/tháng",
    area: "15 m²",
    location: "Hóc Môn, Hồ Chí Minh",
    address: "Tân Thới Nhì, Hóc Môn, Hồ Chí Minh",
    description: "Phòng trọ bình dân, gần khu công nghiệp.",
    author: "Bà Sáu",
    slug: "phong-tro-hcm-9011",
    image: "/images/listing/room-3.png",
    time: "2 giờ trước"
  },
  {
    id: "900012",
    title: "CHO THUÊ PHÒNG TRỌ QUẬN 8, KHÔNG CHUNG CHỦ",
    price: "2.5 triệu/tháng",
    area: "20 m²",
    location: "Quận 8, Hồ Chí Minh",
    address: "Phạm Thế Hiển, Quận 8, Hồ Chí Minh",
    description: "Tự do giờ giấc, có chỗ để xe rộng rãi.",
    author: "Anh Long",
    slug: "phong-tro-hcm-9012",
    image: "/images/listing/room-1.png",
    time: "Hôm nay"
  },
  {
    id: "900013",
    title: "CĂN HỘ 1PN QUẬN 4, GẦN CẦU ÔNG LÃNH",
    price: "7.0 triệu/tháng",
    area: "30 m²",
    location: "Quận 4, Hồ Chí Minh",
    address: "Hoàng Diệu, Quận 4, Hồ Chí Minh",
    description: "Gần trung tâm Q1, di chuyển thuận tiện.",
    author: "Chị Thủy",
    slug: "phong-tro-hcm-9013",
    image: "/images/listing/room-2.png",
    time: "Hôm qua"
  },
  {
    id: "900014",
    title: "PHÒNG TRỌ BÌNH TÂN GẦN CHỢ, THOÁNG MÁT",
    price: "2.0 triệu/tháng",
    area: "18 m²",
    location: "Bình Tân, Hồ Chí Minh",
    address: "Mã Lò, Bình Tân, Hồ Chí Minh",
    description: "Phòng sạch sẽ, có ban công nhỏ.",
    author: "Chú Tư",
    slug: "phong-tro-hcm-9014",
    image: "/images/listing/room-3.png",
    time: "Mới đăng"
  },
  {
    id: "900015",
    title: "KTX CAO CẤP QUẬN 9 GẦN ĐH FPT",
    price: "1.6 triệu/tháng",
    area: "20 m²",
    location: "Quận 9, Hồ Chí Minh",
    address: "Lê Văn Việt, Quận 9, Hồ Chí Minh",
    description: "Môi trường sinh viên năng động, tiện nghi.",
    author: "Anh Dũng",
    slug: "phong-tro-hcm-9015",
    image: "/images/listing/room-1.png",
    time: "5 giờ trước"
  },

  // HÀ NỘI (15 listings)
  {
    id: "910001",
    title: "PHÒNG TRỌ CẦU GIẤY GẦN ĐH SƯ PHẠM, FULL ĐỒ",
    price: "3.5 triệu/tháng",
    area: "22 m²",
    location: "Cầu Giấy, Hà Nội",
    address: "Xuân Thủy, Cầu Giấy, Hà Nội",
    description: "Phòng đẹp gọn gàng, phù hợp sinh viên.",
    author: "Anh Quốc",
    slug: "phong-tro-hn-9101",
    image: "/images/listing/room-1.png",
    time: "1 giờ trước"
  },
  {
    id: "910002",
    title: "CĂN HỘ MINI ĐỐNG ĐA, THANG MÁY, AN NINH",
    price: "5.0 triệu/tháng",
    area: "28 m²",
    location: "Đống Đa, Hà Nội",
    address: "Xã Đàn, Đống Đa, Hà Nội",
    description: "Gần trung tâm, đầy đủ tiện ích.",
    author: "Cô Hồng",
    slug: "phong-tro-hn-9102",
    image: "/images/listing/room-2.png",
    time: "2 giờ trước"
  },
  {
    id: "910003",
    title: "PHÒNG TRỌ THANH XUÂN GẦN BÁCH KHOA",
    price: "2.5 triệu/tháng",
    area: "18 m²",
    location: "Thanh Xuân, Hà Nội",
    address: "Giải Phóng, Thanh Xuân, Hà Nội",
    description: "Phòng trọ sinh viên, giá cả hợp lý.",
    author: "Ông Thịnh",
    slug: "phong-tro-hn-9103",
    image: "/images/listing/room-3.png",
    time: "3 giờ trước"
  },
  {
    id: "910004",
    title: "STUDIO TÂY HỒ VIEW HỒ TÂY, CỰC ĐẸP",
    price: "10 triệu/tháng",
    area: "40 m²",
    location: "Tây Hồ, Hà Nội",
    address: "Quảng An, Tây Hồ, Hà Nội",
    description: "Thoáng mát, yên tĩnh, đẳng cấp.",
    author: "Mr. Nam",
    slug: "phong-tro-hn-9104",
    image: "/images/listing/room-1.png",
    time: "Vừa xong"
  },
  {
    id: "910005",
    title: "PHÒNG TRỌ HAI BÀ TRƯNG GẦN KINH TẾ QUỐC DÂN",
    price: "3.2 triệu/tháng",
    area: "20 m²",
    location: "Hai Bà Trưng, Hà Nội",
    address: "Trần Đại Nghĩa, Hai Bà Trưng, Hà Nội",
    description: "Tự do giờ giấc, khép kín.",
    author: "Chị Vân",
    slug: "phong-tro-hn-9105",
    image: "/images/listing/room-2.png",
    time: "Hôm nay"
  },
  {
    id: "910006",
    title: "NHÀ NGUYÊN CĂN THANH TRÌ, PHÙ HỢP HỘ GIA ĐÌNH",
    price: "6.5 triệu/tháng",
    area: "50 m²",
    location: "Thanh Trì, Hà Nội",
    address: "Ngọc Hồi, Thanh Trì, Hà Nội",
    description: "Nhà sạch đẹp, vào ở ngay.",
    author: "Anh Thắng",
    slug: "phong-tro-hn-9106",
    image: "/images/listing/room-3.png",
    time: "Hôm qua"
  },
  {
    id: "910010",
    title: "PHÒNG TRỌ BA ĐÌNH, GẦN CÔNG VIÊN THỦ LỆ",
    price: "4.0 triệu/tháng",
    area: "25 m²",
    location: "Ba Đình, Hà Nội",
    address: "Đào Tấn, Ba Đình, Hà Nội",
    description: "Vị trí đẹp, thuận tiện đi lại.",
    author: "Chị Lan",
    slug: "phong-tro-hn-9110",
    image: "/images/listing/room-1.png",
    time: "4 giờ trước"
  },
  {
    id: "910011",
    title: "CĂN HỘ NAM TỪ LIÊM GẦN SVĐ MỸ ĐÌNH",
    price: "5.5 triệu/tháng",
    area: "32 m²",
    location: "Nam Từ Liêm, Hà Nội",
    address: "Lê Đức Thọ, Nam Từ Liêm, Hà Nội",
    description: "Nhà mới xây, nội thất cơ bản.",
    author: "Anh Đức",
    slug: "phong-tro-hn-9111",
    image: "/images/listing/room-2.png",
    time: "5 giờ trước"
  },
  {
    id: "910012",
    title: "PHÒNG TRỌ LONG BIÊN GIÁ RẺ, THOÁNG",
    price: "2.3 triệu/tháng",
    area: "20 m²",
    location: "Long Biên, Hà Nội",
    address: "Ngọc Thụy, Long Biên, Hà Nội",
    description: "Yên tĩnh, không khí trong lành.",
    author: "Bác Hòa",
    slug: "phong-tro-hn-9112",
    image: "/images/listing/room-3.png",
    time: "08:00"
  },
  {
    id: "910013",
    title: "KTX CAO CẤP HÀ ĐÔNG GẦN ĐH KIẾN TRÚC",
    price: "1.4 triệu/tháng",
    area: "18 m²",
    location: "Hà Đông, Hà Nội",
    address: "Nguyễn Trãi, Hà Đông, Hà Nội",
    description: "Máy lạnh, wifi mạnh, dọn phòng free.",
    author: "Anh Tuấn",
    slug: "phong-tro-hn-9113",
    image: "/images/listing/room-1.png",
    time: "09:30"
  },
  {
    id: "910014",
    title: "PHÒNG TRỌ HOÀN KIẾM NAY TRUNG TÂM PHỐ CỔ",
    price: "6.0 triệu/tháng",
    area: "15 m²",
    location: "Hoàn Kiếm, Hà Nội",
    address: "Hàng Gai, Hoàn Kiếm, Hà Nội",
    description: "Phòng nhỏ xinh, đầy đủ tiện nghi.",
    author: "Chị Hằng",
    slug: "phong-tro-hn-9114",
    image: "/images/listing/room-2.png",
    time: "Vừa đăng"
  },

  // ĐÀ NẴNG (15 listings)
  {
    id: "920001",
    title: "PHÒNG TRỌ HẢI CHÂU GẦN CẦU RỒNG, GIÁ RẺ",
    price: "2.5 triệu/tháng",
    area: "18 m²",
    location: "Hải Châu, Đà Nẵng",
    address: "Trưng Nữ Vương, Hải Châu, Đà Nẵng",
    description: "Vị trí trung tâm, thuận lợi.",
    author: "Anh Bình",
    slug: "phong-tro-dn-9201",
    image: "/images/listing/room-1.png",
    time: "1 giờ trước"
  },
  {
    id: "920002",
    title: "CĂN HỘ STUDIO SƠN TRÀ VIEW BIỂN MỸ KHÊ",
    price: "6.0 triệu/tháng",
    area: "30 m²",
    location: "Sơn Trà, Đà Nẵng",
    address: "Võ Nguyên Giáp, Sơn Trà, Đà Nẵng",
    description: "View biển đẹp mê hồn, full nội thất.",
    author: "Mr. John",
    slug: "phong-tro-dn-9202",
    image: "/images/listing/room-2.png",
    time: "2 giờ trước"
  },
  {
    id: "920003",
    title: "PHÒNG TRỌ THANH KHÊ GẦN ĐH DUY TÂN",
    price: "1.8 triệu/tháng",
    area: "15 m²",
    location: "Thanh Khê, Đà Nẵng",
    address: "Nguyễn Văn Linh, Thanh Khê, Đà Nẵng",
    description: "Phòng trọ giá sinh viên, sạch sẽ.",
    author: "Chị Châu",
    slug: "phong-tro-dn-9203",
    image: "/images/listing/room-3.png",
    time: "3 giờ trước"
  },
  {
    id: "920004",
    title: "CĂN HỘ CAO CẤP NGŨ HÀNH SƠN, YÊN TĨNH",
    price: "4.5 triệu/tháng",
    area: "25 m²",
    location: "Ngũ Hành Sơn, Đà Nẵng",
    address: "Lê Văn Hiến, Ngũ Hành Sơn, Đà Nẵng",
    description: "Gần các resort, không gian thoáng đãng.",
    author: "Anh Vũ",
    slug: "phong-tro-dn-9204",
    image: "/images/listing/room-1.png",
    time: "Hôm nay"
  },
  {
    id: "920005",
    title: "PHÒNG TRỌ LIÊN CHIỂU GẦN ĐH BÁCH KHOA ĐN",
    price: "1.2 triệu/tháng",
    area: "20 m²",
    location: "Liên Chiểu, Đà Nẵng",
    address: "Tôn Đức Thắng, Liên Chiểu, Đà Nẵng",
    description: "Rộng rãi khép kín, an ninh cao.",
    author: "Cô Ba",
    slug: "phong-tro-dn-9205",
    image: "/images/listing/room-2.png",
    time: "Hôm qua"
  },
  {
    id: "920010",
    title: "PHÒNG TRỌ CẨM LỆ, NHÀ MỚI XÂY",
    price: "2.2 triệu/tháng",
    area: "22 m²",
    location: "Cẩm Lệ, Đà Nẵng",
    address: "Ông Ích Đường, Cẩm Lệ, Đà Nẵng",
    description: "Nhà đẹp, nội thất cơ bản, giờ giấc tự do.",
    author: "Anh Thành",
    slug: "phong-tro-dn-9210",
    image: "/images/listing/room-3.png",
    time: "Vừa xong"
  },
  {
    id: "920011",
    title: "CĂN HỘ 1PN QUẬN HẢI CHÂU, CAO CẤP",
    price: "7.0 triệu/tháng",
    area: "35 m²",
    location: "Hải Châu, Đà Nẵng",
    address: "Nguyễn Tất Thành, Hải Châu, Đà Nẵng",
    description: "Đầy đủ tiện ích, gần bệnh viện Đa Khoa.",
    author: "Chị Tâm",
    slug: "phong-tro-dn-9211",
    image: "/images/listing/room-1.png",
    time: "5 giờ trước"
  },

  // BÌNH DƯƠNG (15 listings)
  {
    id: "930001",
    title: "PHÒNG TRỌ THỦ DẦU MỘT GẦN ĐH BÌNH DƯƠNG",
    price: "1.5 triệu/tháng",
    area: "18 m²",
    location: "Thủ Dầu Một, Bình Dương",
    address: "Trần Văn Ơn, Thủ Dầu Một, Bình Dương",
    description: "Vị trí cực đẹp, đi bộ đến trường.",
    author: "Anh Huy",
    slug: "phong-tro-bd-9301",
    image: "/images/listing/room-1.png",
    time: "1 giờ trước"
  },
  {
    id: "930002",
    title: "CĂN HỘ MINI THUẬN AN, FULL NỘI THẤT",
    price: "3.5 triệu/tháng",
    area: "25 m²",
    location: "Thuận An, Bình Dương",
    address: "Đại lộ Bình Dương, Thuận An, Bình Dương",
    description: "Gần Aeon Mall, tiện ích đầy đủ.",
    author: "Chị Yến",
    slug: "phong-tro-bd-9302",
    image: "/images/listing/room-2.png",
    time: "2 giờ trước"
  },
  {
    id: "930003",
    title: "PHÒNG TRỌ DĨ AN GẦN LÀNG ĐẠI HỌC QG",
    price: "2.0 triệu/tháng",
    area: "20 m²",
    location: "Dĩ An, Bình Dương",
    address: "Đông Hòa, Dĩ An, Bình Dương",
    description: "Thoáng mát, an ninh, phù hợp sinh viên.",
    author: "Bác Sỹ",
    slug: "phong-tro-bd-9303",
    image: "/images/listing/room-3.png",
    time: "3 giờ trước"
  },
  {
    id: "930004",
    title: "PHÒNG TRỌ BẾN CÁT CHO CÔNG NHÂN, GIÁ RẺ",
    price: "1.0 triệu/tháng",
    area: "15 m²",
    location: "Bến Cát, Bình Dương",
    address: "Mỹ Phước, Bến Cát, Bình Dương",
    description: "Gần các khu công nghiệp, sạch sẽ.",
    author: "Cô Thảo",
    slug: "phong-tro-bd-9304",
    image: "/images/listing/room-1.png",
    time: "Hôm nay"
  },
  {
    id: "930005",
    title: "CĂN HỘ CAO CẤP THÀNH PHỐ MỚI BÌNH DƯƠNG",
    price: "5.5 triệu/tháng",
    area: "40 m²",
    location: "Thành Phố Mới, Bình Dương",
    address: "Lê Lợi, Thủ Dầu Một, Bình Dương",
    description: "Kiến trúc hiện đại, không gian xanh.",
    author: "Anh Khoa",
    slug: "phong-tro-bd-9305",
    image: "/images/listing/room-2.png",
    time: "Hôm qua"
  },
  {
    id: "930010",
    title: "PHÒNG TRỌ TÂN UYÊN, GẦN CHỢ",
    price: "1.3 triệu/tháng",
    area: "20 m²",
    location: "Tân Uyên, Bình Dương",
    address: "Tân Phước Khánh, Tân Uyên, Bình Dương",
    description: "Phòng rộng, kiên cố, không chung chủ.",
    author: "Chú Phúc",
    slug: "phong-tro-bd-9310",
    image: "/images/listing/room-3.png",
    time: "Vừa xong"
  },
  {
    id: "930011",
    title: "CHO THUÊ PHÒNG TRỌ BÌNH DƯƠNG GẦN VSIP 1",
    price: "2.2 triệu/tháng",
    area: "22 m²",
    location: "Thuận An, Bình Dương",
    address: "Lái Thiêu, Thuận An, Bình Dương",
    description: "Phòng thoáng mát, giờ giấc tự do.",
    author: "Anh Kiên",
    slug: "phong-tro-bd-9311",
    image: "/images/listing/room-1.png",
    time: "5 giờ trước"
  }
];

export const CITIES = [
  { name: "Hồ Chí Minh", slug: "ho-chi-minh", image: "/images/cities/hcm.png" },
  { name: "Hà Nội", slug: "ha-noi", image: "/images/cities/hanoi.png" },
  { name: "Đà Nẵng", slug: "da-nang", image: "/images/cities/danang.png" },
  { name: "Bình Dương", slug: "binh-duong", image: "/images/cities/binhduong.png" }
];

export const DISTRICTS = [
  "Quận 1", "Quận 3", "Quận 4", "Quận 5", "Quận 7", "Quận 10", "Quận 12", "Bình Thạnh", "Tân Bình", "Thủ Đức"
];

export const PRICE_RANGES = [
  { label: "Dưới 1 triệu", value: "0-1" },
  { label: "1 - 2 triệu", value: "1-2" },
  { label: "2 - 3 triệu", value: "2-3" },
  { label: "3 - 5 triệu", value: "3-5" },
  { label: "5 - 7 triệu", value: "5-7" },
  { label: "7 - 10 triệu", value: "7-10" },
  { label: "10 - 15 triệu", value: "10-15" },
  { label: "Trên 15 triệu", value: "15-plus" }
];

export const AREA_RANGES = [
  { label: "Dưới 20m²", value: "0-20" },
  { label: "20 - 30m²", value: "20-30" },
  { label: "30 - 50m²", value: "30-50" },
  { label: "50 - 70m²", value: "50-70" },
  { label: "70 - 90m²", value: "70-90" },
  { label: "Trên 90m²", value: "90-plus" }
];

export const CATEGORIES = [
  { 
    name: "Phòng trọ", 
    slug: "cho-thue-phong-tro", 
    icon: "Home",
    title: "Cho Thuê Phòng Trọ, Nhà Trọ, Mới Nhất 2026",
    description: "Cho thuê phòng trọ, nhà trọ giá rẻ, chính chủ, đầy đủ tiện nghi. Tìm kiếm phòng trọ ưng ý với hàng ngàn tin đăng mỗi ngày tại Phongtro123.com."
  },
  { 
    name: "Nhà riêng", 
    slug: "cho-thue-nha-nguyen-can", 
    icon: "Home",
    title: "Cho Thuê Nhà Nguyên Căn, Giá Rẻ, Chính Chủ",
    description: "Danh sách tin đăng cho thuê nhà nguyên căn, nhà phố chính chủ với giá tốt nhất. Nhiều diện tích, vị trí đẹp, phù hợp để ở hoặc kinh doanh."
  },
  { 
    name: "Ở ghép", 
    slug: "tim-nguoi-o-ghep", 
    icon: "Users",
    title: "Tìm Người Ở Ghép, Nam & Nữ, Mới Nhất 2026",
    description: "Tìm người ở ghép, share phòng trọ, tìm bạn ở cùng nhanh chóng, hiệu quả. Danh sách tin đăng tìm người ở ghép mới nhất tại các thành phố lớn."
  },
  { 
    name: "Mặt bằng", 
    slug: "cho-thue-mat-bang", 
    icon: "Layout",
    title: "Cho Thuê Mặt Bằng, Văn Phòng, Kinh Doanh",
    description: "Kênh thông tin cho thuê mặt bằng kinh doanh, văn phòng, cửa hàng với vị trí đắc địa, giá cả hợp lý. Cập nhật mới nhất mỗi ngày."
  },
  { 
    name: "Căn hộ", 
    slug: "cho-thue-can-ho", 
    icon: "Building2",
    title: "Cho Thuê Căn Hồ Chung Cư, Cao Cấp & Giá Rẻ",
    description: "Tổng hợp tin đăng cho thuê căn hộ chung cư, căn hộ cao cấp với đầy đủ nội thất, tiện ích hiện đại. Giá thuê cạnh tranh nhất thị trường."
  },
  { 
    name: "Căn hộ mini", 
    slug: "cho-thue-can-ho-mini", 
    icon: "Building",
    title: "Cho Thuê Căn Hộ Mini, Đầy Đủ Nội Thất",
    description: "Căn hộ mini cho thuê với giá cả phù hợp, vị trí trung tâm, đầy đủ tiện nghi: máy lạnh, máy giặt, gác lửng... Phù hợp cho sinh viên và người đi làm."
  },
  { 
    name: "Căn hộ dịch vụ", 
    slug: "cho-thue-can-ho-dich-vu", 
    icon: "Building",
    title: "Cho Thuê Căn Hộ Dịch Vu, Studio, Cao Cấp",
    description: "Cho thuê căn hộ dịch vụ, studio đầy đủ tiện nghi, dọn dẹp hàng tuần. Phù hợp cho chuyên gia và khách du lịch cần không gian sống đẳng cấp."
  }
];

export const AMENITIES = [
  "Đầy đủ nội thất", 
  "Có gác", 
  "Kệ bếp", 
  "Có máy lạnh", 
  "Có máy giặt", 
  "Có tủ lạnh", 
  "Có thang máy", 
  "Không chung chủ", 
  "Giờ giấc tự do", 
  "Có bảo vệ 24/24", 
  "Có hầm để xe"
];

export const TENANTS: Tenant[] = [
  {
    id: "T1",
    name: "Nguyễn Văn An",
    phone: "0344 123 456",
    email: "an.nv@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=T1",
    idNumber: "001099001234",
    hometown: "Hà Nội",
    job: "Lập trình viên",
    roomId: "703673"
  },
  {
    id: "T2",
    name: "Lê Thị Bình",
    phone: "0912 987 654",
    email: "binh.lt@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=T2",
    idNumber: "024098005678",
    hometown: "Thanh Hóa",
    job: "Kế toán",
    roomId: "123456"
  }
];

export const CONTRACTS: Contract[] = [
  {
    id: "C1",
    tenantId: "T1",
    roomId: "703673",
    startDate: "2024-01-15",
    endDate: "2025-01-15",
    deposit: 3500000,
    monthlyRent: 3500000,
    status: 'active',
    terms: ["Đóng tiền trước mùng 5 hàng tháng", "Không nuôi thú cưng", "Giữ gìn tài sản"]
  }
];
