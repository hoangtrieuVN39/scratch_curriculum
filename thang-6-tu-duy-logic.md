# Tháng 6 — Tư duy logic & Thuật toán (Tuần 21–24) 🧠🔀🏆

> Chào em! Đây là **tháng cuối cùng** của khóa Scratch nâng cao. Mở đầu tháng (Buổi 41) em đã thiết kế ý tưởng game nhiều màn và làm quen với biến `màn hiện tại`. Từ Buổi 42 trở đi, mình **tập trung rèn tư duy logic**: so sánh, kết hợp nhiều điều kiện bằng **và / hoặc / không**, chia nhiều nhánh bằng **nếu … thì … nếu không thì**, rồi viết những **thuật toán nhỏ** với biến và danh sách. Mỗi buổi là các bài tập ngắn làm xong ngay tại lớp — không còn dự án game lớn. Cuối khóa là **Thử thách logic** theo đội!

**Tuần 21–24** | **Buổi 41–48** | Dành cho em **7–10 tuổi**

| Tuần | Buổi | Em làm gì |
|------|------|-----------|
| 21 | 41 | Ý tưởng game nhiều màn, biến `màn hiện tại`, độ khó tăng dần |
| 21 | 42 | Luyện So sánh & Biến trạng thái |
| 22 | 43–44 | Toán tử logic **và / hoặc / không** + luyện điều kiện ghép |
| 23 | 45–46 | Điều kiện **lồng nhau & nhiều nhánh** + luyện cây quyết định |
| 24 | 47 | **Thuật toán** với biến & danh sách: đếm, tổng, lớn nhất, tìm kiếm |
| 24 | 48 | 🏆 **Thử thách logic cuối khóa** + tổng kết 6 tháng |

[← Về lộ trình tổng](curriculum.md) | Trước đó: [Tháng 5 — Kỹ thuật nâng cao](thang-5-ky-thuat-nang-cao.md)

> **Quy ước khối lệnh:** từ Buổi 42, các đoạn code trong file này viết bằng **tên khối tiếng Việt** đúng như trong Scratch (giống slide trình chiếu). Scratch chỉ có 3 phép so sánh `<`, `=`, `>` — **không có** `≥`, `≤`, `≠`; muốn viết "lớn hơn hoặc bằng" thì dùng mẹo ở Buổi 42–43.

---

## Tuần 21 — Ý tưởng game nhiều màn & Luyện so sánh

---

### Buổi 41 — Học (H): Ý tưởng game nhiều màn

#### Hôm nay em học gì?

Hôm nay em bắt đầu **dự án lớn cuối khóa**! Khác với game 1 màn ở tháng 4, lần này em sẽ thiết kế một game có **ít nhất 2–3 màn chơi**, độ khó **tăng dần**, và dùng **ít nhất 1 kỹ thuật nâng cao** đã học ở tháng 5 (danh sách, trọng lực/platformer, hoặc hiệu ứng Pen). Đây là game "phiên bản đầy đủ" — thành quả của cả 6 tháng học!

#### 🎬 Khởi động (5–10 phút)

**"Game em thích chơi có mấy màn?"**

- Mỗi em nói nhanh 1 câu: tên 1 game em thích chơi và **có mấy màn/level** (nếu không nhớ chính xác, đoán khoảng).
- Giáo viên hỏi: "Màn sau so với màn đầu thường **khó hơn** ở chỗ nào? (nhanh hơn, nhiều địch hơn, bản đồ rộng hơn...)" → dẫn vào khái niệm **độ khó tăng dần**.
- Dẫn vào bài: "Hôm nay mình thiết kế game của **riêng em** có nhiều màn như vậy!"

#### Kiến thức mới (15 phút)

**Game nhiều màn khác game 1 màn thế nào?**

| | Game 1 màn (tháng 4) | Game nhiều màn (tháng 6) |
|---|----------------------|---------------------------|
| Độ khó | Cố định suốt game | **Tăng dần** qua từng màn |
| Biến `màn hiện tại` | Không cần | **Cần** — biết đang ở màn nào |
| Chuyển cảnh | Không có | Có — dùng `broadcast` |
| Kỹ thuật | Cơ bản (di chuyển, biến, if) | Có thêm **1 kỹ thuật nâng cao** |

**Chọn kỹ thuật nâng cao cho game của em:**

| Kỹ thuật (đã học tháng 5) | Hợp với thể loại game nào? |
|---------------------------|------------------------------|
| **Danh sách (List)** | Quiz nhiều câu hỏi, kho đồ, bảng xếp hạng |
| **Trọng lực & Platformer** | Game nhảy, leo bệ, vượt chướng ngại vật |
| **Hiệu ứng & Pen** | Game vẽ, game nghệ thuật, hiệu ứng ăn mừng đẹp |

**Cách thiết kế độ khó tăng dần:**
- Màn 1: **Dễ** — ít địch/chướng ngại, tốc độ chậm, luật đơn giản.
- Màn 2: **Vừa** — thêm địch, tăng tốc độ, hoặc thêm luật mới.
- Màn 3 (nếu có): **Khó** — kết hợp nhiều thử thách cùng lúc.

**Vì sao quan trọng?** Một game hay không chỉ có luật chơi rõ ràng — nó còn phải **giữ chân người chơi** bằng cách khó dần vừa phải, không quá dễ gây chán, không quá khó gây bỏ cuộc. Đây là bí quyết mà mọi game nổi tiếng đều dùng!

#### Ví dụ mẫu — Ý tưởng "Cuộc phiêu lưu 3 màn"

- **Tên tạm:** Robot vượt chướng ngại vật
- **Kỹ thuật nâng cao:** Trọng lực & Platformer
- **Màn 1 (Dễ):** 2 bệ gần nhau, không có địch, mục tiêu: tới cờ đích.
- **Màn 2 (Vừa):** 3 bệ xa hơn, có 1 vực, mục tiêu: tới đích mà không rơi quá 2 lần.
- **Màn 3 (Khó):** 4 bệ, có 1 kẻ địch di chuyển, mục tiêu: tới đích trong 60 giây.
- **Luật thắng chung:** Vượt qua cả 3 màn.
- **Luật thua:** Hết mạng (3 mạng dùng chung cả game).

#### TH1 — Chọn ý tưởng + kỹ thuật nâng cao (20 phút)

**Mô tả:** Em brainstorm **2 ý tưởng game nhiều màn**, chọn **1 ý tưởng**, và xác định **kỹ thuật nâng cao** sẽ dùng.

**Yêu cầu:**
- Viết 2 ý tưởng, mỗi ý có: tên tạm, thể loại, kỹ thuật nâng cao dự kiến.
- Khoanh tròn 1 ý tưởng em chọn.
- Viết 1 câu giải thích vì sao game này **cần nhiều màn** (không phải 1 màn là đủ).

**Gợi ý từng bước:**
1. Nhớ lại game tháng 4 của em — có thể **phát triển tiếp** thành nhiều màn không?
2. Chọn kỹ thuật nâng cao em **thích nhất** ở tháng 5 (danh sách / platformer / hiệu ứng).
3. Nghĩ: "Màn 1 dễ như thế nào, màn cuối khó như thế nào?"
4. Hỏi bạn cùng bàn: ý tưởng nào nghe **thú vị và làm được trong 4 tuần**?

**Checklist tự kiểm:**
- [ ] Có 2 ý tưởng, mỗi ý có tên + thể loại + kỹ thuật
- [ ] Đã chọn 1 ý tưởng
- [ ] Giải thích được vì sao cần nhiều màn

---

#### 🤸 Giải lao vận động (5 phút)

**Trò chơi "Độ khó tăng dần"**

- Cả lớp đứng thành vòng tròn. Giáo viên hô "Màn 1!" — cả lớp vỗ tay chậm rãi theo nhịp giáo viên đếm 1-2-3-4.
- Hô "Màn 2!" — vỗ tay **nhanh hơn**. Hô "Màn 3!" — vỗ tay **nhanh nhất**, ai vỗ sai nhịp thì cười xòa và tiếp tục.
- Chốt: đây chính là cảm giác "độ khó tăng dần" mà em sẽ thiết kế cho game của mình.

#### TH2 — Thiết kế 3 màn (độ khó tăng dần) (20 phút)

**Mô tả:** Với ý tưởng đã chọn, em điền vào **bảng thiết kế 3 màn** (hoặc 2 màn nếu game đơn giản hơn), mô tả rõ mỗi màn khác nhau ở điểm nào.

**Yêu cầu:**
- Điền bảng cho **ít nhất 2 màn** (khuyến khích 3 màn).
- Mỗi màn ghi: **độ khó**, **thay đổi so với màn trước**, **điều kiện qua màn**.
- Ghi rõ **luật thắng chung** (qua hết các màn) và **luật thua chung** (hết mạng/hết giờ).

**Bảng mẫu:**

| Màn | Độ khó | Thay đổi so với màn trước | Điều kiện qua màn |
|-----|--------|----------------------------|---------------------|
| 1 | Dễ | (màn đầu) | ... |
| 2 | Vừa | ... | ... |
| 3 | Khó | ... | ... |

**Gợi ý từng bước:**
1. Điền màn 1 trước — đây là màn **dễ nhất**, người chơi làm quen.
2. Điền màn 2 — thêm **đúng 1–2 thứ** khó hơn (đừng đổi hết mọi thứ cùng lúc).
3. Điền màn 3 (nếu làm) — kết hợp thử thách của màn 1 và 2.
4. Viết luật thắng/thua chung cho toàn game.

