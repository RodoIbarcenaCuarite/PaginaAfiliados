import sys
import os

# Add backend directory to path to import app modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy.orm import Session
from app.database import SessionLocal, engine, Base
from app.models import products, categories, content

def seed_data():
    db = SessionLocal()
    
    # Drop all tables and recreate to ensure schema updates are applied
    print("Resetting database...")
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    # 1. Categories
    print("Seeding Categories...")
    cats = [
        {"name": "Crypto Exchange", "slug": "crypto-exchange"},
        {"name": "Trading Platform", "slug": "trading-platform"},
        {"name": "Money Transfer", "slug": "money-transfer"},
    ]
    
    db_cats = {}
    for c in cats:
        new_cat = categories.Category(**c)
        db.add(new_cat)
        db.commit()
        db.refresh(new_cat)
        db_cats[c["slug"]] = new_cat

    # 2. Products
    print("Seeding Products...")
    prods = [
        {
            "name": "Coinbase",
            "slug": "coinbase",
            "category": "Crypto Exchange",
            "description_short": "Easiest place to buy and sell crypto.",
            "description_long": "Coinbase is one of the world's most trusted cryptocurrency exchanges. Founded in 2012, it has become the standard for new investors entering the crypto market. It offers a secure and user-friendly platform to buy, sell, and store digital assets like Bitcoin and Ethereum.",
            "pros": ["User friendly interface perfect for beginners", "High security standards (cold storage)", "Supports a wide variety of cryptocurrencies", "Coinbase Earn allows you to learn and earn crypto"],
            "cons": ["Fees can be higher than other pro exchanges", "Customer support response times can be slow", "Not available in all countries"],
            "features": {"mobile_app": True, "staking": True, "wallet": True, "recurring_buys": True},
            "rating": 4.5,
            "affiliate_url": "https://coinbase.com/join/placeholder",
            "program_name": "Coinbase Affiliate",
            "country_available": "100+ countries",
            "risk_disclaimer": "Cryptocurrency investments involve risk of loss.",
            "founded_year": 2012,
            "regulation": "Regulated in the US (FinCEN, NYDFS) and other jurisdictions.",
            "best_for": "Beginners and those prioritizing security.",
            "faqs": [
                {"question": "Is Coinbase safe?", "answer": "Yes, Coinbase is widely considered one of the safest exchanges, holding 98% of assets in cold storage."},
                {"question": "What are Coinbase fees?", "answer": "Fees vary but generally range from 0.5% to 4.5% depending on the payment method and platform version used."},
                {"question": "Does Coinbase report to the IRS?", "answer": "Yes, Coinbase reports to tax authorities for customers who meet specific transaction thresholds."}
            ],
            "competitors": [{"name": "eToro", "slug": "etoro"}]
        },
        {
            "name": "eToro",
            "slug": "etoro",
            "category": "Trading Platform",
            "description_short": "Social trading and multi-asset platform.",
            "description_long": "eToro is a leading multi-asset investment platform that empowers people to grow their knowledge and wealth as part of a global community of successful investors. It is famous for its CopyTrader feature, allowing users to copy the moves of top traders.",
            "pros": ["Innovative CopyTrader feature", "0% commission on stock trading", "User-friendly interface", "Access to stocks, crypto, and ETFs in one place"],
            "cons": ["Withdrawal fees apply", "Spreads can be wider than dedicated exchanges", "Inactivity fee after 12 months"],
            "features": {"copy_trading": True, "stocks": True, "crypto": True, "social_newsfeed": True},
            "rating": 4.2,
            "affiliate_url": "https://etoro.com/partners/placeholder",
            "program_name": "eToro Partners",
            "country_available": "140+ countries",
            "risk_disclaimer": "eToro is a multi-asset platform which offers both investing in stocks and cryptoassets, as well as trading CFDs.",
             "founded_year": 2007,
            "regulation": "Regulated by FCA (UK), ASIC (Australia), and CySEC (Cyprus).",
            "best_for": "Social trading and multi-asset diversification.",
            "faqs": [
                {"question": "Is eToro good for beginners?", "answer": "Yes, especially because of the CopyTrader feature which allows you to learn from others."},
                {"question": "Can I buy real crypto on eToro?", "answer": "Yes, you can buy and hold the underlying crypto assets on eToro."},
                 {"question": "Is eToro regulated?", "answer": "Yes, eToro is a highly regulated broker across multiple top-tier jurisdictions."}
            ],
             "competitors": [{"name": "Coinbase", "slug": "coinbase"}]
        },
        {
            "name": "Wise",
            "slug": "wise",
            "category": "Money Transfer",
            "description_short": "The cheap, fast way to send money abroad.",
            "description_long": "Wise (formerly TransferWise) is a global technology company building the best way to move money around the world. It provides the real exchange rate without hidden markups, making it significantly cheaper than traditional banks.",
            "pros": ["Real mid-market exchange rate", "Low and transparent fees", "Fast transfers (often instant)", "Multi-currency account options"],
            "cons": ["No cash pickup options", "Not a bank (though regulated like one)", "Limited advanced trading features"],
            "features": {"multi_currency_account": True, "debit_card": True, "business_account": True},
            "rating": 4.8,
            "affiliate_url": "https://wise.com/invite/placeholder",
            "program_name": "Wise Partners",
            "country_available": "160+ countries",
            "risk_disclaimer": "Exchange rates may vary slightly during transfer processing.",
            "founded_year": 2011,
            "regulation": "Regulated by the FCA (UK) and FinCEN (US) among others.",
            "best_for": "International money transfers and digital nomads.",
            "faqs": [
                {"question": "Is Wise a bank?", "answer": "No, Wise is an Electronic Money Institution, but it safeguards your money like a bank."},
                {"question": "How fast is Wise?", "answer": "Many transfers are instant, appearing in the recipient's bank account in seconds."},
                {"question": "Is Wise safe?", "answer": "Yes, Wise is a public company and is regulated in every country it operates in."}
            ],
             "competitors": []
        }
    ]

    prod_map = {}
    for p in prods:
        new_prod = products.Product(**p)
        db.add(new_prod)
        db.commit()
        db.refresh(new_prod)
        prod_map[p["name"]] = new_prod

    # 3. Comparisons
    print("Seeding Comparisons...")
    if "Coinbase" in prod_map and "eToro" in prod_map:
        comp = {
            "title": "Coinbase vs eToro",
            "slug": "coinbase-vs-etoro",
            "products_ids": [prod_map["Coinbase"].id, prod_map["eToro"].id],
            "comparison_table": {
                "fees": {"Coinbase": "Variable", "eToro": "Spreads"},
                "begginer_friendly": {"Coinbase": "High", "eToro": "Medium"}
            },
            "verdict": "Coinbase is better for pure crypto beginners, eToro is better for traders."
        }
        db.add(content.Comparison(**comp))

    # 4. Articles
    print("Seeding Articles...")
    article = {
        "title": "How to choose a crypto exchange in 2025",
        "slug": "how-to-choose-crypto-exchange-2025",
        "content": "Content of the guide goes here...",
        "article_type": "guide",
        "seo_title": "Best Crypto Exchange Guide 2025",
        "seo_description": "Learn how to pick the best exchange.",
        "author": "Admin"
    }
    db.add(content.Article(**article))

    db.commit()
    db.close()
    print("Seeding Complete!")

if __name__ == "__main__":
    seed_data()
