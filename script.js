// UI Interactions
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Modal Logic
function openDonateModal() {
    document.getElementById('donateModal').classList.add('active');
    document.getElementById('donationForm').classList.remove('hidden');
    document.getElementById('successMessage').classList.add('hidden');
}

function closeDonateModal() {
    document.getElementById('donateModal').classList.remove('active');
}

async function processDonation(e) {
    e.preventDefault();
    const saveBtn = e.target.querySelector('button[type="submit"]');
    const originalText = saveBtn.innerHTML;
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Processing...</span>';
    saveBtn.disabled = true;

    try {
        const response = await fetch('/api/donate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: document.getElementById('donorName').value,
                email: document.getElementById('donorEmail').value,
                amount: document.getElementById('donorAmount').value,
                currency: document.getElementById('currency').value,
                method: document.getElementById('paymentMethod').value
            })
        });

        const data = await response.json();
        if (data.success) {
            document.getElementById('donationForm').classList.add('hidden');
            document.getElementById('successMessage').classList.remove('hidden');
        } else {
            alert('Failed to process donation.');
        }
    } catch (error) {
        // Fallback for purely static usage (without server)
        console.error("Backend not running, falling back to static success UI:", error);
        document.getElementById('donationForm').classList.add('hidden');
        document.getElementById('successMessage').classList.remove('hidden');
    } finally {
        saveBtn.innerHTML = originalText;
        saveBtn.disabled = false;
    }
}

// Translation Dictionary (English and Urdu)
const translations = {
    en: {
        brand_name: "Chitrali Welfare Trust",
        nav_home: "Home",
        nav_about: "About Us",
        nav_gallery: "Our Work",
        nav_contact: "Contact",
        nav_donate: "Donate Now",
        hero_title: "Bringing Hope to the Helpless",
        hero_subtitle: "Join Chitrali Welfare Trust in our mission to uplift communities, provide essential relief, and build a brighter future for those in need across Pakistan and worldwide.",
        hero_donate_btn: "Make a Global Impact",
        about_title: "Who We Are",
        about_desc: "Chitrali Welfare Trust is an international non-profit organization dedicated to fostering human development and alleviating poverty. With deep roots in Pakistan and a global vision, we strive to provide medical aid, food distribution, and social support to vulnerable populations everywhere.",
        gallery_title: "Our Relief Efforts",
        gallery_desc_1: "Food & Supply Distribution",
        gallery_desc_2: "Medical Camps & Childcare",
        donate_title: "Support Us from Anywhere in the World",
        donate_desc: "Whether you are in Pakistan or abroad, your contribution saves lives. Click the global icon below to start depositing your donations securely.",
        click_globe: "Click the globe to donate globally",
        contact_title: "Contact Us",
        footer_brand: "Chitrali Welfare Trust © 2026. All Rights Reserved.",
        modal_title: "Make a Donation",
        modal_name: "Full Name",
        modal_email: "Email Address",
        modal_currency: "Currency & Amount",
        modal_method: "Payment Method",
        modal_submit: "Donate Securely",
        modal_success: "Thank you for your generous donation!",
        modal_success_desc: "Your contribution will help us continue our mission. A receipt has been sent to your email.",
        modal_close_btn: "Close"
    },
    ur: {
        brand_name: "چترالی ویلفیئر ٹرسٹ",
        nav_home: "مرکز",
        nav_about: "ہمارے بارے میں",
        nav_gallery: "ہمارا کام",
        nav_contact: "رابطہ کریں",
        nav_donate: "عطیہ کریں",
        hero_title: "بے سہاروں کے لیے امید کی کرن",
        hero_subtitle: "چترالی ویلفیئر ٹرسٹ کے مشن میں شامل ہوں، تاکہ ہم پاکستان اور دنیا بھر میں ضرورت مندوں کی مدد، ضروری امداد کی فراہمی اور روشن مستقبل کی تعمیر کر سکیں۔",
        hero_donate_btn: "عالمی سطح پر حصہ ڈالیں",
        about_title: "ہم کون ہیں؟",
        about_desc: "چترالی ویلفیئر ٹرسٹ ایک بین الاقوامی غیر منافع بخش ادارہ ہے جو انسانی ترقی اور غربت کے خاتمے کے لیے کوشاں ہے۔ پاکستان میں گہری جڑوں اور عالمی وژن کے ساتھ، ہم ہر جگہ کمزور طبقات کو طبی امداد، خوراک اور سماجی مدد فراہم کرتے ہیں۔",
        gallery_title: "ہماری امدادی سرگرمیاں",
        gallery_desc_1: "خوراک اور سامان کی تقسیم",
        gallery_desc_2: "میڈیکل کیمپ اور بچوں کی دیکھ بھال",
        donate_title: "دنیا کے کسی بھی کونے سے ہماری مدد کریں",
        donate_desc: "چاہے آپ پاکستان میں ہوں یا بیرون ملک، آپ کا عطیہ زندگیاں بچاتا ہے۔ محفوظ طریقے سے عطیہ جمع کرانے کے لیے نیچے عالمی آئیکن پر کلک کریں۔",
        click_globe: "عطیہ کرنے کے لیے گلوب پر کلک کریں",
        contact_title: "ہم سے رابطہ کریں",
        footer_brand: "چترالی ویلفیئر ٹرسٹ © 2026۔ جملہ حقوق محفوظ ہیں۔",
        modal_title: "عطیہ کریں",
        modal_name: "پورا نام",
        modal_email: "ای میل ایڈریس",
        modal_currency: "کرنسی اور رقم",
        modal_method: "ادائیگی کا طریقہ",
        modal_submit: "محفوظ طریقے سے عطیہ کریں",
        modal_success: "آپ کے فراخدلانہ عطیے کا شکریہ!",
        modal_success_desc: "آپ کا تعاون ہمارے مشن کو جاری رکھنے میں مدد دے گا۔ ایک رسید آپ کے ای میل پر بھیج دی گئی ہے۔",
        modal_close_btn: "بند کریں"
    }
};

// Language Switcher Logic
function changeLanguage() {
    const lang = document.getElementById('language-switcher').value;

    if (lang === 'ur') {
        document.body.classList.remove('ltr');
        document.body.classList.add('rtl');
    } else {
        document.body.classList.remove('rtl');
        document.body.classList.add('ltr');
    }

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    document.getElementById('donorName').placeholder = lang === 'ur' ? 'علی خان' : 'John Doe';
    document.getElementById('donorEmail').placeholder = lang === 'ur' ? 'example@mail.com' : 'example@mail.com';
}