**Checklist tự kiểm:**
- [ ] Có bảng thiết kế ≥ 2 màn
- [ ] Mỗi màn có độ khó khác nhau rõ rệt
- [ ] Có điều kiện cụ thể để qua màn
- [ ] Có luật thắng/thua chung cho cả game

---

#### 🤝 Thử thách nhóm/sáng tạo (10–15 phút)

**"Phản biện ý tưởng"**

- Ghép cặp 2 bạn, đổi bảng thiết kế 3 màn cho nhau đọc trong 3 phút.
- Mỗi bạn hỏi bạn kia **1 câu khó**: "Màn 3 của bạn có thực sự khó hơn màn 2 không? Khó hơn ở đâu?" hoặc "Nếu người chơi thua ở màn 2, họ có phải chơi lại từ màn 1 không?"
- Ghi lại 1 điều cần chỉnh sửa sau khi nghe phản biện.
- Giáo viên mời 2–3 cặp chia sẻ ý tưởng game của mình trước lớp.

#### Mẹo nhỏ

- Đừng thiết kế quá 3 màn — 3 màn hoàn chỉnh **tốt hơn nhiều** so với 5 màn dở dang!
- Mỗi màn chỉ nên thay đổi **1–2 thứ** so với màn trước (đừng đổi hết mọi thứ cùng lúc, sẽ khó code).
- Nếu game tháng 4 của em đã hay, hoàn toàn có thể **phát triển tiếp** thành nhiều màn thay vì làm game hoàn toàn mới.

#### Câu hỏi ôn (10 phút)

1. Game nhiều màn khác game 1 màn ở điểm nào?
2. Kể tên 3 kỹ thuật nâng cao em đã học ở tháng 5.
3. Em chọn kỹ thuật nào cho game của mình? Vì sao?
4. Độ khó tăng dần nghĩa là gì? Cho ví dụ.
5. Luật thắng chung của game em là gì?

#### 🎉 Tổng kết (10 phút)

- Nhắc lại: hôm nay em đã chọn ý tưởng game nhiều màn và thiết kế được **bảng 2–3 màn** với độ khó tăng dần.
- Mời 1–2 em chia sẻ nhanh ý tưởng game của mình.
- Hẹn gặp lại ở buổi Bài tập tuần này! Em sẽ luyện **so sánh** và **biến trạng thái** (như `màn hiện tại`) qua các bài tập ngắn — từ đây tháng 6 tập trung rèn tư duy logic.

#### 👩‍🏫 Ghi chú cho giáo viên

- **Hỗ trợ nhóm khác tốc độ:** Em xong nhanh → khuyến khích thêm màn thứ 3 hoặc chi tiết hóa điều kiện qua màn. Em còn chậm → cho phép chỉ thiết kế **2 màn** thay vì 3, miễn có độ khó khác nhau rõ rệt.
- **Lỗi lập kế hoạch thường gặp:** Học sinh thiết kế màn 2, 3 "khó hơn" chỉ bằng cách nói chung chung ("khó hơn nhiều") mà không có gì cụ thể — hỏi lại "khó hơn ở CON SỐ nào" (nhanh hơn bao nhiêu, thêm mấy địch) ngay tại chỗ.
- **Chọn kỹ thuật nâng cao:** Nếu học sinh phân vân giữa nhiều kỹ thuật, gợi ý chọn kỹ thuật mà em **tự tin nhất** ở tháng 5 — dự án lớn không phải lúc để học kỹ thuật hoàn toàn mới.


### Buổi 42 — Bài tập (BT): Luyện So sánh & Biến trạng thái

#### 🎬 Khởi động ôn tập (10 phút)

**"Đúng hay Sai? — Phép so sánh"** (bấm nút ĐÚNG / SAI trên slide, không cần đứng lên)

- Giáo viên chiếu từng câu, cả lớp đoán, rồi bấm để kiểm tra. Ví dụ:
  - `<(5) > (3)>` cho kết quả **đúng**.
  - Nếu `điểm` = 10 thì `<(điểm) > (10)>` là **sai** (10 không lớn hơn 10).
  - `<[MEO] = [meo]>` là **đúng** — phép `=` của Scratch **không phân biệt chữ hoa, chữ thường**.
  - Biến `màn hiện tại` (buổi 41) bắt đầu bằng 1 khi bấm cờ xanh — **đúng**.
- Dẫn vào bài: "Hôm nay mình luyện cho máy tự **so sánh** và tự đổi **trạng thái**!"

#### Ôn nhanh

- Phép so sánh luôn trả lời **đúng** hoặc **sai** — vì thế khối so sánh có hình **lục giác**, nhét vừa vào ô của `nếu < > thì`.
- Scratch chỉ có `<`, `=`, `>`. Muốn "điểm **từ 10 trở lên**" mà điểm là số nguyên thì viết `<(điểm) > (9)>`.
- **Biến trạng thái** là biến cho biết "máy đang ở tình huống nào": `màn hiện tại` (1, 2, 3), `đèn` (đỏ / vàng / xanh), `tâm trạng` (vui / buồn)… Mỗi sprite nhìn vào biến này để quyết định làm gì.

#### ✍️ Luyện tập 1, 2 (LT1/LT2) (15–20 phút)

#### Luyện tập 1 (LT1) — Cổng soát vé tàu lượn 🎢

**Mô tả:** Nhân vật hỏi chiều cao của em. Cao **từ 120 cm trở lên** thì được lên tàu lượn, thấp hơn thì phải chờ.

**Yêu cầu:**
- Dùng `hỏi [Em cao bao nhiêu cm?] và đợi`.
- So sánh `trả lời` với một con số, dùng `nếu < > thì … nếu không thì`.
- Đúng ở **mốc 120**: nhập 120 phải được lên tàu.

```
khi bấm vào 🏳️
hỏi [Em cao bao nhiêu cm?] và đợi
nếu <(trả lời) > (119)> thì
  nói [Mời lên tàu lượn! 🎢] trong (2) giây
nếu không thì
  nói [Chờ cao thêm chút nữa nhé!] trong (2) giây
```

**Gợi ý từng bước:**
1. Thử nhập 150, 100 và **đúng 120** — ba lần thử là đủ để biết code đúng chưa.
2. Nếu nhập 120 mà bị từ chối, em đang dùng `> 120` — đổi thành `> 119`.

**Checklist tự kiểm:**
- [ ] Hỏi được chiều cao
- [ ] 150 → được lên, 100 → phải chờ
- [ ] Đúng 120 → được lên
- [ ] Đã lưu `LT1-cong-soat-ve`

#### Luyện tập 2 (LT2) — Lên cấp khi đủ sao ⭐

**Mô tả:** Mỗi lần click vào Ngôi sao, `điểm` tăng 1. Khi `điểm` đạt 10, `màn hiện tại` tăng lên 2 và nhân vật báo "Lên cấp!".

```
// Sprite NgoiSao
khi bấm vào 🏳️
đặt [điểm] thành (0)
đặt [màn hiện tại] thành (1)

khi bấm vào nhân vật này
thay đổi [điểm] một lượng (1)
nếu <(điểm) = (10)> thì
  thay đổi [màn hiện tại] một lượng (1)
  nói [Lên cấp! 🚀] trong (2) giây
```

**Yêu cầu:**
- Hai biến `điểm` và `màn hiện tại`, hiện trên Sân khấu.
- Đúng lúc điểm = 10 thì lên màn 2 (chỉ lên **một lần**).

**Gợi ý từng bước:**
1. Click 10 lần, xem `màn hiện tại` có thành 2 không.
2. **Bẫy nhảy cóc:** đổi `thay đổi [điểm] một lượng (3)` rồi click — điểm đi 3, 6, 9, 12… không bao giờ **bằng** 10 nên không lên cấp! Thảo luận: nên dùng phép so sánh nào? (Xem bài C1.)

**Checklist tự kiểm:**
- [ ] Điểm tăng 1 mỗi lần click
- [ ] Đủ 10 điểm → `màn hiện tại` = 2 và nói "Lên cấp!"
- [ ] Giải thích được "bẫy nhảy cóc"
- [ ] Đã lưu `LT2-len-cap`

#### Chọn bài mở rộng (10 phút)

| Mức | Khi nào chọn |
|-----|--------------|
| **A1 hoặc A2** | Em muốn luyện thêm 1 phép so sánh với số |
| **B1 hoặc B2** | Em muốn so sánh nhiều lần, hoặc so sánh chữ |
| **C1 hoặc C2** | Em muốn xử lý "bẫy nhảy cóc" và so sánh hai biến với nhau |

Em chỉ cần làm **1 bài**. Xong sớm thì thử bài khó hơn!

---

#### ✍️ Làm bài mở rộng (30–35 phút)

#### Bài A1 — Đèn giao thông 🚦

| | |
|---|---|
| **Mô tả** | Biến trạng thái `đèn` lần lượt là 1 → 2 → 3 → 1… mỗi 2 giây. Sprite Đèn đổi trang phục theo giá trị của `đèn`. |
| **Yêu cầu bắt buộc** | Một kịch bản đổi `đèn` (1 = đỏ, 2 = xanh, 3 = vàng); một kịch bản `liên tục` gồm 3 khối `nếu <(đèn) = (1)> thì đổi trang phục thành [do]`… |
| **Gợi ý bước** | 1. Vẽ 3 trang phục. 2. Kịch bản đổi đèn: `đặt [đèn] thành (1)`, `đợi (2) giây`, `đặt [đèn] thành (2)`… trong `liên tục`. 3. Kịch bản thứ hai chỉ **nhìn** biến `đèn` để đổi trang phục. |
| **Checklist** | - [ ] 3 màu đổi đúng thứ tự<br>- [ ] Trang phục khớp giá trị `đèn`<br>- [ ] Chạy liên tục<br>- [ ] Đã lưu |
| **Thử thêm** | Thêm sprite Xe: `nếu <(đèn) = (2)> thì di chuyển (5) bước` — xe chỉ chạy khi đèn xanh. |

