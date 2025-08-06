import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../Context/LanguageContext";
import bit from "../assets/bit.png";
import eth from "../assets/eth.png";
import AOS from "aos";
import "aos/dist/aos.css";

const NewsSection = () => {
    const { lang  } = useContext(LanguageContext);
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    const translations = {
        en: {
            title: "Latest News",
            readMore: "Read More",
            dir: "ltr",
            categories: {
                all: "All",
                bitcoin: "Bitcoin",
                ethereum: "Ethereum",
            },
            items: [
                {
                    id: "1",
                    title: "Bitcoin breaks new record",
                    summary: "Bitcoin price reached an all-time high today.",
                    img: bit,
                    category: "bitcoin",
                },
                {
                    id: "2",
                    title: "Ethereum upgrades launched",
                    summary: "The Ethereum network successfully completed a major update.",
                    img: eth,
                    category: "ethereum",
                },
            ],
        },
        fa: {
            title: "آخرین اخبار",
            readMore: "مطالعه بیشتر",
            dir: "rtl",
            categories: {
                all: "همه",
                bitcoin: "بیت‌کوین",
                ethereum: "اتریوم",
            },
            items: [
                {
                    id: "1",
                    title: "بیت‌کوین رکورد جدیدی زد",
                    summary: "قیمت بیت‌کوین امروز به بالاترین حد خود رسید.",
                    img: bit,
                    category: "bitcoin",
                },
                {
                    id: "2",
                    title: "به‌روزرسانی اتریوم انجام شد",
                    summary: "شبکه اتریوم با موفقیت یک به‌روزرسانی بزرگ را انجام داد.",
                    img: eth,
                    category: "ethereum",
                },
            ],
        },
    };

    const { title, readMore, dir, items, categories } =
    translations[lang ] || translations.en;

    const filteredItems =
        filter === "all" ? items : items.filter((item) => item.category === filter);

    return (
        <section className="py-16 bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
            <div className="container mx-auto px-4" dir="ltr"> {/* کل ساختار گرید ltr */}
                <h2 dir={lang === "fa" ? "rtl" : "ltr"} className="text-3xl font-extrabold mb-10 text-center">
                    {title}
                </h2>

                {/* Filter Buttons */}
                <div className="flex justify-center gap-4 mb-8 flex-wrap">
                    {["all", "bitcoin", "ethereum"].map((cat) => (
                        <button
                            dir={lang === "fa" ? "rtl" : "ltr"}
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-5 py-2 rounded-full border font-medium transition-all duration-200 ${
                                filter === cat
                                    ? "bg-blue-600 text-white shadow-lg"
                                    : "bg-white dark:bg-gray-800 text-black dark:text-white border-gray-300"
                            }`}
                        >
                            {categories[cat]}
                        </button>
                    ))}
                </div>

                {/* News Cards */}
                <div className="flex flex-wrap justify-center gap-8">
                    {filteredItems.map((item) => (
                        <div
                            key={item.id}
                            data-aos="fade-up"
                            dir="ltr"
                            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 w-full max-w-md transition hover:scale-[1.02] duration-300"
                        >

                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-full h-72 object-contain mb-4"
                            />
                            <h3 className="text-xl font-bold mb-2 text-center">{item.title}</h3>
                            <p className="text-sm mb-4 leading-relaxed text-center">{item.summary}</p>
                            <div className="text-center">
                                <Link to={`/news/${item.id}`}>
                                    <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded transition">
                                        {readMore}
                                    </button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );

};

export default NewsSection;
