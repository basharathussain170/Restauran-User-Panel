import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import bookTableImg from "../image/booktable.webp";

export default function BookTablePage() {

  const [openPeopleModal, setOpenPeopleModal] = useState(false);
  const [people, setPeople] = useState("");

  const [openDateModal, setOpenDateModal] = useState(false);
  const [date, setDate] = useState("");

  const [openTimeModal, setOpenTimeModal] = useState(false);
  const [time, setTime] = useState("");

  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const navigate = useNavigate();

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
                  <label className="block mb-1 text-[17px] md:text-lg">Date to come</label>
                  <input
                    readOnly
                    value={date}
                    onClick={() => setOpenDateModal(true)}
                    placeholder="Select date"
                    className="w-full bg-gray-200 tracking-wide placeholder:text-black rounded-lg px-4 py-3 outline-none cursor-pointer"
                  />
                </div>

                {/* TIME */}
                <div>
                  <label className="block mb-1 text-[17px] md:text-lg">Time to come</label>
                  <input
                    readOnly
                    value={time}
                    onClick={() => setOpenTimeModal(true)}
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
                    value={people ? `${people} PEOPLE` : ""}
                    onClick={() => setOpenPeopleModal(true)}
                    placeholder="How many person will attend"
                    className="w-full bg-gray-200 tracking-wide placeholder:text-black rounded-lg px-4 py-3 outline-none cursor-pointer"
                  />
                </div>

                {/* NOTES */}
                <div>
                  <label className="block mb-1 text-[17px] md:text-lg">Notes</label>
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

      {openDateModal && (
        <DateModal setOpen={setOpenDateModal} setDate={setDate} />
      )}

      {openTimeModal && (
        <TimeModal setOpen={setOpenTimeModal} setTime={setTime} />
      )}

      {openPeopleModal && (
        <PeopleModal setOpen={setOpenPeopleModal} setPeople={setPeople} />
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
   DATE MODAL
===================================== */

function DateModal({ setOpen, setDate }) {

  const [selected, setSelected] = useState();

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 w-[90%] max-w-[420px] shadow-xl">

        <h2 className="text-center text-lg tracking-wide mb-6">
          SELECT DATE
        </h2>

        <DayPicker
          mode="single"
          selected={selected}
          onSelect={setSelected}
          className="mx-auto"
        />

        <div className="flex justify-between mt-8">
          <button
            onClick={() => setOpen(false)}
            className="px-5 py-2 bg-gray-200 rounded-lg"
          >
            CANCEL
          </button>

          <button
            onClick={() => {
              if (selected)
                setDate(
                  selected.toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                );
              setOpen(false);
            }}
            className="px-5 py-2 bg-[#DA8700] text-white rounded-lg"
          >
            SUBMIT
          </button>
        </div>

      </div>
    </div>
  );
}


/* =====================================
   TIME MODAL
===================================== */

function TimeModal({ setOpen, setTime }) {

  const times = [
    "7:00 AM","7:30 AM","8:00 AM","8:30 AM",
    "9.00 AM","9.30 AM",
    "10:00 AM","10:30 AM","11:00 AM","11:30 AM",
    "12:00 PM","12:30 PM","01:00 PM","01:30 PM",
    "02:00 PM","02:30 PM","03:00 PM","03:30 PM",
    "04:00 PM","04:30 PM","05:00 PM","05:30 PM",
    "06:00 PM","06:30 PM","07:00 PM","07:30 PM",
    "08:00 PM","08:30 PM","09:00 PM","09:30 PM",
    "10:00  PM","10:30 PM","11:00 PM","11:30 PM"
  ];

  const [selectedTime, setSelectedTime] = useState("");

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 w-[90%] max-w-[500px]  shadow-xl">

        <h2 className="text-center text-lg tracking-wide mb-6">
          SELECT TIME
        </h2>

        <div className="grid grid-cols-2 gap-3 max-h-[460px] overflow-y-auto">
          {times.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTime(t)}
              className={`rounded-lg py-2 text-sm ${
                selectedTime===t
                  ? "bg-[#DA8700] text-white"
                  : "bg-gray-200 hover:bg-orange-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex justify-between mt-8">
          <button onClick={() => setOpen(false)} className="px-5 py-2 bg-gray-200 rounded-lg">
            CANCEL
          </button>

          <button
            onClick={()=>{
              setTime(selectedTime);
              setOpen(false);
            }}
            className="px-5 py-2 bg-[#DA8700] text-white rounded-lg"
          >
            SUBMIT
          </button>
        </div>

      </div>
    </div>
  );
}


/* =====================================
   PEOPLE MODAL
===================================== */

function PeopleModal({ setOpen, setPeople }) {

  const peopleList = Array.from({ length: 20 }, (_, i) => i + 1);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 w-[90%] max-w-[420px] shadow-xl">

        <h2 className="text-center text-lg tracking-wide mb-6">
          NUMBER OF PEOPLE
        </h2>

        <div className="grid grid-cols-4 gap-3">
          {peopleList.map((num) => (
            <button
              key={num}
              onClick={() => setPeople(num)}
              className="bg-gray-200 hover:bg-orange-200 rounded-lg py-2 text-sm"
            >
              {num} PEOPLE
            </button>
          ))}
        </div>

        <div className="flex justify-between mt-8">
          <button onClick={() => setOpen(false)} className="px-5 py-2 bg-gray-200 rounded-lg">
            CANCEL
          </button>

          <button onClick={() => setOpen(false)} className="px-5 py-2 bg-orange-600 text-white rounded-lg">
            SUBMIT
          </button>
        </div>

      </div>
    </div>
  );
}


/* =====================================
   LOGIN REQUIRED MODAL
===================================== */

function LoginRequiredModal({ setOpen, onOk }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-3xl p-8 w-[90%] max-w-[360px] shadow-xl text-center">

        <div className="text-red-500 text-2xl mb-2">⚠️</div>

        <h2 className="text-lg font-semibold mb-2">
          YOU ARE NOT LOGGED IN
        </h2>

        <p className="text-sm text-gray-600 mb-6">
          Please login to use this feature
        </p>

        <button
          onClick={() => {
            setOpen(false);
            onOk();
          }}
          className="w-full bg-[#DA8700] text-white py-3 rounded-xl"
        >
          OK
        </button>

      </div>
    </div>
  );
}