---

#### Bài A2 — Nhiệt kế vui 🌡️

| | |
|---|---|
| **Mô tả** | Mỗi lần bấm phím cách, `nhiệt độ` = `lấy ngẫu nhiên từ (0) đến (40)`. Nhân vật nói "Nóng quá!" nếu trên 30, ngoài ra nói "Dễ chịu!". |
| **Yêu cầu bắt buộc** | Dùng `nếu < > thì … nếu không thì`; nhân vật nói kèm con số bằng `kết hợp`. |
| **Gợi ý bước** | 1. Tạo biến `nhiệt độ`. 2. `khi bấm phím [phím cách]` → đặt ngẫu nhiên. 3. `nói (kết hợp [Nhiệt độ: ] (nhiệt độ))` rồi so sánh. |
| **Checklist** | - [ ] Nhiệt độ đổi mỗi lần bấm<br>- [ ] Trên 30 nói "Nóng quá!"<br>- [ ] Còn lại nói "Dễ chịu!"<br>- [ ] Đã lưu |
| **Thử thêm** | Đổi trang phục nhân vật: áo cộc khi nóng, áo bình thường khi dễ chịu. |

---

#### Bài B1 — Đoán số có gợi ý 🔢

| | |
|---|---|
| **Mô tả** | Máy nghĩ một số từ 1 đến 20. Em đoán; máy trả lời "Lớn hơn!", "Nhỏ hơn!" hoặc "Đúng rồi!". Đếm số lần đoán. |
| **Yêu cầu bắt buộc** | Biến `số bí mật`, `số lần`; dùng `lặp lại cho đến khi <(trả lời) = (số bí mật)>`; bên trong có 2 khối `nếu` cho "lớn hơn" và "nhỏ hơn". |
| **Gợi ý bước** | 1. `đặt [số bí mật] thành (lấy ngẫu nhiên từ (1) đến (20))`. 2. Trong vòng lặp: hỏi, tăng `số lần`, so sánh. 3. Ra khỏi vòng lặp → nói "Đúng rồi sau … lần!". |
| **Checklist** | - [ ] Gợi ý lớn hơn / nhỏ hơn đúng<br>- [ ] Đoán đúng thì dừng hỏi<br>- [ ] Báo số lần đoán<br>- [ ] Đã lưu |
| **Thử thêm** | Đoán tối đa 5 lần: hết lượt thì thua và lộ số bí mật. |

---

#### Bài B2 — Nhân vật có tâm trạng 😀😢😴

| | |
|---|---|
| **Mô tả** | Biến chữ `tâm trạng` nhận "vui", "buồn" hoặc "ngủ" khi bấm phím 1, 2, 3. Nhân vật đổi trang phục và câu nói theo tâm trạng. |
| **Yêu cầu bắt buộc** | So sánh **chữ**: `nếu <(tâm trạng) = [vui]> thì …`; 3 trạng thái, mỗi trạng thái một trang phục + 1 câu nói. |
| **Gợi ý bước** | 1. Phím 1 → `đặt [tâm trạng] thành [vui]`… 2. Một kịch bản `liên tục` đọc `tâm trạng` để đổi trang phục. 3. Thử đặt "VUI" (chữ hoa) — vẫn khớp vì `=` không phân biệt hoa thường. |
| **Checklist** | - [ ] 3 phím → 3 tâm trạng<br>- [ ] Trang phục khớp tâm trạng<br>- [ ] Hiểu vì sao "VUI" vẫn bằng "vui"<br>- [ ] Đã lưu |
| **Thử thêm** | Thêm tâm trạng "đói": sau 10 giây không bấm gì, tâm trạng tự chuyển thành "đói". |

---

#### Bài C1 — Lên cấp không bị nhảy cóc 🪜

| | |
|---|---|
| **Mô tả** | Mỗi click Ngôi sao cho **ngẫu nhiên 1–3 điểm**. Cứ đủ 10 điểm trở lên thì lên 1 cấp và trừ đi 10 điểm. Có 3 cấp, tới cấp 3 thì báo "Về đích!". |
| **Yêu cầu bắt buộc** | Dùng `nếu <(điểm) > (9)> thì` (không dùng `=`); khi lên cấp: `thay đổi [điểm] một lượng (-10)`, `thay đổi [màn hiện tại] một lượng (1)`; cấp 3 thì nói "Về đích!". |
| **Gợi ý bước** | 1. Viết lại LT2 với `thay đổi [điểm] một lượng (lấy ngẫu nhiên từ (1) đến (3))`. 2. Đổi `=` thành `> 9`. 3. Thêm `nếu <(màn hiện tại) = (3)> thì nói [Về đích!]`. |
| **Checklist** | - [ ] Không bao giờ "kẹt" ở 11, 12 điểm<br>- [ ] Lên đúng 3 cấp<br>- [ ] Cấp 3 báo "Về đích!"<br>- [ ] Đã lưu |
| **Thử thêm** | Đổi phông nền theo `màn hiện tại` (3 phông nền cho 3 cấp). |

---

#### Bài C2 — Ai thắng? So sánh hai người chơi 🥊

| | |
|---|---|
| **Mô tả** | Người chơi A bấm phím `a`, người chơi B bấm phím `l` để tăng điểm của mình trong 10 giây. Hết giờ, máy so sánh và báo **A thắng / B thắng / Hòa**. |
| **Yêu cầu bắt buộc** | Biến `điểm A`, `điểm B`, `thời gian`; khi hết giờ dùng 3 phép so sánh `>`, `<`, `=` giữa **hai biến** để báo đủ 3 kết quả. |
| **Gợi ý bước** | 1. Đếm ngược `thời gian` từ 10. 2. `lặp lại cho đến khi <(thời gian) = (0)>`. 3. So sánh `<(điểm A) > (điểm B)>`, `<(điểm A) < (điểm B)>`, còn lại là hòa. |
| **Checklist** | - [ ] Hai phím tăng hai điểm riêng<br>- [ ] Hết 10 giây thì dừng tính điểm<br>- [ ] Báo đúng cả 3 kết quả<br>- [ ] Đã lưu |
| **Thử thêm** | Người thắng hơn từ 5 điểm trở lên thì báo thêm "Thắng đậm!". |

---

#### 🖼️ Showcase (10 phút)

2–3 bạn trình chiếu bài, cả lớp **đoán trước** kết quả với một con số đặc biệt (ví dụ đúng 120 cm, đúng 10 điểm) rồi mới bấm chạy.

#### ✅ Tổng kết (5 phút)

Nhắc lại: phép so sánh trả lời **đúng / sai**; Scratch chỉ có `<`, `=`, `>`; dùng `> 9` thay cho "từ 10 trở lên" để tránh **bẫy nhảy cóc**; biến trạng thái giúp mọi sprite biết "đang ở tình huống nào". Tuần sau (**Buổi 43**) em học cách **ghép nhiều điều kiện** bằng `và`, `hoặc`, `không`!

#### 👩‍🏫 Ghi chú cho giáo viên

- **Thay đổi kế hoạch:** từ buổi này, tháng 6 chuyển sang rèn logic, không làm dự án game lớn. Ý tưởng game nhiều màn của Buổi 41 được dùng làm **bối cảnh ví dụ** (biến `màn hiện tại`, điều kiện qua màn).
- **Lỗi hay gặp:** dùng `> 120` khi muốn "từ 120"; so sánh `trả lời` trước khi `hỏi … và đợi`; quên đặt lại biến khi bấm cờ xanh.
- **Phân hóa:** học sinh chậm làm LT1, LT2 + A1; học sinh nhanh làm C1 rồi C2.

---

## Tuần 22 — Toán tử logic: và / hoặc / không

---

### Buổi 43 — Học (H): Ghép điều kiện với và / hoặc / không

#### Hôm nay em học gì?

Đến giờ mỗi khối `nếu` của em chỉ kiểm tra **một** điều. Nhưng thực tế thường cần **nhiều** điều cùng lúc: "mở cửa nếu có chìa khóa **và** đứng trước cửa", "đi sang phải nếu bấm mũi tên phải **hoặc** phím d", "đi tiếp nếu **không** chạm tường". Hôm nay em học 3 khối xanh lá trong nhóm **Các phép toán**: `và`, `hoặc`, `không`.

#### 🎬 Khởi động (5–10 phút)

**"Cửa thần kỳ"** — trên slide có một cánh cửa và 2 công tắc: 🔑 *Có chìa khóa* và ⭐ *Đủ 3 sao*. Giáo viên đọc luật: "Cửa mở khi có chìa khóa **VÀ** đủ 3 sao." Học sinh lần lượt lên bấm bật/tắt công tắc, cả lớp đoán cửa có mở không. Sau đó đổi luật thành "chìa khóa **HOẶC** đủ 3 sao" và chơi lại.

#### Kiến thức mới (15–20 phút)

**3 khối logic:**

| Khối | Đúng khi nào? | Ví dụ đời thường |
|------|----------------|-------------------|
| `< > và < >` | **Cả hai** đều đúng | Được ra chơi khi làm xong bài **và** trời không mưa |
| `< > hoặc < >` | **Ít nhất một** cái đúng | Được ăn kem khi là sinh nhật **hoặc** được 10 điểm |
| `không < >` | Điều bên trong **sai** | Đi tiếp khi **không** có đèn đỏ |

