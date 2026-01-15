import React, { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

import leftJewelry from "../../assets/storePage/leftJewelry.png";
import rightJewelry from "../../assets/storePage/rightJewelry.png";
import storeImg from "../../assets/storePage/storeImg.jpg";
import { axiosGetService } from "../../services/axios";

export default function FindStore() {
  /* 🔍 SEARCH PARAMS */
  const [searchParams] = useSearchParams();
  const rawQuery = searchParams.get("search");

  const [stores, setStores] = useState([]);
  const [searchText, setSearchText] = useState("");

  /* ================= FETCH ALL STORES (DEFAULT) ================= */
  useEffect(() => {
    if (!rawQuery) {
      (async () => {
        const apiResponse = await axiosGetService("/customer/store");

        if (!apiResponse.ok) {
          alert(apiResponse.data?.message || "No Store Found");
          return;
        }
        setStores(apiResponse.data.data || []);
      })();
    }
  }, [rawQuery]);

  /* ================= SEARCH STORES ================= */
  useEffect(() => {
    if (rawQuery) {
      setSearchText(rawQuery);
      fetchSearchedStores(rawQuery.toLowerCase().replace(/s$/, ""));
    }
  }, [rawQuery]);

  const fetchSearchedStores = async (query) => {
    try {
      const res = await axios.get(
        `http://localhost:3000/gcrown/api/v1/customer/product/search?q=${query}`,
        { withCredentials: true }
      );

      setStores(res.data?.data?.data || []);
    } catch (error) {
      console.error("Store Search Error:", error);
      setStores([]);
    }
  };

  /* ================= SEARCH SUBMIT ================= */
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchText.trim()) return;

    window.history.pushState(
      {},
      "",
      `/store?search=${encodeURIComponent(searchText.trim())}`
    );

    fetchSearchedStores(searchText.toLowerCase().replace(/s$/, ""));
  };

  return (
    <section className="bg-[#FBF6EA] font-cormorant overflow-x-hidden">
      {/* ===== HERO ===== */}
      <header className="relative overflow-hidden bg-[radial-gradient(circle_at_center,#26483a_0%,#1C3A2C_100%)] py-20 lg:py-28">
        <img
          src={leftJewelry}
          alt=""
          className="absolute left-0 top-1/2 -translate-y-1/2 h-[320px] lg:h-[450px]"
        />
        <img
          src={rightJewelry}
          alt=""
          className="absolute right-0 top-1/2 -translate-y-1/2 h-[320px] lg:h-[450px]"
        />

        <div className="relative z-10 mx-auto max-w-xl px-6 text-center">
          <h1 className="text-[40px] md:text-[54px] text-[#CBA135] mb-8">
            Find a <span className="italic">G-Crown</span> Store
          </h1>

          <form className="space-y-4" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Enter city / pincode / locality"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full bg-white px-6 py-4 text-center text-[17px] outline-none"
            />

            <button
              type="submit"
              className="bg-gradient-to-r from-[#B49148] via-[#FFE577] to-[#BB9344] px-14 py-2.5 text-lg font-semibold text-[#08221B]"
            >
              Check
            </button>
          </form>
        </div>
      </header>

      {/* ===== COUNT ===== */}
      <div className="py-16 flex justify-center">
        <div className="relative px-12 text-center">
          <span className="absolute left-0 top-1/2 h-[2px] w-8 bg-[#B1924E] -translate-y-1/2" />
          <h2 className="text-3xl text-[#08221B]">
            Found <span className="text-[#C9A24D]">{stores.length}</span> stores
          </h2>
          <span className="absolute right-0 top-1/2 h-[2px] w-8 bg-[#B1924E] -translate-y-1/2" />
        </div>
      </div>

      {/* ===== RESULTS ===== */}
      <div className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {stores.map((item, i) => (
            <article
              key={item?._id || i}
              className="bg-[#FBF6EA] border border-[#D6C8A5]"
            >
              <div className="relative h-[240px] overflow-hidden">
                <img
                  src={storeImg}
                  alt="Store"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 space-y-4 font-sans">
                <h3 className="text-xl font-semibold italic text-[#08221B]">
                  {item?.name}
                </h3>

                <p className="text-sm text-[#5F5F5F]">
                  {item?.address}, {item?.city}, {item?.state} –{" "}
                  {item?.pincode}
                </p>

                <div className="flex gap-3 pt-2">
                  <button className="flex-1 bg-[#1C4A3C] py-2.5 text-xs font-bold text-white uppercase">
                    See Designs
                  </button>

                  <button
                    className="flex-1 border border-[#08221B] py-2.5 text-xs font-bold text-[#08221B] uppercase flex items-center justify-center gap-2"
                    onClick={() =>
                      item?.navigateURL &&
                      window.open(item.navigateURL, "_blank")
                    }
                  >
                    <MapPin size={14} />
                    Navigate
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
