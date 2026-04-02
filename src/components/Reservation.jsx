import React, { useState, useEffect } from "react";
import Lottie from "lottie-react";
import booktable from "../assets/book_table (1).json";
import makeReserved from "../assets/makeReserved.jpg"

function Reservation() {
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedPeople, setSelectedPeople] = useState("");

  const [openModal, setOpenModal] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [tempDate, setTempDate] = useState("");
  const [viewDate, setViewDate] = useState(new Date());

  const [tempValue, setTempValue] = useState("");

  useEffect(() => {
    if (openModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [openModal]);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDate = (dateObj) => {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  return (
    <section className="relative py-16 md:py-20 bg-cover bg-center mt-10">
      {/* Background Image */}
      <div
  className="absolute inset-0 bg-cover bg-center"
  style={{ backgroundImage: `url(${makeReserved})` }}
></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-[30px] p-8 md:p-16">
          {/* Grid Layout */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* LEFT ICON (Desktop) / TOP ICON (Mobile) */}
            <div className="hidden md:flex justify-center">
              <div className="border-[#d4a03c] flex items-center justify-center">
                <Lottie animationData={booktable} loop={true} />
              </div>
            </div>

            {/* RIGHT FORM */}
            <div>
              {/* Small Heading */}
              <div className="text-center">
                <div className="w-14 h-[3px] bg-[#da8700] mx-auto mb-3"></div>

                <p className="uppercase tracking-widest font-cinzel font-semibold text-gray-800">
                  Book A Table
                </p>
              </div>

              {/* Main Heading */}
              <h2 className="text-2xl md:text-3xl font-cinzel font-bold mt-3 mb-8 text-center ">
                Make A Reservation
              </h2>
              <div className="flex justify-center mb-6 md:hidden">
                <Lottie
                  animationData={booktable}
                  loop={true}
                  className="w-52 h-52"
                />
              </div>

              {/* Form */}
              <div className="space-y-5">
                <div>
                  <label className="block mb-2 font-cinzel font-semibold">
                    Select Date
                  </label>
                  <input
                    readOnly
                    value={selectedDate}
                    placeholder="Select date"
                    onClick={() => {
                      setOpenModal("date");
                      setTempDate(selectedDate);
                    }}
                    className="w-full bg-gray-100 rounded-xl p-3 outline-none font-semibold font-cinzel placeholder:text-black placeholder:font-normal"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-cinzel font-semibold">
                    Select Time
                  </label>
                  <input
                    placeholder="SELECT TIME"
                    value={selectedTime}
                    onClick={() => {
                      setOpenModal("time");
                      setTempValue(selectedTime);
                    }}
                    readOnly
                    className="w-full bg-gray-100 rounded-xl font-semibold p-3 outline-none font-cinzel placeholder:text-black placeholder:font-normal"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-cinzel font-semibold">
                    Number of People
                  </label>

                  <input
                    placeholder="Number of People"
                    value={selectedPeople}
                    onClick={() => {
                      setOpenModal("people");
                      setTempValue(selectedPeople);
                    }}
                    readOnly
                    className="w-full bg-gray-100 rounded-xl p-3 outline-none font-semibold font-cinzel placeholder:text-black placeholder:font-normal"
                  />
                </div>

                <div>
                  <label className="block mb-2">Notes</label>

                  <textarea
                    rows="3"
                    placeholder="e.g. Please provide 2 baby chair"
                    className="w-full bg-gray-100 rounded-xl p-3 border-none outline-none focus:outline-none focus:ring-0 resize-none placeholder:text-gray-700 placeholder:opacity-100 hover:bg-gray-200 transition-colors duration-300"
                  ></textarea>
                </div>
                <div>
                  <button className="w-full bg-[#DA8700] text-white py-2.5 rounded-xl font-cinzel font-semibold hover:bg-[#e1a009] transition-colors duration-300">
                    FIND A TABLE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Modal Overlay */}
      {openModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl p-6 md:p-10 relative max-h-[90vh] overflow-y-auto no-scrollbar">
            {/* Top Heading */}
            <div className="text-center mb-6">
              <div className="w-12 h-[3px] bg-[#] mx-auto mb-3"></div>
              <h3 className="font-cinzel text-xl md:text-2xl font-semibold uppercase">
                {openModal === "date" && "Select Date"}
                {openModal === "time" && "Select Time"}
                {openModal === "people" && "Number of People"}
              </h3>
            </div>

            {/* DATE POPUP */}
            {openModal === "date" && (
              <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[1000] px-4">
                <div className="bg-white w-[92%] sm:w-[85%] md:w-[70%] lg:w-[520px] rounded-2xl p-6 md:p-8 relative overflow-hidden">
                  {/* Heading */}
                  <div className="text-center mb-6">
                    <h3 className="font-cinzel text-xl md:text-2xl font-semibold uppercase">
                      Select Date
                    </h3>
                  </div>

                  {/* Month Header */}
                  <div className="flex items-center justify-between mb-6">
                    {/* Left grey month box */}
                    <div className="bg-gray-200 px-5 py-3 rounded-md min-w-[240px] font-cinzel text-gray-600 flex items-center gap-2">
                      <select
                        value={viewDate.getMonth()}
                        onChange={(e) =>
                          setViewDate(
                            new Date(
                              viewDate.getFullYear(),
                              Number(e.target.value),
                              1,
                            ),
                          )
                        }
                        className="bg-transparent outline-none cursor-pointer"
                      >
                        {[
                          "January",
                          "February",
                          "March",
                          "April",
                          "May",
                          "June",
                          "July",
                          "August",
                          "September",
                          "October",
                          "November",
                          "December",
                        ].map((m, i) => (
                          <option key={m} value={i}>
                            {m}
                          </option>
                        ))}
                      </select>

                      <select
                        value={viewDate.getFullYear()}
                        onChange={(e) =>
                          setViewDate(
                            new Date(
                              Number(e.target.value),
                              viewDate.getMonth(),
                              1,
                            ),
                          )
                        }
                        className="bg-transparent outline-none cursor-pointer"
                      >
                        {Array.from({ length: 10 }).map((_, i) => {
                          const year = new Date().getFullYear() - 5 + i;
                          return (
                            <option key={year} value={year}>
                              {year}
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    {/* Right arrows */}
                    <div className="flex gap-6 text-2xl text-gray-500">
                      <button
                        onClick={() =>
                          setViewDate(
                            new Date(
                              viewDate.getFullYear(),
                              viewDate.getMonth() - 1,
                              1,
                            ),
                          )
                        }
                        className="hover:text-black"
                      >
                        ‹
                      </button>

                      <button
                        onClick={() =>
                          setViewDate(
                            new Date(
                              viewDate.getFullYear(),
                              viewDate.getMonth() + 1,
                              1,
                            ),
                          )
                        }
                        className="hover:text-black"
                      >
                        ›
                      </button>
                    </div>
                  </div>

                  {/* Days name */}
                  <div className="grid grid-cols-7 text-center text-gray-600 mb-3 font-cinzel">
                    {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
                      <div key={d}>{d}</div>
                    ))}
                  </div>

                  {/* Dates grid */}
                  <div className="grid grid-cols-7 gap-3 text-center text-gray-700">
                    {Array.from({ length: getFirstDayOfMonth(viewDate) }).map(
                      (_, i) => (
                        <div key={`empty-${i}`} />
                      ),
                    )}

                    {Array.from({ length: getDaysInMonth(viewDate) }).map(
                      (_, i) => {
                        const dateObj = new Date(
                          viewDate.getFullYear(),
                          viewDate.getMonth(),
                          i + 1,
                        );

                        const formatted = formatDate(dateObj);

                        return (
                          <button
                            key={i}
                            onClick={() => setTempDate(formatted)}
                            className={`h-10 w-10 mx-auto flex items-center justify-center rounded-full transition
                    ${
                      tempDate === formatted
                        ? "bg-[#DA8700] text-white"
                        : "hover:bg-[#DA8700] hover:text-white text-gray-700"
                    }
                    `}
                          >
                            {i + 1}
                          </button>
                        );
                      },
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => setOpenModal(null)}
                      className="bg-gray-200 px-6 py-2 rounded-xl font-cinzel"
                    >
                      Cancel
                    </button>

                    <button
                      onClick={() => {
                        setSelectedDate(tempDate); //  only YYYY-MM-DD
                        setTempDate("");
                        setOpenModal(null);
                      }}
                      className="bg-[#DA8700] text-white px-6 py-2 rounded-xl font-cinzel"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TIME POPUP */}
            {openModal === "time" && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  "7:00 AM",
                  "7:30 AM",
                  "8:00 AM",
                  "8:30 AM",
                  "9:00 AM",
                  "9:30 AM",
                  "10:00 AM",
                  "10:30 AM",
                  "11:00 AM",
                  "11:30 AM",
                  "12:00 PM",
                  "12:30 PM",
                  "1:00 PM",
                  "1:30 PM",
                  "2:00 PM",
                  "2:30 PM",
                  "3:00 PM",
                  "3:30 PM",
                  "4:00 PM",
                  "4:30 PM",
                  "5:00 PM",
                  "5:30 PM",
                  "6:00 PM",
                  "6:30 PM",
                ].map((time) => (
                  <button
                    key={time}
                    onClick={() => setTempValue(time)}
                    className={`rounded-xl p-3 transition
                      ${
                        tempValue === time
                          ? "bg-[#DA8700] text-white"
                          : "bg-gray-200 hover:bg-[#DA8700] hover:text-white"
                      }
                    `}
                  >
                    {time}
                  </button>
                ))}
              </div>
            )}

            {/* PEOPLE POPUP */}
            {openModal === "people" && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Array.from({ length: 20 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTempValue(`${i + 1}`)}
                    className={`rounded-xl p-3 transition
                    ${
                      tempValue === `${i + 1}`
                        ? "bg-[#DA8700] text-white"
                        : "bg-gray-200 hover:bg-[#DA8700] hover:text-white"
                    }
                  `}
                  >
                    {i + 1} People
                  </button>
                ))}
              </div>
            )}

            {/* Buttons */}
            <div className="flex justify-between mt-8">
              <button
                onClick={() => setOpenModal(null)}
                className="bg-gray-200 px-6 py-2 rounded-xl font-cinzel"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  if (openModal === "date") setSelectedDate(tempValue);
                  if (openModal === "time") setSelectedTime(tempValue);
                  if (openModal === "people") setSelectedPeople(tempValue);

                  setTempValue("");
                  setOpenModal(null);
                }}
                className="bg-[#DA8700] text-white px-6 py-2 rounded-xl font-cinzel"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Reservation;