**Bảng "và / hoặc" bằng hình:**

| Điều 1 | Điều 2 | `và` | `hoặc` |
|--------|--------|------|--------|
| ✅ | ✅ | ✅ | ✅ |
| ✅ | ❌ | ❌ | ✅ |
| ❌ | ✅ | ❌ | ✅ |
| ❌ | ❌ | ❌ | ❌ |

**Ví dụ 1 — `và`: nhặt sao chỉ khi còn mạng**

```
nếu <<đang chạm [NgoiSao]?> và <(mạng) > (0)>> thì
  thay đổi [điểm] một lượng (1)
```

**Ví dụ 2 — `hoặc`: hai bộ phím cùng điều khiển**

```
nếu <<phím [mũi tên phải] được bấm?> hoặc <phím [d] được bấm?>> thì
  thay đổi x một lượng (5)
```

**Ví dụ 3 — `không`: viết "lớn hơn hoặc bằng" và "khác"**

```
nếu <không <(điểm) < (10)>> thì      // điểm từ 10 trở lên
nếu <không <(trả lời) = [bí mật]>> thì   // trả lời khác "bí mật"
```

**Mẹo khoảng giá trị:** "tuổi từ 7 đến 10" = `<<(tuổi) > (6)> và <(tuổi) < (11)>>`.

**Vì sao quan trọng?** Hầu hết luật chơi và mọi phần mềm đều ghép nhiều điều kiện. Biết `và / hoặc / không`, em viết được luật **chính xác** chỉ trong 1 khối `nếu`, thay vì lồng nhiều tầng rối mắt.

**Em đoán xem?** `điểm` = 5, `mạng` = 0. Mỗi điều kiện sau đúng hay sai?
1. `<(điểm) > (3)> và <(mạng) > (0)>` → ?
2. `<(điểm) > (3)> hoặc <(mạng) > (0)>` → ?
3. `không <(mạng) > (0)>` → ?

*(Đáp án: sai — đúng — đúng.)*

#### TH1 — Cánh cổng hai điều kiện (15 phút)

**Mô tả:** Nhân vật đi bằng phím mũi tên. Khi chạm Chìa khóa thì biến `có chìa` = 1 và chìa khóa biến mất. Cổng chỉ mở khi nhân vật **chạm cổng VÀ có chìa**.

```
// Sprite NhanVat — trong liên tục
nếu <<đang chạm [Cong]?> và <(có chìa) = (1)>> thì
  phát tin [mở cổng]
nếu <<đang chạm [Cong]?> và <không <(có chìa) = (1)>>> thì
  nói [Cần chìa khóa!] trong (1) giây
```

**Checklist tự kiểm:**
- [ ] Chạm cổng khi chưa có chìa → báo "Cần chìa khóa!"
- [ ] Nhặt chìa rồi chạm cổng → cổng mở
- [ ] Bấm cờ xanh lại thì `có chìa` về 0

---

#### 🤸 Giải lao vận động (5 phút)

**"Thầy nói VÀ / HOẶC"** — Giáo viên hô: "Ai mặc áo trắng **VÀ** đeo kính thì giơ tay!", rồi "Ai thích mèo **HOẶC** thích chó thì vỗ tay!", "Ai **KHÔNG** đội mũ thì dậm chân!". Cả lớp nhận ra: dùng `hoặc` thì nhiều bạn được làm hơn `và`.

#### TH2 — Robot né tường (15 phút)

**Mô tả:** Robot đi được bằng mũi tên **hoặc** WASD. Robot chỉ đi tiếp khi **không** chạm màu đỏ (tường); chạm Lava **hoặc** Gai thì về vạch xuất phát.

**Yêu cầu:**
- Ít nhất 1 khối `hoặc` cho 2 bộ phím.
- 1 khối `không` để chặn đi xuyên tường (đi lùi lại khi chạm tường).
- 1 khối `hoặc` cho 2 loại bẫy.

**Checklist tự kiểm:**
- [ ] Cả mũi tên và WASD đều điều khiển được
- [ ] Không đi xuyên tường
- [ ] Chạm Lava hoặc Gai → về vạch xuất phát

---

#### 🤝 Thử thách nhóm/sáng tạo (10–15 phút)

**"Thám tử luật chơi"** — Mỗi cặp nhận 3 thẻ luật bằng lời (ví dụ: "Được vào hang khi có đèn pin và không có rắn"), viết lại thành khối `nếu` với `và / hoặc / không` trên giấy, rồi đổi cho cặp khác kiểm tra.

#### Mẹo nhỏ

- Kéo khối `và` vào ô `nếu` **trước**, rồi mới thả 2 điều kiện vào 2 ô của nó.
- Đọc to điều kiện thành câu tiếng Việt: nếu câu đọc lên nghe đúng luật thì code thường đúng.
- `không < >` rất tiện để viết "khác" và "lớn hơn hoặc bằng" — những phép Scratch không có sẵn.

#### Câu hỏi ôn (10 phút)

1. `và` đúng khi nào? `hoặc` đúng khi nào?
2. Viết điều kiện "tuổi từ 7 đến 10" bằng khối Scratch.
3. Làm sao viết "điểm khác 0" khi Scratch không có dấu `≠`?
4. Vì sao game 2 người hay dùng `hoặc` cho phím?
5. `không <không <đang chạm [Tuong]?>>` giống điều kiện nào?

#### 🎉 Tổng kết (10 phút)

Hôm nay em đã ghép điều kiện bằng `và`, `hoặc`, `không`. Buổi Bài tập tuần này em sẽ luyện thêm với ổ khóa, ngày nghỉ, robot hút bụi…

#### 👩‍🏫 Ghi chú cho giáo viên

- **Lỗi hay gặp:** nhầm `và` với `hoặc` khi đọc luật; thả điều kiện vào **ngoài** khối `và` (khối `và` còn ô trống luôn cho kết quả sai); dùng hai khối `nếu` lồng nhau thay cho `và` — vẫn đúng, nhưng chỉ cho em xem cách gọn hơn.
- **Phân hóa:** em chậm chỉ cần TH1 + phần phím `hoặc` của TH2; em nhanh làm thêm bẫy thứ ba bằng `hoặc` lồng `hoặc`.

---

### Buổi 44 — Bài tập (BT): Luyện điều kiện ghép

#### 🎬 Khởi động ôn tập (10 phút)

**"Đúng hay Sai? — và / hoặc / không"** (bấm nút trên slide). Ví dụ: "Có chìa khóa = đúng, có sao = sai → `và` cho kết quả đúng" (**sai**); "`không <sai>` là đúng" (**đúng**).

#### Ôn nhanh

- `và`: cả hai đúng. `hoặc`: ít nhất một đúng. `không`: đảo đúng ↔ sai.
- Khoảng giá trị: `<<(x) > (a)> và <(x) < (b)>>`. "Khác": `không <(x) = (y)>`.

#### ✍️ Luyện tập 1, 2 (LT1/LT2) (15–20 phút)

#### Luyện tập 1 (LT1) — Máy kiểm tra số hợp lệ ✅

**Mô tả:** Hỏi "Chọn một số từ 1 đến 100". Nếu số nằm trong khoảng thì nói "Hợp lệ!", nếu không thì "Ngoài khoảng!".

```
hỏi [Chọn một số từ 1 đến 100] và đợi
nếu <<(trả lời) > (0)> và <(trả lời) < (101)>> thì
  nói [Hợp lệ!] trong (2) giây
nếu không thì
  nói [Ngoài khoảng!] trong (2) giây
```

**Checklist tự kiểm:**
- [ ] Thử 1, 50, 100 → "Hợp lệ!"
- [ ] Thử 0, 101, 500 → "Ngoài khoảng!"
- [ ] Đã lưu `LT1-so-hop-le`

#### Luyện tập 2 (LT2) — Ngày nghỉ cuối tuần 🏖️

**Mô tả:** Hỏi "Hôm nay là thứ mấy?". Trả lời "bảy" **hoặc** "chủ nhật" thì nói "Được nghỉ!", còn lại nói "Đi học thôi!".

**Yêu cầu:**
- Một khối `hoặc` với hai phép `=` so sánh chữ.
- Thử gõ "CHỦ NHẬT" (chữ hoa) — vẫn được nghỉ.

**Checklist tự kiểm:**
- [ ] "bảy" và "chủ nhật" → "Được nghỉ!"
- [ ] "hai", "sáu" → "Đi học thôi!"
- [ ] Đã lưu `LT2-ngay-nghi`

#### Chọn bài mở rộng (10 phút)

| Mức | Khi nào chọn |
|-----|--------------|
| **A1 hoặc A2** | Một khối `và` hoặc `hoặc` |
| **B1 hoặc B2** | Kết hợp điều kiện với biến đếm / biến trạng thái |
| **C1 hoặc C2** | Nhiều khối logic trong cùng một sprite |

---

#### ✍️ Làm bài mở rộng (30–35 phút)

#### Bài A1 — Đèn thông minh 💡

