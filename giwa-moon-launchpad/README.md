# GIWA MOON Launchpad

Launchpad starter for **GIWA Sepolia** (Chain ID 91342) using Ammora SDK **0.4.4**.

- **Name**: GIWA MOON
- **Preferred owner fee**: 1%
- **Network**: GIWA Sepolia Testnet

## Yêu cầu

- Node.js 20+ (khuyến nghị 22 hoặc 24)
- npm
- Ví MetaMask hoặc tương thích (để test)

## Chạy trên PowerShell (Windows)

1. Mở PowerShell trong thư mục này:

```powershell
cd giwa-moon-launchpad
```

2. Cài dependencies:

```powershell
npm install
```

3. Chạy local:

```powershell
npm run dev
```

4. Mở trình duyệt: http://localhost:3000

## Ghi chú quan trọng

Đây là **starter project** (khung khởi đầu). 

Để tích hợp đầy đủ bonding curve, tạo token, buy/sell, graduation và transaction preview theo đúng SDK Ammora, bạn cần:

- Tham khảo code examples chính thức: https://github.com/AmmoraLabs/ammora-examples
- Đọc docs: https://docs.ammora.org/#launchpad-builder
- Tự đăng ký Launch Config bằng ví của bạn (owner) trên testnet
- Kết nối các hàm SDK thực tế vào các component

SDK hiện vẫn đang ở giai đoạn testnet. Luôn review transaction plan trước khi ký.

## Bước tiếp theo khuyến nghị

1. Chạy được giao diện cơ bản.
2. Kết nối ví và chuyển mạng GIWA Sepolia.
3. Clone repo examples của Ammora để copy logic launch/trade.
4. Khi đã có Config ID hợp lệ, gắn vào phần tạo token.

Chúc bạn build thành công!
