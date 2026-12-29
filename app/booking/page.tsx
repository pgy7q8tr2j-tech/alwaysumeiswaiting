"use client";

import { useEffect } from "react";
import PhotoBackground from "@/components/PhotoBackground";
import BookingDepositButton from "@/components/BookingDepositButton";
import HomeButton from "@/components/HomeButton";

const mono = { fontFamily: "'Courier New', Courier, 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Yu Gothic', 'Noto Sans JP', monospace" };
const ts   = { ...mono, textShadow: "0 1px 6px rgba(0,0,0,0.7)" };

const steps = [
  {
    num: "01", title: "instagram dm",
    desc: "希望のデザイン・部位・サイズをDMでお知らせください。",
    en: "please send your desired design, placement, and size via dm.",
  },
  {
    num: "02", title: "design consultation  /  デザイン相談",
    desc: "DMにてデザインの詳細を詰めます。flash / customどちらでも対応します。",
    en: "we'll discuss the details via dm. both flash and custom designs available.",
  },
  {
    num: "03", title: "scheduling  /  日程確定",
    desc: "空き状況を確認のうえ、施術日程を確定します。",
    en: "we'll confirm the appointment date based on availability.",
  },
  {
    num: "04", title: "deposit payment",
    desc: "日程確定後、下の決済リンクから予約金をお支払いください。お支払いをもって予約確定となります。",
    en: "after scheduling, please pay the deposit via the link below. booking is confirmed upon payment.",
  },
];

export default function BookingPage() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      // bookingを訪問したらシーケンス開始（リセット）
      sessionStorage.setItem("flashSeq", "1");
    }
  }, []);

  return (
    <PhotoBackground overlay={32}>
      <HomeButton onBeforeNavigate={() => {
        if (typeof window !== "undefined" && sessionStorage.getItem("flashSeq") === "1") {
          sessionStorage.setItem("flashSeq", "2");
        }
      }} />
      <div className="min-h-screen px-7 pt-20 pb-24 md:px-14">


        {/* Steps */}
        <div className="flex flex-col gap-9 mb-16 max-w-sm">
          {steps.map((step) => (
            <div key={step.num} className="flex gap-5">
              <span className="text-white text-xs shrink-0 pt-0.5" style={ts}>
                {step.num}
              </span>
              <div>
                <h2 className="text-white text-xs font-light mb-2" style={ts}>{step.title}</h2>
                <p className="text-white text-[11px] font-bold leading-relaxed" style={ts}>
                  {step.en}
                </p>
                <p className="text-white text-[10px] font-light leading-relaxed mt-1" style={ts}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col gap-3 max-w-sm">
          <a
            href="https://www.instagram.com/vegetablize.10/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center h-12 border border-white text-white text-xs transition-opacity duration-300 hover:opacity-60"
            style={ts}
          >
            open instagram dm
          </a>

          <div className="flex items-center gap-3 my-1">
            <div className="flex-1 h-px bg-white/30" />
            <span className="text-white text-[10px]" style={ts}>after scheduling</span>
            <div className="flex-1 h-px bg-white/30" />
          </div>

          <BookingDepositButton />
        </div>

        <p className="mt-8 text-white text-[10px] font-light leading-loose max-w-sm" style={{ ...ts, opacity: 0.85 }}>
          * deposit is non-refundable.<br />
          * remaining balance due on the day of your appointment.<br />
          <br />
          ※ 予約金はキャンセルの場合、返金いたしません。<br />
          ※ 施術代金から予約金を差し引いた金額を当日お支払いください。
        </p>

        <a
          href="/tokusho"
          className="mt-6 inline-block text-white text-[10px] underline underline-offset-2"
          style={{ ...ts, opacity: 0.5 }}
        >
          特定商取引法に基づく表記
        </a>
      </div>
    </PhotoBackground>
  );
}