| | |
|---|---|
| **Mô tả** | Hai biến bật/tắt bằng phím: `trời tối` (phím t) và `có người` (phím n), mỗi lần bấm đổi 0 ↔ 1. Đèn chỉ sáng khi trời tối **và** có người. |
| **Yêu cầu bắt buộc** | Hai biến hiện trên Sân khấu; một khối `và` quyết định trang phục đèn sáng / tắt. |
| **Gợi ý bước** | 1. Đổi 0 ↔ 1 bằng `nếu <(trời tối) = (0)> thì đặt 1, nếu không thì đặt 0`. 2. Trong `liên tục`: `nếu <<(trời tối) = (1)> và <(có người) = (1)>> thì đổi trang phục thành [sang]`. |
| **Checklist** | - [ ] Đủ 4 trường hợp, chỉ 1 trường hợp đèn sáng<br>- [ ] Đã lưu |
| **Thử thêm** | Thêm biến `chế độ tiết kiệm`: bật lên thì đèn luôn tắt (dùng `không`). |

---

#### Bài A2 — Bắt quả đúng màu 🍎

| | |
|---|---|
| **Mô tả** | Quả rơi ngẫu nhiên đỏ hoặc xanh. Rổ chỉ được điểm khi chạm quả **và** quả màu đỏ; chạm quả xanh thì bị trừ điểm. |
| **Yêu cầu bắt buộc** | Biến `màu quả` (1 = đỏ, 2 = xanh) đặt ngẫu nhiên mỗi lần quả rơi lại; 1 khối `và` cho trường hợp được điểm. |
| **Gợi ý bước** | 1. Quả đổi trang phục theo `màu quả`. 2. Trên Quả: `nếu <<đang chạm [Ro]?> và <(màu quả) = (1)>> thì` cộng điểm. |
| **Checklist** | - [ ] Đỏ → +1, xanh → −1<br>- [ ] Quả rơi lại từ trên<br>- [ ] Đã lưu |
| **Thử thêm** | Quả vàng hiếm (`màu quả` = 3) cho +3 điểm. |

---

#### Bài B1 — Két sắt hai lớp 🔐

| | |
|---|---|
| **Mô tả** | Hỏi mật khẩu rồi hỏi mã số. Két mở khi mật khẩu = "meo" **và** mã số = 2024. Cho thử tối đa 3 lần. |
| **Yêu cầu bắt buộc** | Lưu 2 câu trả lời vào 2 biến; dùng `và`; vòng `lặp lại cho đến khi <<(mở) = (1)> hoặc <(số lần) = (3)>>`. |
| **Gợi ý bước** | 1. `hỏi` → `đặt [mật khẩu] thành (trả lời)`, hỏi tiếp → `đặt [mã số] thành (trả lời)`. 2. So sánh bằng `và`. 3. Hết 3 lần → "Két bị khóa!". |
| **Checklist** | - [ ] Đúng cả hai → mở<br>- [ ] Sai một trong hai → không mở<br>- [ ] Sau 3 lần sai → khóa<br>- [ ] Đã lưu |
| **Thử thêm** | Mở đúng thì báo đã dùng mấy lần thử. |

---

#### Bài B2 — Nút tạm dừng ⏸️

| | |
|---|---|
| **Mô tả** | Game bắt sao có biến `tạm dừng` (phím p bật/tắt). Sao chỉ rơi và nhân vật chỉ đi khi **không** tạm dừng. |
| **Yêu cầu bắt buộc** | Mọi chuyển động nằm trong `nếu <không <(tạm dừng) = (1)>> thì`; khi tạm dừng hiện chữ "TẠM DỪNG". |
| **Gợi ý bước** | 1. Phím p đổi `tạm dừng` 0 ↔ 1. 2. Bọc khối di chuyển của mọi sprite bằng `nếu <không …>`. 3. Sprite chữ hiện / ẩn theo biến. |
| **Checklist** | - [ ] Bấm p → mọi thứ đứng yên<br>- [ ] Bấm p lần nữa → chạy tiếp<br>- [ ] Đã lưu |
| **Thử thêm** | Thêm đồng hồ đếm giờ chơi: khi tạm dừng thì đồng hồ cũng ngừng đếm. |

---

#### Bài C1 — Robot hút bụi 🤖

| | |
|---|---|
| **Mô tả** | Robot tự đi thẳng; chạm tường **hoặc** chạm ghế thì xoay ngẫu nhiên. Mỗi lần chạm Bụi (bản sao) thì `bụi còn lại` giảm 1. Robot dừng khi `bụi còn lại` = 0 **hoặc** hết pin. |
| **Yêu cầu bắt buộc** | Ít nhất 3 khối logic: `hoặc` cho vật cản, `hoặc` cho điều kiện dừng, `và` ở chỗ nào em thấy cần (ví dụ: chỉ hút khi `pin` > 0 và chạm Bụi). |
| **Gợi ý bước** | 1. Tạo 10 bản sao Bụi ở vị trí ngẫu nhiên. 2. Robot: `lặp lại cho đến khi <<(bụi còn lại) = (0)> hoặc <(pin) < (1)>>`. 3. `pin` giảm 1 mỗi giây. |
| **Checklist** | - [ ] Né được tường và ghế<br>- [ ] Đếm đúng bụi còn lại<br>- [ ] Dừng đúng ở cả 2 điều kiện<br>- [ ] Đã lưu |
| **Thử thêm** | Robot nói "Sạch bong!" hay "Hết pin!" tùy lý do dừng. |

---

#### Bài C2 — Thẻ vào khu vui chơi 🎟️

| | |
|---|---|
| **Mô tả** | Hỏi tuổi và chiều cao. Vào khu "Tàu siêu tốc" khi tuổi từ 8 trở lên **và** cao trên 130 cm; vào khu "Xe điện đụng" khi tuổi từ 6 trở lên **hoặc** đi cùng người lớn (hỏi có / không). |
| **Yêu cầu bắt buộc** | Ít nhất 1 khoảng giá trị bằng `và`, 1 khối `hoặc`, 1 khối `không`; báo đủ các khu em được vào. |
| **Gợi ý bước** | 1. Lưu 3 câu trả lời vào 3 biến. 2. Viết điều kiện cho từng khu riêng. 3. Thử ít nhất 4 bộ số khác nhau và ghi kết quả vào bảng. |
| **Checklist** | - [ ] Mỗi khu có điều kiện đúng luật<br>- [ ] Thử ≥ 4 bộ số<br>- [ ] Đã lưu |
| **Thử thêm** | Thêm khu "Đu quay" cho mọi người **trừ** người sợ độ cao (dùng `không`). |

---

#### 🖼️ Showcase (10 phút)

2–3 bạn chiếu bài; cả lớp đưa ra **một bộ dữ liệu "khó"** (ví dụ đúng 100, đúng 130 cm) để thử xem code có xử lý đúng mốc không.

#### ✅ Tổng kết (5 phút)

Nhắc lại: ghép điều kiện bằng `và / hoặc / không`, viết khoảng giá trị, viết "khác" bằng `không`. Tuần sau (**Buổi 45**) em học cách chia **nhiều nhánh**: máy chấm điểm, máy phân loại, cây quyết định!

---

## Tuần 23 — Điều kiện lồng nhau & nhiều nhánh

---

### Buổi 45 — Học (H): Điều kiện lồng nhau & nhiều nhánh

#### Hôm nay em học gì?

Một khối `nếu … thì … nếu không thì` chia được **2 nhánh**. Nhưng máy chấm điểm cần 4 mức (Xuất sắc / Giỏi / Khá / Cố lên), máy bán nước cần nhiều trường hợp tiền. Hôm nay em học cách **lồng** khối `nếu` vào nhánh "nếu không thì" để có **nhiều nhánh**, và vẽ **cây quyết định** trước khi code.

#### 🎬 Khởi động (5–10 phút)

**"Máy đoán con vật"** trên slide: máy hỏi "Có biết bay không?" → "Có sống dưới nước không?"… Học sinh bấm Có / Không, máy đoán ra con vật. Giáo viên hỏi: "Máy đã hỏi mấy câu? Câu thứ hai **phụ thuộc** câu thứ nhất thế nào?" → dẫn vào **cây quyết định**.

#### Kiến thức mới (15–20 phút)

**1. Chuỗi nhiều nhánh — lồng vào "nếu không thì"**

```
nếu <(điểm) > (8)> thì
  nói [Xuất sắc!]
nếu không thì
  nếu <(điểm) > (6)> thì
    nói [Giỏi!]
  nếu không thì
    nếu <(điểm) > (4)> thì
      nói [Khá!]
    nếu không thì
      nói [Cố lên nhé!]
```

Máy kiểm tra **từ trên xuống**, gặp nhánh đúng đầu tiên thì làm nhánh đó và **bỏ qua** các nhánh còn lại. Mỗi lần chạy chỉ có **đúng 1 câu** được nói.

**2. Thứ tự kiểm tra rất quan trọng**

Nếu đảo lại, kiểm tra `> 4` trước thì điểm 10 cũng rơi vào "Khá!" — vì 10 > 4 đúng ngay từ nhánh đầu. Quy tắc: với ngưỡng số, kiểm tra từ **cao xuống thấp**.

**3. Bẫy "nhiều nếu rời"**

Nếu viết 3 khối `nếu` **riêng rẽ** (không lồng) kiểu `nếu > 8`, `nếu > 6`, `nếu > 4`, thì điểm 10 làm máy nói **cả 3 câu**!

**4. Cây quyết định** — vẽ trước, code sau:

```
          Biết bay?
         /         \
       Có          Không
      /               \
 Biết nói?        Sống dưới nước?
  /     \            /        \
Vẹt   Đại bàng     Cá        Mèo
```

Mỗi câu hỏi là một khối `nếu … thì … nếu không thì`; câu hỏi tầng dưới nằm **bên trong** nhánh của câu hỏi tầng trên.

