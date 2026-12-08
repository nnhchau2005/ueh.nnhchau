# Hướng dẫn Thiết kế HTML: Glassmorphism & Tông màu Amazon

Tài liệu này cung cấp các quy chuẩn thiết kế và mã nguồn mẫu (HTML/CSS) để xây dựng giao diện web theo phong cách **Glassmorphism** (kính mờ) kết hợp với bảng màu thương hiệu của **Amazon**.

---

## 1. Hệ thống Màu sắc (Color Palette)

Để tạo ra hiệu ứng Glassmorphism hiệu quả, cần có sự tương phản tốt giữa nền (background) và các lớp kính (glass layers). Bảng màu dưới đây được điều chỉnh từ màu chuẩn của Amazon để phù hợp với độ trong suốt:

### Màu chủ đạo & Nền (Brand & Backgrounds)
* **Amazon Squid Ink (Nền tối chủ đạo):** `#131921` (Dùng cho nền tổng thể hoặc các mảng tối tạo chiều sâu).
* **Amazon Navy (Nền phụ / Header):** `#232F3E` (Dùng cho các lớp kính tối hoặc gradient nền).
* **Light Canvas (Nền sáng thay thế):** `#EAEDED` (Dùng nếu thiết kế theo hướng Light Mode Glassmorphism).

### Màu nhấn (Accents & CTAs)
* **Amazon Orange (Điểm nhấn chính / CTA):** `#FF9900` (Dùng cho nút hành động chính, huy hiệu Prime, điểm sáng nền).
* **Amazon Amber (Hover CTA):** `#FA8900` (Trạng thái di chuột của nút chính).
* **Amazon Teal/Blue (Liên kết & Thông tin):** `#007185` hoặc `#146EB4` (Dùng cho text link, icon thông tin, hoặc các đốm sáng nền tạo hiệu ứng khúc xạ).
* **Prime Blue (Dịch vụ cao cấp):** `#00A8E1` (Dùng cho các thẻ đặc quyền, badge).

### Màu chữ (Typography)
* **Trên nền kính tối (Dark Glass):**
  * Chữ chính: `#FFFFFF` (Độ mờ 95%)
  * Chữ phụ: `#CCCCCC` (Độ mờ 75%)
* **Trên nền kính sáng (Light Glass):**
  * Chữ chính: `#0F1111`
  * Chữ phụ: `#565959`

---

## 2. Nguyên tắc Thiết kế Glassmorphism

Một thành phần (Component) chuẩn Glassmorphism cần hội tụ đủ 4 yếu tố sau:

1. **Độ trong suốt (Transparency):** Sử dụng màu nền `rgba()` với độ mờ (alpha) từ `0.05` đến `0.25` (nền tối) hoặc `0.6` đến `0.8` (nền sáng).
2. **Hiệu ứng làm mờ nền (Background Blur):** Sử dụng thuộc tính CSS `backdrop-filter: blur(12px)` đến `blur(20px)`. *Lưu ý: Luôn kèm tiền tố `-webkit-backdrop-filter` để hỗ trợ Safari.*
3. **Viền sáng mỏng (Subtle Border):** Đường viền `1px solid` với màu trắng hoặc xám nhạt có độ mờ thấp (`rgba(255, 255, 255, 0.15)`) để mô phỏng cạnh của tấm kính bắt sáng.
4. **Đổ bóng mềm (Soft Shadow):** Sử dụng `box-shadow` lan tỏa rộng, độ mờ thấp (`0 8px 32px 0 rgba(0, 0, 0, 0.37)`) để tạo cảm giác nổi khối trên nền.

> **Mẹo quan trọng:** Glassmorphism sẽ trông rất phẳng nếu nền phía sau chỉ là một màu đơn sắc. Hãy đặt các khối cầu phát sáng (Glowing Orbs) mang màu **Cam Amazon (`#FF9900`)** và **Xanh Prime (`#00A8E1`)** ẩn phía sau các lớp kính để làm nổi bật hiệu ứng xuyên thấu.

---

## 3. Quy chuẩn Thành phần (Components)

### 3.1. Thẻ Sản phẩm (Glass Product Card)
* **Bo góc:** `16px`
* **Padding:** `20px`
* **Hiệu ứng Hover:** Nâng nhẹ thẻ lên (`translateY(-5px)`), tăng độ sáng của viền kính lên `rgba(255, 153, 0, 0.5)` (viền ánh cam Amazon).

### 3.2. Nút bấm (Buttons)
* **Primary Button (Thêm vào giỏ / Mua ngay):**
  * Không làm trong suốt hoàn toàn để đảm bảo tỷ lệ chuyển đổi (CTR) và khả năng đọc.
  * Sử dụng Gradient cam đặc trưng của Amazon kết hợp đổ bóng phát sáng nhẹ: `linear-gradient(135deg, #FF9900 0%, #F08804 100%)`.
  * Chữ màu đen đậm (`#0F1111`) để đạt độ tương phản cao nhất.
* **Secondary Button (Xem chi tiết):**
  * Sử dụng nền kính mờ trong suốt, viền trắng mờ, chữ trắng.

### 3.3. Thanh điều hướng (Glass Navbar)
* Cố định ở trên cùng (`position: sticky; top: 0;`).
* Nền màu `#131921` với độ mờ `0.75` và `backdrop-filter: blur(16px)`.
* Thanh tìm kiếm (Search bar) thiết kế dạng kính mờ nhẹ, khi focus sẽ phát sáng viền màu cam `#FF9900`.

---

## 4. Mã nguồn CSS Chuẩn (CSS Variables & Classes)

Bạn có thể nhúng trực tiếp đoạn CSS này vào dự án của mình:

```css
:root {
  /* Amazon Brand Colors */
  --amz-dark-bg: #131921;
  --amz-navy: #232F3E;
  --amz-orange: #FF9900;
  --amz-orange-hover: #FA8900;
  --amz-prime-blue: #00A8E1;
  --amz-teal: #007185;
  
  /* Glassmorphism Tokens (Dark Theme) */
  --glass-bg: rgba(35, 47, 62, 0.45);
  --glass-bg-hover: rgba(35, 47, 62, 0.65);
  --glass-border: rgba(255, 255, 255, 0.12);
  --glass-border-accent: rgba(255, 153, 0, 0.4);
  --glass-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.4);
  --glass-blur: blur(14px);
  
  /* Typography */
  --text-primary: #FFFFFF;
  --text-secondary: #D5D9D9;
  --text-dark: #0F1111;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

body {
  background-color: var(--amz-dark-bg);
  color: var(--text-primary);
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}

/* Các đốm sáng nền tạo chiều sâu cho kính */
.ambient-glow {
  position: fixed;
  border-radius: 50%;
  filter: blur(100px);
  z-index: -1;
  opacity: 0.45;
}

.glow-orange {
  width: 400px;
  height: 400px;
  background: var(--amz-orange);
  top: -100px;
  left: -100px;
}

.glow-blue {
  width: 500px;
  height: 500px;
  background: var(--amz-prime-blue);
  bottom: -150px;
  right: -100px;
}

/* Lớp kính cơ bản */
.glass-panel {
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  border-radius: 16px;
}

/* Nút bấm chuẩn Amazon */
.btn-amz-primary {
  background: linear-gradient(135deg, var(--amz-orange) 0%, #E47911 100%);
  color: var(--text-dark);
  font-weight: 700;
  border: none;
  border-radius: 24px;
  padding: 10px 24px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 15px rgba(255, 153, 0, 0.3);
}

.btn-amz-primary:hover {
  background: var(--amz-orange-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 153, 0, 0.5);
}

.btn-amz-glass {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: var(--text-primary);
  border: 1px solid var(--glass-border);
  border-radius: 24px;
  padding: 10px 24px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-amz-glass:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: var(--text-primary);
}
```

---

## 5. Ví dụ Cấu trúc HTML Hoàn chỉnh

Dưới đây là cấu trúc HTML mẫu cho một thẻ sản phẩm (Product Card) áp dụng các quy chuẩn trên:

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Amazon Glassmorphism UI</title>
  <!-- Nhúng CSS ở mục 4 vào đây -->
  <style>
    .container {
      max-width: 1200px;
      margin: 50px auto;
      padding: 0 20px;
      display: flex;
      justify-content: center;
    }
    .product-card {
      width: 320px;
      padding: 24px;
      transition: transform 0.3s ease, border-color 0.3s ease;
    }
    .product-card:hover {
      transform: translateY(-6px);
      border-color: var(--glass-border-accent);
    }
    .prime-badge {
      display: inline-block;
      background: rgba(0, 168, 225, 0.2);
      color: var(--amz-prime-blue);
      border: 1px solid rgba(0, 168, 225, 0.4);
      padding: 4px 10px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 12px;
    }
    .product-title {
      font-size: 18px;
      margin-bottom: 8px;
      line-height: 1.4;
    }
    .product-price {
      font-size: 26px;
      font-weight: 700;
      color: var(--amz-orange);
      margin: 16px 0;
    }
    .card-actions {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
  </style>
</head>
<body>

  <!-- Hiệu ứng ánh sáng nền -->
  <div class="ambient-glow glow-orange"></div>
  <div class="ambient-glow glow-blue"></div>

  <div class="container">
    <!-- Thẻ sản phẩm Glassmorphism -->
    <article class="glass-panel product-card">
      <span class="prime-badge">✓ Prime Delivery</span>
      <h2 class="product-title">Tai nghe Chống ồn Không dây Cao cấp (Phiên bản Giới hạn)</h2>
      <p style="color: var(--text-secondary); font-size: 14px;">
        Âm thanh vòm sống động, thời lượng pin lên đến 30 giờ cùng thiết kế công thái học.
      </p>
      <div class="product-price">4.990.000 ₫</div>
      
      <div class="card-actions">
        <button class="btn-amz-primary">Thêm vào giỏ hàng</button>
        <button class="btn-amz-glass">Xem chi tiết</button>
      </div>
    </article>
  </div>

</body>
</html>
```

---

## 6. Lưu ý về Khả năng tiếp cận (Accessibility) & Hiệu năng

1. **Độ tương phản chữ (Contrast Ratio):** Hiệu ứng kính mờ dễ làm chữ bị khó đọc nếu hình nền phía sau quá phức tạp. Luôn đảm bảo độ tương phản tối thiểu đạt **4.5:1** theo chuẩn WCAG. Nếu cần, hãy tăng độ đục (opacity) của lớp nền kính lên `0.7` hoặc thêm bóng chữ nhẹ (`text-shadow: 0 1px 2px rgba(0,0,0,0.5)`).
2. **Hiệu năng GPU:** Thuộc tính `backdrop-filter: blur()` tiêu tốn nhiều tài nguyên đồ họa (GPU) trên thiết bị di động. Không nên lạm dụng quá nhiều lớp kính chồng lên nhau (tối đa 2 lớp) và tránh áp dụng hiệu ứng này cho các phần tử đang chạy animation liên tục.
3. **Fallback cho trình duyệt cũ:** Luôn khai báo một màu nền `background-color` không trong suốt hoặc có độ đục cao trước khi khai báo `backdrop-filter` để đảm bảo giao diện không bị vỡ trên các trình duyệt không hỗ trợ.