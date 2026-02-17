import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
    .use(initReactI18next)
i18n
    .use(initReactI18next)
    .init({
        resources: {
            en: {
                translation: {
                    "nav": {
                        "home": "Home",
                        "products": "Products",
                        "about": "About",
                        "contact": "Contact",
                        "wishlist": "Wishlist",
                        "login": "Sign In",
                        "register": "Sign Up",
                        "logout": "Logout",
                        "profile": "Profile"
                    },
                    "hero": {
                        "title": "Elite Digital Experiences",
                        "subtitle": "Discover the pinnacle of premium digital products and hardware.",
                        "cta": "Explore Collection"
                    },
                    "common": {
                        "addToCart": "Add to Cart",
                        "outOfStock": "Out of Stock",
                        "search": "Search products...",
                        "featured": "Featured Products",
                        "latest": "Latest Arrivals",
                        "stock": "in stock",
                        "viewDetails": "View Details",
                        "addAllToCart": "Add All to Cart",
                        "currency": "EGP"
                    },
                    "auth": {
                        "welcomeBack": "Welcome Back",
                        "createAccount": "Create Account",
                        "email": "Email",
                        "password": "Password",
                        "name": "Full Name",
                        "forgotPassword": "Forgot Password?",
                        "alreadyHaveAccount": "Already have an account?",
                        "dontHaveAccount": "Don't have an account?",
                        "signingIn": "Signing In...",
                        "creatingAccount": "Creating Account...",
                        "loginSubtitle": "Enter your credentials to access your premium account.",
                        "orContinue": "Or continue with"
                    },
                    "about": {
                        "story": "Our Story",
                        "storyDesc": "Founded at the intersection of luxury and technology, LuxeMarket was born to provide the most discerning individuals with the finest digital tools on the planet.",
                        "mission": "Our Mission",
                        "missionDesc": "To redefine the digital lifestyle through curation and excellence.",
                        "quality": "Our Quality",
                        "qualityDesc": "Every product undergoes rigorous testing for performance and durability.",
                        "community": "Our Community",
                        "communityDesc": "A global network of innovators and enthusiasts committed to the best.",
                        "joinTitle": "Join the Innovation",
                        "joinDesc": "Stay ahead of the curve with our exclusive insights and upcoming product drops."
                    },
                    "contact": {
                        "title": "Contact Us",
                        "subtitle": "Get in touch with our elite support team for any inquiries.",
                        "name": "Your Name",
                        "email": "Email Address",
                        "message": "Your Message",
                        "send": "Send Message",
                        "info": "Contact Information"
                    },
                    "product": {
                        "specifications": "Technical Specifications",
                        "delivery": "Free Delivery",
                        "warranty": "2 Year Warranty",
                        "returns": "Free Returns",
                        "notFound": "Product not found",
                        "back": "Back"
                    },
                    "cart": {
                        "title": "Your Bag",
                        "empty": "Your bag is empty",
                        "emptyDesc": "Looks like you haven't added anything to your bag yet.",
                        "startShopping": "Start Shopping",
                        "subtotal": "Subtotal",
                        "shipping": "Shipping",
                        "total": "Total",
                        "checkout": "Checkout",
                        "processing": "Processing...",
                        "success": "Payment Successful",
                        "successDesc": "Your order has been placed successfully. You will receive a confirmation email shortly.",
                        "items": "items",
                        "free": "Free",
                        "emptyBag": "Empty Bag"
                    }
                }
            },
            ar: {
                translation: {
                    "nav": {
                        "home": "الرئيسية",
                        "products": "المنتجات",
                        "about": "من نحن",
                        "contact": "اتصل بنا",
                        "wishlist": "المفضلة",
                        "login": "تسجيل الدخول",
                        "register": "إنشاء حساب",
                        "logout": "خروج",
                        "profile": "الملف الشخصي"
                    },
                    "hero": {
                        "title": "تجارب رقمية نُخبوية",
                        "subtitle": "اكتشف قمة المنتجات الرقمية والأجهزة الفاخرة.",
                        "cta": "استكشف المجموعة"
                    },
                    "common": {
                        "addToCart": "إضافة للسلة",
                        "outOfStock": "غير متوفر",
                        "search": "ابحث عن منتجات...",
                        "featured": "المنتجات المميزة",
                        "latest": "أحدث الواصلات",
                        "stock": "متوفر",
                        "viewDetails": "عرض التفاصيل",
                        "addAllToCart": "إضافة الكل للسلة",
                        "currency": "ج.م"
                    },
                    "auth": {
                        "welcomeBack": "مرحباً بعودتك",
                        "createAccount": "إنشاء حساب جديد",
                        "email": "البريد الإلكتروني",
                        "password": "كلمة المرور",
                        "name": "الاسم الكامل",
                        "forgotPassword": "نسيت كلمة المرور؟",
                        "alreadyHaveAccount": "لديك حساب بالفعل؟",
                        "dontHaveAccount": "ليس لديك حساب؟",
                        "signingIn": "جاري الدخول...",
                        "creatingAccount": "جاري إنشاء الحساب...",
                        "loginSubtitle": "أدخل بياناتك للوصول إلى حسابك المميز.",
                        "orContinue": "أو استمر باستخدام"
                    },
                    "about": {
                        "story": "قصتنا",
                        "storyDesc": "تأسست لوكس ماركت في نقطة التقاء الفخامة والتكنولوجيا، لتزويد الأفراد الأكثر تميزاً بأرقى الأدوات الرقمية على وجه الأرض.",
                        "mission": "مهمتنا",
                        "missionDesc": "إعادة تعريف نمط الحياة الرقمي من خلال التقييم والتميز.",
                        "quality": "جودتنا",
                        "qualityDesc": "يخضع كل منتج لاختبارات صارمة لضمان الأداء والمتانة.",
                        "community": "مجتمعنا",
                        "communityDesc": "شبكة عالمية من المبتكرين والمتحمسين الملتزمين بالأفضل.",
                        "joinTitle": "انضم إلى الابتكار",
                        "joinDesc": "ابقَ في المقدمة من خلال رؤيتنا الحصرية وإصدارات المنتجات القادمة."
                    },
                    "contact": {
                        "title": "اتصل بنا",
                        "subtitle": "تواصل مع فريق الدعم النخبوي لدينا لأي استفسارات.",
                        "name": "اسمك",
                        "email": "البريد الإلكتروني",
                        "message": "رسالتك",
                        "send": "إرسال الرسالة",
                        "info": "معلومات الاتصال"
                    },
                    "product": {
                        "specifications": "المواصفات الفنية",
                        "delivery": "توصيل مجاني",
                        "warranty": "ضمان لمدة عامين",
                        "returns": "إرجاع مجاني",
                        "notFound": "المنتج غير موجود",
                        "back": "العودة"
                    },
                    "cart": {
                        "title": "حقيبة التسوق",
                        "empty": "حقيبتك فارغة",
                        "emptyDesc": "يبدو أنك لم تضف أي شيء إلى حقيبتك بعد.",
                        "startShopping": "ابدأ التسوق",
                        "subtotal": "المجموع الفرعي",
                        "shipping": "الشحن",
                        "total": "الإجمالي",
                        "checkout": "إتمام الشراء",
                        "processing": "جاري المعالجة...",
                        "success": "تم الدفع بنجاح",
                        "successDesc": "تم تقديم طلبك بنجاح. ستتلقى رسالة تأكيد بالبريد الإلكتروني قريباً.",
                        "items": "منتجات",
                        "free": "مجاني",
                        "emptyBag": "تفريغ الحقيبة"
                    }
                }
            }
        },
        lng: "en",
        fallbackLng: "en",
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