**Vì sao quan trọng?** Chấm điểm, tính tiền vé, trò chơi phiêu lưu nhiều kết thúc, trợ lý ảo hỏi đáp… đều là cây quyết định. Vẽ cây trước giúp em không sót trường hợp nào.

**Em đoán xem?** Với đoạn code chấm điểm ở trên, máy nói gì khi `điểm` = 9? = 7? = 5? = 4? *(Xuất sắc — Giỏi — Khá — Cố lên nhé. Chú ý 4 không lớn hơn 4!)*

#### TH1 — Máy chấm điểm 4 mức (15 phút)

**Mô tả:** Hỏi "Em được mấy điểm (0–10)?" rồi nói đúng 1 trong 4 lời nhận xét, kèm đổi trang phục nhân vật (vui to / vui / bình thường / cổ vũ).

**Checklist tự kiểm:**
- [ ] Thử 10, 7, 5, 2 → 4 câu khác nhau
- [ ] Mỗi lần chỉ nói **1** câu
- [ ] Thử đúng các mốc 8, 6, 4 và giải thích kết quả

---

#### 🤸 Giải lao vận động (5 phút)

**"Cây quyết định người thật"** — Giáo viên hô câu hỏi có/không ("Em có anh chị em không?"), bạn trả lời "có" bước sang trái, "không" bước sang phải; câu hỏi thứ hai chia tiếp mỗi nhóm. Sau 2 câu, lớp chia thành 4 nhóm — đúng như 4 lá của cây quyết định!

#### TH2 — Máy bán nước 🥤 (15 phút)

**Mô tả:** Hỏi "Em bỏ vào bao nhiêu nghìn đồng?". Máy chọn đồ uống đắt nhất mua được:
- từ 20 trở lên → Trà sữa
- từ 15 trở lên → Nước cam
- từ 10 trở lên → Nước suối
- còn lại → "Chưa đủ tiền!"

**Yêu cầu:**
- Chuỗi nhánh lồng nhau, kiểm tra **từ cao xuống thấp**.
- Nhớ mẹo "từ 20 trở lên" = `> 19` (khi tiền là số nguyên).
- Nói thêm tiền thừa: `kết hợp [Tiền thừa: ] ((trả lời) - (20))`… cho từng nhánh.

**Checklist tự kiểm:**
- [ ] Thử 25, 20, 15, 12, 5 → đúng đồ uống
- [ ] Tiền thừa đúng
- [ ] Đã lưu `TH2-may-ban-nuoc`

---

#### 🤝 Thử thách nhóm/sáng tạo (10–15 phút)

**"Hôm nay mặc gì?"** — Mỗi nhóm vẽ cây quyết định trên giấy với 2 câu hỏi (ví dụ: *Trời mưa? Trời lạnh?*) và 4 kết quả (áo mưa + áo khoác, áo mưa, áo khoác, áo cộc). Đổi cây với nhóm khác: nhóm bạn đọc từng nhánh xem có sót trường hợp nào không.

#### Mẹo nhỏ

- Vẽ cây quyết định ra giấy **trước**, đếm số lá = số kết quả cần code.
- Kéo khối `nếu … thì … nếu không thì` thứ hai vào **đúng ô "nếu không thì"** của khối thứ nhất — thả nhầm ra ngoài là thành "nhiều nếu rời".
- Thử **đúng các mốc** (8, 6, 4…) — lỗi thường nằm ở mốc.

#### Câu hỏi ôn (10 phút)

1. Vì sao máy chấm điểm phải kiểm tra từ cao xuống thấp?
2. Viết 3 khối `nếu` rời thay cho chuỗi lồng nhau thì lỗi gì xảy ra?
3. Cây quyết định có 3 câu hỏi có/không (mỗi câu chia đôi) thì có nhiều nhất bao nhiêu kết quả?
4. "Từ 20 trở lên" viết thế nào trong Scratch?
5. Kể một trò chơi / ứng dụng em biết có dùng cây quyết định.

#### 🎉 Tổng kết (10 phút)

Hôm nay em đã chia nhiều nhánh bằng cách lồng `nếu … thì … nếu không thì`, biết vì sao thứ tự kiểm tra quan trọng và vẽ cây quyết định. Buổi Bài tập tuần này: kéo – búa – bao, tính tiền vé, truyện phiêu lưu nhiều kết thúc!

#### 👩‍🏫 Ghi chú cho giáo viên

- **Lỗi hay gặp:** thả khối lồng ra ngoài ô "nếu không thì"; kiểm tra ngưỡng từ thấp lên; dùng `> 8` cho "từ 8 trở lên".
- Cho học sinh **đọc to** đường đi của một con số qua chuỗi nhánh ("10 có lớn hơn 8 không? Có → Xuất sắc, dừng").
- **Phân hóa:** em chậm làm 3 mức thay vì 4; em nhanh thêm nhánh "điểm không hợp lệ" (nhỏ hơn 0 hoặc lớn hơn 10) bằng `hoặc` ở ngay đầu chuỗi.

---

### Buổi 46 — Bài tập (BT): Luyện nhiều nhánh & Cây quyết định

#### 🎬 Khởi động ôn tập (10 phút)

**"Đường đi của con số"** trên slide: cho một chuỗi nhánh và một con số, học sinh bấm chọn nhánh mà con số sẽ đi vào (có nút "Câu tiếp theo"). Ví dụ: tiền = 15 trong máy bán nước → Nước cam.

#### Ôn nhanh

- Chuỗi nhiều nhánh: lồng `nếu` vào ô "nếu không thì"; mỗi lần chạy chỉ đi **một** nhánh.
- Ngưỡng số: kiểm tra từ **cao xuống thấp**.
- Cây quyết định: câu hỏi tầng dưới nằm **trong** nhánh của câu hỏi tầng trên.

#### ✍️ Luyện tập 1, 2 (LT1/LT2) (15–20 phút)

#### Luyện tập 1 (LT1) — Nhiệt kế 3 mức 🌡️

**Mô tả:** Phím cách → `nhiệt độ` ngẫu nhiên 0–40. Từ 30 trở lên: "Nóng!" (áo cộc); từ 18 trở lên: "Mát!" (áo dài tay); còn lại: "Lạnh!" (áo khoác).

**Checklist tự kiểm:**
- [ ] 3 nhánh lồng đúng thứ tự
- [ ] Thử mốc 30 và 18 cho kết quả đúng
- [ ] Trang phục khớp câu nói
- [ ] Đã lưu `LT1-nhiet-ke-3-muc`

#### Luyện tập 2 (LT2) — Đoán con vật 2 câu hỏi 🦜

**Mô tả:** Code đúng cây quyết định "Biết bay? → Biết nói? / Sống dưới nước?" của Buổi 45 (4 con vật). Dùng `hỏi … và đợi` và so sánh `trả lời` với "có".

**Checklist tự kiểm:**
- [ ] Đủ 4 kết quả: Vẹt, Đại bàng, Cá, Mèo
- [ ] Câu hỏi thứ hai thay đổi theo câu trả lời thứ nhất
- [ ] Đã lưu `LT2-doan-con-vat`

#### Chọn bài mở rộng (10 phút)

| Mức | Khi nào chọn |
|-----|--------------|
| **A1 hoặc A2** | Chuỗi 3–4 nhánh với số |
| **B1 hoặc B2** | Nhiều nhánh kết hợp `và / hoặc` |
| **C1 hoặc C2** | Cây quyết định 3 tầng hoặc nhiều điều kiện cùng lúc |

---

#### ✍️ Làm bài mở rộng (30–35 phút)

#### Bài A1 — Huy hiệu chạy bộ 🏃

| | |
|---|---|
| **Mô tả** | Hỏi "Hôm nay em chạy bao nhiêu vòng?". Từ 10 vòng: huy hiệu Vàng; từ 5: Bạc; từ 1: Đồng; 0 vòng: "Mai chạy nhé!". |
| **Yêu cầu bắt buộc** | 4 nhánh lồng nhau; sprite Huy hiệu đổi đúng trang phục. |
| **Gợi ý bước** | 1. Vẽ / chọn 3 trang phục huy hiệu. 2. Kiểm tra `> 9`, rồi `> 4`, rồi `> 0`. |
| **Checklist** | - [ ] 4 kết quả đúng<br>- [ ] Thử mốc 10, 5, 1, 0<br>- [ ] Đã lưu |
| **Thử thêm** | Trên 20 vòng thì báo "Chắc em gõ nhầm?" (nhánh kiểm tra đầu tiên). |

---

#### Bài A2 — Đèn giao thông thông minh 🚦

| | |
|---|---|
| **Mô tả** | Biến `đèn` = "đỏ", "vàng" hoặc "xanh" (đổi bằng phím 1, 2, 3). Xe đọc đèn: đỏ → đứng yên, vàng → đi chậm, xanh → đi nhanh. |
| **Yêu cầu bắt buộc** | Một chuỗi 3 nhánh so sánh **chữ** trong `liên tục` của Xe. |
| **Gợi ý bước** | 1. Đèn đổi trang phục theo biến. 2. Xe: `nếu <(đèn) = [đỏ]> thì … nếu không thì nếu <(đèn) = [vàng]> thì di chuyển (1) bước, nếu không thì di chuyển (5) bước`. |
| **Checklist** | - [ ] 3 tốc độ đúng 3 màu<br>- [ ] Xe chạy hết mép thì quay lại đầu<br>- [ ] Đã lưu |
| **Thử thêm** | Đèn tự đổi theo thời gian: xanh 3 giây → vàng 1 giây → đỏ 3 giây. |

