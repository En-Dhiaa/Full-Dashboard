/* Mock Database System mimicking DATABASE_SCHEMA.sql */

export const mockData = {
  // Module 1: Identity & Security (Employees / Users)
  users: [
    {
      UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      Email: "dhiaa@agriculture.corp",
      Phone: "+966500000001",
      FirstName: "المهندس ضياء",
      LastName: "الحمادي",
      ProfileImageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop",
      Status: 2, // 2 = Active
      EmailVerified: true,
      PhoneVerified: true,
      Role: "Admin",
      RoleCode: "ADM"
    },
    {
      UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa7",
      Email: "mohammad.faris@agriculture.corp",
      Phone: "+966500000002",
      FirstName: "الدكتور محمد",
      LastName: "الفارس",
      ProfileImageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&h=100&fit=crop",
      Status: 2, // Active
      EmailVerified: true,
      PhoneVerified: true,
      Role: "Veterinary Doctor",
      RoleCode: "VET"
    },
    {
      UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa8",
      Email: "tariq@agriculture.corp",
      Phone: "+966500000003",
      FirstName: "المهندس طارق",
      LastName: "الحسين",
      ProfileImageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
      Status: 2, // Active
      EmailVerified: true,
      PhoneVerified: false,
      Role: "Store Supervisor",
      RoleCode: "SUP"
    },
    {
      UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa9",
      Email: "sarah@agriculture.corp",
      Phone: "+966500000004",
      FirstName: "سارة",
      LastName: "العتيبي",
      ProfileImageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop",
      Status: 3, // Suspended
      EmailVerified: true,
      PhoneVerified: true,
      Role: "Accountant",
      RoleCode: "ACC"
    }
  ],

  // Module 1 Roles and Permissions
  roles: [
    { RoleId: 1, Code: "ADM", Name: "مدير النظام", Description: "يمتلك كافة الصلاحيات للتحكم بالكامل ببيانات ومعايير النظام الزراعي والبيطري الرئيسي.", IsSystemRole: true },
    { RoleId: 2, Code: "VET", Name: "طبيب بيطري", Description: "إدارة زيارات الحظائر، الفحوصات الطبية، واللقاحات وكتابة التقارير الطبية للمواشي.", IsSystemRole: false },
    { RoleId: 3, Code: "SUP", Name: "مشرف مستودع", Description: "مراقبة المخزون المتاح، وإصدار أذونات النقل والتسليم والاستلام بين المستودعات.", IsSystemRole: false },
    { RoleId: 4, Code: "ACC", Name: "محاسب مالي", Description: "عرض الدفاتر المالية، وإدخال قيود اليومية المحاسبية للعمليات الزراعية والشرائية.", IsSystemRole: false }
  ],

  permissions: [
    { PermissionId: 101, Code: "VIEW_DASHBOARD", Name: "عرض لوحة التحكم الرئيسية", Module: "Dashboard" },
    { PermissionId: 102, Code: "MANAGE_PRODUCTS", Name: "إدارة المنتجات والأسمدة", Module: "Products" },
    { PermissionId: 103, Code: "MANAGE_INVENTORY", Name: "إدارة المخازن والمستودعات", Module: "Inventory" },
    { PermissionId: 104, Code: "MANAGE_ORDERS", Name: "معالجة وإدارة طلبات الشراء", Module: "Orders" },
    { PermissionId: 105, Code: "MANAGE_CUSTOMERS", Name: "إدارة العملاء والمزارعين (CRM)", Module: "CRM" },
    { PermissionId: 106, Code: "MANAGE_SUPPLIERS", Name: "إدارة الموردين وعقود التوريد", Module: "Suppliers" },
    { PermissionId: 107, Code: "MANAGE_SECURITY", Name: "إدارة أمن المستخدمين والرقابة", Module: "Security" },
    { PermissionId: 108, Code: "VIEW_AUDIT_LOGS", Name: "عرض سجل أحداث النظام والرقابة", Module: "Security" }
  ],

  rolePermissions: [
    // Admin has ALL (101 to 108)
    { RoleId: 1, PermissionId: 101 }, { RoleId: 1, PermissionId: 102 }, { RoleId: 1, PermissionId: 103 }, { RoleId: 1, PermissionId: 104 },
    { RoleId: 1, PermissionId: 105 }, { RoleId: 1, PermissionId: 106 }, { RoleId: 1, PermissionId: 107 }, { RoleId: 1, PermissionId: 108 },
    // Doctor (VET)
    { RoleId: 2, PermissionId: 101 }, { RoleId: 2, PermissionId: 105 },
    // Supervisor (SUP)
    { RoleId: 3, PermissionId: 101 }, { RoleId: 3, PermissionId: 102 }, { RoleId: 3, PermissionId: 103 },
    // Accountant (ACC)
    { RoleId: 4, PermissionId: 101 }, { RoleId: 4, PermissionId: 104 }
  ],

  userSessions: [
    { SessionId: "s001", UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa6", DeviceName: "Chrome on Windows 11", DeviceType: "Desktop", Platform: "Windows", IPAddress: "192.168.1.55", CreatedAt: "2026-06-14T08:12:00Z", ExpiresAt: "2026-06-15T08:12:00Z", RevokedAt: null },
    { SessionId: "s002", UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa6", DeviceName: "Safari on iPhone 15", DeviceType: "Mobile", Platform: "iOS", IPAddress: "172.20.10.2", CreatedAt: "2026-06-14T12:44:00Z", ExpiresAt: "2026-06-15T12:44:00Z", RevokedAt: null },
    { SessionId: "s003", UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa7", DeviceName: "Edge on macOS Sonoma", DeviceType: "Desktop", Platform: "macOS", IPAddress: "192.168.1.99", CreatedAt: "2026-06-13T10:00:00Z", ExpiresAt: "2026-06-14T10:00:00Z", RevokedAt: null },
    { SessionId: "s004", UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa8", DeviceName: "Chrome on Android Tablet", DeviceType: "Tablet", Platform: "Android", IPAddress: "10.0.0.8", CreatedAt: "2026-06-14T14:22:00Z", ExpiresAt: "2026-06-15T14:22:00Z", RevokedAt: "2026-06-14T15:30:00Z" }
  ],

  auditLogs: [
    { AuditId: 10001, UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa6", EntityName: "Products", Action: "CREATE", IPAddress: "192.168.1.55", CreatedAt: "2026-06-14T09:30:15Z", Description: "إضافة منتج: سماد مركب NPK ذوبان سريع" },
    { AuditId: 10002, UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa6", EntityName: "UserSessions", Action: "LOGIN", IPAddress: "192.168.1.55", CreatedAt: "2026-06-14T08:12:00Z", Description: "دخول ناجح للنظام بواسطة م. ضياء الحمادي" },
    { AuditId: 10003, UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa8", EntityName: "Inventory", Action: "TRANSFER", IPAddress: "10.0.0.8", CreatedAt: "2026-06-14T15:02:10Z", Description: "تحويل 20 حبة سماد NPK من مستودع الرياض لجدة" },
    { AuditId: 10004, UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa6", EntityName: "Suppliers", Action: "UPDATE", IPAddress: "192.168.1.55", CreatedAt: "2026-06-14T11:20:45Z", Description: "تحديث رقم السجل التجاري لمورد مصانع الدلتا" },
    { AuditId: 10005, UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa9", EntityName: "UserSessions", Action: "LOCK", IPAddress: "192.168.1.20", CreatedAt: "2026-06-14T07:15:00Z", Description: "تجميد حساب المحاسبة سارة العتيبي بشكل احترازي" }
  ],

  // Module 2: Stores & Partners
  stores: [
    {
      StoreId: "a2b3c4d5-e6f7-1234-5678-9abcdef01234",
      StoreName: "مؤسسة الرياض الزراعية",
      StoreSlug: "riyadh-agri-store",
      OwnerUserId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      OwnerName: "م. ضياء الحمادي",
      CommercialRegister: "1010203040",
      TaxNumber: "300099988800003",
      CommissionRate: 0.05,
      Rating: 4.8,
      Status: 1, // Active
      IsVerified: true,
      BranchesCount: 2
    },
    {
      StoreId: "b2b3c4d5-e6f7-1234-5678-9abcdef01235",
      StoreName: "مجموعة البيطرة الحديثة",
      StoreSlug: "modern-vet-group",
      OwnerUserId: "3fa85f64-5717-4562-b3fc-2c963f66afa7",
      OwnerName: "د. محمد الفارس",
      CommercialRegister: "1010506070",
      TaxNumber: "300099955500003",
      CommissionRate: 0.07,
      Rating: 4.6,
      Status: 1, // Active
      IsVerified: true,
      BranchesCount: 1
    }
  ],

  // Module 2: Suppliers
  suppliers: [
    {
      SupplierId: "s1b3c4d5-e6f7-1234-5678-9abcdef01201",
      UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa8",
      SupplierName: "مصانع الدلتا للأسمدة والمحسنات الكيماوية",
      Description: "توفير كافة المواد الكيماوية الزراعية، والأسمدة المعالجة والنيتروجينية.",
      CommercialRegister: "1010345678",
      TaxNumber: "300012345600003",
      Phone: "+966114002233",
      Email: "info@delta-agri.com",
      WebsiteUrl: "https://delta-agri.com",
      Rating: 4.7,
      Status: 1, // Active
      IsVerified: true
    },
    {
      SupplierId: "s1b3c4d5-e6f7-1234-5678-9abcdef01202",
      UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa7",
      SupplierName: "سعودي جلوبال للأدوية واللقاحات البيطرية",
      Description: "توريد الأدوية البيطرية واللقاحات ومستلزمات العناية بصحة المواشي.",
      CommercialRegister: "1010789123",
      TaxNumber: "300098765400003",
      Phone: "+966115004455",
      Email: "contact@saudivet.com.sa",
      WebsiteUrl: "https://saudivet.com.sa",
      Rating: 4.5,
      Status: 1, // Active
      IsVerified: true
    },
    {
      SupplierId: "s1b3c4d5-e6f7-1234-5678-9abcdef01203",
      UserId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      SupplierName: "الشركة الهولندية للبذور والتقانات الذكية",
      Description: "استيراد وتوزيع بذور الخضار الهجين عالية الإنتاج ومستشعرات التربة.",
      CommercialRegister: "1010888999",
      TaxNumber: "300088899900003",
      Phone: "+966126008899",
      Email: "order@dutchseeds.nl",
      WebsiteUrl: "https://dutchseeds.nl",
      Rating: 4.9,
      Status: 0, // Inactive / Draft
      IsVerified: false
    }
  ],

  // Module 3: Products Catalog
  products: [
    {
      ProductId: "p1010101-1111-2222-3333-444444444444",
      StoreId: "a2b3c4d5-e6f7-1234-5678-9abcdef01234",
      CategoryId: 1, // الأسمدة والمحسنات
      Name: "سماد مركب NPK ذوبان سريع 20-20-20",
      SKU: "AGRI-NPK-20-20",
      Barcode: "6281234567012",
      PurchasePrice: 85.00,
      SalePrice: 120.00,
      PiecePrice: 120.00,
      CartonPrice: 1200.00,
      PiecesPerCarton: 12,
      BasePrice: 110.00,
      Quantity: 145.0,
      MinStockLevel: 20.0,
      Status: 1, // Available
      Formula: "N:20% - P:20% - K:20%",
      Manufacturer: "سابك للصناعات الكيماوية",
      CountryOfOrigin: "المملكة العربية السعودية",
      WeightOrSize: 25.0,
      UnitOfMeasurement: "كجم",
      ProductionDate: "2026-01-15",
      ExpiryDate: "2028-01-15"
    },
    {
      ProductId: "p1010102-1111-2222-3333-444444444445",
      StoreId: "b2b3c4d5-e6f7-1234-5678-9abcdef01235",
      CategoryId: 2, // الأدوية البيطرية
      Name: "مضاد حيوي تايلوزين 20% للحقن",
      SKU: "VET-TYL-20",
      Barcode: "6281234567029",
      PurchasePrice: 42.00,
      SalePrice: 65.00,
      PiecePrice: 65.00,
      CartonPrice: 600.00,
      PiecesPerCarton: 10,
      BasePrice: 60.00,
      Quantity: 18.0, // Low stock alert
      MinStockLevel: 30.0,
      Status: 1,
      Formula: "Tylosin Tartrate 200mg/ml",
      Manufacturer: "أفيكو للأدوية البيطرية",
      CountryOfOrigin: "الأردن",
      WeightOrSize: 100.0,
      UnitOfMeasurement: "مل",
      ProductionDate: "2026-03-10",
      ExpiryDate: "2026-09-10" // Expiry approaching (less than 90 days from local time 2026-06-14)
    },
    {
      ProductId: "p1010103-1111-2222-3333-444444444446",
      StoreId: "a2b3c4d5-e6f7-1234-5678-9abcdef01234",
      CategoryId: 3, // بذور وتقاوي
      Name: "بذور طماطم هجين F1 مقاومة للأمراض",
      SKU: "SEEDS-TOM-F1",
      Barcode: "6281234567036",
      PurchasePrice: 210.00,
      SalePrice: 295.00,
      PiecePrice: 295.00,
      CartonPrice: 2800.00,
      PiecesPerCarton: 10,
      BasePrice: 280.00,
      Quantity: 75.0,
      MinStockLevel: 10.0,
      Status: 1,
      Formula: "Hybrid F1 Solanum lycopersicum",
      Manufacturer: "سيمينس للبذور",
      CountryOfOrigin: "هولندا",
      WeightOrSize: 1000.0,
      UnitOfMeasurement: "بذرة",
      ProductionDate: "2025-10-05",
      ExpiryDate: "2027-10-05"
    },
    {
      ProductId: "p1010104-1111-2222-3333-444444444447",
      StoreId: "b2b3c4d5-e6f7-1234-5678-9abcdef01235",
      CategoryId: 4, // معدات الحظائر والمزارع
      Name: "مستشعر رطوبة التربة الزراعي الذكي لوراوان",
      SKU: "AGRI-IOT-SOIL",
      Barcode: "6281234567043",
      PurchasePrice: 380.00,
      SalePrice: 520.00,
      PiecePrice: 520.00,
      CartonPrice: 2000.00,
      PiecesPerCarton: 4,
      BasePrice: 480.00,
      Quantity: 5.0, // Low stock alert
      MinStockLevel: 10.0,
      Status: 1,
      Formula: "LoRaWAN soil NPK & moisture probe",
      Manufacturer: "سينس كاب للصناعات",
      CountryOfOrigin: "الصين",
      WeightOrSize: 0.4,
      UnitOfMeasurement: "كجم",
      ProductionDate: "2025-05-12",
      ExpiryDate: "2030-05-12"
    }
  ],

  // Module 4: Inventory & Warehouses
  warehouses: [
    {
      WarehouseId: "w001-1111-2222-3333-444444444444",
      Name: "مستودع الرياض الرئيسي",
      Code: "WH-RYD-01",
      AddressLine1: "طريق الخرج، المدينة الصناعية الثانية",
      Status: 1 // Active
    },
    {
      WarehouseId: "w002-1111-2222-3333-444444444445",
      Name: "مستودع جدة المركزي",
      Code: "WH-JED-02",
      AddressLine1: "حي المستودعات، جنوب جدة",
      Status: 1
    }
  ],

  inventory: [
    { InventoryId: 1, WarehouseId: "WH-RYD-01", ProductName: "سماد مركب NPK ذوبان سريع 20-20-20", QuantityOnHand: 100, QuantityReserved: 15, QuantityAvailable: 85 },
    { InventoryId: 2, WarehouseId: "WH-RYD-01", ProductName: "مضاد حيوي تايلوزين 20% للحقن", QuantityOnHand: 18, QuantityReserved: 3, QuantityAvailable: 15 },
    { InventoryId: 3, WarehouseId: "WH-JED-02", ProductName: "سماد مركب NPK ذوبان سريع 20-20-20", QuantityOnHand: 60, QuantityReserved: 0, QuantityAvailable: 60 },
    { InventoryId: 4, WarehouseId: "WH-JED-02", ProductName: "بذور طماطم هجين F1 مقاومة للأمراض", QuantityOnHand: 75, QuantityReserved: 5, QuantityAvailable: 70 }
  ],

  // Module 5: Customer Management (CRM)
  customers: [
    { 
      CustomerId: "c1", 
      Name: "مزرعة الراجحي للتنمية الزراعية", 
      CustomerCode: "CUST-0091", 
      Email: "contact@alrajhifarms.com", 
      Phone: "+966505051234", 
      Status: 1, 
      PreferredLanguage: "ar", 
      PreferredCurrency: "SAR", 
      Address: "منطقة حائل، مخرج 9",
      LoyaltyPoints: 1250,
      LoyaltyTier: "Platinum",
      LifecycleStage: "Active",
      Segment: "VIP",
      TotalOrders: 42,
      TotalSpent: 184500,
      LastActiveDate: "2026-06-14",
      FavoriteCategory: "أسمدة ومحسنات"
    },
    { 
      CustomerId: "c2", 
      Name: "الجمعية التعاونية الزراعية بعنيزة", 
      CustomerCode: "CUST-0092", 
      Email: "coop@unaizah-agri.org", 
      Phone: "+966163645566", 
      Status: 1, 
      PreferredCurrency: "SAR", 
      PreferredLanguage: "ar", 
      Address: "القصيم، عنيزة، الطريق العام",
      LoyaltyPoints: 840,
      LoyaltyTier: "Gold",
      LifecycleStage: "Active",
      Segment: "VIP",
      TotalOrders: 28,
      TotalSpent: 96200,
      LastActiveDate: "2026-06-12",
      FavoriteCategory: "أسمدة ومحسنات"
    },
    { 
      CustomerId: "c3", 
      Name: "عيادات الفارس البيطرية الكبرى", 
      CustomerCode: "CUST-0093", 
      Email: "info@alfaris-vet.com", 
      Phone: "+966114568899", 
      Status: 1, 
      PreferredCurrency: "SAR", 
      PreferredLanguage: "en", 
      Address: "الرياض، حي السلي، تقاطع المستودعات",
      LoyaltyPoints: 320,
      LoyaltyTier: "Silver",
      LifecycleStage: "Onboarding",
      Segment: "Regular",
      TotalOrders: 12,
      TotalSpent: 34500,
      LastActiveDate: "2026-06-13",
      FavoriteCategory: "أدوية بيطرية"
    },
    { 
      CustomerId: "c4", 
      Name: "فارس الدوسري (مربي مواشي)", 
      CustomerCode: "CUST-0094", 
      Email: "fares@outlook.com", 
      Phone: "+966544556677", 
      Status: 0, 
      PreferredCurrency: "SAR", 
      PreferredLanguage: "ar", 
      Address: "منطقة الدوادمي، حظيرة الدوسري",
      LoyaltyPoints: 45,
      LoyaltyTier: "Bronze",
      LifecycleStage: "Churn-risk",
      Segment: "Occasional",
      TotalOrders: 3,
      TotalSpent: 4200,
      LastActiveDate: "2026-05-18",
      FavoriteCategory: "معدات ومستشعرات"
    }
  ],

  // Module 7: Orders
  orders: [
    { OrderId: "1001", CustomerName: "مزرعة الراجحي للتنمية الزراعية", TotalAmount: 8500.00, Status: 2, OrderDate: "2026-06-12" }, // Processing
    { OrderId: "1002", CustomerName: "الجمعية التعاونية الزراعية بعنيزة", TotalAmount: 14200.00, Status: 4, OrderDate: "2026-06-11" }, // Delivered
    { OrderId: "1003", CustomerName: "عيادات الفارس البيطرية الكبرى", TotalAmount: 3450.00, Status: 1, OrderDate: "2026-06-13" }, // Pending
    { OrderId: "1004", CustomerName: "خالد سعيد القحطاني (مربي مواشي)", TotalAmount: 1120.00, Status: 5, OrderDate: "2026-06-10" } // Cancelled
  ],

  // Module 11: Accounting ERP
  accountingAccounts: [
    { AccountId: "acc-101", AccountCode: "110101", AccountName: "صندوق النقدية الرئيسي", AccountType: 1 }, // Asset
    { AccountId: "acc-102", AccountCode: "110102", AccountName: "بنك الراجحي - الحساب الجاري", AccountType: 1 }, // Asset
    { AccountId: "acc-103", AccountCode: "110103", AccountName: "حساب مخزون البضائع (المنتجات)", AccountType: 1 }, // Asset
    { AccountId: "acc-201", AccountCode: "210101", AccountName: "حساب الموردين الدائنين", AccountType: 2 }, // Liability
    { AccountId: "acc-301", AccountCode: "310101", AccountName: "رأس المال المدفوع", AccountType: 3 }, // Equity
    { AccountId: "acc-401", AccountCode: "410101", AccountName: "إيرادات مبيعات الأسمدة الزراعية", AccountType: 4 }, // Revenue
    { AccountId: "acc-402", AccountCode: "410102", AccountName: "إيرادات مبيعات اللقاحات البيطرية", AccountType: 4 }, // Revenue
    { AccountId: "acc-501", AccountCode: "510101", AccountName: "تكلفة البضاعة المباعة", AccountType: 5 }, // Expense
    { AccountId: "acc-502", AccountCode: "510102", AccountName: "مصاريف الشحن واللوجستيات", AccountType: 5 } // Expense
  ],

  recentJournalEntries: [
    { JournalEntryId: "je-01", EntryNumber: "JV-2026-009", EntryDate: "2026-06-13", Description: "إثبات مبيعات أسمدة زراعية نقدية للمستودع", Status: 2 },
    { JournalEntryId: "je-02", EntryNumber: "JV-2026-010", EntryDate: "2026-06-13", Description: "تسوية عهدة أدوية بيطرية تالفة", Status: 1 }
  ],

  // Phase 4 additions: Sales Management
  quotations: [
    { QuotationId: "q-001", CustomerName: "مزرعة الراجحي للتنمية الزراعية", TotalAmount: 5200.00, Status: 3, Date: "2026-06-12", Items: [{ ProductName: "سماد مركب NPK ذوبان سريع 20-20-20", Quantity: 40, UnitPrice: 120.00, TaxRate: 0.15, CostPrice: 85.00 }] },
    { QuotationId: "q-002", CustomerName: "الجمعية التعاونية الزراعية بعنيزة", TotalAmount: 12500.00, Status: 2, Date: "2026-06-13", Items: [{ ProductName: "بذور طماطم هجين F1 مقاومة للأمراض", Quantity: 40, UnitPrice: 295.00, TaxRate: 0.15, CostPrice: 210.00 }] },
    { QuotationId: "q-003", CustomerName: "عيادات الفارس البيطرية الكبرى", TotalAmount: 1950.00, Status: 1, Date: "2026-06-14", Items: [{ ProductName: "مضاد حيوي تايلوزين 20% للحقن", Quantity: 30, UnitPrice: 65.00, TaxRate: 0.15, CostPrice: 42.00 }] }
  ],

  salesOrders: [
    { SalesOrderId: "so-1001", QuotationId: "q-001", CustomerName: "مزرعة الراجحي للتنمية الزراعية", TotalAmount: 5200.00, Status: 4, Date: "2026-06-12", Items: [{ ProductName: "سماد مركب NPK ذوبان سريع 20-20-20", Quantity: 40, UnitPrice: 120.00, TaxRate: 0.15, CostPrice: 85.00 }] },
    { SalesOrderId: "so-1002", QuotationId: "", CustomerName: "الجمعية التعاونية الزراعية بعنيزة", TotalAmount: 14200.00, Status: 2, Date: "2026-06-11", Items: [{ ProductName: "بذور طماطم هجين F1 مقاومة للأمراض", Quantity: 45, UnitPrice: 295.00, TaxRate: 0.15, CostPrice: 210.00 }] },
    { SalesOrderId: "so-1003", QuotationId: "", CustomerName: "عيادات الفارس البيطرية الكبرى", TotalAmount: 3450.00, Status: 1, Date: "2026-06-13", Items: [{ ProductName: "مضاد حيوي تايلوزين 20% للحقن", Quantity: 50, UnitPrice: 65.00, TaxRate: 0.15, CostPrice: 42.00 }] }
  ],

  invoices: [
    { InvoiceId: "inv-2026-001", SalesOrderId: "so-1001", CustomerName: "مزرعة الراجحي للتنمية الزراعية", TotalAmount: 5980.00, TaxAmount: 780.00, PaidAmount: 5980.00, Status: 3, Date: "2026-06-12", DueDate: "2026-07-12", Items: [{ ProductName: "سماد مركب NPK ذوبان سريع 20-20-20", Quantity: 40, UnitPrice: 120.00, TaxRate: 0.15, CostPrice: 85.00 }] },
    { InvoiceId: "inv-2026-002", SalesOrderId: "so-1002", CustomerName: "الجمعية التعاونية الزراعية بعنيزة", TotalAmount: 16330.00, TaxAmount: 2130.00, PaidAmount: 0.00, Status: 1, Date: "2026-06-11", DueDate: "2026-07-11", Items: [{ ProductName: "بذور طماطم هجين F1 مقاومة للأمراض", Quantity: 45, UnitPrice: 295.00, TaxRate: 0.15, CostPrice: 210.00 }] }
  ],

  salesReturns: [
    { ReturnId: "ret-001", InvoiceId: "inv-2026-001", CustomerName: "مزرعة الراجحي للتنمية الزراعية", ReturnAmount: 598.00, Status: 3, Date: "2026-06-13", Items: [{ ProductName: "سماد مركب NPK ذوبان سريع 20-20-20", Quantity: 4, UnitPrice: 120.00, TaxRate: 0.15, CostPrice: 85.00 }] }
  ],

  // Phase 4 additions: Purchase Management
  purchaseRequests: [
    { PurchaseRequestId: "pr-001", RequesterName: "المهندس طارق الحسين", ProductName: "سماد مركب NPK ذوبان سريع 20-20-20", Quantity: 100, Status: 3, Date: "2026-06-10" },
    { PurchaseRequestId: "pr-002", RequesterName: "الدكتور محمد الفارس", ProductName: "مضاد حيوي تايلوزين 20% للحقن", Quantity: 150, Status: 2, Date: "2026-06-13" }
  ],

  purchaseOrders: [
    { PurchaseOrderId: "po-5001", SupplierName: "مصانع الدلتا للأسمدة والمحسنات الكيماوية", TotalAmount: 8500.00, Status: 4, Date: "2026-06-10", Items: [{ ProductName: "سماد مركب NPK ذوبان سريع 20-20-20", Quantity: 100, PurchasePrice: 85.00, TaxRate: 0.15 }] },
    { PurchaseOrderId: "po-5002", SupplierName: "سعودي جلوبال للأدوية واللقاحات البيطرية", TotalAmount: 6300.00, Status: 3, Date: "2026-06-13", Items: [{ ProductName: "مضاد حيوي تايلوزين 20% للحقن", Quantity: 150, PurchasePrice: 42.00, TaxRate: 0.15 }] }
  ],

  goodsReceiving: [
    { ReceivingId: "gr-001", PurchaseOrderId: "po-5001", SupplierName: "مصانع الدلتا للأسمدة والمحسنات الكيماوية", ReceivedDate: "2026-06-12", Status: 3, Items: [{ ProductName: "سماد مركب NPK ذوبان سريع 20-20-20", QuantityReceived: 100, Status: "Good" }] }
  ],

  vendorBills: [
    { BillId: "bil-8001", PurchaseOrderId: "po-5001", SupplierName: "مصانع الدلتا للأسمدة والمحسنات الكيماوية", TotalAmount: 9775.00, TaxAmount: 1275.00, PaidAmount: 9775.00, Status: 2, Date: "2026-06-12", DueDate: "2026-07-12" },
    { BillId: "bil-8002", PurchaseOrderId: "po-5002", SupplierName: "سعودي جلوبال للأدوية واللقاحات البيطرية", TotalAmount: 7245.00, TaxAmount: 945.00, PaidAmount: 0.00, Status: 1, Date: "2026-06-13", DueDate: "2026-07-13" }
  ],

  supplierPayments: [
    { PaymentId: "sp-9001", BillId: "bil-8001", SupplierName: "مصانع الدلتا للأسمدة والمحسنات الكيماوية", Amount: 9775.00, PaymentMethod: "Bank", PaymentDate: "2026-06-13" }
  ],
  purchaseReturns: [
    { ReturnId: "prt-001", BillId: "bil-8001", SupplierName: "مصانع الدلتا للأسمدة والمحسنات الكيماوية", ReturnAmount: 1200.00, TaxAmount: 180.00, Status: 3, Date: "2026-06-13", Items: [{ ProductName: "سماد مركب NPK ذوبان سريع 20-20-20", Quantity: 10, PurchasePrice: 120.00 }] }
  ],

  // Phase 4 additions: Cash Flow & Payments
  cashTransactions: [
    { TransactionId: "tx-cash-001", Type: "Inflow", Amount: 5980.00, Description: "مبيعات نقدية فاتورة inv-2026-001", Date: "2026-06-12", CashBoxName: "الخزينة الرئيسية - فرع الرياض" },
    { TransactionId: "tx-cash-002", Type: "Outflow", Amount: 350.00, Description: "مصاريف نثرية وقود لسيارة التوزيع", Date: "2026-06-13", CashBoxName: "عهدة المندوب طارق" }
  ],

  bankTransactions: [
    { TransactionId: "tx-bank-001", Type: "Withdrawal", Amount: 9775.00, BankName: "بنك الراجحي", AccountNumber: "SA8020000001234567890", Date: "2026-06-13", Status: "Cleared" }
  ],

  walletBalances: [
    { WalletId: "w-cust-1", OwnerId: "c1", OwnerName: "مزرعة الراجحي للتنمية الزراعية", Balance: 1250.00 },
    { WalletId: "w-store-1", OwnerId: "a2b3c4d5-e6f7-1234-5678-9abcdef01234", OwnerName: "مؤسسة الرياض الزراعية", Balance: 24500.00 }
  ],

  // Phase 4 additions: Logistics Financial Tracking
  shipments: [
    { ShipmentId: "ship-001", OrderId: "so-1001", DriverName: "خالد الحربي", Cost: 150.00, DeliveryCharges: 250.00, Status: 3, Profit: 100.00 },
    { ShipmentId: "ship-002", OrderId: "so-1002", DriverName: "سعيد القحطاني", Cost: 200.00, DeliveryCharges: 350.00, Status: 2, Profit: 150.00 }
  ],

  // Phase 4 additions: Discounts & Promotions
  promotions: [
    { PromoId: "pr-1", Code: "HARVEST20", Type: "Percentage", Value: 20, StartDate: "2026-06-01", EndDate: "2026-06-30", Status: 1, UsageCount: 45 },
    { PromoId: "pr-2", Code: "NPKDISC10", Type: "Fixed", Value: 50, StartDate: "2026-06-10", EndDate: "2026-07-10", Status: 1, UsageCount: 12 },
    { PromoId: "pr-3", Code: "VETFREE", Type: "Percentage", Value: 100, StartDate: "2026-05-01", EndDate: "2026-05-31", Status: 0, UsageCount: 89 }
  ],

  // Module 19: Task & Project Management
  tasks: [
    { TaskId: "t1", Title: "حملة رش ومكافحة آفات نخيل القصيم", ProjectName: "مكافحة الآفات 2026", AssignedTo: "م. محمد الغامدي", Status: 2 }, // In Progress
    { TaskId: "t2", Title: "توزيع لقاح الحمى القلاعية للماشية - الرياض", ProjectName: "الوقاية البيطرية", AssignedTo: "د. طارق الحسين", Status: 1 }, // Pending
    { TaskId: "t3", Title: "تثبيت حساسات رطوبة التربة بمزارع الجوف", ProjectName: "الزراعة الذكية IoT", AssignedTo: "م. ضياء الحمادي", Status: 3 } // Completed
  ],

  // Notification Mock
  notifications: [
    { id: 1, type: "warning", message: "تنبيه انخفاض مخزون مضاد حيوي تايلوزين 20% (المتبقي: 18 عبوة فقط)", read: false, time: "منذ 5 دقائق" },
    { id: 2, type: "success", message: "تم إصدار فاتورة المبيعات للمشترك: مزرعة الراجحي بقيمة 8,500.00 ريال", read: false, time: "منذ 15 دقيقة" },
    { id: 3, type: "info", message: "جدول مهام اليوم: 3 مراجعات بيطرية مجدولة لمزارع الرياض", read: true, time: "منذ ساعتين" }
  ],

  // Central Dashboard Analytics KPIs (For charts and summary metrics)
  dashboardKPIs: {
    totalSales: 1245800.00,
    totalSalesChange: 12.5, // 12.5% increase
    activeOrders: 142,
    activeOrdersChange: 8.3,
    activeFarmers: 890,
    activeFarmersChange: 15.2,
    inventoryAlertsCount: 12,
    totalStores: 24,
    charts: {
      salesGrowth: {
        labels: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"],
        sales: [85000, 92000, 115000, 102000, 128000, 142500],
        purchases: [55000, 62000, 80000, 71000, 85000, 94000]
      },
      categoryDistribution: {
        labels: ["أسمدة ومحسنات", "أدوية بيطرية", "بذور وتقاوي", "معدات ومستشعرات"],
        data: [45, 30, 15, 10]
      }
    }
  },

  // Phase 5 Additions: AI Center engine forecasts & anomalies
  aiCenter: {
    demandForecast: [
      { Month: "يناير", Actual: 85000, Forecast: 82000 },
      { Month: "فبراير", Actual: 92000, Forecast: 90000 },
      { Month: "مارس", Actual: 115000, Forecast: 110000 },
      { Month: "أبريل", Actual: 102000, Forecast: 105000 },
      { Month: "مايو", Actual: 128000, Forecast: 120000 },
      { Month: "يونيو", Actual: 142500, Forecast: 135000 },
      { Month: "يوليو", Actual: null, Forecast: 155000 },
      { Month: "أغسطس", Actual: null, Forecast: 168000 }
    ],
    inventoryPredictions: [
      { ProductId: "p1010101-1111-2222-3333-444444444444", Name: "سماد مركب NPK ذوبان سريع 20-20-20", DaysToStockout: 28, SafetyStock: 50, SmartReorderQty: 200, Priority: "Medium" },
      { ProductId: "p1010102-1111-2222-3333-444444444445", Name: "مضاد حيوي تايلوزين 20% للحقن", DaysToStockout: 6, SafetyStock: 25, SmartReorderQty: 100, Priority: "Critical" },
      { ProductId: "p1010103-1111-2222-3333-444444444446", Name: "بذور طماطم هجين F1 مقاومة للأمراض", DaysToStockout: 74, SafetyStock: 15, SmartReorderQty: 50, Priority: "Low" }
    ],
    anomalies: [
      { id: "anom-01", Type: "Price Fluctuation", Date: "2026-06-13", Severity: "High", Message: "تذبذب حاد في سعر شراء تايلوزين 20% من المورد سعودي جلوبال (زيادة 32% عن المتوسط العام)" },
      { id: "anom-02", Type: "Sales Drop", Date: "2026-06-14", Severity: "Medium", Message: "انخفاض مفاجئ بمعدل 45% في مبيعات فرع الرياض للبذور الهجينة خلال الـ 48 ساعة الماضية" }
    ]
  },

  // Phase 5 Additions: Communication Unified Inbox (Meta APIs)
  communicationThreads: [
    {
      ThreadId: "th-01",
      Platform: "WhatsApp",
      SenderName: "أبو فهد (مزرعة الوفاء)",
      SenderPhone: "+966505112233",
      LastMessage: "السلام عليكم، هل يتوفر لديكم سماد سوبر فوسفات حاليا؟ وكم السعر لـ 50 كيس؟",
      Time: "10:24 AM",
      Unread: true,
      Messages: [
        { Direction: "in", Content: "السلام عليكم، هل يتوفر لديكم سماد سوبر فوسفات حاليا؟ وكم السعر لـ 50 كيس؟", Time: "10:24 AM" }
      ]
    },
    {
      ThreadId: "th-02",
      Platform: "Messenger",
      SenderName: "سلمان الدوسري",
      SenderPhone: "salman.d",
      LastMessage: "شكراً لكم، تم استلام شحنة اللقاحات البيطرية اليوم في المزرعة بحالة ممتازة.",
      Time: "أمس",
      Unread: false,
      Messages: [
        { Direction: "in", Content: "مرحبا، أود الاستفسار عن موعد وصول سيارة التوصيل الخاصة بالطلب رقم 1002.", Time: "أمس 04:12 PM" },
        { Direction: "out", Content: "أهلاً بك سلمان، سيارة التوصيل في الطريق إليك الآن وسيتصل بك السائق خلال ساعة.", Time: "أمس 04:15 PM" },
        { Direction: "in", Content: "شكراً لكم، تم استلام شحنة اللقاحات البيطرية اليوم في المزرعة بحالة ممتازة.", Time: "أمس 05:30 PM" }
      ]
    },
    {
      ThreadId: "th-03",
      Platform: "Instagram",
      SenderName: "GreenHouse_sa",
      SenderPhone: "greenhouse.sa",
      LastMessage: "كم تكلفة مستشعر الرطوبة الذكي واصل إلى القصيم؟",
      Time: "منذ يومين",
      Unread: false,
      Messages: [
        { Direction: "in", Content: "كم تكلفة مستشعر الرطوبة الذكي واصل إلى القصيم؟", Time: "منذ يومين" }
      ]
    }
  ],

  // Phase 5 Additions: Notification Rule Engine & Channels log
  notificationRules: [
    { RuleId: "rule-1", Event: "Low Stock Alert", Trigger: "Stock < MinLevel", Channels: ["Email", "SMS", "Push"], Active: true },
    { RuleId: "rule-2", Event: "Invoice Generated", Trigger: "New Invoice", Channels: ["SMS", "WhatsApp"], Active: true },
    { RuleId: "rule-3", Event: "Delivery Delayed", Trigger: "Failed Shipment", Channels: ["Push"], Active: false }
  ],

  notificationLogs: [
    { LogId: "nlog-01", Event: "انخفاض المخزون", Channel: "SMS", Target: "+966505051234", Message: "تنبيه: مخزون تايلوزين 20% وصل للحد الحرج 18 عبوة. يرجى إعادة الطلب.", Date: "2026-06-14 18:00", Status: "Delivered" },
    { LogId: "nlog-02", Event: "توليد فاتورة", Channel: "Email", Target: "contact@alrajhifarms.com", Message: "تم إصدار الفاتورة الضريبية رقم inv-2026-001 بقيمة 5,980 ريال لمزرعة الراجحي.", Date: "2026-06-12 10:15", Status: "Sent" }
  ],

  // Phase 6 Additions: API Management Center
  apiApps: [
    { AppId: "app-01", Name: "نظام مبيعات الحقل المتنقل (FieldSales)", ClientId: "cli_field_sales_9988", Status: "Active", Scope: "read_products write_orders", CreatedAt: "2026-05-10" },
    { AppId: "app-02", Name: "بوابة الموردين الذكية (SupplierPortal)", ClientId: "cli_supplier_portal_4411", Status: "Active", Scope: "read_inventory read_purchases", CreatedAt: "2026-06-01" },
    { AppId: "app-03", Name: "تحليلات المزرعة الخارجية (FarmAnalytics)", ClientId: "cli_farm_analytics_5533", Status: "Suspended", Scope: "read_all", CreatedAt: "2026-04-15" }
  ],

  apiKeys: [
    { KeyId: "key-01", AppId: "app-01", KeyValue: "ak_live_51Mzk2M0g0MmI1M...", Description: "مفتاح الربط الرئيسي لتطبيق الجوال", Status: "Active", ExpiresAt: "2027-05-10" },
    { KeyId: "key-02", AppId: "app-02", KeyValue: "ak_live_73Ndk4H2Kj08P...", Description: "مفتاح بوابة توريد الأسمدة الهولندية", Status: "Active", ExpiresAt: "2027-06-01" }
  ],

  apiWebhooks: [
    { WebhookId: "wh-01", Event: "order.created", PayloadUrl: "https://api.field-sales.corp/webhooks/order-created", Status: "Active", Secret: "whsec_abcd123445" },
    { WebhookId: "wh-02", Event: "inventory.lowStock", PayloadUrl: "https://supplier-portal.com/hooks/stockout", Status: "Inactive", Secret: "whsec_xyz987654" }
  ],

  apiLogs: [
    { LogId: "apilog-01", Method: "POST", Path: "/api/v1/orders", StatusCode: 201, ClientIp: "192.168.1.102", Timestamp: "10:35 AM", LatencyMs: 42 },
    { LogId: "apilog-02", Method: "GET", Path: "/api/v1/products", StatusCode: 200, ClientIp: "185.20.10.4", Timestamp: "10:34 AM", LatencyMs: 12 },
    { LogId: "apilog-03", Method: "GET", Path: "/api/v1/inventory", StatusCode: 429, ClientIp: "185.20.10.4", Timestamp: "10:32 AM", LatencyMs: 8 } // rate limit breach
  ],

  // Phase 6 Additions: Security Center Advanced Extension
  securitySettings: {
    mfaEnabled: true,
    trustedDevicesCount: 8,
    passwordPolicy: { minLength: 8, requireUppercase: true, requireLowercase: true, requireNumbers: true, requireSpecial: true },
    threatDetection: [
      { id: "threat-01", Severity: "High", SourceIp: "185.220.101.44", Location: "Russia (Proxy)", Event: "Brute Force Attack Attempt", Date: "2026-06-15 02:40", Status: "Blocked" },
      { id: "threat-02", Severity: "Medium", SourceIp: "192.168.1.199", Location: "Internal Wifi", Event: "Unauthorized API Scan", Date: "2026-06-14 23:12", Status: "Flagged" }
    ],
    loginAttempts: [
      { id: "att-01", Username: "dhiaa@agriculture.corp", IPAddress: "192.168.1.55", Status: "Success", Timestamp: "2026-06-15 08:12" },
      { id: "att-02", Username: "sarah@agriculture.corp", IPAddress: "192.168.1.200", Status: "Failed (Wrong Password)", Timestamp: "2026-06-15 07:15" },
      { id: "att-03", Username: "attacker@gmail.com", IPAddress: "185.220.101.44", Status: "Blocked (MFA Failure)", Timestamp: "2026-06-15 02:40" }
    ]
  },

  // Phase 6 Additions: SQL Server Center
  sqlServerMetrics: {
    healthStatus: "Healthy",
    uptime: "28d 4h 12m",
    dbSizeGB: 142.6,
    logSizeGB: 28.4,
    activeConnections: 64,
    slowQueries: [
      { QueryId: "q-slow-01", QueryText: "SELECT * FROM INVENTORYTRANSACTIONS WHERE ProductId = @p1 ORDER BY CreatedAt DESC", ExecutionTimeMs: 1450, AffectedRows: 240000 },
      { QueryId: "q-slow-02", QueryText: "SELECT USERS.Email, ROLEPERMISSIONS.PermissionId FROM USERS INNER JOIN ROLEPERMISSIONS ON USERS.RoleId = ROLEPERMISSIONS.RoleId", ExecutionTimeMs: 980, AffectedRows: 800 }
    ],
    indexPerformance: [
      { TableName: "INVENTORYTRANSACTIONS", IndexName: "IX_InventoryTransactions_ProductId", FragmentationPct: 34.2, ActionNeeded: "Reorganize" },
      { TableName: "SALESORDERS", IndexName: "PK_SalesOrders", FragmentationPct: 2.1, ActionNeeded: "None" }
    ],
    deadlocksDetected: 1
  },

  // Phase 6 Additions: Backup & Recovery Center
  backupHistory: [
    { BackupId: "bak-01", Type: "Full", Source: "Database (AgriVetDB)", Target: "AWS S3 Cloud", SizeMB: 1240, Date: "2026-06-14 02:00", Status: "Validated", Code: "FBK-20260614" },
    { BackupId: "bak-02", Type: "Incremental", Source: "Database (AgriVetDB)", Target: "AWS S3 Cloud", SizeMB: 185, Date: "2026-06-15 02:00", Status: "Validated", Code: "IBK-20260615" },
    { BackupId: "bak-03", Type: "File Storage", Source: "Invoice Receipts PDF", Target: "Local SAN Server", SizeMB: 480, Date: "2026-06-13 18:30", Status: "Validated", Code: "FLB-20260613" }
  ],

  // Phase 6 Additions: PWA Management Center
  pwaStats: {
    offlineCachedFiles: 142,
    serviceWorkerStatus: "Running",
    installState: "Installed",
    backgroundSyncQueue: [
      { SyncId: "sync-01", Module: "Sales Order", Payload: "Order for c1 - SAR 8,500.00", Status: "Synced", Date: "2026-06-15 10:15" },
      { SyncId: "sync-02", Module: "Veterinary Check", Payload: "Stall 4 clinical report", Status: "Synced", Date: "2026-06-14 15:40" }
    ]
  }
};
