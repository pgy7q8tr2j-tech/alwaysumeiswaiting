"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import PhotoBackground from "@/components/PhotoBackground";

import Lightbox from "@/components/Lightbox";
import HomeButton from "@/components/HomeButton";

type AvailabilityStatus = "available" | "reserved" | "sold";

const mono = { fontFamily: "'Courier New', Courier, monospace" };
const ts   = { ...mono, textShadow: "0 1px 6px rgba(0,0,0,0.7)" };

const DEPOSIT_PRICE_ID = "price_1TOGn8EXSQUsr48YscnscL6w";

const flashItems: {
  id: string; src: string; title: string;
  price: number; size: string;
  availability: AvailabilityStatus; priceId: string;
}[] = [
  { id: "flash-67", src: "/images/works/flash/flash-67.jpg", title: "思うところあり",         price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-68", src: "/images/works/flash/flash-68.jpg", title: "ゆっくり歩けば暑くない", price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-71", src: "/images/works/flash/flash-71.jpg", title: "眉毛の長い男",           price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-72", src: "/images/works/flash/flash-72.jpg", title: "ホームビデオ悲しい",     price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-73", src: "/images/works/flash/flash-73.jpg", title: "魔女",                  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-75", src: "/images/works/flash/flash-75.jpg", title: "2人",                   price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-76", src: "/images/works/flash/flash-76.jpg", title: "口",      price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-81", src: "/images/works/flash/flash-81.jpg", title: "dive!!!",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-82", src: "/images/works/flash/flash-82.jpg", title: "20240515", price: 40000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-83", src: "/images/works/flash/flash-83.jpg", title: "共犯",    price: 35000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-90", src: "/images/works/flash/flash-90.jpg", title: "視点装置", price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-92", src: "/images/works/flash/flash-92.jpg", title: "ハサミ",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-93", src: "/images/works/flash/flash-93.jpg", title: "クロス",  price: 40000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-94", src: "/images/works/flash/flash-94.jpg", title: "ネコ",    price: 40000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-95", src: "/images/works/flash/flash-95.jpg", title: "無題",    price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-96", src: "/images/works/flash/flash-96.jpg", title: "無題",    price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-97", src: "/images/works/flash/flash-97.jpg", title: "無題",    price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-101", src: "/images/works/flash/flash-101.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-102", src: "/images/works/flash/flash-102.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-103", src: "/images/works/flash/flash-103.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-104", src: "/images/works/flash/flash-104.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-105", src: "/images/works/flash/flash-105.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-106", src: "/images/works/flash/flash-106.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-107", src: "/images/works/flash/flash-107.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-108", src: "/images/works/flash/flash-108.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-109", src: "/images/works/flash/flash-109.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-110", src: "/images/works/flash/flash-110.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-111", src: "/images/works/flash/flash-111.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-112", src: "/images/works/flash/flash-112.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-113", src: "/images/works/flash/flash-113.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-114", src: "/images/works/flash/flash-114.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-115", src: "/images/works/flash/flash-115.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-116", src: "/images/works/flash/flash-116.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-117", src: "/images/works/flash/flash-117.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-118", src: "/images/works/flash/flash-118.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-119", src: "/images/works/flash/flash-119.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-120", src: "/images/works/flash/flash-120.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-121", src: "/images/works/flash/flash-121.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-122", src: "/images/works/flash/flash-122.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-123", src: "/images/works/flash/flash-123.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-124", src: "/images/works/flash/flash-124.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-125", src: "/images/works/flash/flash-125.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-126", src: "/images/works/flash/flash-126.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-127", src: "/images/works/flash/flash-127.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-128", src: "/images/works/flash/flash-128.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-129", src: "/images/works/flash/flash-129.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-130", src: "/images/works/flash/flash-130.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-131", src: "/images/works/flash/flash-131.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-132", src: "/images/works/flash/flash-132.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-133", src: "/images/works/flash/flash-133.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-134", src: "/images/works/flash/flash-134.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-135", src: "/images/works/flash/flash-135.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-136", src: "/images/works/flash/flash-136.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-137", src: "/images/works/flash/flash-137.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-138", src: "/images/works/flash/flash-138.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-139", src: "/images/works/flash/flash-139.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-140", src: "/images/works/flash/flash-140.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-141", src: "/images/works/flash/flash-141.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-142", src: "/images/works/flash/flash-142.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-143", src: "/images/works/flash/flash-143.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-144", src: "/images/works/flash/flash-144.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-145", src: "/images/works/flash/flash-145.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-146", src: "/images/works/flash/flash-146.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-147", src: "/images/works/flash/flash-147.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-148", src: "/images/works/flash/flash-148.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-149", src: "/images/works/flash/flash-149.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-151", src: "/images/works/flash/flash-151.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-152", src: "/images/works/flash/flash-152.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-153", src: "/images/works/flash/flash-153.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-154", src: "/images/works/flash/flash-154.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-155", src: "/images/works/flash/flash-155.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-156", src: "/images/works/flash/flash-156.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-157", src: "/images/works/flash/flash-157.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-158", src: "/images/works/flash/flash-158.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-159", src: "/images/works/flash/flash-159.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-160", src: "/images/works/flash/flash-160.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-161", src: "/images/works/flash/flash-161.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-162", src: "/images/works/flash/flash-162.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-163", src: "/images/works/flash/flash-163.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-164", src: "/images/works/flash/flash-164.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-165", src: "/images/works/flash/flash-165.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-166", src: "/images/works/flash/flash-166.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-167", src: "/images/works/flash/flash-167.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-168", src: "/images/works/flash/flash-168.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-169", src: "/images/works/flash/flash-169.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-170", src: "/images/works/flash/flash-170.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-171", src: "/images/works/flash/flash-171.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-172", src: "/images/works/flash/flash-172.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-173", src: "/images/works/flash/flash-173.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-174", src: "/images/works/flash/flash-174.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-175", src: "/images/works/flash/flash-175.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-176", src: "/images/works/flash/flash-176.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-177", src: "/images/works/flash/flash-177.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-178", src: "/images/works/flash/flash-178.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-179", src: "/images/works/flash/flash-179.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-180", src: "/images/works/flash/flash-180.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-181", src: "/images/works/flash/flash-181.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-182", src: "/images/works/flash/flash-182.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-183", src: "/images/works/flash/flash-183.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-184", src: "/images/works/flash/flash-184.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-185", src: "/images/works/flash/flash-185.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-186", src: "/images/works/flash/flash-186.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-187", src: "/images/works/flash/flash-187.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-188", src: "/images/works/flash/flash-188.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-189", src: "/images/works/flash/flash-189.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-190", src: "/images/works/flash/flash-190.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-191", src: "/images/works/flash/flash-191.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-192", src: "/images/works/flash/flash-192.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-193", src: "/images/works/flash/flash-193.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-194", src: "/images/works/flash/flash-194.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-195", src: "/images/works/flash/flash-195.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-196", src: "/images/works/flash/flash-196.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-197", src: "/images/works/flash/flash-197.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-198", src: "/images/works/flash/flash-198.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-199", src: "/images/works/flash/flash-199.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-200", src: "/images/works/flash/flash-200.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-201", src: "/images/works/flash/flash-201.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-202", src: "/images/works/flash/flash-202.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-203", src: "/images/works/flash/flash-203.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-204", src: "/images/works/flash/flash-204.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-205", src: "/images/works/flash/flash-205.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-206", src: "/images/works/flash/flash-206.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-207", src: "/images/works/flash/flash-207.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-208", src: "/images/works/flash/flash-208.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-209", src: "/images/works/flash/flash-209.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-210", src: "/images/works/flash/flash-210.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-211", src: "/images/works/flash/flash-211.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-212", src: "/images/works/flash/flash-212.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-213", src: "/images/works/flash/flash-213.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-214", src: "/images/works/flash/flash-214.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-215", src: "/images/works/flash/flash-215.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-216", src: "/images/works/flash/flash-216.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-217", src: "/images/works/flash/flash-217.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-218", src: "/images/works/flash/flash-218.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-219", src: "/images/works/flash/flash-219.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-220", src: "/images/works/flash/flash-220.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-221", src: "/images/works/flash/flash-221.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-222", src: "/images/works/flash/flash-222.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-223", src: "/images/works/flash/flash-223.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-224", src: "/images/works/flash/flash-224.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-225", src: "/images/works/flash/flash-225.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-226", src: "/images/works/flash/flash-226.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-227", src: "/images/works/flash/flash-227.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-228", src: "/images/works/flash/flash-228.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-229", src: "/images/works/flash/flash-229.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-230", src: "/images/works/flash/flash-230.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-231", src: "/images/works/flash/flash-231.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-232", src: "/images/works/flash/flash-232.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-233", src: "/images/works/flash/flash-233.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-234", src: "/images/works/flash/flash-234.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-235", src: "/images/works/flash/flash-235.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-236", src: "/images/works/flash/flash-236.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-237", src: "/images/works/flash/flash-237.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-238", src: "/images/works/flash/flash-238.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-239", src: "/images/works/flash/flash-239.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-240", src: "/images/works/flash/flash-240.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-241", src: "/images/works/flash/flash-241.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-242", src: "/images/works/flash/flash-242.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-243", src: "/images/works/flash/flash-243.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-244", src: "/images/works/flash/flash-244.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-245", src: "/images/works/flash/flash-245.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-246", src: "/images/works/flash/flash-246.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-247", src: "/images/works/flash/flash-247.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-248", src: "/images/works/flash/flash-248.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-249", src: "/images/works/flash/flash-249.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-250", src: "/images/works/flash/flash-250.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
  { id: "flash-251", src: "/images/works/flash/flash-251.jpg", title: "無題",  price: 30000, size: "", availability: "available", priceId: DEPOSIT_PRICE_ID },
];

// アーカイブ済みの番号は欠番にして、ほかの作品の番号がずれないようにする
const retiredNums = new Set([67]);

const flashNumMap: Record<string, number> = {};
let nextNum = 1;
for (const item of flashItems) {
  while (retiredNums.has(nextNum)) nextNum++;
  flashNumMap[item.id] = nextNum++;
}

// 絵柄グループ（ranges は表示番号の範囲）。どこにも入らない番号は最後のグループに出る
const flashGroups: { label: string; color: string; ranges: [number, number][] }[] = [
  { label: "1", color: "#ff1a1a", ranges: [[41, 48], [57, 67], [87, 119]] },
  { label: "2", color: "#1a66ff", ranges: [[81, 86], [120, 141]] },
  { label: "3", color: "#00d45a", ranges: [[1, 40], [49, 56], [68, 80], [142, 168]] },
];

const groupIndexOf = (id: string) => {
  const num = flashNumMap[id];
  const i = flashGroups.findIndex(({ ranges }) => ranges.some(([from, to]) => num >= from && num <= to));
  return i === -1 ? flashGroups.length - 1 : i;
};

const statusLabel: Record<AvailabilityStatus, string> = {
  available: "available",
  reserved:  "reserved",
  sold:      "sold out",
};

const archivedItems = [
  // 旧アーカイブ
  { id: "arch-27", src: "/images/works/flash/flash-27.jpg", title: "Symbol of layers of time and space",         price: 25000 },
  { id: "arch-29", src: "/images/works/flash/flash-29.jpg", title: "Symbol of the type of space-time",           price: 20000 },
  { id: "arch-37", src: "/images/works/flash/flash-37.jpg", title: "村",                                          price: 45000 },
  { id: "arch-53", src: "/images/works/flash/flash-53.jpg", title: "map",                                         price: 10000 },
  { id: "arch-31", src: "/images/works/flash/flash-31.jpg", title: "hug",                                         price: 25000 },
  { id: "arch-46", src: "/images/works/flash/flash-46.jpg", title: "蔦",                                          price: 15000 },
  // #1〜#49 アーカイブ
  { id: "arch-01", src: "/images/works/flash/flash-01.jpg", title: "無題",                                        price: 25000 },
  { id: "arch-02", src: "/images/works/flash/flash-02.jpg", title: "無題",                                        price: 25000 },
  { id: "arch-03", src: "/images/works/flash/flash-03.jpg", title: "無題",                                        price: 25000 },
  { id: "arch-04", src: "/images/works/flash/flash-04.jpg", title: "無題",                                        price: 35000 },
  { id: "arch-05", src: "/images/works/flash/flash-05.jpg", title: "無題",                                        price: 25000 },
  { id: "arch-06", src: "/images/works/flash/flash-06.jpg", title: "無題",                                        price: 25000 },
  { id: "arch-07", src: "/images/works/flash/flash-07.jpg", title: "無題",                                        price: 30000 },
  { id: "arch-08", src: "/images/works/flash/flash-08.jpg", title: "無題",                                        price: 35000 },
  { id: "arch-09", src: "/images/works/flash/flash-09.jpg", title: "無題",                                        price: 35000 },
  { id: "arch-10", src: "/images/works/flash/flash-10.jpg", title: "無題",                                        price: 45000 },
  { id: "arch-11", src: "/images/works/flash/flash-11.jpg", title: "無題",                                        price: 45000 },
  { id: "arch-12", src: "/images/works/flash/flash-12.jpg", title: "無題",                                        price: 35000 },
  { id: "arch-13", src: "/images/works/flash/flash-13.jpg", title: "無題",                                        price: 35000 },
  { id: "arch-14", src: "/images/works/flash/flash-14.jpg", title: "無題",                                        price: 35000 },
  { id: "arch-15", src: "/images/works/flash/flash-15.jpg", title: "20241012",                                    price: 30000 },
  { id: "arch-16", src: "/images/works/flash/flash-16.jpg", title: "2人",                                         price: 25000 },
  { id: "arch-17", src: "/images/works/flash/flash-17.jpg", title: "2人",                                         price: 35000 },
  { id: "arch-18", src: "/images/works/flash/flash-18.jpg", title: "2人",                                         price: 30000 },
  { id: "arch-19", src: "/images/works/flash/flash-19.jpg", title: "8階の部屋、太陽",                               price: 25000 },
  { id: "arch-20", src: "/images/works/flash/flash-20.jpg", title: "Flower's memory",                             price: 40000 },
  { id: "arch-21", src: "/images/works/flash/flash-21.jpg", title: "太陽のうるさい日",                              price: 20000 },
  { id: "arch-22", src: "/images/works/flash/flash-22.jpg", title: "水",                                          price: 30000 },
  { id: "arch-23", src: "/images/works/flash/flash-23.jpg", title: "呼び声",                                       price: 20000 },
  { id: "arch-24", src: "/images/works/flash/flash-24.jpg", title: "Relationship between space-time and crystals", price: 60000 },
  { id: "arch-25", src: "/images/works/flash/flash-25.jpg", title: "Relationship between space-time and darkness", price: 35000 },
  { id: "arch-26", src: "/images/works/flash/flash-26.jpg", title: "Summon space and time!",                      price: 35000 },
  { id: "arch-32", src: "/images/works/flash/flash-32.jpg", title: "✌🏻に侵入に侵入",                               price: 25000 },
  { id: "arch-33", src: "/images/works/flash/flash-33.jpg", title: "✌🏻の夢",                                      price: 20000 },
  { id: "arch-34", src: "/images/works/flash/flash-34.jpg", title: "ゆっくり歩けば暑くない",                         price: 30000 },
  { id: "arch-35", src: "/images/works/flash/flash-35.jpg", title: "忘れられた町",                                  price: 35000 },
  { id: "arch-36", src: "/images/works/flash/flash-36.jpg", title: "手のひらの58",                                 price: 25000 },
  { id: "arch-39", src: "/images/works/flash/flash-39.jpg", title: "浮かぶ数字",                                   price: 20000 },
  { id: "arch-40", src: "/images/works/flash/flash-40.jpg", title: "祈り",                                        price: 35000 },
  { id: "arch-41", src: "/images/works/flash/flash-41.jpg", title: "祈り",                                        price: 30000 },
  { id: "arch-43", src: "/images/works/flash/flash-43.jpg", title: "蔓",                                          price: 10000 },
  { id: "arch-45", src: "/images/works/flash/flash-45.jpg", title: "無題",                                        price: 70000 },
  { id: "arch-47", src: "/images/works/flash/flash-47.jpg", title: "蔦",                                          price: 15000 },
  { id: "arch-48", src: "/images/works/flash/flash-48.jpg", title: "無題",                                        price: 35000 },
  { id: "arch-50", src: "/images/works/flash/flash-50.jpg", title: "無題",                                        price: 35000 },
  { id: "arch-51", src: "/images/works/flash/flash-51.jpg", title: "無題",                                        price: 100000 },
  { id: "arch-52", src: "/images/works/flash/flash-52.jpg", title: "無題",                                        price: 20000 },
  { id: "arch-54", src: "/images/works/flash/flash-54.jpg", title: "map",                                         price: 10000 },
  { id: "arch-56", src: "/images/works/flash/flash-56.jpg", title: "2人",                                         price: 30000 },
  { id: "arch-57", src: "/images/works/flash/flash-57.jpg", title: "Memories of titans",                          price: 40000 },
  { id: "arch-58", src: "/images/works/flash/flash-58.jpg", title: "蔦",                                          price: 15000 },
  { id: "arch-28", src: "/images/works/flash/flash-28.jpg", title: "Symbol of the type of space-time",           price: 30000 },
  { id: "arch-49", src: "/images/works/flash/flash-49.jpg", title: "無題",                                        price: 10000 },
  { id: "arch-44", src: "/images/works/flash/flash-44.jpg", title: "無題",                                        price: 40000 },
  { id: "arch-38", src: "/images/works/flash/flash-38.jpg", title: "村",                                          price: 30000 },
  { id: "arch-74", src: "/images/works/flash/flash-74.jpg", title: "120",                                         price: 30000 },
  { id: "arch-77", src: "/images/works/flash/flash-77.jpg", title: "花",                                          price: 30000 },
  { id: "arch-69", src: "/images/works/flash/flash-69.jpg", title: "だって夢だもんね",                              price: 30000 },
  { id: "arch-70", src: "/images/works/flash/flash-70.jpg", title: "勧誘",                                          price: 30000 },
  { id: "arch-78", src: "/images/works/flash/flash-78.jpg", title: "alone", price: 40000 },
  { id: "arch-79", src: "/images/works/flash/flash-79.jpg", title: "20241012", price: 40000 },
  { id: "arch-80", src: "/images/works/flash/flash-80.jpg", title: "登山", price: 40000 },
  { id: "arch-85", src: "/images/works/flash/flash-85.jpg", title: "弓", price: 30000 },
  { id: "arch-86", src: "/images/works/flash/flash-86.jpg", title: "vampire", price: 30000 },
  { id: "arch-87", src: "/images/works/flash/flash-87.jpg", title: "vampire", price: 30000 },
  { id: "arch-88", src: "/images/works/flash/flash-88.jpg", title: "ナイフ", price: 30000 },
  { id: "arch-89", src: "/images/works/flash/flash-89.jpg", title: "❄️", price: 30000 },
  { id: "arch-91", src: "/images/works/flash/flash-91.jpg", title: "vampire", price: 30000 },
  { id: "arch-98", src: "/images/works/flash/flash-98.jpg", title: "無題", price: 30000 },
  { id: "arch-100", src: "/images/works/flash/flash-100.jpg", title: "無題", price: 30000 },
  { id: "arch-84", src: "/images/works/flash/flash-84.jpg", title: "時空", price: 45000 },
  { id: "arch-99", src: "/images/works/flash/flash-99.jpg", title: "無題", price: 30000 },
  { id: "arch-150", src: "/images/works/flash/flash-150.jpg", title: "無題", price: 30000 },
];

type FlashItem = (typeof flashItems)[number];

export default function FlashPage() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const [shuffled, setShuffled] = useState<FlashItem[]>(flashItems);
  const [showArchive, setShowArchive] = useState(false);
  const [activeGroup, setActiveGroup] = useState(0);

  useEffect(() => {
    setShuffled([...flashItems].sort(() => Math.random() - 0.5));
    if (typeof window !== "undefined") {
      // 裏コマンド①：特商→home→flash でアーカイブのみ表示
      if (sessionStorage.getItem("archiveUnlocked") === "1") {
        sessionStorage.removeItem("archiveUnlocked");
        setShowArchive(true);
      }
      // 裏コマンド②：booking→home→shop→home→flash でアーカイブ表示
      if (sessionStorage.getItem("titlesUnlocked") === "1") {
        sessionStorage.removeItem("titlesUnlocked");
        setShowArchive(true);
      }
    }
  }, []);

  return (
    <PhotoBackground overlay={18}>
      <HomeButton />
      <div className="min-h-screen px-14 pt-20 pb-28 md:px-20 lg:px-28">

        <p className="text-white text-xs leading-loose mb-14" style={ts}>
          deposit payment confirms your booking.<br />
          contact via instagram dm for scheduling.
        </p>

        {/* Grid */}
        <style>{`@keyframes flashFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }`}</style>
        <div className="flex justify-center mb-12" style={{ gap: "clamp(2.5rem, 14vw, 9rem)" }}>
          {flashGroups.map((group, i) => {
            const active = activeGroup === i;
            return (
              <button
                key={group.label}
                onClick={() => setActiveGroup(i)}
                aria-label={`group ${group.label}`}
                aria-pressed={active}
                className="flex items-center p-4"
              >
                {/* 発光ドット（トップページの丸と同じ光り方で、大きさだけ約2倍） */}
                <span
                  className="inline-block shrink-0 rounded-full transition-shadow duration-300"
                  style={{
                    width: 13,
                    height: 13,
                    background: group.color,
                    boxShadow: active
                      ? `0 0 11px 6px ${group.color}, 0 0 30px 16px ${group.color}, 0 0 64px 28px ${group.color}99`
                      : `0 0 7px 2px ${group.color}99`,
                  }}
                />
              </button>
            );
          })}
        </div>
        <div key={activeGroup} className="motion-safe:animate-[flashFade_0.6s_ease-out] grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12 md:gap-x-10 md:gap-y-14">
          {shuffled.filter((item) => groupIndexOf(item.id) === activeGroup).map((item) => (
            <div key={item.id} className="flex flex-col gap-2">
              {/* クリックで拡大 */}
              <button
                onClick={() => setLightbox({ src: item.src, alt: item.title })}
                className="relative w-full aspect-square overflow-hidden bg-white/10 cursor-zoom-in block"
                style={{ border: "none", padding: 0 }}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-opacity duration-300 hover:opacity-80"
                  sizes="(max-width: 768px) 40vw, 28vw"
                />
                {item.availability !== "available" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/55">
                    <span className="text-white text-xs" style={ts}>
                      {statusLabel[item.availability]}
                    </span>
                  </div>
                )}
              </button>

              {/* Info */}
              <div className="flex flex-col gap-1" style={ts}>
                <div className="flex flex-col gap-0.5">
                  <span style={{ color: "rgba(255,255,255,0.92)", fontSize: 11 }}>
                    #{String(flashNumMap[item.id]).padStart(2, "0")}
                  </span>
                </div>
                {item.size && (
                  <div className="flex items-center justify-between">
                    <span className="text-white text-[10px]">{item.size}</span>
                    <span className="text-white text-[10px]">{statusLabel[item.availability]}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* アーカイブ（裏コマンド解放時のみ表示） */}
        {showArchive && (
          <div className="px-0 pt-20 pb-10">
            <p className="text-white/20 text-[10px] mb-10" style={mono}>archive</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12 md:gap-x-10 md:gap-y-14">
              {archivedItems.map((item) => (
                <div key={item.id} className="flex flex-col gap-2">
                  <button
                    onClick={() => setLightbox({ src: item.src, alt: item.title })}
                    className="relative w-full aspect-square overflow-hidden bg-white/10 cursor-zoom-in block"
                    style={{ border: "none", padding: 0 }}
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className="object-cover transition-opacity duration-300 hover:opacity-80"
                      sizes="(max-width: 768px) 40vw, 28vw"
                    />
                  </button>
                  <div className="flex flex-col gap-0.5" style={ts}>
                    <span style={{ color: "rgba(255,255,255,0.92)", fontSize: 11 }}>
                      A-{String(archivedItems.indexOf(item) + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}
    </PhotoBackground>
  );
}