---

#### Bài B1 — Kéo – Búa – Bao với máy ✊✋✌️

| | |
|---|---|
| **Mô tả** | Em bấm phím 1 (kéo), 2 (búa), 3 (bao); máy chọn ngẫu nhiên 1–3. Máy báo **Thắng / Thua / Hòa** và cộng điểm. |
| **Yêu cầu bắt buộc** | Nhánh **Hòa** kiểm tra trước (`em = máy`); nhánh **Thắng** dùng `hoặc` ghép 3 trường hợp thắng (kéo–bao, búa–kéo, bao–búa), mỗi trường hợp là một khối `và`; còn lại là **Thua**. |
| **Gợi ý bước** | 1. Biến `em`, `máy`. 2. Liệt kê 9 trường hợp ra giấy, khoanh 3 trường hợp thắng. 3. Code: `nếu <(em) = (máy)> thì Hòa, nếu không thì nếu <thắng> thì Thắng, nếu không thì Thua`. |
| **Checklist** | - [ ] Đủ 9 trường hợp đều đúng (thử hết)<br>- [ ] Điểm cộng đúng<br>- [ ] Đã lưu |
| **Thử thêm** | Chơi đến 3 điểm: ai đủ 3 trước thì thắng chung cuộc. |

---

#### Bài B2 — Máy tính tiền vé 🎟️

| | |
|---|---|
| **Mô tả** | Hỏi tuổi và hỏi hôm nay có phải cuối tuần không. Dưới 6 tuổi: miễn phí; 6–12: 30 nghìn; từ 13: 50 nghìn. Cuối tuần thì cộng thêm 10 nghìn (trừ vé miễn phí). |
| **Yêu cầu bắt buộc** | Chuỗi 3 nhánh theo tuổi; một khối `và` cho phụ thu cuối tuần (`cuối tuần` **và** `giá vé > 0`). |
| **Gợi ý bước** | 1. Tính `giá vé` bằng chuỗi nhánh. 2. Sau chuỗi: `nếu <<(cuối tuần) = [có]> và <(giá vé) > (0)>> thì thay đổi [giá vé] một lượng (10)`. 3. Nói giá vé. |
| **Checklist** | - [ ] Thử tuổi 4, 6, 12, 13, 30<br>- [ ] Cuối tuần cộng đúng, vé miễn phí vẫn miễn phí<br>- [ ] Đã lưu |
| **Thử thêm** | Mua vé cho 3 người: hỏi 3 lần, cộng tổng tiền. |

---

#### Bài C1 — Truyện phiêu lưu nhiều kết thúc 🗺️

| | |
|---|---|
| **Mô tả** | Truyện có **3 lần chọn** (ví dụ: Đi rừng hay đi biển? → Mở rương hay bỏ qua? → …), dẫn tới **ít nhất 5 kết thúc** khác nhau, mỗi kết thúc một phông nền. |
| **Yêu cầu bắt buộc** | Vẽ cây quyết định 3 tầng ra giấy trước; code bằng các khối `nếu … nếu không thì` lồng nhau đúng như cây. |
| **Gợi ý bước** | 1. Vẽ cây, đánh số kết thúc. 2. Code từng tầng một, chạy thử từng nhánh. 3. Dùng `đổi phông nền thành` ở mỗi lá. |
| **Checklist** | - [ ] Cây quyết định trên giấy khớp code<br>- [ ] ≥ 5 kết thúc, đi tới được hết<br>- [ ] Đã lưu |
| **Thử thêm** | Biến `vàng` thu được dọc đường; kết thúc "Vua kho báu" chỉ mở khi `vàng` > 5. |

---

#### Bài C2 — Bảng xếp loại học sinh 📝

| | |
|---|---|
| **Mô tả** | Hỏi điểm 3 môn (Toán, Tiếng Việt, Tiếng Anh). Tính `tổng`. Xếp loại: tổng từ 27 **và không môn nào dưới 8** → Xuất sắc; tổng từ 21 **và không môn nào dưới 6** → Giỏi; tổng từ 15 → Khá; còn lại → Cố gắng. |
| **Yêu cầu bắt buộc** | Chuỗi 4 nhánh; mỗi nhánh có thể ghép `và` + `không`; báo cả tổng điểm và xếp loại. |
| **Gợi ý bước** | 1. Lưu 3 điểm vào 3 biến. 2. Viết điều kiện "không môn nào dưới 8" = 3 phép so sánh nối bằng `và`. 3. Thử bộ (10, 10, 7): tổng 27 nhưng có môn dưới 8 → không Xuất sắc. |
| **Checklist** | - [ ] 4 xếp loại đúng<br>- [ ] Bộ thử (10, 10, 7) ra Giỏi<br>- [ ] Đã lưu |
| **Thử thêm** | Báo thêm môn cao điểm nhất. |

---

#### 🖼️ Showcase (10 phút)

Mỗi bạn trình bày chọn một con số / lựa chọn để cả lớp **đoán nhánh** trước khi bấm chạy. Bạn làm C1 kể nhanh một đường đi đẹp nhất trong truyện của mình.

#### ✅ Tổng kết (5 phút)

Nhắc lại: chuỗi nhiều nhánh, thứ tự kiểm tra, cây quyết định. Tuần sau (**Buổi 47**) em học viết **thuật toán**: cho máy tự đếm, tự cộng, tự tìm số lớn nhất trong danh sách!

---

## Tuần 24 — Thuật toán & Thử thách logic cuối khóa

---

### Buổi 47 — Học (H): Thuật toán với biến & danh sách

#### Hôm nay em học gì?

**Thuật toán** là các bước rõ ràng để giải một bài toán, làm theo đúng thứ tự thì luôn ra kết quả. Hôm nay em dùng **danh sách** (đã học ở Buổi 33) cùng biến đếm `i` để viết 4 thuật toán kinh điển: **đếm**, **tính tổng**, **tìm lớn nhất**, **tìm kiếm**.

#### 🎬 Khởi động (5–10 phút)

**"Ai cao điểm nhất?"** — Slide hiện 6 thẻ điểm úp. Giáo viên lật **từng thẻ một**; cả lớp chỉ được nhớ **một con số**: "điểm cao nhất tới giờ". Lật hết, cả lớp nói kết quả. Hỏi: "Mình đã làm những bước gì?" → đó chính là thuật toán **tìm lớn nhất**!

#### Kiến thức mới (15–20 phút)

**Khuôn mẫu "đi qua từng phần tử"** — biến `i` là số thứ tự đang xem:

```
đặt [i] thành (1)
lặp lại (độ dài của [điểm lớp]) lần
  … làm gì đó với (phần tử (i) của [điểm lớp]) …
  thay đổi [i] một lượng (1)
```

**Dữ liệu mẫu** (bấm cờ xanh để nạp lại từ đầu):

```
khi bấm vào 🏳️
xóa tất cả trong [điểm lớp]
thêm (7) vào [điểm lớp]
thêm (9) vào [điểm lớp]
thêm (5) vào [điểm lớp]
thêm (10) vào [điểm lớp]
thêm (8) vào [điểm lớp]
```

| Thuật toán | Biến ghi nhớ | Bước làm với mỗi phần tử | Kết quả với dữ liệu mẫu |
|------------|--------------|---------------------------|--------------------------|
| **Tính tổng** | `tổng` bắt đầu = 0 | `thay đổi [tổng] một lượng (phần tử (i) …)` | 39 |
| **Đếm** (bao nhiêu bạn trên 7 điểm) | `đếm` bắt đầu = 0 | `nếu <(phần tử (i) …) > (7)> thì thay đổi [đếm] một lượng (1)` | 3 |
| **Tìm lớn nhất** | `lớn nhất` bắt đầu = phần tử đầu tiên | `nếu <(phần tử (i) …) > (lớn nhất)> thì đặt [lớn nhất] thành (phần tử (i) …)` | 10 |
| **Tìm kiếm** (số 10 ở vị trí nào?) | `vị trí` bắt đầu = 0 | `nếu <(phần tử (i) …) = (10)> thì đặt [vị trí] thành (i)` | 4 |

Với câu hỏi chỉ cần **có hay không**, Scratch có sẵn khối `<[điểm lớp] có chứa (10)?>`.

**Vì sao quan trọng?** Bảng điểm cao, tìm đồ trong kho, đếm số sao đã nhặt, thống kê lớp học… đều là 4 thuật toán này. Hiểu khuôn mẫu "đi qua từng phần tử", em xử lý được danh sách dài bao nhiêu cũng được.

**Em đoán xem?** Nếu quên `thay đổi [i] một lượng (1)` trong thuật toán tính tổng thì `tổng` bằng bao nhiêu? *(35 — máy cộng phần tử đầu tiên là 7 đủ 5 lần.)*

#### TH1 — Thống kê điểm lớp: tổng & đếm (15 phút)

**Mô tả:** Với dữ liệu mẫu, nhân vật nói lần lượt "Tổng điểm: 39" và "Số bạn trên 7 điểm: 3".

**Checklist tự kiểm:**
- [ ] Nạp lại dữ liệu khi bấm cờ xanh (không bị nhân đôi danh sách)
- [ ] Tổng = 39, đếm = 3
- [ ] Thêm một điểm mới vào danh sách → kết quả tự đúng mà không sửa code thuật toán

---

#### 🤸 Giải lao vận động (5 phút)

