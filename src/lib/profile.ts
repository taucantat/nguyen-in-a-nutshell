// Nội dung của trang profile: sửa tại đây, giao diện đọc từ đối tượng này.
export const profile = {
  name: "Nguyên",
  location: "Việt Nam",
  headline: "Học tập · Designer · Vibecoding",
  // Hai dòng chữ trên màn chờ, giữ đúng cách Nguyên viết.
  splash: ["KhoiNguyen profile", "Contact to me!"],
  status: "Đang tìm cơ hội việc làm",
  intro:
    "Đang học, thiết kế và dựng sản phẩm cùng AI. Mình đang tìm cơ hội để được làm việc cùng bạn.",
  // Bio tạm do trợ lý soạn tay (AI Gateway chưa chạy được vì thiếu credit).
  about:
    "Mình là Nguyên, thích học qua thực hành. Mình theo đuổi thiết kế và vibecoding: phác ý tưởng, trau chuốt giao diện rồi cùng AI biến chúng thành sản phẩm chạy được. Mình đang tìm một đội ngũ để học hỏi và đóng góp.",
  pillars: [
    { title: "Học tập", detail: "Tò mò, ghi chép cẩn thận và học bằng cách làm thử." },
    { title: "Thiết kế", detail: "Ưu tiên bố cục rõ ràng, chữ dễ đọc và khoảng thở." },
    { title: "Vibecoding", detail: "Mô tả ý tưởng cho AI, thử nhanh rồi chỉnh đến khi ổn." },
  ],
  skills: [
    { title: "Thiết kế giao diện", detail: "Bố cục, hệ màu, kiểu chữ cho web và điện thoại." },
    { title: "Thiết kế đồ hoạ", detail: "Poster, ấn phẩm sự kiện, hình ảnh mạng xã hội." },
    { title: "Vibecoding cùng AI", detail: "Dựng trang web và bản mẫu chạy được từ ý tưởng." },
    { title: "Tự học và nghiên cứu", detail: "Tìm tài liệu, tổng hợp và áp dụng nhanh." },
  ],
  process: [
    { title: "Lắng nghe", detail: "Hiểu mục tiêu, người dùng và điều cần giải quyết." },
    { title: "Phác thảo", detail: "Vẽ nhanh vài hướng để chọn đường đi phù hợp." },
    { title: "Thiết kế", detail: "Hoàn thiện màu sắc, chữ và từng chi tiết nhỏ." },
    { title: "Dựng & chỉnh", detail: "Vibecoding thành bản chạy thật, nhận góp ý và sửa." },
  ],
  projects: [
    {
      title: "DSVN",
      kind: "Lập trình",
      summary: "Script cho game Blox Fruits (Roblox), mình làm cùng một người bạn.",
      tags: ["Roblox", "Script", "Làm cùng bạn"],
      art: "script" as const,
    },
    {
      title: "Bộ poster câu lạc bộ",
      kind: "Thiết kế",
      summary: "Thiết kế bộ ấn phẩm đồng bộ cho một sự kiện của sinh viên.",
      tags: ["Poster", "Kiểu chữ", "Nhận diện"],
      art: "poster" as const,
    },
  ],
  contact: {
    invite: "Đội của bạn đang cần người? Mình rất muốn được trò chuyện.",
    email: "fsafas215@gmail.com",
    github: "https://github.com/taucantat",
  },
};
