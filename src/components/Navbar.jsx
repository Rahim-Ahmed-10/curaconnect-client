"use client";

import { authClient } from "@/lib/auth-client";
import { Avatar, Button, Dropdown, Label } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { BiLogOut } from "react-icons/bi";
import { CgProfile } from "react-icons/cg";
import { MdDashboard } from "react-icons/md";
import { FaUserMd } from "react-icons/fa"; // ডাক্তারদের জন্য মেডিকেল আইকন

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  return (
    <div>
      {/* মডিফাইড টপ বার - হেলথকেয়ার থিমের নোটিফিকেশন */}
      <div className="bg-teal-600 p-1.5 text-center text-xs font-medium text-white">
        <marquee scrollamount="5">
          🚑 Emergency Hotline: 16263 | 🎉 Need Priority Health Consultations? Book an Appointment Today and Reduce Waiting Time!
        </marquee>
      </div>

      <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
        <header className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          
          {/* লোগো এবং ব্র্যান্ড সেকশন */}
          <div className="flex items-center gap-4">
            <button
              className="md:hidden text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
            
            <Link href="/">
              <div className="flex items-center gap-2">
                {/* প্রজেক্ট রিকোয়ারমেন্ট অনুযায়ী মেডিকেল থিম লোগো (Svg/Icon) */}
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                  <FaUserMd size={22} />
                </div>
                {/* আপনার প্রজেক্টের নাম (যেমন: CuraConnect বা MediCare Connect) */}
                <p className="font-bold text-xl tracking-tight text-teal-600">CuraConnect</p>
              </div>
            </Link>
          </div>

          {/* পাবলিক পেজের রিকোয়ারমেন্ট অনুযায়ী মেইন নেভিগেশন লিংক */}
          <ul className="hidden items-center gap-6 md:flex">
            <li>
              <Link href="/" className="text-sm font-medium hover:text-teal-600 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/doctors" className="text-sm font-medium hover:text-teal-600 transition-colors">
                Find Doctors
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-sm font-medium hover:text-teal-600 transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm font-medium hover:text-teal-600 transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>

          {/* অথেন্টিকেশন গেটওয়ে (যদি ইউজার লগইন না থাকে) */}
          {!user && (
            <div className="hidden items-center gap-4 md:flex">
              <Link href="/signin" className="text-sm font-medium hover:text-teal-600">
                Login
              </Link>
              <Link href="/signup">
                <Button className="bg-teal-600 text-white font-medium" size="sm">
                  Register
                </Button>
              </Link>
            </div>
          )}

          {/* প্রোফাইল ড্রপডাউন (যদি ইউজার লগইন থাকে) - HeroUI v3 এর নিয়ম মেনে সংশোধিত */}
          {user && (
            <div className="flex items-center gap-4">
              <Dropdown>
                <Dropdown.Trigger className="cursor-pointer rounded-full outline-none ring-teal-500 focus-visible:ring-2">
                  <Avatar size="sm" aria-label="User Menu">
                    <Avatar.Image
                      referrerPolicy="no-referrer"
                      alt={user?.name || "User Avatar"}
                      src={user?.image}
                    />
                    <Avatar.Fallback>{user?.name?.charAt(0).toUpperCase() || "U"}</Avatar.Fallback>
                  </Avatar>
                </Dropdown.Trigger>
                
                <Dropdown.Popover>
                  {/* ইউজার কার্ড সেকশন */}
                  <div className="border-b border-separator p-3">
                    <div className="flex items-center gap-2">
                      <Avatar size="sm">
                        <Avatar.Image alt={user?.name} src={user?.image} />
                        <Avatar.Fallback>{user?.name?.charAt(0).toUpperCase()}</Avatar.Fallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <p className="text-sm font-semibold leading-none">{user?.name}</p>
                        <p className="text-xs text-muted-foreground mt-1 truncate max-w-[150px]">
                          {user?.email}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* ড্রপডাউন অ্যাকশন মেনু */}
                  <Dropdown.Menu onAction={(key) => console.log(`Navigating to: ${key}`)}>
                    {/* রোল অনুযায়ী ডাইনামিক ড্যাশবোর্ড রাউটিং (Patient/Doctor/Admin) */}
                    <Dropdown.Item id="dashboard" textValue="Dashboard">
                      <Link href={`/dashboard/${user?.role || "patient"}`} className="flex w-full items-center gap-2">
                        <MdDashboard className="text-muted-foreground" />
                        <Label>Dashboard</Label>
                      </Link>
                    </Dropdown.Item>

                    <Dropdown.Item id="profile" textValue="Profile">
                      <Link href="/dashboard/profile" className="flex w-full items-center gap-2">
                        <CgProfile className="text-muted-foreground" />
                        <Label>My Profile</Label>
                      </Link>
                    </Dropdown.Item>

                    <Dropdown.Item
                      id="logout"
                      textValue="Logout"
                      variant="danger"
                      onClick={handleSignOut}
                    >
                      <div className="flex w-full items-center gap-2 text-danger">
                        <BiLogOut />
                        <Label>Logout</Label>
                      </div>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>
            </div>
          )}
        </header>

        {/* রেসপনসিভ মোবাইল মেনু */}
        {isMenuOpen && (
          <div className="border-t border-separator md:hidden bg-background">
            <ul className="flex flex-col gap-2 p-4">
              <li>
                <Link href="/" className="block py-2 text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="block py-2 text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
                  Find Doctors
                </Link>
              </li>
              <li>
                <Link href="/about" className="block py-2 text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="block py-2 text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
                  Contact Us
                </Link>
              </li>
              
              {!user ? (
                <li className="mt-4 flex flex-col gap-2 border-t border-separator pt-4">
                  <Link href="/signin" className="block py-2 text-center text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
                    Login
                  </Link>
                  <Link href="/signup" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full bg-teal-600 text-white">Register</Button>
                  </Link>
                </li>
              ) : (
                <li className="mt-2 border-t border-separator pt-2">
                  <Link href={`/dashboard/${user?.role || "patient"}`} className="block py-2 text-sm font-medium text-teal-600" onClick={() => setIsMenuOpen(false)}>
                    Go to Dashboard
                  </Link>
                </li>
              )}
            </ul>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;