**"Người giữ kỷ lục"** — Mỗi bạn trong một hàng nói số ngón tay mình giơ lên (1–10). Một bạn làm "biến lớn nhất" đi dọc hàng: gặp số lớn hơn số mình đang nhớ thì đổi sang nhớ số đó. Cuối hàng, bạn ấy hô kỷ lục!

#### TH2 — Tìm điểm cao nhất & tìm bạn (15 phút)

**Mô tả:**
1. Tìm `lớn nhất` bằng thuật toán ở trên (dữ liệu mẫu → 10).
2. Thêm danh sách `tên` (5 tên tương ứng 5 điểm). Tìm **vị trí** của điểm cao nhất, rồi nói tên bạn đạt điểm đó: `phần tử (vị trí) của [tên]`.

**Checklist tự kiểm:**
- [ ] `lớn nhất` = 10 với dữ liệu mẫu
- [ ] Nói đúng tên bạn có điểm cao nhất
- [ ] Đổi dữ liệu (ví dụ điểm cao nhất nằm ở cuối) vẫn đúng

---

#### 🤝 Thử thách nhóm/sáng tạo (10–15 phút)

**"Máy tính bằng tay"** — Mỗi nhóm nhận một danh sách 5 số trên giấy và bảng theo dõi biến (cột `i`, `phần tử (i)`, `lớn nhất`). Nhóm chạy tay thuật toán tìm lớn nhất từng bước, ghi từng dòng, rồi so kết quả với Scratch.

#### Mẹo nhỏ

- Luôn **đặt giá trị bắt đầu** cho biến ghi nhớ trước vòng lặp (`tổng` = 0, `i` = 1…).
- Bật hiển thị biến `i` trên Sân khấu và thêm `đợi (0.5) giây` trong vòng lặp để **nhìn** thuật toán chạy.
- `xóa tất cả trong [danh sách]` ở đầu kịch bản cờ xanh giúp danh sách không bị dài ra mỗi lần chạy.

#### Câu hỏi ôn (10 phút)

1. Thuật toán là gì? Cho một ví dụ trong đời sống.
2. Vì sao `tổng` phải bắt đầu bằng 0?
3. Vì sao `lớn nhất` nên bắt đầu bằng phần tử đầu tiên thay vì 0? (Gợi ý: nếu mọi số đều âm thì sao?)
4. Biến `i` dùng để làm gì?
5. Khi nào dùng khối `có chứa`, khi nào phải tự viết thuật toán tìm kiếm?

#### 🎉 Tổng kết (10 phút)

Hôm nay em đã viết 4 thuật toán với danh sách. Buổi sau (**Buổi 48**) là **Thử thách logic cuối khóa**: thi đấu theo đội qua 4 vòng — So sánh, Và/Hoặc/Không, Nhiều nhánh và Thuật toán!

#### 👩‍🏫 Ghi chú cho giáo viên

- **Lỗi hay gặp:** quên tăng `i` (cộng mãi phần tử đầu); đặt `đặt [tổng] thành (0)` **trong** vòng lặp; quên xóa danh sách nên dữ liệu nhân đôi sau mỗi lần bấm cờ xanh; nhầm `phần tử (i)` với `i`.
- Buổi này không có buổi Bài tập riêng: vòng 4 của Buổi 48 là phần luyện thuật toán.
- **Phân hóa:** em chậm làm tổng + lớn nhất; em nhanh làm thêm **nhỏ nhất** và **trung bình** (`tổng / độ dài`).

---

### Buổi 48 — 🏆 Thử thách logic cuối khóa & Tổng kết 6 tháng

#### Hôm nay em làm gì?

Buổi cuối khóa là một **giải đấu logic** theo đội (3–4 bạn/đội). Có 4 vòng, mỗi vòng ôn một chủ đề của tháng 6. Mỗi vòng gồm **đố nhanh trên slide** và **một nhiệm vụ Scratch nhỏ**. Cuối buổi: tổng kết hành trình 6 tháng và trao danh hiệu!

#### 🎬 Khởi động & chia đội (5 phút)

- Chia đội, mỗi đội đặt tên và chọn một bạn "thư ký" ghi bảng theo dõi.
- Giáo viên chiếu luật chơi và bảng điểm các đội.

#### Luật thi đấu

| Phần | Cách chấm |
|------|-----------|
| Đố nhanh (mỗi vòng 3 câu, bấm trên slide) | Mỗi câu đúng +10 điểm |
| Nhiệm vụ Scratch (mỗi vòng 1 bài) | Chạy đúng +30; chạy đúng **và** giải thích được code +40 |
| Tinh thần đội | Giáo viên thưởng +10 cho đội hỗ trợ nhau tốt nhất mỗi vòng |

Mỗi vòng ~17 phút: 5 phút đố nhanh + 10 phút làm nhiệm vụ + 2 phút chấm.

#### Vòng 1 — So sánh 🔢

- **Đố nhanh:** mốc so sánh (`> 9` hay `> 10`?), so sánh chữ hoa/thường, bẫy nhảy cóc.
- **Nhiệm vụ:** "Cổng soát vé bị lỗi" — giáo viên phát project có lỗi: bạn cao **đúng 120 cm** bị từ chối. Sửa lỗi và thêm mốc "dưới 90 cm: phải có người lớn đi cùng".

#### Vòng 2 — Và / Hoặc / Không 🔀

- **Đố nhanh:** bảng đúng/sai của `và`, `hoặc`, `không` với các tình huống.
- **Nhiệm vụ:** "Cửa hầm bí mật" — cửa mở khi có **đủ 2 chìa** **và** **không** có lính canh nhìn thấy; chạm bẫy gai **hoặc** bẫy lửa thì về đầu.

#### Vòng 3 — Nhiều nhánh 🌳

- **Đố nhanh:** cho con số, chọn nhánh mà nó đi vào; tìm lỗi thứ tự kiểm tra.
- **Nhiệm vụ:** "Máy xếp hạng thi chạy" — hỏi thời gian chạy (giây): dưới 10 giây: Huy chương Vàng; dưới 13: Bạc; dưới 16: Đồng; còn lại: "Cố lên!". (Chú ý: thời gian càng **nhỏ** càng giỏi — kiểm tra từ **nhỏ lên**.)

#### Vòng 4 — Thuật toán 🧮

- **Đố nhanh:** chạy tay thuật toán tìm lớn nhất / tính tổng trên một danh sách ngắn.
- **Nhiệm vụ:** "Bảng thành tích lớp" — danh sách `điểm thi` có 6 số. Tính **tổng**, **đếm** số bạn được từ 8 trở lên, và tìm **điểm cao nhất**. Đội nào làm thêm **điểm thấp nhất** được +10.

#### 🏅 Trao giải & Tổng kết hành trình (15 phút)

- Cộng điểm, công bố đội vô địch. Danh hiệu gợi ý: **Đội Thám tử Logic** (vô địch), **Bậc thầy Cây quyết định** (vòng 3 xuất sắc nhất), **Kỹ sư Thuật toán** (vòng 4 xuất sắc nhất), **Đội Đồng lòng** (tinh thần đội).
- Mỗi em nói 1 câu: "Khối lệnh / bài học em thích nhất trong 6 tháng là…".
- Giáo viên nhắc lại hành trình 6 tháng (bảng bên dưới) và chúc mừng cả lớp hoàn thành khóa học. Nếu trung tâm có chứng nhận hoàn thành, trao vào lúc này.

#### 👩‍🏫 Ghi chú cho giáo viên

- **Chuẩn bị trước:** 4 project mẫu (có sẵn lỗi cho vòng 1, khung sprite cho vòng 2–4), bảng điểm đội chiếu trên slide, đồng hồ đếm giờ.
- Đội làm tại chỗ ngồi — không cần di chuyển giữa các trạm; giáo viên chuyển vòng trên slide.
- **Phân hóa:** trong mỗi đội, phân vai "người gõ code", "người kiểm tra mốc", "người giải thích". Đổi vai sau mỗi vòng để mọi em đều được gõ code.
- Nếu lớp đông hoặc thiếu giờ, rút đố nhanh còn 2 câu/vòng.

---

## Em đã hoàn thành khóa Scratch nâng cao!

**Hành trình 6 tháng của em:**

| Tháng | Em đã làm |
|-------|-----------|
| Tháng 1 | Làm quen Scratch, di chuyển, hoạt hình, phím |
| Tháng 2 | Âm thanh, cảm biến, vòng lặp, biến |
| Tháng 3 | Broadcast, clone, My Blocks, debug |
| Tháng 4 | Tự thiết kế game 1 màn + thuyết trình |
| Tháng 5 | Danh sách, trọng lực & platformer, hiệu ứng & Pen |
| Tháng 6 | **Tư duy logic: so sánh, và / hoặc / không, nhiều nhánh, thuật toán + Thử thách logic cuối khóa** |

**Em nhớ:**
- Tuần 21: Ý tưởng game nhiều màn + luyện so sánh & biến trạng thái
- Tuần 22: Ghép điều kiện bằng `và`, `hoặc`, `không`
- Tuần 23: Điều kiện lồng nhau, nhiều nhánh, cây quyết định
- Tuần 24: Thuật toán với danh sách + **Thử thách logic cuối khóa**

Em đã đi từ những bước đi đầu tiên với chú mèo Scratch cho tới **tự làm game và tự viết thuật toán** — em thật sự là một **lập trình viên nhỏ**! Tiếp tục sáng tạo trên [scratch.mit.edu](https://scratch.mit.edu) nhé — đây chỉ là khởi đầu của hành trình lập trình của em!

---

*Quay lại [curriculum.md](curriculum.md) để xem lộ trình 48 buổi.*
