import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bookTableImg from "../image/booktable.webp";

export default function BookTablePage() {
  const [openModal, setOpenModal] = useState(null);

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedPeople, setSelectedPeople] = useState("");

  const [tempDate, setTempDate] = useState("");
  const [tempValue, setTempValue] = useState("");

  const [viewDate, setViewDate] = useState(new Date());

  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const navigate = useNavigate();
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
    <>
      <section className="max-w-7xl mx-auto px-8 md:px-8 lg:px-10 py-10 md:py-14">
        <div className="text-center  lg:mt-10 mb-10">
          <h1 className="text-xl sm:text-xl md:text-xl tracking-widest font-medium border-y inline-block py-2">
            BOOK A TABLE
          </h1>
        </div>

        <div className="border border-orange-400 rounded-2xl p-4 sm:p-6 md:p-10 bg-neutral-100 overflow-hidden">
          {/* ⭐ GRID FIXED FOR MEDIUM */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-stretch">
            {/* IMAGE SIDE */}
            <div className="hidden md:block w-full h-full">
              <img
                src={bookTableImg}
                alt="reservation"
                className="w-full h-[80%] object-cover rounded-xl"
              />
            </div>

            {/* FORM SIDE */}
            <div>
              <h2 className="text-xl sm:text-xl md:text-xl tracking-wide mb-6 text-center md:text-left">
                MAKE A RESERVATION
              </h2>

              <form className="space-y-4">
                {/* DATE */}
                <div>
                  <label className="block mb-1 text-[17px] md:text-lg">
                    Date to come
                  </label>
                  <input
                    readOnly
                    value={selectedDate}
                    onClick={() => {
                      setOpenModal("date");
                      setTempDate(selectedDate);
                    }}
                    placeholder="Select date"
                    className="w-full bg-gray-200 tracking-wide placeholder:text-black rounded-lg px-4 py-3 outline-none cursor-pointer"
                  />
                </div>

                {/* TIME */}
                <div>
                  <label className="block mb-1 text-[17px] md:text-lg">
                    Time to come
                  </label>
                  <input
                    readOnly
                    value={selectedTime}
                    onClick={() => {
                      setOpenModal("time");
                      setTempValue(selectedTime);
                    }}
                    placeholder="Select time"
                    className="w-full bg-gray-200 tracking-wide placeholder:text-black rounded-lg px-4 py-3 outline-none cursor-pointer"
                  />
                </div>

                {/* PEOPLE */}
                <div>
                  <label className="block mb-1 text-[17px] md:text-lg">
                    Number of person
                  </label>

                  <input
                    readOnly
                    value={selectedPeople}
                    onClick={() => {
                      setOpenModal("people");
                      setTempValue(selectedPeople);
                    }}
                    placeholder="How many person will attend"
                    className="w-full bg-gray-200 tracking-wide placeholder:text-black rounded-lg px-4 py-3 outline-none cursor-pointer"
                  />
                </div>

                {/* NOTES */}
                <div>
                  <label className="block mb-1 text-[17px] md:text-lg">
                    Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Please provide 2 baby chair"
                    className="w-full bg-gray-200 tracking-wide placeholder:text-black rounded-lg px-4 py-3 outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setShowLoginPopup(true)}
                  className="w-full bg-[#DA8700] text-white font-semibold py-3 rounded-xl mt-6 hover:bg-[#b96f00] transition"
                >
                  CHECK AVAILABILITY
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {openModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl p-6 md:p-10 relative max-h-[90vh] overflow-y-auto no-scrollbar">
            <div className="text-center mb-6">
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
                  <div className="text-center mb-6">
                    <h3 className="font-cinzel text-xl md:text-2xl font-semibold uppercase">
                      Select Date
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mb-6">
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
                        className="bg-transparent outline-none"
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
                        className="bg-transparent outline-none"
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
                      >
                        ›
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 text-center text-gray-600 mb-3 font-cinzel">
                    {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
                      <div key={d}>{d}</div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-3 text-center text-gray-700">
                    {Array.from({ length: getFirstDayOfMonth(viewDate) }).map(
                      (_, i) => (
                        <div key={i} />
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
                                : "hover:bg-[#DA8700] hover:text-white"
                            }
                            `}
                          >
                            {i + 1}
                          </button>
                        );
                      },
                    )}
                  </div>

                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => setOpenModal(null)}
                      className="bg-gray-200 px-6 py-2 rounded-xl"
                    >
                      Cancel
                    </button>

                    <button
                      onClick={() => {
                        setSelectedDate(tempDate);
                        setTempDate("");
                        setOpenModal(null);
                      }}
                      className="bg-[#DA8700] text-white px-6 py-2 rounded-xl"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TIME */}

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
                    className={`rounded-xl p-3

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

            {/* PEOPLE */}

            {openModal === "people" && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Array.from({ length: 20 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTempValue(`${i + 1}`)}
                    className={`rounded-xl p-3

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

            <div className="flex justify-between mt-8">
              <button
                onClick={() => setOpenModal(null)}
                className="bg-gray-200 px-6 py-2 rounded-xl"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  if (openModal === "time") setSelectedTime(tempValue);

                  if (openModal === "people") setSelectedPeople(tempValue);

                  setTempValue("");
                  setOpenModal(null);
                }}
                className="bg-[#DA8700] text-white px-6 py-2 rounded-xl"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {showLoginPopup && (
        <LoginRequiredModal
          setOpen={setShowLoginPopup}
          onOk={() => navigate("/login")}
        />
      )}
    </>
  );
}


/* =====================================
   LOGIN REQUIRED MODAL
===================================== */

function LoginRequiredModal({ setOpen, onOk }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 w-[90%] max-w-[360px] shadow-xl text-center">
        <div className="text-red-800 text-2xl mb-2">⚠️</div>

        <h2 className="text-lg font-bold mb-2 text-black">YOU ARE NOT LOGGED IN</h2>

        <p className="text-lg text-black mb-6">
          Please login to use this feature
        </p>

        <button
          onClick={() => {
            setOpen(false);
            onOk();
          }}
          className="w-full font-cinzel font-bold bg-[#DA8700] text-white py-2 rounded-xl"
        >
          OK
        </button>
      </div>
    </div>
  );
}
