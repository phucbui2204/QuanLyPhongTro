import random
import json

cities = [
    {"name": "Hồ Chí Minh", "slug": "ho-chi-minh"},
    {"name": "Hà Nội", "slug": "ha-noi"},
    {"name": "Đà Nẵng", "slug": "da-nang"},
    {"name": "Bình Dương", "slug": "binh-duong"}
]

districts_map = {
    "Hồ Chí Minh": ["Quận 1", "Quận 3", "Quận 7", "Bình Thạnh", "Gò Vấp", "Quận 12", "Thủ Đức"],
    "Hà Nội": ["Cầu Giấy", "Đống Đa", "Thanh Xuân", "Hai Bà Trưng", "Gia Lâm", "Nam Từ Liêm"],
    "Đà Nẵng": ["Hải Châu", "Thanh Khê", "Sơn Trà", "Ngũ Hành Sơn", "Liên Chiểu"],
    "Bình Dương": ["Thủ Dầu Một", "Thuận An", "Dĩ An", "Bến Cát", "Tân Uyên"]
}

titles_templates = [
    "Phòng trọ giá rẻ {district}, đầy đủ tiện nghi, giờ giấc tự do",
    "Căn hộ Studio {district} mới xây, có ban công, nội thất cao cấp",
    "Ký túc xá máy lạnh {district}, bao trọn gói điện nước",
    "Cho thuê nhà nguyên căn {district}, hẻm xe hơi, an ninh tốt",
    "Phòng trọ SV {district} gần trường đại học, sạch sẽ thoáng mát",
    "Căn hộ dịch vụ {district} full đồ, dọn dẹp hàng tuần",
    "Tìm người ở ghép {district}, phòng rộng đẹp, giá sinh viên"
]

images = ["/images/listing/room-1.png", "/images/listing/room-2.png", "/images/listing/room-3.png"]

listings = []
base_id = 900000

for city in cities:
    for i in range(15):  # 15 listings per city = 60 total
        district = random.choice(districts_map[city["name"]])
        title = random.choice(titles_templates).format(district=district)
        price_num = random.randint(15, 120) / 10
        area = random.randint(15, 60)
        
        listing = {
            "id": str(base_id + len(listings)),
            "title": title.upper(),
            "price": f"{price_num} triệu/tháng",
            "area": f"{area} m²",
            "location": f"{district}, {city['name']}",
            "address": f"Đường {random.randint(1, 100)}, {district}, {city['name']}",
            "description": f"Thông tin chi tiết về {title}. Phòng sạch sẽ, thoáng mát, khu vực an ninh cao. Liên hệ ngay để xem phòng.",
            "author": "Chính chủ",
            "agentName": "Chính chủ",
            "phone": f"09{random.randint(10000000, 99999999)}",
            "hasVideo": random.choice([True, False]),
            "slug": f"phong-tro-{city['slug']}-{random.randint(1000, 9999)}",
            "image": random.choice(images),
            "images": [random.choice(images) for _ in range(3)],
            "imageCount": random.randint(3, 12),
            "time": random.choice(["Vừa xong", "1 giờ trước", "Hôm nay", "Hôm qua"]),
            "postedTime": "30/03/2026",
            "rating": random.randint(4, 5),
            "details": [
                {"label": "Mã tin", "value": f"#{base_id + len(listings)}"},
                {"label": "Khu vực", "value": f"Cho thuê tại {district}"},
                {"label": "Ngày đăng", "value": "30/03/2026"}
            ]
        }
        listings.append(listing)

print(json.dumps(listings, indent=2, ensure_ascii=False))
