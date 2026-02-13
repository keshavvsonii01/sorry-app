"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [password, setPassword] = useState("");
  const [audioURL, setAudioURL] = useState(null);
  const [typedText, setTypedText] = useState("");

  const correctPassword = "keshavlovesavici"; // 🔒 Change this

  const fullMessage =
    "I’m really sorry for not replying. You mean more to me than any message ever could. I love you the mostt. ❤️";

  // Typewriter effect
  useEffect(() => {
    if (entered) {
      let i = 0;
      const interval = setInterval(() => {
        setTypedText(fullMessage.slice(0, i));
        i++;
        if (i > fullMessage.length) clearInterval(interval);
      }, 40);
      return () => clearInterval(interval);
    }
  }, [entered]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAudioURL(url);
    }
  };

  // PASSWORD SCREEN
  if (!entered) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 to-rose-300">
        <div className="bg-white p-10 rounded-3xl shadow-2xl text-center">
          <h1 className="text-3xl font-bold text-pink-900 mb-6">
            Enter the Secret 💖
          </h1>
          <input
            type="password"
            placeholder="Your special word"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border px-4 py-2 rounded-lg text-pink-700 mb-4 w-full"
          />
          <button
            onClick={() => {
              if (password === correctPassword) setEntered(true);
              else alert("Wrong password 🥺");
            }}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full"
          >
            Unlock
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-pink-50 via-rose-100 to-pink-200 flex flex-col items-center justify-center px-6 py-10">
      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", x: Math.random() * 100 + "vw" }}
            animate={{ y: "-10vh" }}
            transition={{
              duration: 8 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className="absolute text-pink-400 text-2xl"
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {/* Background Music */}
      <audio autoPlay loop>
        <source src="/romantic1212.mp3" type="audio/mpeg" />
      </audio>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-bold text-pink-600 text-center mb-12"
      >
        Sorry My Love 💗
      </motion.h1>

      {/* Main Layout */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col md:flex-row items-center gap-10 w-full max-w-6xl"
      >
        {/* Left */}
        <div className="flex flex-col items-center w-full md:w-1/2">
          <div className="w-full p-8 bg-white border-4 border-pink-300 rounded-2xl shadow-lg flex items-center justify-center">
            <Image
              src="/photooo.jpeg"
              alt="Our Beautiful Photo"
              width={300}
              height={300}
              className="rounded-2xl"
            />
          </div>

          <div className="mt-8 flex items-center gap-4">
            <span className="text-3xl animate-bounce">➡️</span>
            <p className="text-lg text-gray-700 font-medium">
              Listen to something I hold dear the most
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="w-full md:w-1/2 bg-white p-8 rounded-2xl shadow-xl border border-pink-200">
          <p className="text-xl font-semibold text-pink-500 mb-4 text-center">
            A message just for you 🎧
          </p>

          <audio controls>
            <source src="/romantic2.mp3" type="audio/mpeg" />
          </audio>

          {audioURL && (
            <audio controls className="w-full mt-4" src={audioURL}></audio>
          )}
        </div>
      </motion.div>

      {/* Typewriter Message */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-12 text-xl text-center max-w-3xl text-gray-700 font-medium"
      >
        {typedText}
      </motion.p>
    </main>
  );
}
