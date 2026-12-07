(() => {
  const dictionary = {
    vi: {
      announcement: "Mỗi món đồ tốt đều xứng đáng có vòng đời thứ hai.",
      announcementNote: "Đã kiểm định · Giao hàng toàn quốc",
      serviceBar: "Đồ cũ · Từng món có mô tả riêng · Người đăng minh bạch",
      navShop: "Cửa hàng", navPromise: "Cam kết của chúng tôi", cart: "Giỏ hàng",
      searchPlaceholder: "Tìm điện thoại, laptop, tai nghe...", searchHint: "Tìm theo tên, mô tả hoặc danh mục",
      signIn: "Đăng nhập", signOut: "Đăng xuất", register: "Tạo tài khoản", username: "Tên đăng nhập",
      password: "Mật khẩu", displayName: "Tên hiển thị", role: "Vai trò", customer: "Khách hàng",
      publisher: "Người đăng", admin: "Quản trị viên", chooseRole: "Chọn vai trò",
      demoSecurity: "Bản demo: tài khoản và dữ liệu chỉ lưu trong trình duyệt này; không dùng mật khẩu thật.",
      myListings: "Quản lý", manageSite: "Bảng quản trị", createListing: "Đăng món đồ",
      coupons: "Mã giảm giá", createCoupon: "Tạo mã giảm giá", noCoupons: "Chưa có coupon nào.",
      couponCode: "Mã coupon",
      couponPercent: "Mức giảm (%)", couponLimitType: "Giới hạn sử dụng",
      couponUnlimited: "Không giới hạn", couponLimited: "Giới hạn lượt dùng",
      couponMaxUses: "Số lượt dùng tối đa", couponScopeHint: "Mã do người bán tạo chỉ áp dụng cho tin đăng của chính người đó.",
      couponAllListings: "Áp dụng cho tất cả tin đăng", couponOwnListings: "Chỉ tin đăng của người bán này",
      couponActive: "Đang hoạt động", couponInactive: "Đã tắt", couponUsed: "Đã dùng",
      couponEnable: "Bật mã", couponDisable: "Tắt mã", couponCreated: "Đã tạo coupon.",
      couponCodeTaken: "Mã đã được sử dụng hoặc dành riêng.",
      couponCodeFormat: "Dùng 3–24 ký tự: chữ, số, dấu gạch ngang hoặc gạch dưới.",
      couponPercentInvalid: "Phần trăm giảm phải từ 1 đến 100.",
      couponLimitInvalid: "Số lượt dùng tối đa phải là số nguyên dương.",
      couponNotApplicable: "Mã này không áp dụng cho tin nào trong đơn hàng.",
      editListing: "Sửa tin đăng", saveListing: "Lưu tin đăng", cancel: "Hủy",
      listingName: "Tên sản phẩm", description: "Mô tả sản phẩm", categoryField: "Danh mục",
      priceField: "Giá bán (VND)", comparePriceField: "Giá tham khảo (VND)",
      conditionField: "Xếp hạng tình trạng / chất lượng", conditionDetails: "Mô tả tình trạng",
      damageLocation: "Vị trí và chi tiết hư hỏng/xước", warrantyField: "Bảo hành",
      photoFiles: "Ảnh thật của món đồ", choosePhotos: "Chọn ảnh",
      connectImageFolder: "Chọn thư mục dự án để lưu ảnh", imageFolderReady: "Đã kết nối thư mục ảnh dự án",
      imageFolderFallback: "Ảnh lưu trong bộ nhớ của trình duyệt, không nằm trong thư mục dự án.",
      folderSavingHint: "Chọn thư mục gốc FINAL; ảnh sẽ lưu tại product/<mã-tin>/itsresources/.",
      connectProjectData: "Kết nối thư mục dự án để tự lưu dữ liệu",
      portableProjectData: "Dữ liệu mang theo dự án",
      projectDataConnected: "Đã kết nối thư mục dự án; thay đổi sẽ tự đồng bộ",
      exportProjectData: "Tải dữ liệu mang theo dự án",
      projectDataHelp: "Kết nối thư mục gốc FINAL để tự lưu. Nếu tải tệp, thay JS/project-data.js bằng tệp tải xuống rồi gửi toàn bộ thư mục. Ảnh chỉ chuyển được nếu đã lưu trong thư mục dự án. Tệp có thông tin tài khoản; chỉ chia sẻ với người bạn tin tưởng.",
      projectDataSaved: "Đã lưu dữ liệu vào JS/project-data.js.",
      projectDataSaveFailed: "Không đồng bộ được dữ liệu vào thư mục dự án. Hãy kết nối lại hoặc tải tệp dữ liệu.",
      projectDataPhotoWarning: "Dữ liệu đã lưu; ảnh chỉ có trong trình duyệt này sẽ không đi theo dự án.",
      photoLoadError: "Không tải được ảnh tin đăng; đang hiển thị hình minh họa thay thế.",
      publisherLabel: "Người đăng", publisherReputation: "Uy tín người đăng",
      publisherReviews: "đánh giá người đăng", reviewPublisher: "Đánh giá người đăng",
      comments: "Bình luận", commentPlaceholder: "Chia sẻ nhận xét của bạn...", postComment: "Gửi bình luận",
      reviewPlaceholder: "Chia sẻ trải nghiệm với người đăng...", ratingField: "Số sao",
      submitReview: "Gửi đánh giá", reportListing: "Báo cáo tin đăng",
      reportTitle: "Gửi báo cáo đến quản trị viên", reportReason: "Lý do báo cáo",
      reasonIllegal: "Sản phẩm vi phạm pháp luật", reasonStolen: "Nghi ngờ hàng bị đánh cắp",
      reasonFalse: "Thông tin quảng cáo sai sự thật", reasonScam: "Lừa đảo",
      reportDetails: "Chi tiết (không bắt buộc)", submitReport: "Gửi báo cáo",
      adminQueue: "Hàng đợi báo cáo", reports: "Báo cáo", accounts: "Tài khoản",
      listings: "Tin đăng", categories: "Danh mục", settings: "Cài đặt",
      addCategory: "Thêm danh mục", categoryNameVi: "Tên danh mục (Tiếng Việt)",
      categoryNameEn: "Tên danh mục (Tiếng Anh)", categoryKeywords: "Từ khóa tìm kiếm",
      fixedCategory: "Danh mục mặc định",
      archive: "Ẩn / lưu trữ", restore: "Khôi phục", makePublisher: "Cấp quyền người đăng",
      makeCustomer: "Chuyển thành khách hàng", currentPassword: "Mật khẩu hiện tại",
      removeListing: "Gỡ tin đăng", removeAccount: "Vô hiệu hóa tài khoản",
      newUsername: "Tên đăng nhập mới", newPassword: "Mật khẩu mới",
      saveSettings: "Lưu cài đặt", statusNew: "Mới", statusReview: "Đang xem xét",
      statusResolved: "Đã xử lý", statusRejected: "Không vi phạm", updateStatus: "Cập nhật trạng thái",
      listingSaved: "Đã lưu tin đăng", reportSent: "Đã lưu báo cáo trong trình duyệt này",
      loginRequired: "Vui lòng đăng nhập bằng tài khoản khách hàng để sử dụng tính năng này.",
      accountCreated: "Đã tạo tài khoản. Bạn đã đăng nhập.", invalidCredentials: "Tên đăng nhập hoặc mật khẩu không đúng.",
      commentSaved: "Đã gửi bình luận", reviewSaved: "Đã gửi đánh giá", fillRequired: "Vui lòng điền các trường bắt buộc.",
      accessDenied: "Tài khoản không có quyền thực hiện thao tác này.",
      noReports: "Chưa có báo cáo.", noListings: "Chưa có tin đăng.",
      adminDemoNote: "Đăng nhập demo ban đầu: admin/admin (có thể đổi trong Cài đặt). Tài khoản và báo cáo chỉ lưu trong trình duyệt này.",
      damageHint: "Ví dụ: xước 4 mm ở cạnh dưới bên trái; không ảnh hưởng màn hình.",
      accountDemoOnly: "Chỉ là tài khoản demo cục bộ", categoryExists: "Danh mục đã tồn tại.",
      confirmArchive: "Lưu trữ tin đăng này? Có thể khôi phục sau.",
      confirmed: "Đã cập nhật.", name: "Tên", created: "Ngày tạo", status: "Trạng thái",
      active: "Đang hiển thị", archived: "Đã lưu trữ", allCategories: "Chọn danh mục",
      guestCart: "Giỏ hàng tạm của khách", loginToReport: "Đăng nhập để báo cáo",
      loginToComment: "Đăng nhập để bình luận", publisherSince: "Tham gia",
      privacySerial: "Không đăng số serial/IMEI đầy đủ công khai.",
      enter: "Nhập nội dung", noComments: "Chưa có bình luận.", samplePublisherReview: "Người đăng này chưa có đánh giá mới.",
      unverifiedReview: "Đánh giá demo, chưa xác minh giao dịch",
      damageNotListed: "Người đăng chưa bổ sung chi tiết hư hỏng.", usernameTaken: "Tên đăng nhập đã được sử dụng.",
      photoLimit: "Mỗi tin được chọn tối đa 10 ảnh, mỗi ảnh không quá 8 MB.",
      deletePermanently: "Xóa vĩnh viễn", reviewTitle: "Đánh giá người đăng",
      operationFailed: "Không thể hoàn tất thao tác.", itemAlreadyInCart: "Món đồ duy nhất này đã có trong giỏ.",
      gradeLikeNew: "Như mới", gradeVeryGood: "Rất tốt", gradeGood: "Tốt", gradeFair: "Tạm", gradePoor: "Tệ",
      buyNow: "Mua ngay", addPhotos: "Thêm / thay ảnh sản phẩm", maxPhotos: "Tối đa 10 ảnh, mỗi ảnh không quá 8 MB.",
      detailBack: "Quay lại danh sách", contactPublisher: "Liên hệ người đăng",
      inquiryName: "Tên của bạn", inquiryMessage: "Tin nhắn", sendInquiry: "Gửi tin nhắn",
      inquirySent: "Đã lưu tin nhắn trong trình duyệt này.", inquiryInbox: "Tin nhắn hỏi mua",
      publisherVerify: "Đăng ký xác minh người bán", publisherVerifyPending: "Đang chờ quản trị viên xác minh",
      publisherVerified: "Tài khoản người bán đã xác minh", approvePublisher: "Xác minh người bán",
      orders: "Đơn hàng đã lưu", noOrders: "Chưa có đơn hàng nào.",
      orderBuyer: "Người mua", orderRecipient: "Người nhận", orderPhone: "Số điện thoại",
      deliveryAddress: "Địa chỉ nhận hàng", voucher: "Mã voucher / coupon",
      voucherHint: "Dùng NS10 hoặc mã do quản trị viên/người bán cung cấp. Mã người bán chỉ áp dụng cho tin của họ.", originalPrice: "Giá niêm yết",
      couponDiscount: "Giảm giá voucher", tax: "Thuế ước tính (8%)",
      shippingFee: "Phí vận chuyển", insurance: "Bảo hiểm hàng hóa (1%)",
      orderTotal: "Tổng đơn", placeOrder: "Lưu và xác nhận đơn hàng demo",
      orderSaved: "Đơn hàng đã được lưu trên trình duyệt này.",
      orderSaveFailed: "Không lưu được đơn hàng vào bộ nhớ trình duyệt.",
      orderDemoNote: "Đây là ước tính minh họa; không có thanh toán hoặc giao hàng thật.",
      invalidCoupon: "Mã không hợp lệ, đã tắt hoặc đã hết lượt sử dụng.",
      itemTotal: "Tổng cho món này", orderNumber: "Mã đơn", orderDate: "Ngày đặt",
      guestBuyer: "Khách", publisherContactNote: "Tin nhắn chỉ lưu trong trình duyệt này, không được gửi qua máy chủ.",
      browseCategories: "Danh mục",
  categoryScrollNext: "Cuộn tiếp danh mục",
  categoryScrollPrevious: "Cuộn về danh mục trước",
      shopBanner: "Đồ tốt, giá thật.<br><span>Dùng thêm một vòng đời.</span>",
      shopBannerText: "Xem từng món đồ riêng biệt, đọc kỹ mô tả và đánh giá người đăng trước khi chọn.",
      introProofTitle: "Mỗi tin đăng là một món đồ riêng",
      introProofText: "Ảnh thật · ghi rõ khuyết điểm · đánh giá người đăng",
      catalogAssurance: "Tình trạng minh bạch, giá so sánh rõ ràng", resultHeading: "Mặt hàng đang có",
      promiseShortTitle: "Mua đồ cũ với đủ thông tin để tự tin chọn.",
      promiseShortText: "Xem ảnh người đăng cung cấp, khuyết điểm cụ thể và đánh giá người đăng.",
      heroEyebrow: "MUA THÔNG MINH · SỐNG BỀN VỮNG", heroTitle: "Đồ công nghệ tốt.<br><em>Giá lại tốt hơn.</em>",
      heroDescription: "Sản phẩm đã qua sử dụng, được kiểm định kỹ càng để bạn yên tâm chọn món mình cần.",
      heroCta: "Khám phá sản phẩm", happyBuyers: "khách hàng hài lòng", heroCaption: "Vòng đời mới, chất lượng đã kiểm chứng",
      trustChecked: "Kiểm định 25 bước", trustCheckedSub: "Từng sản phẩm đều được test",
      trustWarranty: "Bảo hành rõ ràng", trustWarrantySub: "An tâm sử dụng mỗi ngày",
      trustSecond: "Thêm một vòng đời", trustSecondSub: "Tốt cho bạn, tốt cho môi trường",
      catalogKicker: "ĐƯỢC CHỌN LỌC CHO BẠN", catalogTitle: "Tìm món đồ tiếp theo",
      favorites: "Sản phẩm yêu thích", filters: "Bộ lọc", reset: "Xóa lọc",
      maxPrice: "Mức giá tối đa", anyPrice: "Tất cả mức giá", under5m: "Dưới 5 triệu",
      under10m: "Dưới 10 triệu", under20m: "Dưới 20 triệu", searchShortcut: "Ctrl K",
      condition: "Tình trạng / chất lượng", allConditions: "Tất cả tình trạng",
      filterTip: "Đọc mô tả và xem ảnh người đăng cung cấp trước khi chọn.",
      sortBy: "Sắp xếp:", sortFeatured: "Nổi bật", sortPriceLow: "Giá thấp đến cao",
      sortPriceHigh: "Giá cao đến thấp", sortName: "Tên A–Z",
      emptyTitle: "Chưa tìm thấy sản phẩm phù hợp", emptyText: "Thử đổi từ khóa hoặc nới lỏng bộ lọc nhé.",
      resetAll: "Xóa tất cả bộ lọc", promiseKicker: "KHÔNG CHỈ LÀ MUA ĐỒ CŨ",
      promiseTitle: "Mua món đồ bạn cần.<br>Không mua thêm nỗi lo.",
      promiseText: "Chúng tôi kiểm tra kỹ, mô tả thật và đồng hành cùng bạn sau khi mua. Món đồ tốt xứng đáng được sử dụng lâu hơn.",
      promisePoint1: "Một tin cho từng món đồ thật", promisePoint2: "Khuyết điểm được nêu rõ",
      promisePoint3: "Báo cáo tin đáng ngờ",
      footerLine: "Đồ tốt được dùng lâu hơn. Cảm ơn bạn đã chọn mua có ý thức.",
      demoLabel: "· Bản trình diễn học tập", add: "Thêm vào giỏ", added: "Đã thêm vào giỏ hàng",
      popular: "ĐƯỢC YÊU THÍCH", goodDeal: "GIÁ TỐT", categoryAll: "Tất cả",
      categoryPhones: "Điện thoại", categoryLaptops: "Laptop", categoryTablets: "Máy tính bảng",
      categoryAudio: "Âm thanh", categoryCameras: "Máy ảnh", categoryAccessories: "Phụ kiện",
      itemCount: "sản phẩm", sellerInspected: "✓ Đã kiểm định", yourBag: "GIỎ HÀNG CỦA BẠN",
      cartEmpty: "Giỏ hàng đang trống. Chọn món đồ bạn thích nhé!", subtotal: "Tạm tính",
      shipping: "Phí giao hàng", free: "Miễn phí", total: "Tổng cộng",
      checkout: "Tiếp tục đặt hàng", demoDisclaimer: "Bản trình diễn: không thu thập thông tin thanh toán, không tạo đơn hàng thật.",
      remove: "Xóa sản phẩm",
      detailCondition: "Tình trạng thực tế", detailSeller: "Người bán", detailWarranty: "Bảo hành",
      referencePrice: "Giá tham khảo sản phẩm tương tự", similarProducts: "Sản phẩm tương tự",
      checkoutTitle: "Xác nhận đơn hàng demo", checkoutIntro: "Kiểm tra lại giỏ hàng trước khi xác nhận đơn hàng thử nghiệm.",
      demoOrderTitle: "Đặt hàng demo thành công!",
      demoOrderText: "Đây chỉ là trạng thái minh họa cho bài tập. Không có đơn hàng hoặc thanh toán thật nào được tạo.",
      continueShopping: "Tiếp tục mua sắm", cartCountLabel: "sản phẩm trong giỏ",
      themeLight: "Bật giao diện sáng", themeDark: "Bật giao diện tối",
      languageLabel: "Switch to English", itemAdded: "Đã thêm sản phẩm vào giỏ",
      itemRemoved: "Đã xóa sản phẩm khỏi giỏ", favoriteAdded: "Đã thêm vào yêu thích",
      favoriteRemoved: "Đã bỏ khỏi yêu thích", favoritesOnly: "Đang xem sản phẩm yêu thích",
      categoryLabel: "Danh mục", noSimilar: "Giá tham khảo dựa trên sản phẩm mới cùng phân khúc.",
      saved: "Tiết kiệm", compared: "so với giá tham khảo",
      webDeveloper: "Người làm web", adminContact: "Liên hệ quản trị viên",
      customerSupport: "Chăm sóc khách hàng",
      uniqueItem: "Một món đồ duy nhất",
      mainNavLabel: "Điều hướng chính", categoryNavigation: "Danh mục sản phẩm",
      productFilters: "Bộ lọc sản phẩm", close: "Đóng", sortLabel: "Sắp xếp sản phẩm",
      backToTop: "Lên đầu trang",
      homeLabel: "NotStolen — Trang chủ", promiseLabel: "Cam kết của NotStolen"
    },
    en: {
      announcement: "Every good thing deserves a second life.",
      announcementNote: "Inspected products · Nationwide delivery",
      serviceBar: "Second-hand items · Individual descriptions · Transparent publishers",
      navShop: "Shop", navPromise: "Our promise", cart: "Cart",
      searchPlaceholder: "Search phones, laptops, headphones...", searchHint: "Search by name, description, or category",
      signIn: "Sign in", signOut: "Sign out", register: "Create account", username: "Username",
      password: "Password", displayName: "Display name", role: "Role", customer: "Customer",
      publisher: "Publisher", admin: "Administrator", chooseRole: "Choose a role",
      demoSecurity: "Demo only: accounts and data stay in this browser; do not use a real password.",
      myListings: "Manage", manageSite: "Admin panel", createListing: "Create listing",
      coupons: "Coupons", createCoupon: "Create coupon", noCoupons: "No coupons yet.",
      couponCode: "Coupon code",
      couponPercent: "Discount (%)", couponLimitType: "Usage limit",
      couponUnlimited: "Unlimited", couponLimited: "Limited uses",
      couponMaxUses: "Maximum uses", couponScopeHint: "Seller-created coupons apply only to that seller's listings.",
      couponAllListings: "Applies to all listings", couponOwnListings: "Only this seller's listings",
      couponActive: "Active", couponInactive: "Disabled", couponUsed: "Used",
      couponEnable: "Enable coupon", couponDisable: "Disable coupon", couponCreated: "Coupon created.",
      couponCodeTaken: "That code is already used or reserved.",
      couponCodeFormat: "Use 3–24 characters: letters, numbers, hyphens, or underscores.",
      couponPercentInvalid: "Discount percentage must be from 1 to 100.",
      couponLimitInvalid: "Maximum uses must be a positive whole number.",
      couponNotApplicable: "This coupon does not apply to any items in this order.",
      editListing: "Edit listing", saveListing: "Save listing", cancel: "Cancel",
      listingName: "Product name", description: "Description", categoryField: "Category",
      priceField: "Price (VND)", comparePriceField: "Reference price (VND)",
      conditionField: "Condition / quality grade", conditionDetails: "Condition details",
      damageLocation: "Damage/scratch location and details", warrantyField: "Warranty",
      photoFiles: "Photos of this exact item", choosePhotos: "Choose photos",
      connectImageFolder: "Choose project folder for photos", imageFolderReady: "Project image folder connected",
      imageFolderFallback: "Photos are stored in this browser, not in the project folder.",
      folderSavingHint: "Choose the FINAL project root; photos go to product/<listing-id>/itsresources/.",
      connectProjectData: "Connect project folder for automatic data saves",
      portableProjectData: "Portable project data",
      projectDataConnected: "Project folder connected; changes sync automatically",
      exportProjectData: "Download portable project data",
      projectDataHelp: "Connect the FINAL project root for automatic saves. If you download the file, replace JS/project-data.js with it before sharing the whole folder. Photos transfer only if saved in the project folder. It contains account data; share it only with people you trust.",
      projectDataSaved: "Project data saved to JS/project-data.js.",
      projectDataSaveFailed: "Could not sync data to the project folder. Reconnect or download the data file.",
      projectDataPhotoWarning: "Data saved; photos stored only in this browser will not travel with the project.",
      photoLoadError: "A listing photo could not be loaded; showing the fallback illustration.",
      publisherLabel: "Publisher", publisherReputation: "Publisher reputation",
      publisherReviews: "publisher reviews", reviewPublisher: "Review publisher",
      comments: "Comments", commentPlaceholder: "Share a comment...", postComment: "Post comment",
      reviewPlaceholder: "Share your experience with this publisher...", ratingField: "Rating",
      submitReview: "Submit review", reportListing: "Report listing",
      reportTitle: "Send a report to the admin", reportReason: "Reason for report",
      reasonIllegal: "Illegal product", reasonStolen: "Suspected stolen goods",
      reasonFalse: "False advertising", reasonScam: "Scam",
      reportDetails: "Details (optional)", submitReport: "Submit report",
      adminQueue: "Report queue", reports: "Reports", accounts: "Accounts",
      listings: "Listings", categories: "Categories", settings: "Settings",
      addCategory: "Add category", categoryNameVi: "Category name (Vietnamese)",
      categoryNameEn: "Category name (English)", categoryKeywords: "Search keywords",
      fixedCategory: "Built-in category",
      archive: "Archive", restore: "Restore", makePublisher: "Promote to publisher",
      makeCustomer: "Change to customer", currentPassword: "Current password",
      removeListing: "Remove listing", removeAccount: "Deactivate account",
      newUsername: "New username", newPassword: "New password",
      saveSettings: "Save settings", statusNew: "New", statusReview: "Under review",
      statusResolved: "Resolved", statusRejected: "No violation", updateStatus: "Update status",
      listingSaved: "Listing saved", reportSent: "Report saved in this browser",
      loginRequired: "Please sign in as a customer to use this feature.",
      accountCreated: "Account created. You are signed in.", invalidCredentials: "Username or password is incorrect.",
      commentSaved: "Comment posted", reviewSaved: "Review submitted", fillRequired: "Please complete the required fields.",
      accessDenied: "This account cannot perform that action.",
      noReports: "No reports yet.", noListings: "No listings yet.",
      adminDemoNote: "Initial demo login: admin/admin (change it in Settings). Accounts and reports stay in this browser.",
      damageHint: "Example: a 4 mm scratch on the lower-left edge; display unaffected.",
      accountDemoOnly: "Local demo account only", categoryExists: "That category already exists.",
      confirmArchive: "Archive this listing? You can restore it later.",
      confirmed: "Updated.", name: "Name", created: "Created", status: "Status",
      active: "Active", archived: "Archived", allCategories: "Choose a category",
      guestCart: "Guest temporary cart", loginToReport: "Sign in to report",
      loginToComment: "Sign in to comment", publisherSince: "Joined",
      privacySerial: "Do not publicly share a full serial/IMEI number.",
      enter: "Enter details", noComments: "No comments yet.", samplePublisherReview: "This publisher has no new reviews yet.",
      unverifiedReview: "Demo review; transaction not verified",
      damageNotListed: "The publisher has not provided damage details.", usernameTaken: "That username is already taken.",
      photoLimit: "Choose up to 10 photos per listing, with a maximum of 8 MB each.",
      deletePermanently: "Delete permanently", reviewTitle: "Publisher review",
      operationFailed: "The action could not be completed.", itemAlreadyInCart: "This unique item is already in your cart.",
      gradeLikeNew: "Like new", gradeVeryGood: "Very good", gradeGood: "Good", gradeFair: "Fair", gradePoor: "Poor",
      buyNow: "Buy now", addPhotos: "Add / replace product photos", maxPhotos: "Up to 10 photos, maximum 8 MB each.",
      detailBack: "Back to listings", contactPublisher: "Contact publisher",
      inquiryName: "Your name", inquiryMessage: "Message", sendInquiry: "Send message",
      inquirySent: "Message saved in this browser.", inquiryInbox: "Buyer inquiries",
      publisherVerify: "Request seller verification", publisherVerifyPending: "Waiting for admin verification",
      publisherVerified: "Seller account verified", approvePublisher: "Verify seller",
      orders: "Saved orders", noOrders: "No saved orders yet.",
      orderBuyer: "Buyer", orderRecipient: "Recipient", orderPhone: "Phone number",
      deliveryAddress: "Delivery address", voucher: "Voucher / coupon code",
      voucherHint: "Use NS10 or a code shared by the admin/seller. Seller coupons apply only to their listings.", originalPrice: "Listed price",
      couponDiscount: "Voucher discount", tax: "Estimated tax (8%)",
      shippingFee: "Shipping", insurance: "Item insurance (1%)",
      orderTotal: "Order total", placeOrder: "Save and confirm demo order",
      orderSaved: "Order saved in this browser.",
      orderSaveFailed: "The order could not be saved to this browser.",
      orderDemoNote: "Illustrative estimate only; no real payment or delivery is made.",
      invalidCoupon: "This code is invalid, disabled, or has no uses remaining.",
      itemTotal: "Item total", orderNumber: "Order ID", orderDate: "Order date",
      guestBuyer: "Guest", publisherContactNote: "Messages are saved in this browser and are not sent through a server.",
      browseCategories: "Browse",
      categoryScrollNext: "Scroll to more categories",
      categoryScrollPrevious: "Scroll to previous categories",
      shopBanner: "Good gear, honest prices.<br><span>Ready for another life.</span>",
      shopBannerText: "Browse each individual item and read its description and publisher reviews before choosing.",
      introProofTitle: "One listing for each physical item",
      introProofText: "Photos · specific flaws · publisher reviews",
      catalogAssurance: "Honest condition details and comparable pricing", resultHeading: "Available items",
      promiseShortTitle: "Make informed choices when buying second-hand.",
      promiseShortText: "Review publisher-provided photos, specific flaws, and publisher reviews.",
      heroEyebrow: "SHOP SMART · LIVE SUSTAINABLY", heroTitle: "Good tech.<br><em>Better prices.</em>",
      heroDescription: "Pre-owned products, carefully inspected so you can shop with confidence.",
      heroCta: "Explore products", happyBuyers: "happy customers", heroCaption: "A new life, quality you can trust",
      trustChecked: "25-point inspection", trustCheckedSub: "Every product is tested",
      trustWarranty: "Clear warranty", trustWarrantySub: "Shop with peace of mind",
      trustSecond: "Give it another life", trustSecondSub: "Better for you and the planet",
      catalogKicker: "PICKED JUST FOR YOU", catalogTitle: "Find your next favorite",
      favorites: "Saved favorites", filters: "Filters", reset: "Clear",
      maxPrice: "Maximum price", anyPrice: "Any price", under5m: "Under ₫5m",
      under10m: "Under ₫10m", under20m: "Under ₫20m", searchShortcut: "Ctrl K",
      condition: "Condition / quality", allConditions: "Any condition",
      filterTip: "Read the description and review the publisher-provided photos before choosing.",
      sortBy: "Sort:", sortFeatured: "Featured", sortPriceLow: "Price: low to high",
      sortPriceHigh: "Price: high to low", sortName: "Name A–Z",
      emptyTitle: "No matching products", emptyText: "Try a different search or loosen your filters.",
      resetAll: "Clear all filters", promiseKicker: "MORE THAN SECOND-HAND",
      promiseTitle: "Buy what you need.<br>Not another worry.",
      promiseText: "We inspect carefully, describe honestly, and stand by you after purchase. Good things deserve to be used longer.",
      promisePoint1: "One listing per physical item", promisePoint2: "Specific flaws are disclosed",
      promisePoint3: "Report suspicious listings",
      footerLine: "Good things last longer. Thanks for choosing a more thoughtful way to shop.",
      demoLabel: "· Learning demo", add: "Add to cart", added: "Added to cart",
      popular: "POPULAR", goodDeal: "GREAT VALUE", categoryAll: "All",
      categoryPhones: "Phones", categoryLaptops: "Laptops", categoryTablets: "Tablets",
      categoryAudio: "Audio", categoryCameras: "Cameras", categoryAccessories: "Accessories",
      itemCount: "products", sellerInspected: "✓ Inspected", yourBag: "YOUR BAG",
      cartEmpty: "Your cart is empty. Find something you love!", subtotal: "Subtotal",
      shipping: "Shipping", free: "Free", total: "Total",
      checkout: "Continue to checkout", demoDisclaimer: "Demo only: no payment details are collected and no real order is placed.",
      remove: "Remove item",
      detailCondition: "Condition details", detailSeller: "Seller", detailWarranty: "Warranty",
      referencePrice: "Similar product reference", similarProducts: "Similar products",
      checkoutTitle: "Review demo order", checkoutIntro: "Review your cart before confirming this demo checkout.",
      demoOrderTitle: "Demo checkout complete!",
      demoOrderText: "This is a sample confirmation for the assignment. No real order or payment has been created.",
      continueShopping: "Continue shopping", cartCountLabel: "items in cart",
      themeLight: "Switch to light mode", themeDark: "Switch to dark mode",
      languageLabel: "Chuyển sang tiếng Việt", itemAdded: "Product added to cart",
      itemRemoved: "Product removed from cart", favoriteAdded: "Added to favorites",
      favoriteRemoved: "Removed from favorites", favoritesOnly: "Showing saved favorites",
      categoryLabel: "Category", noSimilar: "Reference price based on a new product in this segment.",
      saved: "Save", compared: "vs. reference price",
      webDeveloper: "Web developer", adminContact: "Administrator contacts",
      customerSupport: "Customer support",
      uniqueItem: "One unique item",
      mainNavLabel: "Main navigation", categoryNavigation: "Product categories",
      productFilters: "Product filters", close: "Close", sortLabel: "Sort products",
      backToTop: "Back to top",
      homeLabel: "NotStolen — Home", promiseLabel: "NotStolen's promise"
    }
  };
  const allCategory = { id: "all", name: { vi: "Tất cả", en: "All" }, keywords: "" };
  const miscCategory = { id: "misc", name: { vi: "Khác", en: "Misc" }, keywords: "" };
  const visualBackground = {
    coral: "#f2ded4", lilac: "#e5e2ef", blue: "#dce9ec", mint: "#dcece3",
    sand: "#ebe3d5", cream: "#e9e7dc", slate: "#dce1e2", rose: "#f0e2df"
  };
  const visualGlyph = { phone: "▯", laptop: "▱", headphones: "◖", tablet: "▯", camera: "●", earbuds: "♪", monitor: "▱", watch: "◉" };
  const categoryGlyph = { all: "🛍️", phones: "📱", laptops: "💻", tablets: "📟", audio: "🎧", cameras: "📷", accessories: "⌚", misc: "📦" };
  const portableDataProperties = {
    categories: "categories",
    listings: "listings",
    orders: "orders",
    users: "users",
    reports: "reports",
    coupons: "coupons",
    "publisher-reviews": "publisherReviews",
    "user-carts": "userCarts"
  };
  let projectDataWriteChain = Promise.resolve();
  let projectDataWriteWarningShown = false;
  const ui = {
    categoryList: document.getElementById("categoryList"),
    categoryScrollNext: document.getElementById("categoryScrollNext"),
    productGrid: document.getElementById("productGrid"),
    resultCount: document.getElementById("resultCount"),
    emptyState: document.getElementById("emptyState"),
    search: document.getElementById("searchInput"),
    price: document.getElementById("priceFilter"),
    condition: document.getElementById("conditionFilter"),
    sort: document.getElementById("sortFilter"),
    favoritesFilter: document.getElementById("favoritesFilter"),
    accountButton: document.getElementById("accountButton"),
    manageButton: document.getElementById("manageButton"),
    detailDialog: document.getElementById("detailDialog"),
    detailContent: document.getElementById("detailContent"),
    cartDialog: document.getElementById("cartDialog"),
    cartItems: document.getElementById("cartItems"),
    cartSummary: document.getElementById("cartSummary"),
    cartCount: document.getElementById("cartCount"),
    checkoutButton: document.getElementById("startCheckout"),
    checkoutDialog: document.getElementById("checkoutDialog"),
    checkoutContent: document.getElementById("checkoutContent"),
    workflowDialog: document.getElementById("workflowDialog"),
    workflowKicker: document.getElementById("workflowKicker"),
    workflowTitle: document.getElementById("workflowTitle"),
    workflowContent: document.getElementById("workflowContent"),
    toast: document.getElementById("toast"),
    backToTop: document.getElementById("backToTop")
  };
  const state = {
    locale: loadSaved("notstolen-locale", loadSaved("dungtot-locale", "vi")),
    theme: loadSaved("notstolen-theme", loadSaved("dungtot-theme", "light")),
    guestCart: loadSaved("notstolen-cart", loadSaved("dungtot-cart", {})),
    cart: {},
    category: "all",
    favoritesOnly: false,
    selectedProduct: null,
    toastTimer: null,
    categories: loadProjectData("categories", window.STORE_CATEGORIES),
    listings: loadProjectData("listings", window.STORE_PRODUCTS),
    orders: loadProjectData("orders", []),
    users: loadProjectData("users", []),
    reports: loadProjectData("reports", []),
    coupons: loadProjectData("coupons", []),
    publisherReviews: loadProjectData("publisherReviews", []),
    userCarts: loadProjectData("userCarts", {}),
    favorites: loadSaved("notstolen-favorites", loadSaved("dungtot-favorites", [])),
    currentUserId: loadSaved("notstolen-session", null),
    imageFolderConnected: false,
    projectDataConnected: false,
    imageUrls: {},
    failedImageIds: new Set(),
    imageFallbackAttemptedIds: new Set(),
    imageFallbackLoadingIds: new Set(),
    loadingImageIds: new Set(),
    editingListingId: null,
    temporaryImageUrls: []
  };
  if (!dictionary[state.locale]) state.locale = "vi";
  if (!["light", "dark"].includes(state.theme)) state.theme = "light";
  if (!state.cart || Array.isArray(state.cart) || typeof state.cart !== "object") state.cart = {};
  if (!Array.isArray(state.favorites)) state.favorites = [];
  if (!Array.isArray(state.categories)) state.categories = window.STORE_CATEGORIES;
  state.categories = state.categories.filter((category) => category && category.id !== miscCategory.id);
  if (!Array.isArray(state.listings)) state.listings = window.STORE_PRODUCTS;
  if (!Array.isArray(state.users)) state.users = [];
  if (!Array.isArray(state.reports)) state.reports = [];
  if (!Array.isArray(state.coupons)) state.coupons = [];
  if (!Array.isArray(state.publisherReviews)) state.publisherReviews = [];
  if (!Array.isArray(state.orders)) state.orders = [];
  if (!state.userCarts || typeof state.userCarts !== "object") state.userCarts = {};
  const products = state.listings;
  const defaultPhotos = new Map(window.STORE_PRODUCTS.map((product) => [product.id, product.photoRefs]));
  const controllerPhoto = {
    id: "catalog-ps5-controller", name: "SP1.jpg", path: "images/SP1.jpg", storage: "project"
  };
  let listingPhotosMigrated = false;
  products.forEach((product) => {
    const productName = product.name ? Object.values(product.name).join(" ") : "";
    const photos = defaultPhotos.get(product.id) ||
      (/ps5|playstation[\s-]*5/i.test(`${product.id} ${productName}`) ? [controllerPhoto] : null);
    if ((!Array.isArray(product.photoRefs) || !product.photoRefs.length) && photos && photos.length) {
      product.photoRefs = photos.map((photo) => ({ ...photo }));
      listingPhotosMigrated = true;
    }
  });
  if (listingPhotosMigrated) saveState("listings", products);
  state.checkoutItems = [];
  state.checkoutFromCart = false;
  state.cart = state.guestCart;

  function loadSaved(key, fallback) {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? fallback : JSON.parse(saved);
    } catch (error) {
      console.error(`Unable to read saved setting "${key}".`, error);
      return fallback;
    }
  }

  function loadProjectData(property, fallback) {
    const projectData = window.NOTSTOLEN_PROJECT_DATA;
    if (projectData && Object.prototype.hasOwnProperty.call(projectData, property)) {
      return projectData[property];
    }
    const storageKey = property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    return loadSaved(`notstolen-${storageKey}`, fallback);
  }

  function portableProjectSnapshot() {
    return {
      version: 1,
      categories: state.categories.filter((category) => category.id !== miscCategory.id),
      listings: state.listings,
      orders: state.orders,
      users: state.users,
      reports: state.reports,
      coupons: state.coupons,
      publisherReviews: state.publisherReviews,
      userCarts: state.userCarts
    };
  }

  function portableProjectScript() {
    return `window.NOTSTOLEN_PROJECT_DATA = JSON.parse(${JSON.stringify(JSON.stringify(portableProjectSnapshot()))});\n`;
  }

  async function writePortableProjectData() {
    const result = await window.NotStolenImages.writeProjectFile("JS/project-data.js", portableProjectScript());
    if (!result.saved) throw new Error(t("projectDataSaveFailed"));
  }

  function hasBrowserOnlyPhotos() {
    return state.listings.some((listing) =>
      (listing.photoRefs || []).some((reference) => reference.storage !== "project" || !reference.path)
    );
  }

  function queueProjectDataSave() {
    if (!state.projectDataConnected) return;
    projectDataWriteChain = projectDataWriteChain.catch(() => {})
      .then(writePortableProjectData)
      .then(() => { projectDataWriteWarningShown = false; })
      .catch((error) => {
        console.error("Could not save portable project data.", error);
        if (!projectDataWriteWarningShown) {
          projectDataWriteWarningShown = true;
          showToast(t("projectDataSaveFailed"));
        }
      });
  }

  function downloadPortableProjectData() {
    const blob = new Blob([portableProjectScript()], { type: "text/javascript" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "project-data.js";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      if (Object.prototype.hasOwnProperty.call(portableDataProperties, key.slice("notstolen-".length))) {
        queueProjectDataSave();
      }
      return true;
    } catch (error) {
      console.error(`Unable to save setting "${key}".`, error);
      showToast(state.locale === "vi" ? "Không thể lưu cài đặt trên trình duyệt này." : "This browser could not save your setting.");
      return false;
    }
  }

  function t(key) {
    return dictionary[state.locale][key] || dictionary.vi[key] || key;
  }

  function money(amount) {
    return new Intl.NumberFormat(state.locale === "vi" ? "vi-VN" : "en-US", {
      style: "currency", currency: "VND", maximumFractionDigits: 0
    }).format(amount);
  }

  function productText(product, field) {
    return product[field][state.locale] || product[field].vi;
  }

  function currentUser() {
    return state.users.find((user) => user.id === state.currentUserId && !user.archived) || null;
  }

  function isCustomer() {
    const user = currentUser();
    return Boolean(user && user.role === "customer");
  }

  function isPublisher() {
    const user = currentUser();
    return Boolean(user && (user.role === "publisher" || user.role === "admin"));
  }

  function isAdmin() {
    return Boolean(currentUser() && currentUser().role === "admin");
  }

  function categoryName(id) {
    if (id === miscCategory.id) return miscCategory.name[state.locale];
    const category = state.categories.find((entry) => entry.id === id);
    if (!category) return miscCategory.name[state.locale];
    return category.name[state.locale] || category.name.vi;
  }

  function saveState(key, value) {
    state[key] = value;
    save(`notstolen-${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`, value);
  }

  function safeText(value) {
    const text = value === null || typeof value === "undefined" ? "" : String(value);
    return text.replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    })[character]);
  }

  function makeId(prefix) {
    const suffix = window.crypto && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    return `${prefix}-${suffix}`;
  }

  function slugify(value) {
    const slug = value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/gi, "d").toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return slug || `item-${Date.now()}`;
  }

  function publisherInfo(product) {
    const publisher = product.publisher || { id: "unknown", rating: 0, reviews: 0 };
    const reviews = state.publisherReviews.filter((review) =>
      review.publisherId === publisher.id && !state.users.some((user) => user.id === review.userId && user.archived)
    );
    if (!reviews.length) return { rating: publisher.rating || 0, count: publisher.reviews || 0 };
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return {
      rating: Number((total / reviews.length).toFixed(1)),
      count: reviews.length + (publisher.reviews || 0)
    };
  }

  async function passwordDigest(password, saltBytes) {
    if (!window.crypto || !crypto.subtle) throw new Error("Secure browser password hashing is unavailable. Open the demo through localhost in a modern browser.");
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({
      name: "PBKDF2", salt: saltBytes, iterations: 120000, hash: "SHA-256"
    }, key, 256);
    return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  function randomSalt() {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  function saltToBytes(salt) {
    return new Uint8Array(salt.match(/.{2}/g).map((hex) => parseInt(hex, 16)));
  }

  async function ensureAdminAccount() {
    const admin = state.users.find((user) => user.role === "admin");
    if (admin) {
      admin.archived = false;
      return;
    }
    const salt = randomSalt();
    state.users.push({
      id: "admin", username: "admin", displayName: "NotStolen Admin", role: "admin",
      passwordSalt: salt, passwordHash: await passwordDigest("admin", saltToBytes(salt)),
      createdAt: new Date().toISOString(), archived: false
    });
    saveState("users", state.users);
  }

  function openWorkflow(title, kicker, content) {
    ui.workflowKicker.textContent = kicker;
    ui.workflowTitle.textContent = title;
    ui.workflowContent.innerHTML = content;
    if (!ui.workflowDialog.open) ui.workflowDialog.showModal();
  }

  function renderRoute() {
    const route = window.location.hash.slice(1);
    const homePage = document.getElementById("homePage");
    ui.detailDialog.hidden = true;
    ui.checkoutDialog.hidden = true;
    homePage.hidden = route.startsWith("listing/") || route === "checkout";
    if (route.startsWith("listing/")) {
      const listingId = decodeURIComponent(route.slice("listing/".length));
      const listing = products.find((item) => item.id === listingId && !item.archived);
      if (listing) {
        renderProductDetail(listingId);
      } else {
        homePage.hidden = false;
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    } else if (route === "checkout" && state.checkoutItems.length) {
      ui.checkoutDialog.hidden = false;
      renderCheckout();
    } else if (route === "checkout") {
      homePage.hidden = false;
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function normalizeSearch(value) {
    return value.toLocaleLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function renderArt(product, detail = false) {
    const reference = (product.photoRefs || []).find((item) =>
      state.imageUrls[item.id] && !state.failedImageIds.has(item.id)
    ) || (product.photoRefs || []).find((item) =>
      item.storage === "project" && item.path && !state.failedImageIds.has(item.id)
    );
    if (reference) {
      const url = state.imageUrls[reference.id] ||
        new URL(reference.path.replace(/\\/g, "/"), window.location.href).href;
      return `<img class="listing-photo${detail ? " listing-photo-large" : ""}" data-listing-photo="${safeText(reference.id)}" src="${url}" alt="${safeText(product.name[state.locale] || product.name.vi)}">`;
    }
    return `<div class="product-art ${product.visual || "phone"}${detail ? " product-art-large" : ""}" aria-hidden="true" style="--product-bg:${visualBackground[product.color] || "#e3e7df"}"><span>${visualGlyph[product.visual] || "◈"}</span></div>`;
  }

  function applyPreferences() {
    document.documentElement.dataset.theme = state.theme;
    document.documentElement.lang = state.locale;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const text = t(node.dataset.i18n);
      if (text.includes("<br>") || text.includes("<em>")) node.innerHTML = text;
      else node.textContent = text;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.placeholder = t(node.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
      node.setAttribute("aria-label", t(node.dataset.i18nAriaLabel));
    });
    document.getElementById("languageToggle").textContent = state.locale === "vi" ? "EN" : "VI";
    document.getElementById("languageToggle").setAttribute("aria-label", t("languageLabel"));
    document.getElementById("themeToggle").setAttribute("aria-label", state.theme === "light" ? t("themeDark") : t("themeLight"));
    document.getElementById("openCart").setAttribute("aria-label", `${t("cart")}: ${cartQuantity()} ${t("cartCountLabel")}`);
    document.querySelector('meta[name="description"]').content = state.locale === "vi"
      ? "NotStolen — mua bán đồ đã qua sử dụng, tình trạng và người đăng minh bạch."
      : "NotStolen — a second-hand marketplace with transparent item condition and publishers.";
    document.title = "NotStolen — " + (state.locale === "vi" ? "Mua bán minh bạch" : "Transparent marketplace");
    document.querySelector('meta[name="theme-color"]').content = state.theme === "dark" ? "#171d1a" : "#f3f4f4";
    const user = currentUser();
    const accountLabel = user ? safeText(user.displayName) : t("signIn");
    ui.accountButton.innerHTML = `<span class="ui-icon ui-icon-user" aria-hidden="true"></span><span>${accountLabel}</span>`;
    ui.accountButton.setAttribute("aria-label", user ? `${user.displayName} · ${t(user.role)}` : t("signIn"));
    ui.manageButton.hidden = !user || user.role === "customer";
    if (user && user.role !== "customer") {
      ui.manageButton.innerHTML = `<span>${t(user.role === "admin" ? "manageSite" : "myListings")}</span>`;
    }
  }

  function renderCategories() {
    const categories = [
      allCategory,
      ...state.categories.filter((category) => !category.archived && category.id !== miscCategory.id),
      miscCategory
    ];
    ui.categoryList.innerHTML = categories.map((category) => {
      const id = category.id;
      const active = state.category === id;
      const glyph = categoryGlyph[id] || "📦";
      const name = id === "all" ? category.name[state.locale] : categoryName(id);
      return `<button class="category-chip${active ? " active" : ""}" type="button" data-category="${safeText(id)}" aria-pressed="${active}"><span class="category-glyph" aria-hidden="true">${glyph}</span>${safeText(name)}</button>`;
    }).join("");
    updateCategoryScrollButton();
  }

  function updateCategoryScrollButton() {
    const list = ui.categoryList;
    const isMobile = window.matchMedia("(max-width: 720px)").matches;
    const hasOverflow = list.scrollWidth > list.clientWidth + 1;
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
    ui.categoryScrollNext.hidden = !isMobile || !hasOverflow;
    ui.categoryScrollNext.dataset.direction = atEnd ? "previous" : "next";
    ui.categoryScrollNext.textContent = atEnd ? "‹" : "›";
    ui.categoryScrollNext.setAttribute(
      "aria-label",
      t(atEnd ? "categoryScrollPrevious" : "categoryScrollNext")
    );
  }

  function getVisibleProducts() {
    const query = normalizeSearch(ui.search.value.trim());
    const maxPrice = Number(ui.price.value);
    const condition = ui.condition.value;
    const visible = products.filter((product) => {
      if (product.archived || product.active === false) return false;
      if (state.users.some((user) => user.id === product.publisher.id && user.archived)) return false;
      if (state.category !== "all" && product.category !== state.category) return false;
      if (state.favoritesOnly && !state.favorites.includes(product.id)) return false;
      if (product.price > maxPrice || (condition !== "all" && product.condition !== condition)) return false;
      if (!query) return true;
      const productCategory = state.categories.find((item) => item.id === product.category) ||
        (product.category === miscCategory.id ? miscCategory : null);
      const searchable = [
        ...Object.values(product.name), ...Object.values(product.description),
        ...Object.values(product.conditionText || {}), ...Object.values(product.damageNotes || {}),
        ...Object.values(productCategory ? productCategory.name : {}),
        product.category, productCategory ? productCategory.keywords : ""
      ].join(" ");
      return normalizeSearch(searchable).includes(query);
    });
    switch (ui.sort.value) {
      case "price-low": visible.sort((a, b) => a.price - b.price); break;
      case "price-high": visible.sort((a, b) => b.price - a.price); break;
      case "name": visible.sort((a, b) => productText(a, "name").localeCompare(productText(b, "name"), state.locale)); break;
      default: visible.sort((a, b) => a.featured - b.featured);
    }
    return visible;
  }

  function discountPercent(product) {
    return Math.max(0, Math.round((1 - product.price / product.comparePrice) * 100));
  }

  function productCard(product) {
    const favorited = state.favorites.includes(product.id);
    const publisher = product.publisher || { id: "unknown", name: product.seller && product.seller.vi ? product.seller.vi : "Publisher", rating: 0, reviews: 0 };
    const reputation = publisherInfo(product);
    const condition = product.conditionText && (product.conditionText[state.locale] || product.conditionText.vi);
    const grade = t(`grade${product.condition[0].toUpperCase()}${product.condition.slice(1)}`);
    return `<article class="product-card">
      <div class="product-visual" style="--product-bg:${visualBackground[product.color]}" data-open-product="${product.id}">
        <span class="product-tag">${grade}</span>${renderArt(product)}
        <span class="condition-tag">${safeText(condition || "")}</span>
        <button class="favorite-button${favorited ? " active" : ""}" type="button" data-favorite="${product.id}" aria-label="${favorited ? t("favoriteRemoved") : t("favoriteAdded")}" aria-pressed="${favorited}">${favorited ? "♥" : "♡"}</button>
      </div>
      <div class="product-info">
        <div class="product-meta"><span>${safeText(categoryName(product.category))} · ${grade}</span><span class="rating">★ ${reputation.rating} (${reputation.count})</span></div>
        <h3 class="product-name"><button type="button" data-open-product="${product.id}">${safeText(productText(product, "name"))}</button></h3>
        <p class="product-description">${safeText(productText(product, "description"))}</p>
        <div class="product-price-row"><strong class="product-price">${money(product.price)}</strong><span class="product-compare">${money(product.comparePrice)}</span><span class="product-saving">-${discountPercent(product)}%</span></div>
        <div class="product-card-footer"><span class="seller-label">${t("publisherLabel")}: ${safeText(publisher.name || publisher.username || "")}</span></div>
        <div class="card-action"><button class="secondary-button" type="button" data-add="${product.id}">${t("add")}</button><button class="primary-button" type="button" data-buy-now="${product.id}">${t("buyNow")}</button></div>
      </div>
    </article>`;
  }

  function renderProducts() {
    const visible = getVisibleProducts();
    ui.productGrid.innerHTML = visible.map(productCard).join("");
    ui.emptyState.hidden = visible.length > 0;
    ui.productGrid.hidden = visible.length === 0;
    const extra = state.favoritesOnly ? ` · ${t("favoritesOnly")}` : "";
    ui.resultCount.textContent = `${visible.length} ${t("itemCount")}${extra}`;
    ui.favoritesFilter.setAttribute("aria-pressed", String(state.favoritesOnly));
    renderCategories();
    loadVisibleImages(visible);
  }

  async function loadVisibleImages(visible) {
    if (!window.NotStolenImages) return;
    let updated = false;
    for (const product of visible) {
      for (const reference of product.photoRefs || []) {
        if (state.imageUrls[reference.id] || state.failedImageIds.has(reference.id) || state.loadingImageIds.has(reference.id)) continue;
        state.loadingImageIds.add(reference.id);
        try {
          const url = await window.NotStolenImages.getImageUrl(reference.id, reference.path, reference.storage);
          if (url) {
            state.imageUrls[reference.id] = url;
            updated = true;
            if (state.editingListingId === product.id) {
              const preview = document.getElementById("photoPreview");
              if (preview && !preview.querySelector(`[data-photo-ref="${reference.id}"]`)) {
                preview.insertAdjacentHTML("beforeend", `<img data-photo-ref="${safeText(reference.id)}" src="${url}" alt="${safeText(reference.name)}">`);
              }
            }
          }
        } catch (error) {
          console.error(`Could not load listing image ${reference.id}.`, error);
          showToast(error.message);
        } finally {
          state.loadingImageIds.delete(reference.id);
        }
      }
      if (updated) {
        renderProducts();
        if (state.selectedProduct && !ui.detailDialog.hidden) renderProductDetail(state.selectedProduct);
      }
    }
  }

  function showToast(message) {
    window.clearTimeout(state.toastTimer);
    ui.toast.textContent = message;
    ui.toast.classList.add("visible");
    state.toastTimer = window.setTimeout(() => ui.toast.classList.remove("visible"), 2300);
  }

  function cartQuantity() {
    return Object.keys(state.cart).length;
  }

  function cartTotal() {
    return Object.keys(state.cart).reduce((sum, id) => {
      const product = products.find((item) => item.id === id);
      return sum + (product ? product.price : 0);
    }, 0);
  }

  function addToCart(id) {
    const product = products.find((item) => item.id === id);
    if (!product) return;
    if (product.archived || product.active === false) return;
    if (currentUser() && !isCustomer()) {
      showToast(t("accessDenied"));
      return;
    }
    if (state.cart[id]) {
      showToast(t("itemAlreadyInCart"));
      return;
    }
    state.cart[id] = 1;
    if (currentUser()) {
      state.userCarts[currentUser().id] = state.cart;
      saveState("userCarts", state.userCarts);
    } else {
      save("notstolen-cart", state.cart);
    }
    renderCart();
    applyPreferences();
    showToast(t("itemAdded"));
  }

  function renderCart() {
    ui.cartCount.textContent = String(cartQuantity());
    ui.checkoutButton.disabled = cartQuantity() === 0;
    const entries = Object.keys(state.cart).filter((id) => state.cart[id] > 0);
    if (!entries.length) {
      ui.cartItems.innerHTML = `<p class="cart-empty">${t("cartEmpty")}</p>`;
      ui.cartSummary.innerHTML = "";
      return;
    }
    ui.cartItems.innerHTML = entries.map((id) => {
      const product = products.find((item) => item.id === id);
      if (!product) return "";
      return `<div class="cart-item">
        <div class="cart-thumb" style="--product-bg:${visualBackground[product.color]}">${renderArt(product)}</div>
        <div><p class="cart-item-name">${safeText(productText(product, "name"))}</p><span class="cart-item-price">${money(product.price)}</span>
          <div class="unique-item-label">${t("uniqueItem")}</div>
        </div>
        <button class="remove-item" type="button" data-remove="${id}" aria-label="${t("remove")}">×</button>
      </div>`;
    }).join("");
    ui.cartSummary.innerHTML = `<div class="summary-row total"><span>${t("subtotal")}</span><span>${money(cartTotal())}</span></div>
      <p class="demo-notice">${t("orderDemoNote")}</p>`;
  }

  function comparisonBlock(product) {
    const similar = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 2);
    const related = similar.length ? similar.map((item) =>
      `<div class="comparison-item"><span>${productText(item, "name")}</span><strong>${money(item.price)}</strong></div>`
    ).join("") : `<p class="comparison-note">${t("noSimilar")}</p>`;
    return `<div class="comparison-box"><strong>${t("referencePrice")}: ${money(product.comparePrice)}</strong>${related}</div>`;
  }

  function showAccount() {
    const user = currentUser();
    if (!user) {
      openSignIn();
      return;
    }
    const publisherStatus = user.role === "publisher"
      ? `<span>${t("publisherVerified")}</span>`
      : user.publisherRequest
        ? `<span>${t("publisherVerifyPending")}</span>`
        : `<button class="secondary-button" type="button" data-action="request-publisher">${t("publisherVerify")}</button>`;
    const orders = state.orders.filter((order) => order.buyerId === user.id);
    const orderSummary = orders.length
      ? orders.slice(0, 5).map((order) => `<details class="order-history-item"><summary><strong>${safeText(order.id)}</strong><span>${new Date(order.createdAt).toLocaleDateString(state.locale === "vi" ? "vi-VN" : "en-US")} · ${order.items.length} · ${money(order.total)}</span></summary>
          <p>${t("orderBuyer")}: ${safeText(order.buyer)} · ${t("orderRecipient")}: ${safeText(order.recipient)} · ${t("orderPhone")}: ${safeText(order.phone)}</p>
          <p>${t("deliveryAddress")}: ${safeText(order.address)}</p>
          ${order.couponCode ? `<p>${t("voucher")}: ${safeText(order.couponCode)}</p>` : ""}
          ${order.items.map((item) => `<div class="order-history-line"><strong>${safeText(item.name)}</strong><span>${t("originalPrice")}: ${money(item.originalPrice)} · ${t("couponDiscount")}: ${money(item.discount)} · ${t("shippingFee")}: ${money(item.shipping)} · ${t("tax")}: ${money(item.tax)} · ${t("insurance")}: ${money(item.insurance)} · ${t("itemTotal")}: ${money(item.total)}</span></div>`).join("")}
        </details>`).join("")
      : `<p class="empty-review">${t("noOrders")}</p>`;
    openWorkflow(user.displayName, t("accountDemoOnly"), `<div class="account-summary">
      <strong>${safeText(user.username)}</strong><span>${t(user.role)}</span>
      <small>${t("publisherSince")}: ${new Date(user.createdAt).toLocaleDateString(state.locale === "vi" ? "vi-VN" : "en-US")}</small>
      ${publisherStatus}
      <div class="manager-section"><h3>${t("orders")}</h3>${orderSummary}</div>
      <button class="secondary-button" type="button" data-action="sign-out">${t("signOut")}</button>
    </div><p class="demo-notice">${t("demoSecurity")}</p>`);
  }

  function openSignIn() {
    openWorkflow(t("signIn"), t("accountDemoOnly"), `<form data-form="sign-in" class="stack-form">
      <label>${t("username")}<input name="username" required autocomplete="username"></label>
      <label>${t("password")}<input name="password" type="password" required autocomplete="current-password"></label>
      <p class="form-message" data-form-message></p><button class="primary-button" type="submit">${t("signIn")}</button>
      <button class="text-button" type="button" data-action="register">${t("register")}</button>
      <p class="demo-notice">${t("demoSecurity")}<br>${t("adminDemoNote")}</p>
    </form>`);
  }

  function openRegistration() {
    openWorkflow(t("register"), t("accountDemoOnly"), `<form data-form="register" class="stack-form">
      <label>${t("displayName")}<input name="displayName" required maxlength="60" autocomplete="name"></label>
      <label>${t("username")}<input name="username" required minlength="3" maxlength="24" autocomplete="username"></label>
      <label>${t("password")}<input name="password" type="password" required minlength="6" autocomplete="new-password"></label>
      <p class="form-message" data-form-message></p><button class="primary-button" type="submit">${t("register")}</button>
      <button class="text-button" type="button" data-action="sign-in">${t("signIn")}</button>
      <p class="demo-notice">${t("demoSecurity")}</p>
    </form>`);
  }

  function openListingEditor(listingId) {
    if (!isPublisher()) return showToast(t("accessDenied"));
    const product = listingId ? products.find((item) => item.id === listingId) : null;
    if (product && !isAdmin() && product.publisher.id !== currentUser().id) return showToast(t("accessDenied"));
    state.editingListingId = listingId || null;
    state.pendingFiles = [];
    const fieldValue = (field, language) => {
      if (!product) return "";
      const source = field === "damage" ? product.damageNotes : field === "condition" ? product.conditionText : product[field];
      return source && source[language] ? source[language] : "";
    };
    const langFields = (key, label, multiline) => {
      const input = (code, lang) => multiline
        ? `<textarea name="${key}${code}" maxlength="${key === "description" ? 1200 : 500}" ${["description", "condition", "damage"].includes(key) ? "required" : ""} placeholder="${t("enter")} (${lang})">${safeText(fieldValue(key, code))}</textarea>`
        : `<input name="${key}${code}" required maxlength="100" placeholder="${lang}" value="${safeText(fieldValue(key, code))}">`;
      return `<fieldset><legend>${label}</legend><div class="language-fields">${input("vi", "Tiếng Việt")}${input("en", "English")}</div></fieldset>`;
    };
    const categoryOptions = [...state.categories.filter((category) => !category.archived), miscCategory].map((category) =>
      `<option value="${safeText(category.id)}" ${product && product.category === category.id ? "selected" : ""}>${safeText(categoryName(category.id))}</option>`
    ).join("");
    const existingPhotos = (product ? product.photoRefs || [] : []).map((reference) => state.imageUrls[reference.id]
      ? `<img src="${state.imageUrls[reference.id]}" alt="${safeText(reference.name)}">` : ""
    ).join("");
    openWorkflow(product ? t("editListing") : t("createListing"), `${t("publisherLabel")}: ${safeText(currentUser().displayName)}`, `<form data-form="listing" class="stack-form listing-form">
      ${langFields("name", t("listingName"), false)}
      ${langFields("description", t("description"), true)}
      <label>${t("categoryField")}<select name="category" required>${categoryOptions}</select></label>
      <div class="form-columns"><label>${t("priceField")}<input name="price" type="number" min="1" step="1" required value="${product ? product.price : ""}"></label>
        <label>${t("comparePriceField")}<input name="comparePrice" type="number" min="1" step="1" required value="${product ? product.comparePrice : ""}"></label></div>
      <label>${t("conditionField")}<select name="condition" required>
        <option value="likeNew" ${product && product.condition === "likeNew" ? "selected" : ""}>${t("gradeLikeNew")}</option>
        <option value="veryGood" ${product && product.condition === "veryGood" ? "selected" : ""}>${t("gradeVeryGood")}</option>
        <option value="good" ${product && product.condition === "good" ? "selected" : ""}>${t("gradeGood")}</option>
        <option value="fair" ${product && product.condition === "fair" ? "selected" : ""}>${t("gradeFair")}</option>
        <option value="poor" ${product && product.condition === "poor" ? "selected" : ""}>${t("gradePoor")}</option>
      </select></label>
      ${langFields("condition", t("conditionDetails"), true)}
      ${langFields("damage", t("damageLocation"), true)}
      <label>${t("warrantyField")}<div class="language-fields"><input name="warrantyvi" placeholder="Tiếng Việt" value="${safeText(product && product.warranty ? product.warranty.vi : "")}"><input name="warrantyen" placeholder="English" value="${safeText(product && product.warranty ? product.warranty.en : "")}"></div></label>
      <label>${t("photoFiles")}<input name="photos" type="file" accept="image/*" multiple></label>
      <div class="photo-preview" id="photoPreview">${existingPhotos}</div>
      <div class="photo-preview" id="newPhotoPreview"></div>
      <button class="secondary-button" type="button" data-action="connect-image-folder">${t(state.imageFolderConnected ? "imageFolderReady" : "connectImageFolder")}</button>
      <p class="demo-notice">${t("folderSavingHint")} ${t("damageHint")} ${t("privacySerial")}</p>
      <p class="form-message" data-form-message></p>
      <div class="form-actions"><button class="primary-button" type="submit">${t("saveListing")}</button><button class="secondary-button" type="button" data-close-dialog>${t("cancel")}</button></div>
    </form>`);
    const fileInput = ui.workflowContent.querySelector('input[name="photos"]');
    fileInput.addEventListener("change", () => {
      state.temporaryImageUrls.forEach((url) => URL.revokeObjectURL(url));
      state.temporaryImageUrls = [];
      state.pendingFiles = Array.from(fileInput.files || []).filter((file) => file.type.startsWith("image/"));
      const previews = state.pendingFiles.map((file) => {
        const url = URL.createObjectURL(file);
        state.temporaryImageUrls.push(url);
        return `<img src="${url}" alt="${safeText(file.name)}">`;
      }).join("");
      document.getElementById("newPhotoPreview").innerHTML = previews;
    });
    if (product) loadVisibleImages([product]);
  }

  function setFormMessage(form, message) {
    const container = form.querySelector("[data-form-message]");
    if (container) container.textContent = message;
  }

  function showReportForm(listingId) {
    if (!isCustomer()) return showToast(t("loginRequired"));
    const listing = products.find((item) => item.id === listingId);
    if (!listing) return showToast(t("accessDenied"));
    openWorkflow(t("reportTitle"), safeText(productText(listing, "name")), `<form data-form="report" data-listing-id="${listing.id}" class="stack-form">
      <label>${t("reportReason")}<select name="reason" required>
        <option value="">${t("reportReason")}</option>
        <option value="illegal">${t("reasonIllegal")}</option>
        <option value="stolen">${t("reasonStolen")}</option>
        <option value="false-advertising">${t("reasonFalse")}</option>
        <option value="scam">${t("reasonScam")}</option>
      </select></label>
      <label>${t("reportDetails")}<textarea name="details" maxlength="1000"></textarea></label>
      <p class="demo-notice">${t("adminDemoNote")}</p>
      <p class="form-message" data-form-message></p><button class="primary-button" type="submit">${t("submitReport")}</button>
    </form>`);
  }

  function renderCouponManager(user) {
    const coupons = state.coupons.filter((coupon) =>
      coupon && (user.role === "admin" || coupon.createdBy === user.id)
    );
    const rows = coupons.length ? coupons.slice().reverse().map((coupon) => {
      const owner = state.users.find((account) => account.id === coupon.createdBy);
      const usageLimit = Number.isSafeInteger(coupon.usageLimit) && coupon.usageLimit > 0
        ? `${Number(coupon.usedCount) || 0} / ${coupon.usageLimit}`
        : `${Number(coupon.usedCount) || 0} · ${t("couponUnlimited")}`;
      const scope = coupon.publisherId ? t("couponOwnListings") : t("couponAllListings");
      const action = coupon.builtIn ? "" : `<button class="secondary-button" type="button" data-action="toggle-coupon" data-coupon-id="${safeText(coupon.id)}">${t(coupon.active ? "couponDisable" : "couponEnable")}</button>`;
      return `<div class="manage-row">
        <div><strong>${safeText(coupon.code)} · ${Number(coupon.percent)}%</strong><small>${scope} · ${t("couponUsed")}: ${usageLimit} · ${t(coupon.active ? "couponActive" : "couponInactive")}${user.role === "admin" && owner ? ` · ${safeText(owner.displayName)}` : ""}</small></div>
        <div class="manage-actions">${action}</div>
      </div>`;
    }).join("") : `<p class="empty-review">${t("noCoupons")}</p>`;
    return `<div class="manager-section"><h3>${t("coupons")}</h3>
      <form data-form="coupon" class="stack-form coupon-form">
        <label>${t("couponCode")}<input name="code" required maxlength="24" autocomplete="off"></label>
        <label>${t("couponPercent")}<input name="percent" type="number" min="1" max="100" step="1" required></label>
        <label>${t("couponLimitType")}<select name="limitType"><option value="unlimited">${t("couponUnlimited")}</option><option value="limited">${t("couponLimited")}</option></select></label>
        <label data-coupon-limit hidden>${t("couponMaxUses")}<input name="usageLimit" type="number" min="1" step="1"></label>
        <p class="demo-notice">${t(user.role === "admin" ? "couponAllListings" : "couponScopeHint")}</p>
        <p class="form-message" data-form-message></p><button class="primary-button" type="submit">${t("createCoupon")}</button>
      </form>${rows}</div>`;
  }

  function renderManagement() {
    const user = currentUser();
    if (!user || (user.role !== "admin" && user.role !== "publisher")) return showToast(t("accessDenied"));
    const ownListings = products.filter((product) => user.role === "admin" || product.publisher.id === user.id);
    if (user.role !== "admin") {
      ui.workflowContent.innerHTML = `<p class="demo-notice">${t("demoSecurity")}</p>
        <button class="primary-button" type="button" data-action="new-listing">${t("createListing")}</button>
        <h3>${t("myListings")}</h3>${renderListingTable(ownListings, false)}
        ${renderCouponManager(user)}`;
      return;
    }

    const categoryRows = [...state.categories, miscCategory].map((category) => {
      const fixed = category.id === miscCategory.id;
      const detail = fixed ? t("fixedCategory") : `${safeText(category.id)} · ${safeText(category.keywords || "")}`;
      const action = fixed ? "" : `<button class="secondary-button" type="button" data-action="toggle-category" data-category-id="${safeText(category.id)}">${category.archived ? t("restore") : t("archive")}</button>`;
      return `<div class="manage-row"><div><strong>${safeText(categoryName(category.id))}</strong><small>${detail}</small></div>${action}</div>`;
    }).join("");
    const accountRows = state.users.map((account) => `<div class="manage-row">
      <div><strong>${safeText(account.displayName)}</strong><small>${safeText(account.username)} · ${t(account.role)} · ${account.archived ? t("archived") : t("active")}${account.publisherRequest ? ` · ${t("publisherVerifyPending")}` : ""}</small></div>
      <div class="manage-actions">${account.id === user.id ? "" : `<button class="secondary-button" type="button" data-action="${account.publisherRequest ? "approve-publisher" : account.role === "publisher" ? "demote-user" : "promote-user"}" data-user-id="${safeText(account.id)}">${t(account.publisherRequest ? "approvePublisher" : account.role === "publisher" ? "makeCustomer" : "makePublisher")}</button><button class="secondary-button" type="button" data-action="toggle-user" data-user-id="${safeText(account.id)}">${account.archived ? t("restore") : t("removeAccount")}</button>`}</div>
    </div>`).join("");
    const reportRows = state.reports.length ? state.reports.slice().reverse().map((report) => {
      const listing = products.find((item) => item.id === report.listingId);
      const reporter = state.users.find((item) => item.id === report.reporterId);
      return `<div class="report-card"><div class="report-card-heading"><strong>${t(`reason${report.reasonKey}`)}</strong><span>${safeText(reporter ? reporter.username : "—")} · ${new Date(report.createdAt).toLocaleDateString()}</span></div>
        <p>${safeText(listing ? productText(listing, "name") : report.listingName)}</p><p>${safeText(report.details || "")}</p>
        <label>${t("status")}<select data-report-status="${safeText(report.id)}">
          ${["new", "review", "resolved", "rejected"].map((status) => `<option value="${status}" ${report.status === status ? "selected" : ""}>${t(`status${status[0].toUpperCase()}${status.slice(1)}`)}</option>`).join("")}
        </select></label><button class="secondary-button" type="button" data-action="save-report-status" data-report-id="${safeText(report.id)}">${t("updateStatus")}</button>
      </div>`;
    }).join("") : `<p class="empty-review">${t("noReports")}</p>`;
    ui.workflowContent.innerHTML = `<div class="admin-demo-notice">${t("adminDemoNote")} ${t("demoSecurity")}</div>
      <div class="manager-section"><h3>${t("settings")}</h3><button class="secondary-button" type="button" data-action="admin-settings">${t("saveSettings")}</button>
        <h4>${t("portableProjectData")}</h4>
        <button class="secondary-button" type="button" data-action="connect-project-data">${t(state.projectDataConnected ? "projectDataConnected" : "connectProjectData")}</button>
        <button class="text-button" type="button" data-action="export-project-data">${t("exportProjectData")}</button>
        <p class="demo-notice">${t("projectDataHelp")}</p>
      </div>
      <div class="manager-section"><h3>${t("categories")}</h3><form data-form="category" class="category-form">
        <input name="nameVi" required placeholder="${t("categoryNameVi")}"><input name="nameEn" required placeholder="${t("categoryNameEn")}">
        <input name="keywords" placeholder="${t("categoryKeywords")}"><button class="primary-button" type="submit">${t("addCategory")}</button>
      </form>${categoryRows}</div>
      <div class="manager-section"><h3>${t("accounts")}</h3>${accountRows || `<p>${t("noListings")}</p>`}</div>
      <div class="manager-section"><div class="manage-section-heading"><h3>${t("listings")}</h3><button class="primary-button" type="button" data-action="new-listing">${t("createListing")}</button></div>${renderListingTable(ownListings, true)}</div>
      ${renderCouponManager(user)}
      <div class="manager-section"><h3>${t("adminQueue")}</h3>${reportRows}</div>`;
  }

  function renderListingTable(listings, adminMode) {
    if (!listings.length) return `<p class="empty-review">${t("noListings")}</p>`;
    return listings.slice().reverse().map((product) => `<div class="manage-row">
      <div><strong>${safeText(productText(product, "name"))}</strong><small>${safeText(categoryName(product.category))} · ${money(product.price)} · ${safeText(product.publisher.name)} · ${product.archived ? t("archived") : t("active")}</small>
        ${(product.inquiries || []).length ? `<div class="inquiry-list"><strong>${t("inquiryInbox")}</strong>${product.inquiries.map((inquiry) => `<p><b>${safeText(inquiry.name)}</b>: ${safeText(inquiry.message)}</p>`).join("")}</div>` : ""}
      </div>
      <div class="manage-actions"><button class="secondary-button" type="button" data-action="edit-listing" data-listing-id="${safeText(product.id)}">${t("editListing")}</button><button class="secondary-button" type="button" data-action="toggle-listing" data-listing-id="${safeText(product.id)}">${product.archived ? t("restore") : t("removeListing")}</button></div>
    </div>`).join("");
  }

  function openManagement() {
    const user = currentUser();
    if (!user || (user.role !== "admin" && user.role !== "publisher")) return showToast(t("accessDenied"));
    openWorkflow(t(user.role === "admin" ? "manageSite" : "myListings"), t("accountDemoOnly"), "");
    renderManagement();
  }

  function openAdminSettings() {
    if (!isAdmin()) return showToast(t("accessDenied"));
    const admin = currentUser();
    openWorkflow(t("settings"), t("adminDemoNote"), `<form data-form="admin-settings" class="stack-form">
      <label>${t("currentPassword")}<input name="currentPassword" type="password" required autocomplete="current-password"></label>
      <label>${t("newUsername")}<input name="username" required value="${safeText(admin.username)}" autocomplete="username"></label>
      <label>${t("newPassword")}<input name="password" type="password" minlength="6" autocomplete="new-password"></label>
      <p class="demo-notice">${t("adminDemoNote")}</p><p class="form-message" data-form-message></p>
      <button class="primary-button" type="submit">${t("saveSettings")}</button>
    </form>`);
  }

  function persistCart() {
    if (isCustomer()) {
      state.userCarts[currentUser().id] = state.cart;
      saveState("userCarts", state.userCarts);
    } else {
      state.guestCart = state.cart;
      save("notstolen-cart", state.cart);
    }
  }

  async function createAccount(form) {
    const data = new FormData(form);
    const username = String(data.get("username") || "").trim();
    const displayName = String(data.get("displayName") || "").trim();
    const password = String(data.get("password") || "");
    if (!/^[a-zA-Z0-9_-]{3,24}$/.test(username) || !displayName || password.length < 6) {
      setFormMessage(form, t("fillRequired"));
      return;
    }
    if (state.users.some((user) => user.username.toLowerCase() === username.toLowerCase())) {
      setFormMessage(form, t("usernameTaken"));
      return;
    }
    const salt = randomSalt();
    const account = {
      id: makeId("user"), username, displayName, role: "customer", passwordSalt: salt,
      passwordHash: await passwordDigest(password, saltToBytes(salt)),
      createdAt: new Date().toISOString(), archived: false
    };
    state.users.push(account);
    saveState("users", state.users);
    await signInAccount(account);
    ui.workflowDialog.close();
    showToast(t("accountCreated"));
  }

  async function authenticateAccount(form) {
    const data = new FormData(form);
    const username = String(data.get("username") || "").trim().toLowerCase();
    const account = state.users.find((user) => user.username.toLowerCase() === username && !user.archived);
    if (!account) {
      setFormMessage(form, t("invalidCredentials"));
      return;
    }
    const digest = await passwordDigest(String(data.get("password") || ""), saltToBytes(account.passwordSalt));
    if (digest !== account.passwordHash) {
      setFormMessage(form, t("invalidCredentials"));
      return;
    }
    await signInAccount(account);
    ui.workflowDialog.close();
  }

  async function signInAccount(account) {
    state.currentUserId = account.id;
    save("notstolen-session", account.id);
    if (account.role === "customer") {
      state.guestCart = state.cart;
      save("notstolen-cart", state.guestCart);
      state.cart = state.userCarts[account.id] || {};
      state.userCarts[account.id] = state.cart;
      saveState("userCarts", state.userCarts);
    }
    applyPreferences();
    renderCart();
  }

  function signOutAccount() {
    if (isCustomer()) {
      state.userCarts[currentUser().id] = state.cart;
      saveState("userCarts", state.userCarts);
    } else {
      state.guestCart = state.cart;
      save("notstolen-cart", state.guestCart);
    }
    state.currentUserId = null;
    save("notstolen-session", null);
    state.cart = state.guestCart;
    ui.workflowDialog.close();
    applyPreferences();
    renderCart();
  }

  async function saveListing(form) {
    if (!isPublisher()) throw new Error(t("accessDenied"));
    const data = new FormData(form);
    const id = state.editingListingId || makeId("item");
    const existing = products.find((item) => item.id === state.editingListingId);
    if (existing && !isAdmin() && existing.publisher.id !== currentUser().id) throw new Error(t("accessDenied"));
    const photos = state.pendingFiles || [];
    if (photos.length + (existing && existing.photoRefs ? existing.photoRefs.length : 0) > 10 ||
        photos.some((file) => !file.type.startsWith("image/") || file.size > 8 * 1024 * 1024)) {
      throw new Error(t("maxPhotos"));
    }
    const user = currentUser();
    const name = { vi: String(data.get("namevi") || "").trim(), en: String(data.get("nameen") || "").trim() };
    const description = { vi: String(data.get("descriptionvi") || "").trim(), en: String(data.get("descriptionen") || "").trim() };
    const conditionText = { vi: String(data.get("conditionvi") || "").trim(), en: String(data.get("conditionen") || "").trim() };
    const damageNotes = { vi: String(data.get("damagevi") || "").trim(), en: String(data.get("damageen") || "").trim() };
    const category = String(data.get("category") || "");
    const price = Number(data.get("price"));
    const comparePrice = Number(data.get("comparePrice"));
    if (!name.vi || !name.en || !description.vi || !description.en || !damageNotes.vi || !damageNotes.en ||
        (category !== miscCategory.id && !state.categories.some((item) => item.id === category && !item.archived)) ||
        !Number.isSafeInteger(price) || price <= 0 || !Number.isSafeInteger(comparePrice) || comparePrice <= 0) {
      throw new Error(t("fillRequired"));
    }
    const slug = `${slugify(name.vi)}-${slugify(id).slice(-12)}`;
    const photoRefs = existing ? (existing.photoRefs || []).slice() : [];
    const warnings = [];
    for (let index = 0; index < photos.length; index += 1) {
      const saved = await window.NotStolenImages.saveImage(photos[index], slug, index);
      photoRefs.push(saved);
      if (saved.warning) warnings.push(saved.warning);
      const url = await window.NotStolenImages.getImageUrl(saved.id);
      if (url) state.imageUrls[saved.id] = url;
    }
    const categoryVisuals = { phones: "phone", laptops: "laptop", tablets: "tablet", audio: "headphones", cameras: "camera", accessories: "monitor" };
    const record = {
      ...(existing || {}),
      id,
      category,
      name,
      description,
      condition: String(data.get("condition")),
      quality: String(data.get("quality") || "temporary"),
      conditionText,
      damageNotes,
      price,
      comparePrice,
      badge: "",
      color: existing ? existing.color : "slate",
      visual: existing ? existing.visual : (categoryVisuals[category] || "phone"),
      seller: { vi: user.displayName, en: user.displayName },
      warranty: {
        vi: String(data.get("warrantyvi") || "").trim(),
        en: String(data.get("warrantyen") || "").trim()
      },
      publisher: existing && !isAdmin() ? existing.publisher : {
        id: existing && isAdmin() ? existing.publisher.id : user.id,
        name: existing && isAdmin() ? existing.publisher.name : user.displayName,
        rating: existing ? existing.publisher.rating : 0,
        reviews: existing ? existing.publisher.reviews : 0
      },
      photoRefs,
      comments: existing ? (existing.comments || []) : [],
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
      featured: existing ? existing.featured : products.length + 1,
      archived: false,
      active: true
    };
    if (existing) Object.assign(existing, record);
    else products.push(record);
    saveState("listings", products);
    state.pendingFiles = [];
    state.temporaryImageUrls.forEach((url) => URL.revokeObjectURL(url));
    state.temporaryImageUrls = [];
    state.editingListingId = null;
    ui.workflowDialog.close();
    renderProducts();
    showToast(t("listingSaved"));
    if (warnings.length) window.alert(warnings.join("\n"));
  }

  function createCoupon(form) {
    const user = currentUser();
    if (!user || (user.role !== "admin" && user.role !== "publisher")) throw new Error(t("accessDenied"));
    const data = new FormData(form);
    const code = String(data.get("code") || "").trim().toUpperCase();
    const percent = Number(data.get("percent"));
    const limitType = String(data.get("limitType") || "");
    const usageLimit = limitType === "limited" ? Number(data.get("usageLimit")) : null;
    if (!/^[A-Z0-9][A-Z0-9_-]{2,23}$/.test(code)) throw new Error(t("couponCodeFormat"));
    if (code === "NS10" || state.coupons.some((coupon) =>
      coupon && typeof coupon.code === "string" && coupon.code.toUpperCase() === code
    )) {
      throw new Error(t("couponCodeTaken"));
    }
    if (!Number.isSafeInteger(percent) || percent < 1 || percent > 100) throw new Error(t("couponPercentInvalid"));
    if (!["limited", "unlimited"].includes(limitType)) throw new Error(t("fillRequired"));
    if (limitType === "limited" && (!Number.isSafeInteger(usageLimit) || usageLimit < 1)) {
      throw new Error(t("couponLimitInvalid"));
    }
    state.coupons.push({
      id: makeId("coupon"),
      code,
      percent,
      createdBy: user.id,
      publisherId: user.role === "admin" ? null : user.id,
      usageLimit,
      usedCount: 0,
      active: true,
      createdAt: new Date().toISOString()
    });
    saveState("coupons", state.coupons);
    renderManagement();
    showToast(t("couponCreated"));
  }

  function submitReport(form) {
    if (!isCustomer()) throw new Error(t("loginRequired"));
    const user = currentUser();
    const listingId = form.dataset.listingId;
    const listing = products.find((item) => item.id === listingId);
    const data = new FormData(form);
    const reason = String(data.get("reason") || "");
    const reasonKeys = { illegal: "Illegal", stolen: "Stolen", "false-advertising": "False", scam: "Scam" };
    if (!listing || !reasonKeys[reason]) throw new Error(t("fillRequired"));
    state.reports.push({
      id: makeId("report"),
      listingId,
      listingName: productText(listing, "name"),
      reporterId: user.id,
      reasonKey: reasonKeys[reason],
      details: String(data.get("details") || "").trim(),
      status: "new",
      createdAt: new Date().toISOString(),
      history: [{ action: "reported", actorId: user.id, createdAt: new Date().toISOString() }]
    });
    saveState("reports", state.reports);
    ui.workflowDialog.close();
    showToast(t("reportSent"));
  }

  function submitComment(form) {
    if (!isCustomer()) throw new Error(t("loginRequired"));
    const user = currentUser();
    const listing = products.find((item) => item.id === form.dataset.listingId);
    const text = String(new FormData(form).get("text") || "").trim();
    if (!listing || !text) throw new Error(t("fillRequired"));
    listing.comments = listing.comments || [];
    listing.comments.push({
      id: makeId("comment"), userId: user.id, displayName: user.displayName,
      text, createdAt: new Date().toISOString(), archived: false
    });
    saveState("listings", products);
    openProduct(listing.id);
    showToast(t("commentSaved"));
  }

  function submitPublisherReview(form) {
    if (!isCustomer()) throw new Error(t("loginRequired"));
    const user = currentUser();
    const data = new FormData(form);
    const publisherId = form.dataset.publisherId;
    const rating = Number(data.get("rating"));
    const text = String(data.get("text") || "").trim();
    if (!publisherId || rating < 1 || rating > 5 || !text) throw new Error(t("fillRequired"));
    const previous = state.publisherReviews.find((review) => review.publisherId === publisherId && review.userId === user.id);
    if (previous) {
      previous.rating = rating;
      previous.text = text;
      previous.updatedAt = new Date().toISOString();
    } else {
      state.publisherReviews.push({
        id: makeId("review"), publisherId, userId: user.id, displayName: user.displayName,
        rating, text, createdAt: new Date().toISOString()
      });
    }
    saveState("publisherReviews", state.publisherReviews);
    openProduct(state.selectedProduct);
    showToast(t("reviewSaved"));
  }

  function submitPublisherInquiry(form) {
    const listing = products.find((item) => item.id === form.dataset.listingId);
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!listing || !name || !message) throw new Error(t("fillRequired"));
    listing.inquiries = listing.inquiries || [];
    listing.inquiries.push({
      id: makeId("inquiry"),
      senderId: currentUser() ? currentUser().id : null,
      name, message, createdAt: new Date().toISOString()
    });
    saveState("listings", products);
    renderProductDetail(listing.id);
    showToast(t("inquirySent"));
  }

  function requestPublisherVerification() {
    const user = currentUser();
    if (!user || user.role !== "customer") return showToast(t("accessDenied"));
    user.publisherRequest = true;
    saveState("users", state.users);
    ui.workflowDialog.close();
    showAccount();
    showToast(t("publisherVerifyPending"));
  }

  function addCategory(form) {
    if (!isAdmin()) throw new Error(t("accessDenied"));
    const data = new FormData(form);
    const nameVi = String(data.get("nameVi") || "").trim();
    const nameEn = String(data.get("nameEn") || "").trim();
    const keywords = String(data.get("keywords") || "").trim();
    const id = slugify(nameEn);
    if (!nameVi || !nameEn) throw new Error(t("fillRequired"));
    if (id === miscCategory.id || state.categories.some((item) => item.id === id)) throw new Error(t("categoryExists"));
    state.categories.push({ id, name: { vi: nameVi, en: nameEn }, keywords, archived: false });
    saveState("categories", state.categories);
    renderManagement();
    renderCategories();
    showToast(t("confirmed"));
  }

  async function changeAdminSettings(form) {
    if (!isAdmin()) throw new Error(t("accessDenied"));
    const data = new FormData(form);
    const admin = currentUser();
    const digest = await passwordDigest(String(data.get("currentPassword") || ""), saltToBytes(admin.passwordSalt));
    if (digest !== admin.passwordHash) throw new Error(t("invalidCredentials"));
    const username = String(data.get("username") || "").trim();
    const nextPassword = String(data.get("password") || "");
    if (!/^[a-zA-Z0-9_-]{3,24}$/.test(username) || (nextPassword && nextPassword.length < 6)) throw new Error(t("fillRequired"));
    if (state.users.some((user) => user.id !== admin.id && user.username.toLowerCase() === username.toLowerCase())) {
      throw new Error(t("usernameTaken"));
    }
    admin.username = username;
    if (nextPassword) {
      admin.passwordSalt = randomSalt();
      admin.passwordHash = await passwordDigest(nextPassword, saltToBytes(admin.passwordSalt));
    }
    saveState("users", state.users);
    ui.workflowDialog.close();
    applyPreferences();
    showToast(t("confirmed"));
  }

  async function performAction(target) {
    const action = target.dataset.action;
    if (action === "register") return openRegistration();
    if (action === "sign-in") return openSignIn();
    if (action === "sign-out") return signOutAccount();
    if (action === "new-listing") {
      ui.workflowDialog.close();
      return openListingEditor(null);
    }
    if (action === "edit-listing") {
      ui.workflowDialog.close();
      return openListingEditor(target.dataset.listingId);
    }
    if (action === "admin-settings") return openAdminSettings();
    if (action === "request-publisher") return requestPublisherVerification();
    if (action === "connect-image-folder") {
      try {
        const result = await window.NotStolenImages.selectProjectFolder();
        state.imageFolderConnected = result.saved;
        if (!result.supported) window.alert(`${result.message} ${t("imageFolderFallback")}`);
        else showToast(t("imageFolderReady"));
        target.textContent = t(state.imageFolderConnected ? "imageFolderReady" : "connectImageFolder");
      } catch (error) {
        console.error("Could not connect the project image folder.", error);
        window.alert(error.message);
      }
      return;
    }
    if (action === "connect-project-data") {
      if (!isAdmin()) return showToast(t("accessDenied"));
      const result = await window.NotStolenImages.selectProjectDataFolder();
      if (!result.supported) {
        downloadPortableProjectData();
        showToast(t("exportProjectData"));
        return;
      }
      state.projectDataConnected = result.saved;
      state.imageFolderConnected = result.saved;
      await writePortableProjectData();
      renderManagement();
      showToast(t(hasBrowserOnlyPhotos() ? "projectDataPhotoWarning" : "projectDataSaved"));
      return;
    }
    if (action === "export-project-data") {
      if (!isAdmin()) return showToast(t("accessDenied"));
      downloadPortableProjectData();
      showToast(t(hasBrowserOnlyPhotos() ? "projectDataPhotoWarning" : "exportProjectData"));
      return;
    }
    if (action === "toggle-listing") {
      const listing = products.find((item) => item.id === target.dataset.listingId);
      if (!listing || (!isAdmin() && listing.publisher.id !== currentUser().id)) return showToast(t("accessDenied"));
      if (!listing.archived && !window.confirm(t("confirmArchive"))) return;
      listing.archived = !listing.archived;
      listing.active = !listing.archived;
      listing.history = listing.history || [];
      listing.history.push({ action: listing.archived ? "archived" : "restored", actorId: currentUser().id, createdAt: new Date().toISOString() });
      saveState("listings", products);
      renderManagement();
      renderProducts();
      return;
    }
    if (action === "toggle-user") {
      if (!isAdmin()) return showToast(t("accessDenied"));
      const account = state.users.find((item) => item.id === target.dataset.userId);
      if (!account || account.id === currentUser().id || account.role === "admin") return;
      account.archived = !account.archived;
      account.history = account.history || [];
      account.history.push({ action: account.archived ? "archived" : "restored", actorId: currentUser().id, createdAt: new Date().toISOString() });
      saveState("users", state.users);
      renderManagement();
      return;
    }
    if (action === "promote-user" || action === "demote-user") {
      if (!isAdmin()) return showToast(t("accessDenied"));
      const account = state.users.find((item) => item.id === target.dataset.userId);
      if (!account || account.role === "admin" || account.archived) return;
      account.role = action === "promote-user" ? "publisher" : "customer";
      account.publisherVerified = action === "promote-user";
      account.publisherRequest = false;
      saveState("users", state.users);
      renderManagement();
      return;
    }
    if (action === "approve-publisher") {
      if (!isAdmin()) return showToast(t("accessDenied"));
      const account = state.users.find((item) => item.id === target.dataset.userId);
      if (!account || !account.publisherRequest || account.archived || account.role !== "customer") return;
      account.role = "publisher";
      account.publisherVerified = true;
      account.publisherRequest = false;
      saveState("users", state.users);
      renderManagement();
      return;
    }
    if (action === "toggle-category") {
      if (!isAdmin()) return showToast(t("accessDenied"));
      const category = state.categories.find((item) => item.id === target.dataset.categoryId);
      if (!category) return;
      category.archived = !category.archived;
      saveState("categories", state.categories);
      renderManagement();
      renderCategories();
      return;
    }
    if (action === "toggle-coupon") {
      const coupon = state.coupons.find((item) => item.id === target.dataset.couponId);
      const user = currentUser();
      if (!coupon) return showToast(t("operationFailed"));
      if (!isAdmin() && (!user || user.role !== "publisher" || coupon.createdBy !== user.id)) {
        return showToast(t("accessDenied"));
      }
      coupon.active = !coupon.active;
      saveState("coupons", state.coupons);
      renderManagement();
      return;
    }
    if (action === "save-report-status") {
      if (!isAdmin()) return showToast(t("accessDenied"));
      const report = state.reports.find((item) => item.id === target.dataset.reportId);
      const select = ui.workflowContent.querySelector(`[data-report-status="${target.dataset.reportId}"]`);
      if (!report || !select) return;
      const actor = currentUser();
      report.status = select.value;
      report.history = report.history || [];
      report.history.push({ action: select.value, actorId: actor.id, createdAt: new Date().toISOString() });
      saveState("reports", state.reports);
      renderManagement();
      showToast(t("confirmed"));
    }
  }

  async function handleFormSubmit(event) {
    const form = event.target.closest("form[data-form]");
    if (!form) return;
    event.preventDefault();
    try {
      switch (form.dataset.form) {
        case "sign-in": await authenticateAccount(form); break;
        case "register": await createAccount(form); break;
        case "listing": await saveListing(form); break;
        case "coupon": createCoupon(form); break;
        case "report": submitReport(form); break;
        case "comment": submitComment(form); break;
        case "publisher-review": submitPublisherReview(form); break;
        case "publisher-contact": submitPublisherInquiry(form); break;
        case "category": addCategory(form); break;
        case "admin-settings": await changeAdminSettings(form); break;
        case "order": confirmCheckout(form); break;
        default: throw new Error("Unsupported form action.");
      }
    } catch (error) {
      console.error(`NotStolen ${form.dataset.form} action failed.`, error);
      setFormMessage(form, error.message || t("operationFailed"));
    }
  }

  function productGallery(product) {
    const images = (product.photoRefs || []).map((reference) => ({
      id: reference.id, url: state.imageUrls[reference.id], name: reference.name
    })).filter((item) => item.url && !state.failedImageIds.has(item.id));
    if (!images.length) return renderArt(product, true);
    return `<div class="detail-gallery">${images.map((image) =>
      `<img class="listing-photo listing-photo-large" data-listing-photo="${safeText(image.id)}" src="${image.url}" alt="${safeText(productText(product, "name"))} — ${safeText(image.name)}">`
    ).join("")}</div>`;
  }

  function renderComments(product) {
    const comments = (product.comments || []).filter((comment) => !comment.archived && !state.users.some((user) => user.id === comment.userId && user.archived));
    const content = comments.length
      ? comments.map((comment) => `<div class="user-review"><strong>${safeText(comment.displayName)}</strong><small>${new Date(comment.createdAt).toLocaleDateString(state.locale === "vi" ? "vi-VN" : "en-US")}</small><p>${safeText(comment.text)}</p></div>`).join("")
      : `<p class="empty-review">${t("noComments")}</p>`;
    const form = isCustomer()
      ? `<form data-form="comment" data-listing-id="${product.id}" class="inline-form"><label for="commentText">${t("comments")}</label><textarea id="commentText" name="text" required maxlength="600" placeholder="${t("commentPlaceholder")}"></textarea><button class="primary-button" type="submit">${t("postComment")}</button></form>`
      : `<button class="text-button" type="button" data-sign-in-required="comment">${t("loginToComment")}</button>`;
    return `${content}${form}`;
  }

  function renderPublisherReviews(product) {
    const reviews = state.publisherReviews.filter((review) =>
      review.publisherId === product.publisher.id && !state.users.some((user) => user.id === review.userId && user.archived)
    );
    const display = reviews.length
      ? reviews.slice(-3).reverse().map((review) => `<div class="user-review"><strong>★ ${review.rating} · ${safeText(review.displayName)}</strong><p>${safeText(review.text)}</p></div>`).join("")
      : `<p class="empty-review">${t("samplePublisherReview")} · ${t("unverifiedReview")}</p>`;
    const form = isCustomer()
      ? `<form data-form="publisher-review" data-publisher-id="${safeText(product.publisher.id)}" class="inline-form"><label for="publisherReviewText">${t("reviewPublisher")}</label><select name="rating" required aria-label="${t("ratingField")}"><option value="">${t("ratingField")}</option><option value="5">5 ★</option><option value="4">4 ★</option><option value="3">3 ★</option><option value="2">2 ★</option><option value="1">1 ★</option></select><textarea id="publisherReviewText" name="text" required maxlength="600" placeholder="${t("reviewPlaceholder")}"></textarea><button class="primary-button" type="submit">${t("submitReview")}</button></form>`
      : `<button class="text-button" type="button" data-sign-in-required="review">${t("loginToComment")}</button>`;
    return `${display}${form}`;
  }

  function openProduct(id) {
    const hash = `#listing/${encodeURIComponent(id)}`;
    if (window.location.hash === hash) {
      renderProductDetail(id);
      return;
    }
    window.location.hash = hash;
  }

  function renderProductDetail(id) {
    const product = products.find((item) => item.id === id);
    if (!product || product.archived || state.users.some((user) => user.id === product.publisher.id && user.archived)) return;
    state.selectedProduct = id;
    const publisher = product.publisher || { id: "unknown", name: product.seller && product.seller.vi ? product.seller.vi : "Publisher", rating: 0, reviews: 0 };
    const reputation = publisherInfo(product);
    ui.detailContent.innerHTML = `<div class="detail-layout">
      <div class="detail-visual" style="--product-bg:${visualBackground[product.color] || "#e3e7df"}">${productGallery(product)}<span class="condition-tag">${t(`grade${product.condition[0].toUpperCase()}${product.condition.slice(1)}`)}</span></div>
      <div class="detail-copy">
        <span class="section-kicker">${safeText(categoryName(product.category))} · ${t(`grade${product.condition[0].toUpperCase()}${product.condition.slice(1)}`)}</span>
        <h2 id="detailTitle">${safeText(productText(product, "name"))}</h2>
        <p>${safeText(productText(product, "description"))}</p>
        <div class="detail-condition"><strong>${t("conditionField")}</strong><span>${t(`grade${product.condition[0].toUpperCase()}${product.condition.slice(1)}`)}</span><strong>${t("detailCondition")}</strong><span>${safeText(productText(product, "conditionText"))}</span><strong>${t("damageLocation")}</strong><span>${safeText(productText(product, "damageNotes") || t("damageNotListed"))}</span></div>
        <div class="detail-trust"><span>${t("publisherLabel")}: ${safeText(publisher.name || publisher.username)}</span><span>${t("publisherReputation")}: ★ ${reputation.rating} (${reputation.count} ${t("publisherReviews")})</span><span>${t("detailWarranty")}: ${safeText(product.warranty && (product.warranty[state.locale] || product.warranty.vi) || "")}</span></div>
        <div class="detail-price"><strong>${money(product.price)}</strong><del>${money(product.comparePrice)}</del></div>
        ${comparisonBlock(product)}
        <div class="detail-reviews"><strong>${t("comments")}</strong>${renderComments(product)}</div>
        <div class="detail-reviews"><strong>${t("publisherReviews")} · ★ ${reputation.rating}</strong>${renderPublisherReviews(product)}</div>
        <div class="detail-reviews"><strong>${t("contactPublisher")}: ${safeText(publisher.name)}</strong>
          <form data-form="publisher-contact" data-listing-id="${safeText(product.id)}" class="inline-form">
            <label>${t("inquiryName")}<input name="name" required maxlength="80" value="${safeText(currentUser() ? currentUser().displayName : "")}"></label>
            <label>${t("inquiryMessage")}<textarea name="message" required maxlength="600"></textarea></label>
            <button class="secondary-button" type="submit">${t("sendInquiry")}</button>
          </form><p class="demo-notice">${t("publisherContactNote")}</p>
        </div>
        ${canManageListing(product) ? `<div class="photo-upload-control"><label class="secondary-button">${t("addPhotos")}<input type="file" accept="image/*" multiple data-listing-photos="${safeText(product.id)}" hidden></label><small>${t("maxPhotos")}</small></div>` : ""}
        <div class="detail-actions"><button class="primary-button" type="button" data-buy-now="${product.id}">${t("buyNow")}</button><button class="secondary-button" type="button" data-add="${product.id}">${t("add")}</button>${isCustomer() ? `<button class="secondary-button" type="button" data-report="${product.id}">${t("reportListing")}</button>` : ""}</div>
      </div>
    </div>`;
    document.getElementById("homePage").hidden = true;
    ui.checkoutDialog.hidden = true;
    ui.detailDialog.hidden = false;
    loadVisibleImages([product]);
  }

  function canManageListing(product) {
    const user = currentUser();
    return Boolean(user && (user.role === "admin" || (user.role === "publisher" && product.publisher.id === user.id)));
  }

  async function saveListingPhotos(listingId, files) {
    const product = products.find((item) => item.id === listingId);
    if (!product || !canManageListing(product)) throw new Error(t("accessDenied"));
    const photos = Array.from(files || []);
    if (!photos.length) return;
    if ((product.photoRefs || []).length + photos.length > 10 ||
        photos.some((file) => !file.type.startsWith("image/") || file.size > 8 * 1024 * 1024)) {
      throw new Error(t("maxPhotos"));
    }
    const slug = `${slugify(productText(product, "name"))}-${slugify(product.id).slice(-12)}`;
    for (let index = 0; index < photos.length; index += 1) {
      const saved = await window.NotStolenImages.saveImage(photos[index], slug, index);
      product.photoRefs = product.photoRefs || [];
      product.photoRefs.push(saved);
      const url = await window.NotStolenImages.getImageUrl(saved.id);
      if (url) state.imageUrls[saved.id] = url;
      if (saved.warning) showToast(saved.warning);
    }
    saveState("listings", products);
    renderProducts();
    renderProductDetail(listingId);
  }

  function beginCheckout(listingId) {
    if (currentUser() && !isCustomer()) {
      showToast(t("accessDenied"));
      return;
    }
    const itemIds = listingId ? [listingId] : Object.keys(state.cart);
    state.checkoutItems = itemIds.filter((id) => products.some((item) => item.id === id && !item.archived));
    if (!state.checkoutItems.length) return;
    state.checkoutFromCart = !listingId;
    state.checkoutCompletedOrder = null;
    if (window.location.hash === "#checkout") renderRoute();
    else window.location.hash = "#checkout";
  }

  function findCoupon(code) {
    const normalized = String(code || "").trim().toUpperCase();
    if (!normalized) return null;
    const storedCoupon = state.coupons.find((coupon) =>
      coupon && typeof coupon.code === "string" && coupon.code.toUpperCase() === normalized
    );
    if (storedCoupon) return storedCoupon;
    if (normalized === "NS10") {
      return {
        id: "builtin-ns10", code: "NS10", percent: 10, publisherId: null,
        usageLimit: null, usedCount: 0, active: true, builtIn: true
      };
    }
    return null;
  }

  function couponIsAvailable(coupon) {
    if (!coupon || coupon.active !== true || !Number.isSafeInteger(coupon.percent) ||
        coupon.percent < 1 || coupon.percent > 100) return false;
    const usedCount = Number.isSafeInteger(coupon.usedCount) && coupon.usedCount >= 0
      ? coupon.usedCount
      : coupon.usedCount === undefined ? 0 : null;
    if (usedCount === null) return false;
    if (coupon.usageLimit !== null && coupon.usageLimit !== undefined &&
        (!Number.isSafeInteger(coupon.usageLimit) || coupon.usageLimit < 1 || usedCount >= coupon.usageLimit)) return false;
    if (coupon.builtIn) return true;
    const creator = state.users.find((user) => user.id === coupon.createdBy && !user.archived);
    if (!creator) return false;
    if (creator.role === "admin") return coupon.publisherId === null;
    return creator.role === "publisher" && coupon.publisherId === creator.id;
  }

  function couponAppliesToProduct(coupon, product) {
    return coupon.builtIn || coupon.publisherId === null ||
      Boolean(product.publisher && product.publisher.id === coupon.publisherId);
  }

  function checkoutTotals(voucher) {
    const requestedCoupon = findCoupon(voucher);
    const coupon = couponIsAvailable(requestedCoupon) ? requestedCoupon : null;
    let eligibleItemCount = 0;
    const items = state.checkoutItems.map((id) => {
      const product = products.find((item) => item.id === id);
      if (!product) return null;
      const eligible = Boolean(coupon && couponAppliesToProduct(coupon, product));
      if (eligible) eligibleItemCount += 1;
      const discount = eligible ? Math.round(product.price * coupon.percent / 100) : 0;
      const taxablePrice = product.price - discount;
      const tax = Math.round(taxablePrice * 0.08);
      const insurance = Math.round(taxablePrice * 0.01);
      return {
        product,
        originalPrice: product.price,
        discount,
        shipping: 0,
        tax,
        insurance,
        total: taxablePrice + tax + insurance
      };
    }).filter(Boolean);
    return {
      items,
      subtotal: items.reduce((sum, item) => sum + item.originalPrice, 0),
      discount: items.reduce((sum, item) => sum + item.discount, 0),
      tax: items.reduce((sum, item) => sum + item.tax, 0),
      insurance: items.reduce((sum, item) => sum + item.insurance, 0),
      shipping: 0,
      total: items.reduce((sum, item) => sum + item.total, 0),
      coupon,
      eligibleItemCount
    };
  }

  function renderCheckoutSummary(voucher) {
    const totals = checkoutTotals(voucher);
    const itemRows = totals.items.map((item) =>
      `<div class="summary-row"><span>${safeText(productText(item.product, "name"))}</span><span>${money(item.originalPrice)}</span></div>`
    ).join("");
    const summary = document.getElementById("checkoutSummary");
    if (!summary) return;
    summary.innerHTML = `${itemRows}
      <div class="summary-row"><span>${t("originalPrice")}</span><span>${money(totals.subtotal)}</span></div>
      <div class="summary-row"><span>${t("couponDiscount")}</span><span>−${money(totals.discount)}</span></div>
      <div class="summary-row"><span>${t("shippingFee")}</span><span>${totals.shipping ? money(totals.shipping) : t("free")}</span></div>
      <div class="summary-row"><span>${t("tax")}</span><span>${money(totals.tax)}</span></div>
      <div class="summary-row"><span>${t("insurance")}</span><span>${money(totals.insurance)}</span></div>
      <div class="summary-row total"><strong>${t("orderTotal")}</strong><strong>${money(totals.total)}</strong></div>`;
  }

  function renderCheckout() {
    if (state.checkoutCompletedOrder) {
      const order = state.checkoutCompletedOrder;
      ui.checkoutContent.innerHTML = `<section class="checkout-complete">
        <span class="section-kicker">${t("orderNumber")}: ${safeText(order.id)}</span>
        <h1>${t("demoOrderTitle")}</h1>
        <p>${t("demoOrderText")}</p>
        <p>${t("orderDate")}: ${new Date(order.createdAt).toLocaleDateString(state.locale === "vi" ? "vi-VN" : "en-US")}</p>
        <strong>${t("orderTotal")}: ${money(order.total)}</strong>
        <button class="primary-button" type="button" data-continue-shopping>${t("continueShopping")}</button>
      </section>`;
      return;
    }
    const user = currentUser();
    const orderItems = state.checkoutItems.map((id) => products.find((item) => item.id === id)).filter(Boolean);
    if (!orderItems.length) return;
    ui.checkoutContent.innerHTML = `<section class="checkout-panel">
      <span class="section-kicker">${t("checkoutTitle")}</span>
      <h1>${t("checkoutTitle")}</h1>
      <p>${t("checkoutIntro")}</p>
      <form data-form="order" class="stack-form checkout-form">
        <label>${t("orderBuyer")}<input name="buyer" required maxlength="80" value="${safeText(user ? user.displayName : "")}"></label>
        <label>${t("orderRecipient")}<input name="recipient" required maxlength="80"></label>
        <label>${t("orderPhone")}<input name="phone" type="tel" required maxlength="24"></label>
        <label>${t("deliveryAddress")}<textarea name="address" required maxlength="300"></textarea></label>
        <label>${t("voucher")}<input name="voucher" maxlength="24" autocomplete="off"></label>
        <p class="demo-notice">${t("voucherHint")}</p>
        <div class="cart-summary" id="checkoutSummary"></div>
        <p class="demo-notice">${t("orderDemoNote")}</p>
        <p class="form-message" data-form-message></p>
        <button class="primary-button" type="submit">${t("placeOrder")}</button>
      </form>
    </section>`;
    renderCheckoutSummary("");
  }

  function confirmCheckout(form) {
    if (!state.checkoutItems.length) throw new Error(t("operationFailed"));
    if (currentUser() && !isCustomer()) throw new Error(t("accessDenied"));
    const data = new FormData(form);
    const buyer = String(data.get("buyer") || "").trim();
    const recipient = String(data.get("recipient") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const address = String(data.get("address") || "").trim();
    const voucher = String(data.get("voucher") || "").trim();
    if (!buyer || !recipient || !phone || !address) throw new Error(t("fillRequired"));
    const requestedCoupon = voucher ? findCoupon(voucher) : null;
    if (voucher && !couponIsAvailable(requestedCoupon)) throw new Error(t("invalidCoupon"));
    const totals = checkoutTotals(voucher);
    if (!totals.items.length) throw new Error(t("operationFailed"));
    if (voucher && !totals.eligibleItemCount) throw new Error(t("couponNotApplicable"));
    const createdAt = new Date().toISOString();
    const order = {
      id: `NS-${Date.now().toString(36).toUpperCase()}`,
      buyerId: currentUser() ? currentUser().id : null,
      buyer,
      recipient,
      phone,
      address,
      couponCode: totals.coupon ? totals.coupon.code : "",
      createdAt,
      total: totals.total,
      items: totals.items.map((item) => ({
        name: productText(item.product, "name"),
        originalPrice: item.originalPrice,
        discount: item.discount,
        shipping: item.shipping,
        tax: item.tax,
        insurance: item.insurance,
        total: item.total
      }))
    };
    if (totals.coupon && !totals.coupon.builtIn) {
      totals.coupon.usedCount = (Number(totals.coupon.usedCount) || 0) + 1;
      saveState("coupons", state.coupons);
    }
    state.orders.push(order);
    saveState("orders", state.orders);
    if (state.checkoutFromCart) {
      state.checkoutItems.forEach((id) => { delete state.cart[id]; });
      persistCart();
      renderCart();
    }
    state.checkoutCompletedOrder = order;
    renderCheckout();
  }

  function returnToCatalog() {
    state.checkoutItems = [];
    state.checkoutFromCart = false;
    state.checkoutCompletedOrder = null;
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    renderRoute();
  }

  function updateFavorite(id) {
    if (state.favorites.includes(id)) {
      state.favorites = state.favorites.filter((favorite) => favorite !== id);
      showToast(t("favoriteRemoved"));
    } else {
      state.favorites.push(id);
      showToast(t("favoriteAdded"));
    }
    save("notstolen-favorites", state.favorites);
    renderProducts();
  }

  document.addEventListener("input", (event) => {
    if (event.target === ui.search) renderProducts();
    if (event.target && event.target.name === "voucher") renderCheckoutSummary(event.target.value);
  });
  [ui.price, ui.condition, ui.sort].forEach((control) => {
    control.addEventListener("change", renderProducts);
  });
  document.getElementById("resetFilters").addEventListener("click", () => {
    ui.search.value = "";
    ui.price.selectedIndex = 0;
    ui.condition.value = "all";
    ui.sort.value = "featured";
    state.category = "all";
    state.favoritesOnly = false;
    renderProducts();
  });
  document.getElementById("emptyReset").addEventListener("click", () => {
    document.getElementById("resetFilters").click();
  });
  document.getElementById("languageToggle").addEventListener("click", () => {
    state.locale = state.locale === "vi" ? "en" : "vi";
    save("notstolen-locale", state.locale);
    applyPreferences();
    renderProducts();
    renderCart();
    renderRoute();
  });
  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    save("notstolen-theme", state.theme);
    applyPreferences();
  });
  ui.favoritesFilter.addEventListener("click", () => {
    state.favoritesOnly = !state.favoritesOnly;
    renderProducts();
  });
  ui.accountButton.addEventListener("click", showAccount);
  ui.manageButton.addEventListener("click", openManagement);
  document.getElementById("openCart").addEventListener("click", () => {
    renderCart();
    if (!ui.cartDialog.open) ui.cartDialog.showModal();
  });
  ui.checkoutButton.addEventListener("click", () => {
    if (ui.cartDialog.open) ui.cartDialog.close();
    beginCheckout();
  });
  ui.productGrid.addEventListener("click", (event) => {
    const target = event.target.closest("[data-add], [data-buy-now], [data-favorite], [data-open-product]");
    if (!target) return;
    if (target.dataset.add) addToCart(target.dataset.add);
    else if (target.dataset.buyNow) beginCheckout(target.dataset.buyNow);
    else if (target.dataset.favorite) updateFavorite(target.dataset.favorite);
    else if (target.dataset.openProduct) openProduct(target.dataset.openProduct);
  });
  ui.cartItems.addEventListener("click", (event) => {
    const target = event.target.closest("[data-remove]");
    if (!target) return;
    delete state.cart[target.dataset.remove];
    persistCart();
    renderCart();
    applyPreferences();
    showToast(t("itemRemoved"));
  });
  ui.categoryList.addEventListener("click", (event) => {
    const target = event.target.closest("[data-category]");
    if (!target) return;
    state.category = target.dataset.category;
    renderProducts();
  });
  ui.categoryList.addEventListener("scroll", updateCategoryScrollButton);
  ui.categoryScrollNext.addEventListener("click", () => {
    const direction = ui.categoryScrollNext.dataset.direction === "previous" ? -1 : 1;
    ui.categoryList.scrollBy({
      left: direction * Math.max(100, Math.round(ui.categoryList.clientWidth * 0.8)),
      behavior: "smooth"
    });
  });
  window.addEventListener("resize", updateCategoryScrollButton);
  ui.workflowContent.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action], [data-sign-in-required]");
    if (!target) return;
    if (target.dataset.signInRequired) {
      openSignIn();
      return;
    }
    performAction(target).catch((error) => {
      console.error("NotStolen action failed.", error);
      showToast(error.message || t("operationFailed"));
    });
  });
  document.addEventListener("click", (event) => {
    const closeButton = event.target.closest("[data-close-dialog]");
    if (closeButton) {
      const dialog = closeButton.closest("dialog");
      if (dialog && dialog.open) dialog.close();
      return;
    }
    const signInButton = event.target.closest("[data-sign-in-required]");
    if (signInButton) {
      openSignIn();
      return;
    }
    if (event.target.closest("[data-back-catalog]")) {
      returnToCatalog();
      return;
    }
    if (event.target.closest("[data-continue-shopping]")) {
      returnToCatalog();
      return;
    }
    const reportButton = event.target.closest("[data-report]");
    if (reportButton) {
      showReportForm(reportButton.dataset.report);
      return;
    }
    const buyButton = event.target.closest("[data-buy-now]");
    if (buyButton && !ui.productGrid.contains(buyButton)) {
      beginCheckout(buyButton.dataset.buyNow);
      return;
    }
    const addButton = event.target.closest("[data-add]");
    if (addButton && !ui.productGrid.contains(addButton)) addToCart(addButton.dataset.add);
  });
  ui.detailContent.addEventListener("change", (event) => {
    const input = event.target.closest("[data-listing-photos]");
    if (!input) return;
    saveListingPhotos(input.dataset.listingPhotos, input.files).catch((error) => {
      console.error("Could not save listing photos.", error);
      showToast(error.message || t("operationFailed"));
    });
  });
  document.addEventListener("submit", handleFormSubmit);
  ui.workflowContent.addEventListener("change", (event) => {
    if (!event.target.matches('select[name="limitType"]')) return;
    const form = event.target.closest('form[data-form="coupon"]');
    const limitField = form && form.querySelector("[data-coupon-limit]");
    const limitInput = limitField && limitField.querySelector('input[name="usageLimit"]');
    if (!limitField || !limitInput) return;
    const limited = event.target.value === "limited";
    limitField.hidden = !limited;
    limitInput.required = limited;
    if (!limited) limitInput.value = "";
  });
  ui.checkoutContent.addEventListener("input", (event) => {
    if (event.target.name === "voucher") renderCheckoutSummary(event.target.value);
  });
  window.addEventListener("hashchange", renderRoute);
  function updateBackToTop() {
    ui.backToTop.hidden = window.scrollY < 400;
  }
  ui.backToTop.addEventListener("click", () => {
    document.querySelector("main").focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  });
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  window.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      ui.search.focus();
    }
  });
  document.addEventListener("error", (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.dataset.listingPhoto) return;
    const id = image.dataset.listingPhoto;
    state.failedImageIds.add(id);
    console.error(`Could not display listing image ${id}.`);
    showToast(t("photoLoadError"));
    if (state.selectedProduct && !ui.detailDialog.hidden) renderProductDetail(state.selectedProduct);
    else renderProducts();
  }, true);

  async function initialize() {
    await ensureAdminAccount();
    try {
      state.imageFolderConnected = await window.NotStolenImages.hasProjectFolder();
      state.projectDataConnected = await window.NotStolenImages.hasProjectDataFolder();
    } catch (error) {
      console.error("Could not restore project folder connections.", error);
    }
    if (listingPhotosMigrated && state.projectDataConnected) queueProjectDataSave();
    applyPreferences();
    renderProducts();
    renderCart();
    renderRoute();
    updateBackToTop();
  }

  initialize().catch((error) => {
    console.error("NotStolen could not initialize.", error);
    showToast(error.message || t("operationFailed"));
  });
})();
